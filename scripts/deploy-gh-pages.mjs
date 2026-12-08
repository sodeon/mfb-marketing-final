import { execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');

function run(cmd, cwd = ROOT) {
  execSync(cmd, { cwd, stdio: 'inherit' });
}

function capture(cmd, cwd = ROOT) {
  return execSync(cmd, { cwd, encoding: 'utf8' }).trim();
}

// 1. 檢查 GitHub remote 是否已設定
let remoteUrl = '';
try {
  remoteUrl = capture('git remote get-url origin', ROOT);
} catch {
  console.error('❌ 尚未設定 git remote origin！');
  console.error('請先執行：git remote add origin git@github.com:<你的帳號>/<repo名稱>.git');
  process.exit(1);
}

// 2. 本機重新打包單檔 HTML + videos/ 至 dist/
console.log('🔨 Building presentation locally into dist/...');
run('pnpm run build', ROOT);
fs.writeFileSync(path.join(DIST, '.nojekyll'), '', 'utf8');

// 3. 讀取本專案設定的 SSH 指令（若有）
let sshCommand = '';
try {
  sshCommand = capture('git config --local core.sshCommand', ROOT);
} catch {
  // 使用系統預設 ssh
}

// 4. 複製 dist/ 至乾淨暫存目錄並直接推送至 gh-pages 分支（免雲端重編譯）
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'nthu-m5-gh-pages-'));
try {
  fs.cpSync(DIST, tmpDir, { recursive: true });
  fs.rmSync(path.join(tmpDir, '.DS_Store'), { force: true });
  run('git init -b gh-pages', tmpDir);
  if (sshCommand) {
    run(`git config core.sshCommand "${sshCommand}"`, tmpDir);
  }
  run('git add -A', tmpDir);
  const stamp = new Date().toISOString().slice(0, 19).replace('T', ' ');
  run(`git commit -m "deploy: local build (${stamp})"`, tmpDir);
  run(`git remote add origin "${remoteUrl}"`, tmpDir);
  console.log(`\n🚀 Pushing dist/ directly to ${remoteUrl} (branch: gh-pages)...`);
  run('git push --force origin gh-pages', tmpDir);
  console.log('\n✅ Deployed dist/ directly to gh-pages! Zero cloud recompile needed.');
  console.log('   ▶ 正式互動簡報：https://sodeon.github.io/mfb-marketing-final/');
  console.log('   ✎ 規劃審閱版本：https://sodeon.github.io/mfb-marketing-final/planning');
  console.log('   📄 列印版 PDF：https://sodeon.github.io/mfb-marketing-final/marketing-final-slides.pdf');
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
