import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const PORT = 4181;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const CPU_THROTTLE_RATE = 4; // 模擬中階筆電／平板 CPU 負載

// 4x CPU 限流 ＋ 3840x2160 (1920x1080 @ 2x DPR) 嚴苛條件下之效能預算紅線
const BUDGETS = {
  transitionMinAvgFps: 54,
  transitionMaxFrameMs: 50,
  sentaiMinAvgFps: 54,
  sentaiMaxFrameMs: 65, // 攔截任何 >65ms 同步烘焙／RenderSurface 重建斷崖（原 bug 為 216.7ms）
};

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
  const serverProc = spawn(
    'pnpm',
    ['exec', 'vite', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'],
    { stdio: 'ignore' },
  );

  let browser;
  try {
    await waitForServer(BASE_URL);
    browser = await chromium.launch({ headless: true });
    const ctx = await browser.newContext({
      viewport: { width: 1920, height: 1080 },
      deviceScaleFactor: 2,
    });
    const page = await ctx.newPage();
    const pageErrors = [];
    page.on('pageerror', (e) => pageErrors.push(e.message));

    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Performance.enable');
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU_THROTTLE_RATE });

    await page.goto(`${BASE_URL}/#s=7`, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => Boolean(window.__DECK__));
    await page.waitForTimeout(1000); // 讓前頁背景閒置預烘焙微切片自然跑完

    // 1. 靜態渲染反模式檢查
    const staticAudit = await page.evaluate(() => {
      const failures = [];
      if (!document.getElementById('viewport-grid-bg')) {
        failures.push('Missing #viewport-grid-bg GPU dot-grid layer');
      }
      if (!document.body.classList.contains('perf-compositing')) {
        failures.push('Missing body.perf-compositing dynamic GPU layer class');
      }
      document.querySelectorAll('.slide-container').forEach((sec) => {
        const sid = sec.dataset.slideId || 'unknown';
        const filters = sec.querySelectorAll('[filter]').length;
        if (filters > 0) {
          failures.push(`${sid} has ${filters} unbaked live SVG [filter] element(s)`);
        }
        if (!sec.classList.contains('is-active')) {
          const containVal = getComputedStyle(sec).contain || '';
          // CSS Containment 規範會將 layout style paint 正規化序列化為 "content"
          if (
            !containVal.includes('paint') &&
            !containVal.includes('content') &&
            !containVal.includes('strict')
          ) {
            failures.push(`${sid} inactive slide is missing CSS contain: layout style paint (got "${containVal}")`);
          }
        }
      });
      const eagerVideos = Array.from(document.querySelectorAll('video')).filter(
        (v) => v.readyState > 0,
      );
      if (eagerVideos.length > 0) {
        failures.push(`${eagerVideos.length} offscreen <video> element(s) decoded eagerly on Slide 7`);
      }
      return failures;
    });

    async function profileSegment(name, triggerCode, durationMs, minAvgFps, maxAllowedFrameMs) {
      const m0 = Object.fromEntries(
        (await cdp.send('Performance.getMetrics')).metrics.map((x) => [x.name, x.value]),
      );
      const stats = await page.evaluate(
        async ({ fnStr, ms }) => {
          if (fnStr) new Function(fnStr)();
          const dts = [];
          let last = performance.now();
          const t0 = last;
          return await new Promise((resolve) => {
            function tick(now) {
              dts.push(Number((now - last).toFixed(1)));
              last = now;
              if (now - t0 < ms) requestAnimationFrame(tick);
              else {
                // 略過首幀調度抖動，統計穩態與峰值幀間隔
                const sample = dts.length > 2 ? dts.slice(1) : dts;
                const avg = sample.reduce((a, b) => a + b, 0) / (sample.length || 1);
                resolve({
                  frames: sample.length,
                  avgFps: Math.round(1000 / avg),
                  maxFrameMs: Math.max(...sample),
                  over20ms: sample.filter((x) => x > 20).length,
                });
              }
            }
            requestAnimationFrame(tick);
          });
        },
        { fnStr: triggerCode, ms: durationMs },
      );
      const m1 = Object.fromEntries(
        (await cdp.send('Performance.getMetrics')).metrics.map((x) => [x.name, x.value]),
      );
      const taskMs = Math.round((m1.TaskDuration - m0.TaskDuration) * 1000);
      const passed = stats.avgFps >= minAvgFps && stats.maxFrameMs <= maxAllowedFrameMs;
      return { name, ...stats, taskMs, passed, minAvgFps, maxAllowedFrameMs };
    }

    const results = [];
    results.push(
      await profileSegment(
        'Slide 07→08 (pan-right)',
        'window.__DECK__.next()',
        1100,
        BUDGETS.transitionMinAvgFps,
        BUDGETS.transitionMaxFrameMs,
      ),
    );
    results.push(
      await profileSegment(
        'Slide 08 Step 1→2 (System1 chart)',
        'window.__DECK__.next()',
        1450,
        BUDGETS.transitionMinAvgFps,
        BUDGETS.transitionMaxFrameMs,
      ),
    );
    results.push(
      await profileSegment(
        'Slide 08→09 (diagonal-pan)',
        'window.__DECK__.next()',
        1100,
        BUDGETS.transitionMinAvgFps,
        BUDGETS.transitionMaxFrameMs,
      ),
    );
    results.push(
      await profileSegment(
        'Slide 09 Step 1→2 (table drawer)',
        'window.__DECK__.next()',
        1550,
        BUDGETS.transitionMinAvgFps,
        BUDGETS.transitionMaxFrameMs,
      ),
    );
    results.push(
      await profileSegment(
        'Slide 09→10 (pan-down + autoplay)',
        'window.__DECK__.next()',
        2100,
        BUDGETS.transitionMinAvgFps,
        BUDGETS.transitionMaxFrameMs,
      ),
    );
    results.push(
      await profileSegment(
        'Slide 10→11 Sentai (Henshin + Solos)',
        'window.__DECK__.next()',
        3600,
        BUDGETS.sentaiMinAvgFps,
        BUDGETS.sentaiMaxFrameMs,
      ),
    );
    results.push(
      await profileSegment(
        'Slide 11 Climax (5-Hero + 5-Split + Blast)',
        '',
        8800,
        BUDGETS.sentaiMinAvgFps,
        BUDGETS.sentaiMaxFrameMs,
      ),
    );

    console.log(`\n⚡ Performance QA Report (${CPU_THROTTLE_RATE}x CPU Throttle @ 3840×2160 Backing Store)`);
    console.log('─'.repeat(84));
    for (const r of results) {
      const badge = r.passed ? 'PASS' : 'FAIL';
      console.log(
        `[${badge}] ${r.name.padEnd(40)} | avg ${String(r.avgFps).padStart(2)} fps | max ${String(
          r.maxFrameMs.toFixed(1),
        ).padStart(5)} ms | task ${String(r.taskMs).padStart(4)} ms`,
      );
    }
    console.log('─'.repeat(84));

    const failedSegments = results.filter((r) => !r.passed);
    if (staticAudit.length > 0 || failedSegments.length > 0 || pageErrors.length > 0) {
      if (staticAudit.length > 0) {
        console.error('\n❌ Static Performance Anti-Patterns Detected:');
        staticAudit.forEach((f) => console.error(`  - ${f}`));
      }
      if (failedSegments.length > 0) {
        console.error('\n❌ Frame-Rate Budget Violations:');
        failedSegments.forEach((f) =>
          console.error(
            `  - ${f.name}: avg ${f.avgFps}fps (min ${f.minAvgFps}), maxFrame ${f.maxFrameMs}ms (max ${f.maxAllowedFrameMs}ms)`,
          ),
        );
      }
      if (pageErrors.length > 0) {
        console.error('\n❌ Runtime Page Errors:', pageErrors);
      }
      process.exit(1);
    }

    console.log('✅ All static render checks and 4x CPU-throttled 60fps budgets PASSED!');
  } finally {
    if (browser) await browser.close();
    serverProc.kill('SIGTERM');
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
