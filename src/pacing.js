/**
 * 簡報演講節奏與停頓設定檔（想手動減少或增加「按往下」的次數，只要改這裡！）
 *
 * 欄位說明：
 * - stops：這頁需要講者「手動停住／按一下」的步驟標籤清單。
 *   - 只有 1 個項目（例如 ['step-2']）：進頁會自動播完動畫，頁內「0 次額外點擊」，再按一下直接無縫進下一頁！
 *   - 有 2 個項目（例如 ['step-0', 'step-1']）：進頁先停在 step-0，等你按 1 下才展開 step-1。
 * - autoPlayFrom：進入該頁時要從哪個初始狀態自動連播到 stops[0]（設為 null 則停在 stops[0] 等手動按）。
 * - autoPlayDuration：自動連播動畫的總秒數（秒）。
 */
export const SLIDE_PACING = {
  'slide-01': {
    // 封面保留停在標題頁，按 1 下再沿著 2020 → 2024 → 2026 時間軸展開三張案例卡
    autoPlayFrom: null,
    stops: ['step-0', 'step-1'],
  },
  'slide-02': {
    // 移入畫面後自動連貫演完 1.0 → 5.0 與核心公式 → 頁內 0 次額外點擊
    autoPlayFrom: 'step-0',
    stops: ['step-2'],
    autoPlayDuration: 1.55,
  },
  'slide-03': {
    // 移入畫面後自動展開「AI ＝ 記憶助理」，只停下來等你按 1 下揭曉「1,040 萬 → $0」反差
    autoPlayFrom: 'step-0',
    stops: ['step-1', 'step-2'],
    autoPlayDuration: 0.65,
  },
};
