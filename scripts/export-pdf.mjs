import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { chromium } from 'playwright';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const DEFAULT_OUT = path.join(DIST_DIR, 'marketing-final-slides.pdf');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.pdf': 'application/pdf',
};

function parseArgs(argv) {
  const opts = { out: DEFAULT_OUT };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--out' && argv[i + 1]) {
      opts.out = path.resolve(ROOT, argv[i + 1]);
      i += 1;
    }
  }
  return opts;
}

function startStaticServer(rootDir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer(async (req, res) => {
      try {
        const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
        let filePath = path.join(rootDir, reqPath === '/' ? 'index.html' : reqPath);
        let stat;
        try {
          stat = await fs.stat(filePath);
          if (stat.isDirectory()) {
            filePath = path.join(filePath, 'index.html');
          }
        } catch {
          res.writeHead(404);
          res.end('Not Found');
          return;
        }
        const ext = path.extname(filePath).toLowerCase();
        const data = await fs.readFile(filePath);
        res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
        res.end(data);
      } catch (err) {
        res.writeHead(500);
        res.end(String(err));
      }
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function run() {
  const opts = parseArgs(process.argv.slice(2));
  const indexHtml = path.join(DIST_DIR, 'index.html');
  try {
    await fs.access(indexHtml);
  } catch {
    throw new Error('找不到 dist/index.html，請先執行 vite build！');
  }

  const { server, port } = await startStaticServer(DIST_DIR);
  const url = `http://127.0.0.1:${port}/index.html`;
  let browser;

  try {
    browser = await chromium.launch();
    const page = await browser.newPage({
      viewport: { width: 1920, height: 1080 },
      deviceScaleFactor: 2,
    });

    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => Boolean(window.__DECK__));
    await page.evaluate(() => document.fonts?.ready);

    // 1. 逐頁將所有投影片（含主簡報 01–11 與附錄 12–19）推進至「最終完整內容步」
    //    （影片頁自動略過全螢幕黑色播放器 step-video，保留完整論點與實景劇照卡片）
    const slidesMeta = await page.evaluate(() => window.__DECK__.slidesMeta());
    for (const slide of slidesMeta) {
      let targetStepIdx = slide.labels.length - 1;
      if (slide.labels[targetStepIdx] === 'step-video' && targetStepIdx > 0) {
        targetStepIdx -= 1;
      }
      await page.evaluate(
        ({ s, k }) => window.__DECK__.goTo(s, k, { instant: true }),
        { s: slide.index, k: targetStepIdx },
      );
      await page.waitForTimeout(40);
    }

    // 等待第 11 頁大頭照陰影預烘焙與所有圖片解碼完成
    await page
      .waitForFunction(() => {
        const svg11 = document.querySelector('[data-slide-id="slide-11"] svg');
        if (!svg11) return true;
        return svg11.querySelectorAll('image[filter="url(#photoHeadShadow)"]').length === 0;
      }, { timeout: 4000 })
      .catch(() => {});

    // 確保第 11 頁停在最終火山爆破定格快照，並將 Canvas 固化為無損 PNG 圖片以利向量 PDF 完美輸出
    const slide11Meta = slidesMeta.find((s) => s.id === 'slide-11');
    if (slide11Meta) {
      await page.evaluate(
        ({ s, k }) => window.__DECK__.goTo(s, k, { instant: true }),
        { s: slide11Meta.index, k: slide11Meta.labels.length - 1 },
      );
      await page.waitForTimeout(100);
    }

    // 2. 將 19 頁切換為純靜態 1920x1080 逐頁列印堆疊，隱藏操作按鈕並加上頁碼角標
    const totalPages = await page.evaluate(() => {
      // 固化所有 <canvas> 為靜態圖片；外擴出血的 sentai-bg-canvas 自動依實際 style 偏移裁切至 1920x1080 可視區
      document.querySelectorAll('canvas').forEach((cv) => {
        try {
          let dataUrl;
          let extraStyle = cv.getAttribute('style') || '';
          if (cv.classList.contains('sentai-bg-canvas') && cv.width > 0 && cv.height > 0) {
            const cs = getComputedStyle(cv);
            const cssLeft = parseFloat(cs.left) || 0;
            const cssTop = parseFloat(cs.top) || 0;
            const cssW = parseFloat(cs.width) || 1920;
            const bleedX = Math.max(0, -cssLeft);
            const bleedY = Math.max(0, -cssTop);
            const scale = cv.width / cssW;
            const crop = document.createElement('canvas');
            crop.width = Math.round(1920 * scale);
            crop.height = Math.round(1080 * scale);
            const cctx = crop.getContext('2d');
            cctx.drawImage(
              cv,
              Math.round(bleedX * scale),
              Math.round(bleedY * scale),
              crop.width,
              crop.height,
              0,
              0,
              crop.width,
              crop.height,
            );
            dataUrl = crop.toDataURL('image/png');
            extraStyle = 'left:0px;top:0px;width:1920px;height:1080px;opacity:1;visibility:visible;transform:none;';
          } else {
            dataUrl = cv.toDataURL('image/png');
          }
          const img = document.createElement('img');
          img.className = cv.className;
          if (extraStyle) img.style.cssText = extraStyle;
          img.src = dataUrl;
          img.alt = '';
          cv.replaceWith(img);
        } catch {
          // ignore tainted canvas if any
        }
      });

      // 強制清除任何殘留的互動影片遮罩或提示
      document.querySelectorAll('.rd-video-modal').forEach((el) => el.remove());

      const containers = Array.from(document.querySelectorAll('.slide-container'));
      const total = containers.length;
      containers.forEach((sec, idx) => {
        const badge = document.createElement('div');
        badge.className = 'print-page-num';
        badge.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
        sec.appendChild(badge);
      });

      const style = document.createElement('style');
      style.textContent = `
        @page {
          size: 1920px 1080px;
          margin: 0;
        }
        html, body {
          margin: 0 !important;
          padding: 0 !important;
          width: 1920px !important;
          height: auto !important;
          overflow: visible !important;
          background: #f8f7f4 !important;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        .deck-corner-btn,
        .deck-toast,
        .slide-overview-overlay,
        .viewport-grid-bg,
        .morph-overlay,
        .sentai-sakuga-overlay,
        [id$="-back-toc"] {
          display: none !important;
        }
        .viewport,
        .stage-sizer,
        .stage,
        .slides-root {
          position: static !important;
          display: block !important;
          width: 1920px !important;
          height: auto !important;
          margin: 0 !important;
          padding: 0 !important;
          transform: none !important;
          overflow: visible !important;
          background: none !important;
        }
        .slide-container {
          position: relative !important;
          inset: auto !important;
          display: block !important;
          width: 1920px !important;
          height: 1080px !important;
          visibility: visible !important;
          opacity: 1 !important;
          pointer-events: none !important;
          overflow: hidden !important;
          background-color: #f8f7f4 !important;
          background-image: radial-gradient(#d4d0c8 1.5px, transparent 1.5px) !important;
          background-size: 28px 28px !important;
          background-position: 0 0 !important;
          break-inside: avoid !important;
          page-break-inside: avoid !important;
        }
        .slide-container:not(:last-child) {
          break-after: page !important;
          page-break-after: always !important;
        }
        .slide-container:last-child {
          break-after: auto !important;
          page-break-after: auto !important;
        }
        .print-page-num {
          position: absolute;
          right: 42px;
          bottom: 24px;
          z-index: 40;
          font-family: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif;
          font-size: 16px;
          font-weight: 800;
          letter-spacing: 0.06em;
          font-variant-numeric: tabular-nums;
          color: #8a867d;
        }
      `;
      document.head.appendChild(style);
      return total;
    });

    // 等待固化後的 <img> 完整解碼
    await page.evaluate(async () => {
      const imgs = Array.from(document.querySelectorAll('img'));
      await Promise.all(
        imgs.map((img) =>
          img.complete
            ? img.decode?.().catch(() => {})
            : new Promise((res) => {
                img.onload = res;
                img.onerror = res;
              }),
        ),
      );
    });
    await page.waitForTimeout(120);

    await fs.mkdir(path.dirname(opts.out), { recursive: true });
    await page.pdf({
      path: opts.out,
      width: '1920px',
      height: '1080px',
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
    });

    const stat = await fs.stat(opts.out);
    const mb = (stat.size / (1024 * 1024)).toFixed(2);
    console.log(`📄 Exported print-ready PDF (${totalPages} pages, ${mb} MB): ${path.relative(ROOT, opts.out)}`);
  } finally {
    if (browser) await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error('❌ PDF export failed:', err);
  process.exit(1);
});
