import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

const MIME_BY_EXT = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
};

function renderPlanningReviewHtml(rootDir, { videoPrefix = '../videos/' } = {}) {
  const draftPath = path.join(rootDir, 'drafts', 'all-slides-review.html');
  let html = fs.readFileSync(draftPath, 'utf8');

  // 將 ../src/img/* 劇照內嵌為 Base64 Data URI，確保 /planning 單檔獨立且任何子路徑皆零破圖
  html = html.replace(/src="\.\.\/(?:src\/)?img\/([^"]+)"/g, (full, relImg) => {
    const imgPath = path.join(rootDir, 'src', 'img', relImg);
    if (!fs.existsSync(imgPath)) return full;
    const ext = path.extname(imgPath).toLowerCase();
    const mime = MIME_BY_EXT[ext] || 'application/octet-stream';
    const b64 = fs.readFileSync(imgPath).toString('base64');
    return `src="data:${mime};base64,${b64}"`;
  });

  // 對齊 GitHub Pages / dist 目錄下之影片路徑（public/videos/* 會輸出至 dist/videos/*）
  html = html.replace(/data-video="\.\.\/public\/videos\//g, `data-video="${videoPrefix}`);
  return html;
}

function planningReviewPlugin() {
  let rootDir = process.cwd();
  let outDir = 'dist';

  const attachPlanningMiddleware = (middlewares) => {
    middlewares.use((req, res, next) => {
      const cleanUrl = (req.url || '').split('?')[0].split('#')[0];
      if (cleanUrl === '/planning' || cleanUrl === '/planning/' || cleanUrl === '/planning/index.html') {
        const html = renderPlanningReviewHtml(rootDir, { videoPrefix: '/videos/' });
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(html);
        return;
      }
      if (cleanUrl === '/review' || cleanUrl === '/review/') {
        res.statusCode = 302;
        res.setHeader('Location', '/planning/');
        res.end();
        return;
      }
      next();
    });
  };

  return {
    name: 'planning-review-bundle',
    configResolved(config) {
      rootDir = config.root;
      outDir = config.build.outDir;
    },
    configureServer(server) {
      attachPlanningMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachPlanningMiddleware(server.middlewares);
    },
    closeBundle() {
      const absOut = path.resolve(rootDir, outDir);
      const planningDir = path.join(absOut, 'planning');
      fs.mkdirSync(planningDir, { recursive: true });
      const planningHtml = renderPlanningReviewHtml(rootDir, { videoPrefix: '../videos/' });
      fs.writeFileSync(path.join(planningDir, 'index.html'), planningHtml, 'utf8');

      // 額外提供 /review 短網址自動轉址至 /planning/（保留 #s= 頁碼錨點）
      const reviewDir = path.join(absOut, 'review');
      fs.mkdirSync(reviewDir, { recursive: true });
      fs.writeFileSync(
        path.join(reviewDir, 'index.html'),
        `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="UTF-8" /><title>Redirecting to /planning…</title><script>window.location.replace('../planning/' + window.location.search + window.location.hash);</script></head><body>Redirecting to <a href="../planning/">/planning/</a>…</body></html>\n`,
        'utf8',
      );
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [viteSingleFile(), planningReviewPlugin()],
  build: {
    target: 'es2020',
    assetsInlineLimit: 100000000,
    cssCodeSplit: false,
  },
});
