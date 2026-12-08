import { mountReadingSlide } from './readingSlideFrame.js';

export default {
  id: 'slide-16',
  title: '延伸 Part II-1：2020《Loretta》產品線終局深度複盤',
  isAppendix: true,
  notes: {
    'step-0':
      '本頁完整追蹤傳統 Google Assistant 從 2020 超級盃爆紅獲獎，到 2024 移除 17 項低頻功能，再到 2026 年 9 月正式停用並轉移至 Gemini 的技術與財務雙重死胡同。',
  },
  mount(container) {
    return mountReadingSlide(container, {
      slideId: 'slide-16',
      pillText: '延伸 Part II · Google 產品技術與商模演進深度複盤（1 / 2）',
      pillVariant: 'blue',
      title: '為何《Loretta》贏了所有廣告大獎，Google Assistant 卻在 2026 年走向停用？',
      subtitle: '追蹤 2020 爆紅零變現 → 2024 砍除 17 項低頻功能 → 2026/09 正式停用傳統 Assistant 的體驗與財務雙斷層',
      sourceText: '資料依據：Google 官方產品生命週期公告（2024/01 功能精簡、2026/09 傳統 Assistant 停用轉移 Gemini）',
      bodyHtml: `
        <div class="rd-callout red">
          <strong>產品線真實終局時間軸：</strong>2020 年《Loretta》奪下超級盃評比冠軍與破千萬觀看，但<strong>直接產品現金流為 $0</strong> → 2024 年初 Google 宣布移除家庭留言、語音記憶管理等 <strong>17 項低使用率功能</strong> → 2026 年 9 月正式<strong>全面停用傳統 Google Assistant</strong>，強制升級轉移至多模態訂閱架構 Gemini。
        </div>

        <div class="rd-grid-2">
          <div class="rd-card top-blue">
            <span class="rd-pill soft-blue" style="align-self:flex-start;">維度一 · 行銷 5.0「新顧客體驗（New CX）」技術斷層</span>
            <h3 style="color:#1E64D8;">意圖槽位語法僵化，高摩擦摧毀日常留存</h3>
            <ul class="rd-list">
              <li><strong>嚴格句型與槽位填充（Intent &amp; Slot-Filling）限制：</strong>2020 年的傳統助理並非大型語言模型，而是依賴寫死的規則樹。用戶必須精準背誦<em>「Hey Google, remember that...」</em>才能寫入記憶，違反行銷 5.0「機器適應人」的無摩擦原則。</li>
              <li><strong>脆弱檢索引發負向回饋迴圈：</strong>當長者或家庭用戶隔週改以自然口語詢問（如「我上次說她最喜歡去哪？」），只要字詞與當初登錄關鍵字稍有出入便檢索失敗。</li>
              <li><strong>使用行為退化至零價值指令：</strong>歷經數次挫折後，絕大多數用戶迅速放棄個人化記憶功能，退回「設鬧鐘、問天氣、播音樂」等無法建立深度黏著的單步工具。</li>
            </ul>
          </div>

          <div class="rd-card top-red">
            <span class="rd-pill soft-red" style="align-self:flex-start;">維度二 · 財務結構與商業模式斷層</span>
            <h3 style="color:#E53935;">高昂算力研發支出，卻缺乏任何變現載體</h3>
            <ul class="rd-list">
              <li><strong>純免費軟體且無硬體溢價保護：</strong>Assistant 作為 Android 與智慧音箱免費附屬功能，既無現今 <code>Google AI Pro（$200/年）</code> 的高階訂閱分級，音箱硬體亦長期採取貼近成本的補貼促銷，無法回收巨額語音研發成本。</li>
              <li><strong>搜尋廣告與語音電商雙雙失靈：</strong>網頁搜尋可並列十條連結與贊助廣告；但純語音介面每次僅能朗讀單一答案，強插口播業配會立刻激怒用戶，而市場寄望的「語音直接購物（Voice Commerce）」亦因缺乏視覺比價而失敗。</li>
              <li><strong>資本報酬倒掛迫使組織重構：</strong>在「高推論成本 × 零邊際營收」壓力下，Google 終須淘汰純語音助理，轉向具備清晰訂閱閉環的 Gemini 生態系。</li>
            </ul>
          </div>
        </div>
      `,
    });
  },
};
