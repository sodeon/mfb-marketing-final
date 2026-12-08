import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const OUT_DIR = path.resolve(process.cwd(), 'qa/screenshots');
const PORT = 4179;
const BASE_URL = `http://127.0.0.1:${PORT}`;

function parseArgs(argv) {
  const opts = { slide: null, url: null };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--slide' && argv[i + 1]) {
      opts.slide = Number(argv[i + 1]);
      i += 1;
    } else if (argv[i] === '--url' && argv[i + 1]) {
      opts.url = argv[i + 1];
      i += 1;
    }
  }
  return opts;
}

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Timed out waiting for dev server at ${url}`);
}

async function run() {
  const opts = parseArgs(process.argv.slice(2));
  await fs.mkdir(OUT_DIR, { recursive: true });

  let serverProc = null;
  const targetUrl = opts.url || BASE_URL;

  if (!opts.url) {
    serverProc = spawn('pnpm', ['exec', 'vite', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'], {
      stdio: 'ignore',
    });
    await waitForServer(targetUrl);
  }

  let browser;
  try {
    browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    await page.goto(targetUrl, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => Boolean(window.__DECK__));
    await page.evaluate(() => document.fonts?.ready);
    await page.waitForTimeout(380); // 讓背景 requestIdleCallback 濾鏡預烘焙完成

    // 靜態效能反模式檢查（攔截即時 SVG <filter>、首頁過早解碼影片、缺失 GPU 網格層）
    const perfAntiPatterns = await page.evaluate(() => {
      const issues = [];
      if (!document.getElementById('viewport-grid-bg')) {
        issues.push('Missing #viewport-grid-bg GPU-translated dot grid layer');
      }
      document.querySelectorAll('.slide-container').forEach((sec) => {
        const sid = sec.dataset.slideId || sec.id || 'unknown';
        const liveFilters = sec.querySelectorAll('[filter]');
        if (liveFilters.length > 0) {
          issues.push(`${sid} still has ${liveFilters.length} live SVG [filter] attribute(s) (must pre-bake offscreen)`);
        }
      });
      document.querySelectorAll('.slide-container:not(.is-active) video').forEach((v) => {
        const sid = v.closest('.slide-container')?.dataset.slideId || 'unknown';
        if (v.getAttribute('preload') !== 'none' && sid !== 'slide-02') {
          issues.push(`${sid} <video> has eager preload="${v.getAttribute('preload')}" instead of "none"`);
        }
      });
      return issues;
    });

    const slidesMeta = await page.evaluate(() => window.__DECK__.slidesMeta());
    const targets =
      opts.slide !== null
        ? slidesMeta.filter((s) => s.index + 1 === opts.slide)
        : slidesMeta;

    if (targets.length === 0) {
      throw new Error(`No matching slides found for --slide ${opts.slide}`);
    }

    const warnings = [];
    const saved = [];

    for (const slide of targets) {
      for (let stepIdx = 0; stepIdx < slide.labels.length; stepIdx += 1) {
        const label = slide.labels[stepIdx];
        await page.evaluate(
          ({ s, k }) => window.__DECK__.goTo(s, k, { instant: true }),
          { s: slide.index, k: stepIdx },
        );
        await page.waitForTimeout(80);

        // 自動幾何邊界檢查（檢查安全邊界與膠囊爆框）
        const stepWarnings = await page.evaluate(() => {
          const issues = [];
          const active = document.querySelector('.slide-container.is-active');
          if (!active) return ['No active slide found'];
          const svg = active.querySelector('svg');
          if (!svg) return issues;

          const pills = svg.querySelectorAll('g[data-component="pill-tag"]');
          for (const pill of pills) {
            const style = getComputedStyle(pill);
            if (style.visibility === 'hidden' || Number(style.opacity) < 0.05) continue;
            const rect = pill.querySelector('rect');
            const text = pill.querySelector('text');
            if (rect && text) {
              const rBox = rect.getBBox();
              const tBox = text.getBBox();
              if (tBox.width > rBox.width - 12) {
                issues.push(`Pill overflow in #${pill.id}: text=${Math.round(tBox.width)} > rect=${Math.round(rBox.width)}`);
              }
            }
          }

          const groups = svg.querySelectorAll(':scope > g');
          for (const g of groups) {
            const style = getComputedStyle(g);
            if (style.visibility === 'hidden' || Number(style.opacity) < 0.05) continue;
            const b = g.getBoundingClientRect();
            const svgRect = svg.getBoundingClientRect();
            const scaleX = 1920 / svgRect.width;
            const scaleY = 1080 / svgRect.height;
            const x1 = (b.left - svgRect.left) * scaleX;
            const x2 = (b.right - svgRect.left) * scaleX;
            const y1 = (b.top - svgRect.top) * scaleY;
            const y2 = (b.bottom - svgRect.top) * scaleY;
            if (x1 < 115 || x2 > 1805 || y1 < 95 || y2 > 985) {
              issues.push(
                `Safe-area warning in #${g.id || '(unnamed)'}: [${Math.round(x1)},${Math.round(y1)}]-[${Math.round(x2)},${Math.round(y2)}]`,
              );
            }
          }
          return issues;
        });

        for (const w of stepWarnings) {
          warnings.push(`[${slide.id} / ${label}] ${w}`);
        }

        const fileName = `${slide.id}-${label}.jpg`;
        const filePath = path.join(OUT_DIR, fileName);
        await page.screenshot({ path: filePath, type: 'jpeg', quality: 80 });
        saved.push(filePath);
      }
    }

    console.log(`Captured ${saved.length} screenshot(s):`);
    for (const p of saved) {
      console.log(`  - ${path.relative(process.cwd(), p)}`);
    }
    if (warnings.length > 0) {
      console.warn('\nGeometry QA Warnings:');
      for (const w of warnings) console.warn(`  ! ${w}`);
    } else {
      console.log('\nGeometry QA: PASS (no pill overflow or safe-area violations)');
    }

    if (perfAntiPatterns.length > 0) {
      console.warn('\nPerformance Anti-Pattern Warnings:');
      for (const p of perfAntiPatterns) console.warn(`  ! ${p}`);
      process.exitCode = 1;
    } else {
      console.log('Performance Static Audit: PASS (0 live SVG filters, lazy video preload & GPU grid active)');
    }
  } finally {
    if (browser) await browser.close();
    if (serverProc) serverProc.kill('SIGTERM');
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
