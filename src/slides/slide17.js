import { mountReadingSlide } from './readingSlideFrame.js';

export default {
  id: 'slide-17',
  title: '延伸 Part II-2：從主動指令記憶到 Gemini 被動語意萃取與隱私治理',
  isAppendix: true,
  notes: {
    'step-0':
      '本頁對照 2020 指令式記憶與 2026 Gemini 被動語意記憶架構，並探討零摩擦個人化在 2026 年底引發的「自動化個人剖析（Automated Profiling）」隱私揭露與治理新課題。',
  },
  mount(container) {
    return mountReadingSlide(container, {
      slideId: 'slide-17',
      pillText: '延伸 Part II · Google 產品技術與隱私治理演進（2 / 2）',
      pillVariant: 'green',
      title: '從「背指令存記憶」走向「跨應用語意共創」：無摩擦體驗與隱私新權衡',
      subtitle: '解析《New Home》背後的多模態技術躍遷，以及 2026/11 Memory Summary 引發之「自動化個人剖析」治理邊界',
      sourceText: '技術與治理依據：Google Gemini Extensions / Memory 架構更新（2025–2026）與歐美 AI 隱私治理討論',
      bodyHtml: `
        <div class="rd-grid-2">
          <div class="rd-card top-gray">
            <span class="rd-pill soft-gray" style="align-self:flex-start;">2020 舊架構 · 已於 2026/09 停用</span>
            <h3 style="color:#4A4842;">傳統 Google Assistant（主動指令驅動）</h3>
            <ul class="rd-list">
              <li><strong>高度認知負擔（主動記憶）：</strong>使用者必須中斷自然對話，刻意用固定語法「教機器記住一件事」，使用門檻極高。</li>
              <li><strong>孤島式文字資料庫：</strong>語音紀錄、Google Photos 相簿、Gmail 與行事曆彼此隔離，無法跨模態拼湊家庭生活脈絡。</li>
              <li><strong>零情境推論能力：</strong>僅能逐字調閱單一事實片段，不可能做到《New Home》中「讀取舊家房間照片、理解孩子對舊環境的情感依戀並生成新家佈置圖」的跨模態共創。</li>
            </ul>
          </div>

          <div class="rd-card top-green">
            <span class="rd-pill soft-green" style="align-self:flex-start;">2026 新架構 · 落地行銷 5.0 New CX</span>
            <h3 style="color:#1B8A5A;">新一代 Gemini 記憶系統（被動語意推論）</h3>
            <ul class="rd-list">
              <li><strong>背景被動萃取（Implicit Memory）：</strong>於日常多輪對話中自動提取家庭成員、風格偏好與重要脈絡，徹底消除「背誦指令」的體驗摩擦。</li>
              <li><strong>跨應用多模態融合（Photos &amp; Workspace）：</strong>獲用戶授權後可無縫串接個人相簿、信件與雲端文件，將靜態過往回憶轉化為具象的未來空間規劃提案。</li>
              <li><strong>視覺化記憶摘要（2026/11 上線）：</strong>提供結構化記憶清單面板，讓使用者能直接檢視、自然語言編修或一鍵清除 AI 對自己的認知紀錄。</li>
            </ul>
          </div>
        </div>

        <div class="rd-callout yellow">
          <strong>零摩擦背後的新興治理權衡（Automated Profiling）：</strong>當 AI 能「不用教就自動懂你」時，便利性與隱私焦慮便產生正面碰撞。2026 年 11 月 Gemini 推出自動彙整個人畫像的 <code>Memory Summary</code> 後，隨即引發隱私社群對<strong>「自動化個人剖析」</strong>的警戒——證明品牌在推進 5.0 極致個人化時，必須同步落實<strong>明確事前授權（Opt-in）、記憶來源透明揭露與隨時遺忘權</strong>，方能守護 3.0 信任。
        </div>
      `,
    });
  },
};
