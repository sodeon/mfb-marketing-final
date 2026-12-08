/**
 * 簡報演講節奏與停頓設定檔（想手動減少或增加「按往下」的次數，只要改這裡！）
 *
 * 欄位說明：
 * - stops：這頁需要講者「手動停住／按一下」的步驟標籤清單。
 *   - 含有 'step-video' 時，到達該頁最後一步就會從右側實景劇照框無縫放大展開播放廣告影片；
 *     再按一次右鍵（→ / PageDown）就會立刻離開影片並全幅平移進入下一頁！
 * - autoPlayFrom：進入該頁時要從哪個初始狀態自動連播到 stops[0]（設為 null 則停在 stops[0] 等手動按）。
 * - autoPlayDuration：自動連播動畫的總秒數（秒）。
 */
export const SLIDE_PACING = {
  // ==================== 上半場：武怡君（Slide 01 – 06） ====================
  'slide-01': {
    // 封面保留停在標題頁，按 1 下沿 2020 → 2024 → 2026 時間軸展開三張案例卡
    autoPlayFrom: null,
    stops: ['step-0', 'step-1'],
  },
  'slide-02': {
    // 移入畫面後自動連貫演完 1.0 → 5.0 與核心公式（頁內 0 額外點擊）
    autoPlayFrom: 'step-0',
    stops: ['step-2'],
    autoPlayDuration: 1.55,
  },
  'slide-03': {
    // 進頁自動展開「記憶助理」→ 按 1 下揭曉「1,040 萬 → $0」→ 再按 1 下展開放映 Loretta 影片 → 再按 1 下跳離影片進第 4 頁
    autoPlayFrom: 'step-0',
    stops: ['step-1', 'step-2', 'step-video'],
    autoPlayDuration: 0.65,
  },
  'slide-04': {
    // 進頁自動演完「空間共創夥伴」＋「A 級第 1 / 3.3 星」→ 按 1 下展開放映 New Home 影片 → 再按 1 下跳離影片進第 5 頁
    autoPlayFrom: 'step-0',
    stops: ['step-2', 'step-video'],
    autoPlayDuration: 1.25,
  },
  'slide-05': {
    // 進頁自動演完事件摘要與三道界線檢核 → 按 1 下展開放映 Dear Sydney 影片 → 再按 1 下跳離影片進第 6 頁
    autoPlayFrom: 'step-0',
    stops: ['step-2', 'step-video'],
    autoPlayDuration: 1.35,
  },
  'slide-06': {
    // 離開第 5 頁影片滑入後，自動一氣呵成畫完 2×2 座標軸、原點雙向標示與 2020→2024→2026 演進（頁內 0 額外點擊）
    autoPlayFrom: 'step-0',
    stops: ['step-2'],
    autoPlayDuration: 1.65,
  },

  // ==================== 下半場：郭彥鼎（Slide 07 – 10） ====================
  'slide-07': {
    // 接棒頁：自動依序彈出左卡 ADPLAN → 右卡 System1 → 底部互補黑條（頁內 0 額外點擊，40 秒一口氣講完）
    autoPlayFrom: 'step-0',
    stops: ['step-1'],
    autoPlayDuration: 1.2,
  },
  'slide-08': {
    // 進頁先在畫面中央浮現 Kellogg ADPLAN → 按 1 下上移並展開 System1 柱狀圖與底部 Google 綠燈盲點推論
    autoPlayFrom: 'step-0',
    stops: ['step-1', 'step-2'],
    autoPlayDuration: 0.55,
  },
  'slide-09': {
    // 進頁先置中浮現前四列（表頭＋支出＋策略合併格＋載體合併格）→ 按 1 下上移並展開後三列（損益兩平＋財務結果＋判定）
    autoPlayFrom: 'step-0',
    stops: ['step-1', 'step-2'],
    autoPlayDuration: 0.55,
  },
  'slide-10': {
    // 全場收尾頁：自動依序升起 01 × 02 × 03 三張總結卡與底部碳黑「未來自問」框（頁內 0 額外點擊）
    autoPlayFrom: 'step-0',
    stops: ['step-2'],
    autoPlayDuration: 1.45,
  },
  'slide-11': {
    // 第 10 頁按一下直接無縫衝入特攝戰隊（無感謝聆聽假收尾），1:1 線性連播變身徽章 → 五人登場 → 五分割 → 火山爆破定格
    autoPlayFrom: 'step-0',
    stops: ['step-1'],
    autoPlayDuration: 13.8,
    autoPlayEase: 'none',
  },

  // ==================== 延伸參考資料（課後深度閱讀與問答備詢版：Slide 12 – 19，進頁完整呈現 0 額外點擊） ====================
  'slide-12': { autoPlayFrom: 'step-0', stops: ['step-1'], autoPlayDuration: 0.42 },
  'slide-13': { autoPlayFrom: 'step-0', stops: ['step-1'], autoPlayDuration: 0.42 },
  'slide-14': { autoPlayFrom: 'step-0', stops: ['step-1'], autoPlayDuration: 0.42 },
  'slide-15': { autoPlayFrom: 'step-0', stops: ['step-1'], autoPlayDuration: 0.42 },
  'slide-16': { autoPlayFrom: 'step-0', stops: ['step-1'], autoPlayDuration: 0.42 },
  'slide-17': { autoPlayFrom: 'step-0', stops: ['step-1'], autoPlayDuration: 0.42 },
  'slide-18': { autoPlayFrom: 'step-0', stops: ['step-1'], autoPlayDuration: 0.42 },
  'slide-19': { autoPlayFrom: 'step-0', stops: ['step-1'], autoPlayDuration: 0.42 },
};
