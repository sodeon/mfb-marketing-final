import { mountReadingSlide } from './readingSlideFrame.js';

export default {
  id: 'slide-19',
  title: '延伸 Part III-2：Kotler 行銷 2.0／3.0／5.0 原典分野與波蘭尼悖論',
  isAppendix: true,
  notes: {
    'step-0':
      '本頁收束整份報告的學術根基，依據 Kotler《Marketing 3.0》與《Marketing 5.0》原典嚴謹區辨 2.0 個人消費情感、3.0 人類精神價值與 5.0 仿生科技擴增，並納入波蘭尼悖論（Polanyi’s Paradox）確立人機分工準則。',
  },
  mount(container) {
    return mountReadingSlide(container, {
      slideId: 'slide-19',
      pillText: '延伸 Part III · 行銷計量方法論與原典理論（2 / 2）',
      pillVariant: 'black',
      title: 'Kotler《Marketing 3.0／5.0》原典界定與「波蘭尼悖論」人機分工準則',
      subtitle: '嚴謹區辨個人消費愉悅（2.0）、人類精神價值（3.0）與仿生科技擴增（5.0），收束本研究之學術理論邊界',
      sourceText: '文獻依據：Kotler et al. (2010)《Marketing 3.0》Ch.1；Kotler et al. (2021)《Marketing 5.0》Ch.1, 7, 11；Polanyi (1966)',
      bodyHtml: `
        <div class="rd-table-wrap" style="flex:1;">
          <table class="rd-table">
            <thead>
              <tr>
                <th style="width:16%; background:#FAF9F6;">理論比較維度</th>
                <th style="width:28%; background:#F4B400; color:#1A1A1A;">行銷 2.0（顧客心智與個人情感）</th>
                <th style="width:28%; background:#E53935; color:#FFFFFF;">行銷 3.0（人本精神與價值導向）</th>
                <th style="width:28%; background:#1E64D8; color:#FFFFFF;">行銷 5.0（仿生科技造福人類）</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="dim">對應人性層次</td>
                <td><strong>理智與個人情緒（Mind &amp; Heart）</strong>：將消費者視為具獨立偏好與感官愉悅需求的個體。</td>
                <td><strong>人類精神與靈魂（Human Spirit）</strong>：將顧客視為追求生命意義、真誠連結與社會共好的完整主體。</td>
                <td><strong>人機協作共生（Humanity + Next Tech）</strong>：以 AI 與多模態科技擴增（Augment）而非取代人類精神。</td>
              </tr>
              <tr>
                <td class="dim">價值主張核心</td>
                <td><strong>功能差異化 ＋ 個人消費愉悅體驗</strong>（例如好喝、好玩、家庭旅遊開心，未觸及深層倫理使命）。</td>
                <td><strong>功能 ＋ 情感 ＋ 普世人文關懷</strong>（觸及記憶尊嚴、親情歸屬、真誠崇拜等不可外包之精神核心）。</td>
                <td><strong>3.0 人本核心 × 零摩擦科技交付（New CX）</strong>：消除技術指令門檻，落地預測、情境與擴增行銷。</td>
              </tr>
              <tr>
                <td class="dim">核心操作機制</td>
                <td>STP 市場區隔定位、品牌形象塑造與一對一顧客關係管理（CRM）。</td>
                <td>企業使命對齊（Purpose Alignment）、文化價值共鳴與社群信任治理。</td>
                <td>資料驅動敏捷組織 ＋ 生成式多模態共創介面 ＋ 訂閱／生態系長期留存價值閉環。</td>
              </tr>
              <tr>
                <td class="dim">2026 超級盃對應案例</td>
                <td><strong>Universal《Lil’ Bro》（5.3★）</strong>：手足共享樂園歡樂時光，屬經典 2.0 家庭情感行銷巔峰。</td>
                <td><strong>NFL《You Are Special》（5.9★）</strong>：純粹肯定青年自我生命價值、零科技噱頭之 3.0 典範。</td>
                <td><strong>Google《New Home》&amp; Claude《Workout》</strong>：分別以「相簿親情共創」與「無業配對話純潔度」實踐 5.0。</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="rd-callout dark">
          <strong>人機分工底層鐵律——波蘭尼悖論（Polanyi’s Paradox, <em>"We know more than we can tell"</em>）：</strong>Kotler《Marketing 5.0》「擴增行銷」指出，人類對悲傷撫慰、偶像崇拜真誠度與察覺業配背叛的直覺屬於無法被演算法規則化的<strong>內隱知識（Tacit Knowledge）</strong>。因此，<strong>機器應專注於高效率跨模態檢索與視覺化模擬（5.0），而將情感主導權與真誠表達永遠留給人類（3.0）。</strong>
        </div>
      `,
    });
  },
};
