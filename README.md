# 清大 - 金融行銷報告｜AI 輔助互動式向量簡報

本專案以 **程式碼驅動視覺** 的方式打造**高度互動、電影級運鏡的網頁簡報**（取代傳統靜態 PPT），核心架構為 **Vite + Vanilla JS + SVG + GSAP 3**，並串接 Gemini Notebook 作為知識來源，最終可一鍵打包為**單一離線可執行的 HTML 檔**上台播放。

---

## 線上瀏覽網址（GitHub Pages）

- **正式互動簡報（主舞台 19 頁）**：https://sodeon.github.io/mfb-marketing-final/
- **規劃審閱與意見回饋版（`all-slides-review`）**：https://sodeon.github.io/mfb-marketing-final/planning
  - 亦支援指定頁碼直達連結，例如跳至第 13 頁：https://sodeon.github.io/mfb-marketing-final/planning#s=13
  - **雙向快速切換**：
    - 在正式簡報按 `Tab` 開啟全頁縮圖總覽，點右上角 **`✎ 規劃審閱版 (/planning) ↗`** 即可直達當前頁碼的審閱版。
    - 在 `/planning` 審閱版點頂部工具列 **`▶ 互動簡報版 ↗`** 即可切回正式簡報對應頁碼。

---

## 核心特色

- **1920×1080 絕對鎖定畫布（零跑版）**：禁止 RWD 流式排版，由 `src/main.js` 依視窗大小等比例 `transform: scale()` 置中縮放，確保任何投影機比例與座標完全一致。
- **極簡向量視覺系統**：米白點狀底紋（`#F8F7F4` / `#D4D0C8`）、統一 `3.5px` 圓角線條、自動依 `getBBox()` 測寬的防爆框繁體中文膠囊標籤、火柴人與原生 `stroke-dashoffset` 畫線動畫。
- **單一 GSAP Timeline 雙向防呆**：每頁皆由單一 paused `gsap.timeline` 與 `step-*` 標籤驅動，搭配 `gsap.killTweensOf(tl)` 防止簡報筆連點衝突，前進與後退狀態 100% 精準還原。
- **豐富互動元件庫（`src/components.js`）**：
  - `lucide` 向量圖示（按需匯入 Tree-Shaking、自動對齊 `3.5px` 視覺線寬）
  - `roughjs` 手繪強調框與重點標記（固定 `seed` 確保每次渲染一致）
  - 互動式向量折線圖（事件紅線標記、點擊節點、可與現場時間軸滑桿雙向聯動）
- **離線同步講者備忘錄（`N` 鍵）**：開啟獨立講者視窗（連 `file://dist/index.html` 單檔模式亦可用），同步顯示當前 Step 講稿、下一步預覽、演講計時器與遠端翻頁控制。
- **Playwright 自動視覺 QA 迴圈**：自動遍歷每頁每個 `step-*`，檢查膠囊文字爆框與安全邊界，並輸出 `1280×720` JPEG 截圖供多模態模型審查。
- **完全離線單檔交付**：透過 `vite-plugin-singlefile` 將 HTML / CSS / JS / SVG 全部內嵌成單一 `dist/index.html`（目前含 2 頁互動範例僅約 `129 KB`）。

---

## 技術棧與環境需求

- **執行環境**：Node.js v20+（本機已安裝 `v26.14.0`）、pnpm（`12.26.0`）
- **建置與打包**：`vite`、`vite-plugin-singlefile`
- **動畫與視覺**：`gsap`（3.12+，含免費 `Flip` 插件，禁止使用付費插件）、`lucide`、`roughjs`
- **視覺自動 QA**：`playwright`（Chromium）
- **知識庫串接（MCP）**：
  - 官方 `gemini-notebook` MCP（`https://notebook.googleapis.com/mcp`，已透過 Google Cloud OAuth 驗證）
  - 社群 `notebooklm-mcp-cli`（`uv` 安裝，提供 `nlm` CLI 與 `notebooklm-mcp` MCP server）

---

## 專案目錄結構

```text
marketing-final/
├── README.md               # 本專案說明文件
├── AGENTS.md               # AI 開發規範（視覺設計、畫布鐵律、GSAP 規則、QA 流程）
├── GEMINI.md               # 連結 Gemini Notebook「清大 - 金融行銷報告」之專案設定
├── script.md               # 口說講稿與分鏡（Single Source of Truth）
├── index.html              # 1920×1080 舞台容器進入點
├── package.json            # 專案套件與指令腳本
├── pnpm-workspace.yaml     # pnpm 建置腳本白名單（esbuild）
├── vite.config.js          # Vite 單檔打包與 /planning 審閱頁整合設定
├── docs/                   # 投影片文字架構與內容定稿文件
├── drafts/                 # 19 頁規劃審閱頁（all-slides-review.html）與特攝戰隊獨立草稿
├── public/videos/          # 網頁執行期靜態播放之廣告影片檔（輸出至 dist/videos/）
├── scripts/                # 本機一鍵部署 GitHub Pages 腳本（deploy-gh-pages.mjs）
├── src/
│   ├── main.js             # 等比縮放引擎、簡報筆按鍵監聽、Tab 總覽、window.__DECK__ API
│   ├── pacing.js           # 各頁自動連播與手動停頓節奏設定
│   ├── speakerNotes.js     # 同步講者備忘錄視窗控制器（計時器 + 講稿 + 遙控翻頁）
│   ├── styles.css          # 全域色票、點狀底紋、visibility 隱藏規則與閱讀版排版樣式
│   ├── components.js       # 共用 SVG 工廠（動態測寬膠囊、Lucide、Rough.js、劇院影片層）
│   ├── img/                # 案例劇照與戰隊角色原始圖片素材
│   ├── videos/             # 原始未改名廣告影片素材備份
│   └── slides/
│       ├── index.js        # 19 頁投影片註冊表（01–11 主簡報 + 12–19 附錄）
│       └── slide01..19.js  # 各頁獨立 SVG 模組與 GSAP Timeline
└── qa/
    ├── snapshot.js         # Playwright 自動截圖與幾何 QA 腳本
    └── screenshots/        # QA 輸出之 1280×720 JPEG 截圖（已列入 .gitignore）
```

---

## 快速開始與常用指令

```bash
# 1. 安裝依賴（首次於新環境時執行）
pnpm install
pnpm exec playwright install chromium

# 2. 啟動本地開發伺服器（即時熱更新 HMR）
pnpm run dev

# 3. 執行自動視覺 QA（輸出 1280×720 JPEG 至 qa/screenshots/ 並檢查幾何邊界）
pnpm run qa
# 或僅檢查指定頁數（例如第 2 頁）
node qa/snapshot.js --slide 2

# 4. 打包為完全離線的單一 HTML 檔（輸出 dist/index.html 與 dist/planning/index.html）
pnpm run build

# 5. 本機預覽打包後的成品（含 /planning 路由）
pnpm run preview

# 6. 一鍵部署 dist/ 至 GitHub Pages (gh-pages 分支)
pnpm run deploy
```

> **上台播放建議**：直接以 Chrome / Edge / Firefox 的**無痕視窗**開啟 `dist/index.html` 並全螢幕（`F` 鍵或 `F11` / `Cmd+Ctrl+F`），避免 Vimium 等瀏覽器快捷鍵外掛攔截方向鍵或空白鍵。

---

## 快捷鍵與簡報筆操作

| 按鍵 | 功能 |
| :--- | :--- |
| `ArrowRight` / `Space` / `PageDown` | 下一步（動畫進下一個 `step-*` 或切換至下一頁） |
| `ArrowLeft` / `PageUp` | 上一步（精準倒退至上一個 `step-*` 或返回上一頁） |
| `Home` / `End` | 跳至簡報最開頭 / 最結尾 |
| `N` | 開啟或聚焦**同步講者備忘錄視窗**（支援於備忘錄視窗內直接用簡報筆翻頁） |
| `H` | 顯示 / 隱藏右下角頁碼與 Step 提示 HUD |
| `F` | 切換全螢幕模式 |
| `R` | 重置當前投影片的互動控制狀態 |

*(操作頁面內的按鈕、滑桿等 `data-interactive="true"` 互動元件時，會自動避免誤觸發翻頁。)*

---

## AI 協作與 Gemini Notebook 工作流

本專案已連結 Gemini Notebook **`清大 - 金融行銷報告`**（`notebooks/51426656-297c-46ad-ac14-7e46d995efda`），詳細設定見 [GEMINI.md](./GEMINI.md)，開發鐵律見 [AGENTS.md](./AGENTS.md)。

### Notebook 知識庫授權提醒
- **官方 `gemini-notebook` MCP**：已完成 OAuth 驗證，可用於管理筆記本與來源清單。
- **社群 `notebooklm-mcp-cli`**：已安裝於本機並註冊至 Antigravity MCP；首次使用讀取／問答功能前，於終端機執行一次：
  ```bash
  nlm login
  ```

### 標準 5 階段製作流程
1. **萃取與撰稿**：從筆記本來源整理論點與數據，將口說稿與 `Step` 分鏡寫入 `script.md`。
2. **確認分鏡**：先對齊每頁視覺隱喻與互動設計，再生成程式碼。
3. **模組化開發**：每頁獨立實作於 `src/slides/slideXX.js`（含 `notes` 講稿），並於 `src/slides/index.js` 註冊。
4. **視覺自動 QA**：執行 `pnpm run qa` 並實際檢視 `qa/screenshots/*.jpg`，確認繁體中文無爆框、無重疊、未超出安全邊界（`x: 120~1800`、`y: 100~980`）。
5. **離線打包交付**：執行 `pnpm run build` 產生最終 `dist/index.html` 並以 Git 記錄版本。

---

## 目前進度

- [x] Git 版本控制初始化與敏感檔案隔離（`.gitignore`）
- [x] 連結 Gemini Notebook `清大 - 金融行銷報告`（官方 MCP + 安裝 `notebooklm-mcp-cli`）
- [x] 建立 `AGENTS.md` 開發規範與 `1920×1080` 互動簡報引擎
- [x] 整合 `lucide`、`roughjs`、互動折線圖元件與同步講者備忘錄視窗
- [x] 完成 `slide01.js` / `slide02.js` 模板驗證、單檔打包與 Playwright 視覺 QA 閉環
- [ ] 依據筆記本內容撰寫正式 `script.md` 講稿與分鏡
- [ ] 逐頁實作清大金融行銷報告正式互動投影片並通過視覺 QA
