/**
 * 效能與渲染優化設定中心（M2 iPad / WebKit ProMotion 流暢化，同時保留 100% 隨時還原能力）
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
  // ==================== 全域白板與無縫轉場 ====================
  /**
   * 點狀網格背景改用獨立 GPU 圖層 `translate3d(x % step, y % step, 0)` 平移，
   * 避免轉場每幀修改 `.viewport` 繼承型 CSS 變數與重繪全螢幕 `radial-gradient`（100% 像素級等價）。
   */
  gpuGridTranslate: !forceRawFx && true,

  /**
   * 僅對當前頁（`.is-active`）與轉場中頁面（`.is-transitioning`）動態啟用 `will-change: transform, opacity`，
   * 避免 19 頁同時佔用 VRAM，並確保轉場縮放走 GPU 貼圖合成（100% 視覺無異）。
   */
  dynamicSlideCompositing: !forceRawFx && true,

  // ==================== Slide 11 特攝戰隊壓軸登場 ====================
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
   * 移除包覆整支戰隊與 10 條飄動圍巾的 `#squad-layer` 外層巨型 `#actorDepth` 即時高斯濾鏡，
   * 並微幅強化腳底落地影維持景深（設為 `false` 則保留原始全隊即時 `feDropShadow`）。
   */
  disableSquadLiveDropFilter: !forceRawFx && true,

  /**
   * 將緊身衣 `7x7` `#spandexMesh` 向量六角網格 `<pattern>` 轉為 4x 超取樣點陣圖磚，
   * 免除 31 個旋轉肢體每幀重鋪細微向量路徑（設為 `false` 則保留原始向量路徑 `<pattern>`）。
   */
  rasterizeSpandexPattern: !forceRawFx && true,

  /**
   * `10.73s` 爆破瞬間 `52ms` 作畫反白衝擊幀改用獨立 `mix-blend-mode: difference` 遮罩閃爍，
   * 避免對 `.viewport` 動態掛拔 CSS `filter` 拆毀重建整棵渲染樹（設為 `false` 則還原 `.viewport.sakuga-impact`）。
   */
  gpuSakugaImpact: !forceRawFx && true,

  /**
   * 火山大爆破引擎優化：
   * - 背景閒置分批預烘焙 FBM 煙霧貼圖（消除第 10→11 頁轉場首幀阻塞）
   * - 預烘焙發光漸層火花貼圖（消除每幀 240 次 `createLinearGradient` 與 480 次獨立路徑繪製）
   * - 爆破膨脹定型後將底層濃煙快取為離屏底圖，表層火光與火花維持全動態呼吸
   * （設為 `false` 則還原每幀全量即時重繪與即時建立漸層）。
   */
  cacheExplosionAndSparkSprites: !forceRawFx && true,
};

if (typeof window !== 'undefined') {
  window.__DECK_PERF__ = { forceRawFx, flags: PERF_FLAGS };
}
