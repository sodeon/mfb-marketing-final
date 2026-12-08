# AGENTS.md - 互動式向量簡報開發規範

## 1. 專案目標與架構
本專案旨在製作**高度互動、電影級運鏡的網頁簡報**（非傳統靜態 PPT），技術棧為 **Vite + Vanilla JS + SVG + GSAP 3**，將 `script.md` 的口說講稿轉換為可離線執行的單檔互動簡報。

- **知識來源**：連結 Gemini Notebook **`清大 - 金融行銷報告`**（`notebooks/51426656-297c-46ad-ac14-7e46d995efda`），詳見 `GEMINI.md`。
- `script.md`：唯一內容來源（Single Source of Truth），由講者撰寫口說稿與停頓分鏡。
- `index.html` & `src/styles.css`：鎖定 `1920x1080` 畫布容器、點狀底紋與全域字體規範。
- `src/main.js` & `src/speakerNotes.js`：畫布等比縮放引擎、投影片切換、簡報筆按鍵監聽、同步講者備忘錄視窗（`N` 鍵）與 `window.__DECK__` 控制介面。
- `src/components.js`：共用 SVG 元件工廠函式（火柴人、自動測寬膠囊標籤、`lucide` 向量圖示、`roughjs` 手繪框與標記、互動向量折線圖、箭頭、畫線初始化）。
- `src/slides/index.js`：投影片註冊表。
- `src/slides/slideXX.js`：各頁獨立動畫與互動模組。**禁止將多頁內容寫在單一檔案中**，避免上下文膨脹與改 A 壞 B。
- `qa/snapshot.js`：Playwright 自動視覺 QA 腳本（輸出 `1280x720` JPEG 供多模態模型檢視）。

---

## 2. 視覺規範（極簡向量畫風）
- **背景**：米白色 `#F8F7F4`，搭配 CSS `radial-gradient` 繪製點狀網格（點色 `#D4D0C8`、半徑 `1.5px`、間距 `28px`）。
- **核心色票**（集中定義於 `src/styles.css` 與 `src/components.js` 的 `THEME`，禁止任意硬編碼散落各頁）：
  - 背景紙色：`#F8F7F4`
  - 點狀底紋：`#D4D0C8`
  - 主線條 / 文字：`#1A1A1A`
  - 強調紅（重點標籤 / 警告 / 關鍵差異）：`#E53935`
  - 輔助灰（次要線條 / 註解）：`#757575`
  - 純白（深色膠囊標籤內文字）：`#FFFFFF`
  - 選用輔助強調色（僅用於多組比較或金融數據圖表）：科技藍 `#1E64D8`、正向綠 `#1B8A5A`
- **線條與幾何**：
  - 所有 SVG 路徑統一 `stroke-width="3.5"`、`stroke-linecap="round"`、`stroke-linejoin="round"`。
  - 強調標籤使用圓角膠囊（CSS 用 `border-radius: 999px`；SVG `<rect>` 必須設 `rx = height / 2, ry = height / 2`，禁止設 `rx="999"` 否則會變成尖端橢圓），紅底白字（`#E53935`）或黑底白字（`#1A1A1A`）。
- **向量圖示與手繪質感**：
  - 複雜概念圖示優先從 `lucide` 按需匯入並透過 `createIcon()` 渲染（自動維持 `3.5px` 視覺線寬且支援 Tree-Shaking），減少 AI 手刻複雜 `<path>` 失真。
  - 若需手繪草圖強調框或圈選線，透過 `createRoughBox()` / `createRoughHighlight()`（底層為 `roughjs`）並**務必固定 `seed`**，避免重新整理或 QA 截圖時抖動不一致。
  - 互動數據圖表優先使用 `createInteractiveLineChart()`，搭配 `.interactive-layer` 的滑桿或切換鈕達成現場互動試算／時序探索。
- **字體**：
  - 使用系統本地無襯線字體：**禁止引入 Google Fonts 等外部 CDN，且禁止將中文字體檔打包進單檔 HTML**（避免檔案暴增至 20MB+ 導致開啟卡頓）。
  - `font-family: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif;`

---

## 3. 畫布鎖定與排版鐵律（嚴禁 RWD）
- **嚴禁使用 Media Queries 或百分比流式排版**，確保任何投影機解析度座標零誤差。
- 主容器 `.stage` 尺寸絕對鎖死為 `width: 1920px; height: 1080px;`。
- 視窗縮放由 `src/main.js` 監聽 `resize` 事件，計算 `scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080)` 並套用 CSS `transform: scale(...)` 置中顯示。
- 所有投影片主 SVG 強制設定 `viewBox="0 0 1920 1080"`。
- 每個獨立視覺物件必須包裹在語意化 `<g id="semantic-name">` 內，位移、縮放與透明度統一操作 `<g>`。
- **安全邊界**：所有文字與核心圖形必須留在 `x: 120~1800`、`y: 100~980` 內，避免投影機邊緣裁切（左下/右下微調頁碼 HUD 除外）。
- **繁體中文膠囊框防爆框鐵律**：
  - **禁止手猜中文字串像素寬度**。建立膠囊標籤或文字框時，必須使用 `src/components.js` 的 `createPillTag()`：先將 `<text>` 掛載至 DOM，再用 `textEl.getBBox().width + 48` 動態反推外層 `<rect>` 寬度，100% 根治文字爆框。
- **隱藏非當前投影片鐵律**：
  - 非當前投影片必須使用 `visibility: hidden; pointer-events: none; opacity: 0;`。
  - **嚴禁對投影片容器使用 `display: none`**，否則瀏覽器無法計算幾何資訊，會導致 `path.getTotalLength()` 與 `text.getBBox()` 回傳 `0` 或報錯。

---

## 4. GSAP 3 動畫、導航與互動防呆規則
- **單一時間軸原則**：每頁只能建立一個 `const tl = gsap.timeline({ paused: true })`。**嚴禁**在按鍵事件中直接呼叫零散的 `gsap.to()`，否則按上一步倒退時畫面狀態必然錯亂。
- **狀態標籤（Labels）**：先於建立 timeline 前用 `gsap.set(...)` 設定好 `step-0` 初始隱藏／位移狀態，再於 `tl.addLabel("step-0", 0)` 後依序串接各段動畫與 `.addLabel("step-1")`、...（避免在 paused timeline 的 `t=0` 放 `tl.set()` 導致初始畫面未套用）。
- **雙向導航與連點防呆**：
  - 前進與後退統一先執行 `gsap.killTweensOf(tl)`，再呼叫 `tl.tweenTo(targetLabel, { duration: 0.6, ease: "power2.inOut" })`，防止講者快速連按簡報筆造成動畫互相干擾。
- **禁止付費插件**：
  - **嚴禁**引入 `DrawSVGPlugin`、`MorphSVGPlugin` 等 Club GSAP 付費插件，亦禁止使用外部 CDN。
  - 線條「畫出來」的效果，必須在初始化時呼叫 `prepareDrawPath(path)`（內部讀取 `const len = path.getTotalLength()`，設定 `strokeDasharray: len, strokeDashoffset: len`），再透過 GSAP 將 `strokeDashoffset` 動畫歸零。
  - 允許使用免費內建插件 `Flip`（`import { Flip } from "gsap/Flip"`）。
- **按鍵綁定（相容實體簡報筆與鍵盤）**：
  - 下一步：`ArrowRight`、`Space`、`PageDown`
  - 上一步：`ArrowLeft`、`PageUp`
  - 輔助鍵：`N` 開啟同步講者備忘錄視窗（含口說稿、下一步預覽、演講計時器與遠端翻頁）、`H` 切換右下角進度提示 HUD、`F` 切換全螢幕、`R` 重置目前頁互動狀態。
- **互動元件層（Interactive Controls）**：
  - 若投影片包含滑桿、切換按鈕、即時參數試算表或點擊展開卡片，必須放在該頁專屬的 `.interactive-layer`（以絕對像素定位於 `1920x1080` 座標系內），並在互動控制元素加上 `data-interactive="true"`（或在點擊/輸入事件中阻止冒泡），避免操作互動元件時誤觸發 `Space`/點擊翻頁。

---

## 4.5 效能與 60fps 硬體加速鐵律（跨平板／整合顯卡筆電必守）
- **事前評估與主動告知（Zero Silent Trade-off）**：
  - 效能是架構設計的一等公民。任何可能顯著增加 GPU 像素填充率（Fill-rate，例如擴大畫布尺寸或出血範圍）、VRAM 圖層數、常駐 DOM／影音緩衝，或涉及視覺品質與效能取捨的修改，**實作前必須先量化評估並主動向使用者說明 Trade-off**，嚴禁先埋入效能債等手動測試才發現。
- **純 GPU 合成動畫原則（Transform & Opacity Only）**：
  - 跨頁轉場與高頻動畫僅允許驅動 `transform`（`translate3d` / `scale` / `rotate`）與 `opacity`，並嚴格讀寫分離（先一次讀完 `getBoundingClientRect` / `getComputedStyle`，再批次寫入 DOM，防止首幀 Forced Reflow）。
  - **嚴禁**在轉場 `onUpdate` 每幀修改根容器（如 `.viewport`）的繼承型 CSS Custom Properties 或 `background-position` 重繪全螢幕漸層；點狀網格無限平移必須透過獨立背景圖層以 `translate3d(x % step, y % step, 0)` 實作。
- **禁止動態即時 SVG 濾鏡與每幀路徑字串重解析**：
  - **嚴禁**在任何會位移、旋轉、縮放或內部節點變動的 SVG 元素／群組上掛載即時 `<filter>`（如 `feDropShadow`、`feGaussianBlur`），亦**嚴禁**於動畫期間對 `.viewport` 動態掛拔 CSS `filter`（會導致 WebKit / Blink 銷毀重建整棵 RenderSurface 造成大卡頓）。立體陰影與細微網紋必須於背景閒置時**離屏預烘焙（Offscreen Pre-baking）**為點陣貼圖或改用無濾鏡向量偏移底影。
  - **嚴禁**在 60fps 迴圈內反覆呼叫 `setAttribute('d', ...)` 改寫路徑字串，或將數百個高頻運動節點塞在同一張巨型共享 `<svg>` 內迫使整張向量重光柵化；大範圍飛行動態角色與多分割特寫應拆分為緊湊的獨立 HTML GPU 合成層（`will-change: transform, opacity`）。
- **Canvas 2D 零 GC、硬體加法混合與按需長寬比出血**：
  - **嚴禁**在每幀繪圖迴圈內呼叫 `createLinearGradient` / `createRadialGradient`（必須預烘焙為離屏 Sprite），亦**嚴禁**在動畫播放中途同步執行耗時貼圖烘焙（必須於前頁閒置時透過 `requestIdleCallback` 微切片預先完成）。
  - 避免在大型 Canvas 2D 疊加非硬體固定管線的 `'screen'` 混合模式（觸發 Framebuffer Readback），高光特效優先使用硬體原生加法混合 `'lighter'`，並將靜態背景煙霧底圖與輕量動態粒子拆為上下雙層畫布。
  - 非 16:9 出血畫布必須**依視窗實際長寬比動態計算所需最小出血**，禁止在 16:9 螢幕無條件建立超大螢幕外畫布浪費像素頻寬。
- **非當前頁渲染隔離與影音延遲預載**：
  - 非當前且非轉場中的隱藏投影片（維持 `visibility: hidden`，禁設 `display: none`）必須套用 `contain: layout style paint` 隔離渲染樹，且僅對 `.is-active` 與 `.is-transitioning` 動態掛載 `will-change`（防止撐爆平板 VRAM）。
  - 所有 `<video>` 預設必須設為 `preload="none"`，僅在進入該頁或前一頁時才背景預熱 `metadata`。

---

## 5. 內容到程式的標準工作流（5 階段）
1. **研究與講稿（`script.md`）**：從 Gemini Notebook `清大 - 金融行銷報告` 萃取論點與案例，撰寫口說講稿並標註每頁的 `Step 0 / Step 1 / ...` 畫面分鏡。
2. **審核分鏡**：先確認文字分鏡與視覺隱喻邏輯，再開始寫投影片程式碼。
3. **模組化實作**：於 `src/slides/slideXX.js` 實作該頁 SVG 與單一 GSAP Timeline，並在 `src/slides/index.js` 註冊。
4. **視覺與動態效能自動 QA 迴圈（必跑）**：
   - 執行 `pnpm run qa`（或針對單頁 `node qa/snapshot.js --slide 1`）產生 `1280x720` JPEG（品質 80%）截圖於 `qa/screenshots/`，並自動掃描靜態渲染反模式（殘留即時 SVG `<filter>`、未隔離隱藏頁、過早解碼 `<video>`）。
   - 若修改涉及跨頁轉場、Canvas 特效或複雜多物件動畫，**必須執行 `pnpm run qa:perf`**（啟動 4x CPU 限流 ＋ `3840x2160` 緩衝區動態幀率守門測試），確認無掉幀與單幀峰值超標。
   - **逐張檢視截圖**，確認無以下缺陷才算完成：
     - 繁體中文字串超出膠囊框或方框。
     - 不同 `<g>` 物件發生非預期重疊或遮擋。
     - 物件超出安全邊界（`x: 120~1800`、`y: 100~980`）。
     - 按上一步倒退時，線條繪製（`stroke-dashoffset`）與位移能完整還原。
5. **離線單檔打包與列印版 PDF 交付**：
   - 執行 `pnpm run build`，透過 `vite-plugin-singlefile` 輸出完全離線可執行的單檔 `dist/index.html`，並自動執行 `scripts/export-pdf.mjs` 產生全 19 頁列印用向量 PDF（`dist/marketing-final-slides.pdf`，可透過 `pnpm run pdf` 單獨重產，並隨 `pnpm run deploy` 同步發布至線上供列印下載）。
   - 正式演講時建議使用瀏覽器**無痕視窗**開啟 `dist/index.html` 並全螢幕（`F11` / `Cmd+Ctrl+F`），避免 Vimium 等快捷鍵外掛攔截方向鍵或空白鍵。

---

## 6. 投影片模組介面契約（`src/slides/slideXX.js`）
每個投影片模組必須 `export default` 一個物件（或工廠函式回傳以下結構）：
```js
export default {
  id: 'slide-01',
  title: '簡報標題',
  /** 選用：各 step 對應的口說備忘錄（按下 N 鍵於講者視窗即時同步顯示） */
  notes: {
    'step-0': '開場口說稿...',
    'step-1': '重點轉折口說稿...',
  },
  /**
   * 掛載投影片 DOM（SVG 與選用互動層）並回傳單一 paused GSAP timeline。
   * 注意：呼叫 mount 時容器處於 visibility: hidden（非 display: none），
   * 因此可安全呼叫 getBBox() 與 getTotalLength()。
   * @param {HTMLElement} container - 鎖定 1920x1080 的投影片容器
   * @returns {{ timeline: gsap.core.Timeline, labels: string[], reset?: () => void }}
   */
  mount(container) {
    // ...
  },
};
```
