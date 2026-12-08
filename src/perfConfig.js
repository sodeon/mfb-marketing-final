/**
 * 效能與渲染優化設定中心（M2 iPad / Windows 整合顯卡筆電 / 4K 投影機 60fps 滿幀架構，保留 100% 隨時還原能力）
 *
 * 使用與還原方式：
 * 1. 程式碼單項還原：將下方任一開關由 `true` 改為 `false`，即可單獨還原該項原始渲染行為
 *    （原始 `src/slides/sentaiStageSvg.js` 向量資產 100% 原封不動保留，無破壞性修改）。
 * 2. 線上即時 A/B 對照：於網址加上 `?rawfx=1`（例如 `.../#s=11` vs `.../?rawfx=1#s=11`），
 *    即可在不改程式碼的情況下強制關閉所有渲染替換，1:1 對照最原始 SVG 濾鏡與逐幀重繪模式。
 */
const searchParams =
  typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
const forceRawFx = searchParams?.get('rawfx') === '1';

export const PERF_FLAGS = {
  // ==================== 全域白板、轉場與休眠隔離 ====================
  /**
   * 點狀網格背景改用獨立 GPU 圖層 `translate3d(x % step, y % step, 0)` 平移，
   * 避免轉場每幀修改 `.viewport` 繼承型 CSS 變數與重繪全螢幕 `radial-gradient`（100% 像素級等價）。
   */
  gpuGridTranslate: !forceRawFx && true,

  /**
   * 僅對當前頁（`.is-active`）與轉場中頁面（`.is-transitioning`）動態啟用 `will-change: transform, opacity`，
   * 並對其餘 17 頁隱藏投影片套用 CSS `contain: layout style paint` 渲染隔離（保留 `getBBox()` 精準度）。
   */
  dynamicSlideCompositing: !forceRawFx && true,

  /**
   * 4 支高畫質 MP4 廣告影片初始設為 `preload="none"`，僅在進入該頁或前一頁時才背景預熱 `metadata`，
   * 避免首頁載入時一次啟動 4 組硬體影音解碼緩衝區搶佔記憶體頻寬。
   */
  lazyVideoPreload: !forceRawFx && true,

  // ==================== Slide 11 特攝戰隊壓軸登場（Phase 1 + Phase 2 極限 60fps） ====================
  /**
   * 將 10 張隊員大頭照的 `#photoHeadShadow` 高斯陰影於背景閒置時一次性烘焙進圖片本身，
   * 烘焙完成後移除即時 SVG `<filter>`（外觀 100% 相同；設為 `false` 則保留原始即時 `feDropShadow`）。
   */
  bakePhotoHeadShadows: !forceRawFx && true,

  /**
   * 將 20 處肩甲／胸甲／腰帶的 `#armorPlateDrop` 濾鏡轉為同輪廓偏移向量立體底影，
   * 消除 75 個關節旋轉時的即時高斯模糊重算（設為 `false` 則保留原始即時 `feDropShadow`）。
   */
  vectorizeArmorShadows: !forceRawFx && true,

  /**
   * 移除 `#squad-layer` 外層巨型 `#actorDepth` 即時高斯濾鏡，並微幅強化腳底落地影維持景深。
   */
  disableSquadLiveDropFilter: !forceRawFx && true,

  /**
   * 將緊身衣 `7x7` `#spandexMesh` 向量六角網格 `<pattern>` 轉為 4x 超取樣點陣圖磚。
   */
  rasterizeSpandexPattern: !forceRawFx && true,

  /**
   * `10.73s` 爆破瞬間 `52ms` 作畫反白衝擊幀改用獨立 `mix-blend-mode: difference` 遮罩閃爍，
   * 避免對 `.viewport` 動態掛拔 CSS `filter` 拆毀重建整棵渲染樹。
   */
  gpuSakugaImpact: !forceRawFx && true,

  /**
   * 【Phase 2】將五位戰隊隊員各自獨立為緊湊 `520x580` HTML GPU 合成層（飛行期間 0 次 SVG 重光柵化，
   * 落地關節變形範圍縮小 32 倍），並將 `shock()` 鏡頭震動與爆破縮放移至外層 HTML GPU 容器、
   * 圍巾飄動改用純 `transform` 擺動（廢除每幀 10 次 `setAttribute('d', ...)` 路徑字串重解析）。
   */
  gpuHeroAndCameraLayers: !forceRawFx && true,

  /**
   * 【Phase 2】將 `9.87s` 五分割斜切特寫（`#five-split-screen`）提升為 5 片預光柵化獨立 HTML GPU 圖層，
   * 高速滑入時 100% 交由 GPU 合成器執行 `translate3d`，消除每幀大範圍多邊形遮罩裁切重算。
   */
  gpuFiveSplitLayers: !forceRawFx && true,

  /**
   * 【Phase 2】雙層分離爆破畫布 ＋ 前頁閒置全預烘焙 ＋ 硬體 `'lighter'` 加法混合 ＋ 按需長寬比出血 ＋ FPS 自適應守門員：
   * - 於第 1–10 頁背景閒置時分片預先畫好整張 257 層 FBM 火山濃煙底圖（消滅爆破半途 `216ms` 同步烘焙斷崖）
   * - 底層濃煙畫布以純 GPU `scale` 炸開後靜止零重繪（0% GPU 寫入），上層輕量畫布僅繪製 `'lighter'` 核心火光與預烘焙漸層火星
   * - 依實際螢幕長寬比動態裁切出血（16:9 螢幕立省 63% 畫布像素，3:2 平板省 55% 像素且無黑邊切線）
   * - 連續掉幀時自動無縫調降動態火星層內部倍率以硬鎖 60fps（底層濃煙維持全高畫質）。
   */
  cacheExplosionAndSparkSprites: !forceRawFx && true,
};

if (typeof window !== 'undefined') {
  window.__DECK_PERF__ = { forceRawFx, flags: PERF_FLAGS };
}
