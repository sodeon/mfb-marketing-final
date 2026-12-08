import { mountReadingSlide } from './readingSlideFrame.js';

export default {
  id: 'slide-12',
  title: '延伸參考資料總覽',
  isAppendix: true,
  notes: {
    'step-0':
      '延伸參考資料專供課後深度閱讀與問答備詢使用，共分為三大專題：Part I 為 2026 超級盃競品 Anthropic《Workout》對照與全場 AI 疲勞數據；Part II 為 Google Assistant 至 Gemini 記憶架構與隱私演進；Part III 為企業三層計量歸因（MMM）與 Kotler 原典理論界定。',
  },
  mount(container) {
    return mountReadingSlide(container, {
      slideId: 'slide-12',
      pillText: '延伸參考資料 · 課後深度閱讀與問答備詢目錄',
      pillVariant: 'black',
      title: '延伸參考資料總覽（三大閱讀專題）',
      subtitle: '本區採完整閱讀版撰寫，保留影片劇情、因果脈絡與學術方法論 · 點擊任一卡片可直接跳頁',
      sourceText: '按方向鍵 ← → 逐頁閱讀，或點擊任一專題卡片直接跳轉（右上角可隨時返回本目錄）',
      showBackToToc: false,
      bodyHtml: `
        <div class="rd-toc-group" style="border-left: 11px solid #E53935;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div style="display:flex; align-items:center; gap:12px;">
              <span class="rd-pill red">延伸 Part I</span>
              <strong style="font-size:22px;">2026 超級盃賽場橫向對照：Anthropic《Workout》競品解析與全場 AI 疲勞實證</strong>
            </div>
            <span style="font-size:16px; font-weight:800; color:#757575;">Slide 13 – 15</span>
          </div>
          <div class="rd-toc-items cols-3">
            <button type="button" class="rd-toc-btn" data-goto="12" data-interactive="true">
              <div style="display:flex; justify-content:space-between; align-items:center; width:100%;">
                <span class="rd-pill soft-red" style="font-size:14px;">Part I-1 · 新增影片對照</span>
                <strong style="font-size:15px; color:#E53935;">Slide 13 →</strong>
              </div>
              <strong style="font-size:18px; color:#1A1A1A;">Anthropic《Workout》影片與雙重信任紅線</strong>
              <span style="font-size:15.5px; color:#57544D; line-height:1.4;">還原公園單槓廣告三幕劇情，對比「對話插播業配」與《Sydney》「AI 代筆」之人本信任違約。</span>
            </button>
            <button type="button" class="rd-toc-btn" data-goto="13" data-interactive="true">
              <div style="display:flex; justify-content:space-between; align-items:center; width:100%;">
                <span class="rd-pill soft-blue" style="font-size:14px;">Part I-2 · 雙雄策略矩陣</span>
                <strong style="font-size:15px; color:#1E64D8;">Slide 14 →</strong>
              </div>
              <strong style="font-size:18px; color:#1A1A1A;">Google《New Home》vs. Claude《Workout》</strong>
              <span style="font-size:15.5px; color:#57544D; line-height:1.4;">剖析領導者與挑戰者如何以相反路徑同獲 Kellogg A 級，並印證訂閱制變現閉環。</span>
            </button>
            <button type="button" class="rd-toc-btn" data-goto="14" data-interactive="true">
              <div style="display:flex; justify-content:space-between; align-items:center; width:100%;">
                <span class="rd-pill soft-gray" style="font-size:14px;">Part I-3 · 產業宏觀常模</span>
                <strong style="font-size:15px; color:#1A1A1A;">Slide 15 →</strong>
              </div>
              <strong style="font-size:18px; color:#1A1A1A;">2026 超級盃 AI 廣告疲勞全場數據</strong>
              <span style="font-size:15.5px; color:#57544D; line-height:1.4;">逾 23% 廣告主打 AI 為何均值僅 2.1★？對照前五名傳統敘事（5.3★–5.9★）解析科技逆風。</span>
            </button>
          </div>
        </div>

        <div class="rd-toc-group" style="border-left: 11px solid #1E64D8;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div style="display:flex; align-items:center; gap:12px;">
              <span class="rd-pill blue">延伸 Part II</span>
              <strong style="font-size:22px;">Google 語音助理至多模態記憶之產品終局、商業模式與隱私治理演進</strong>
            </div>
            <span style="font-size:16px; font-weight:800; color:#757575;">Slide 16 – 17</span>
          </div>
          <div class="rd-toc-items">
            <button type="button" class="rd-toc-btn" data-goto="15" data-interactive="true">
              <div style="display:flex; justify-content:space-between; align-items:center; width:100%;">
                <span class="rd-pill soft-blue" style="font-size:14px;">Part II-1 · 產品線終局解剖</span>
                <strong style="font-size:15px; color:#1E64D8;">Slide 16 →</strong>
              </div>
              <strong style="font-size:18.5px; color:#1A1A1A;">2020《Loretta》至 2026 停用之體驗與變現雙斷層</strong>
              <span style="font-size:15.5px; color:#57544D; line-height:1.4;">完整追蹤傳統 Assistant 從超級盃爆紅、2024 砍除 17 項功能到 2026/09 停用的 NLP 瓶頸與零現金流死胡同。</span>
            </button>
            <button type="button" class="rd-toc-btn" data-goto="16" data-interactive="true">
              <div style="display:flex; justify-content:space-between; align-items:center; width:100%;">
                <span class="rd-pill soft-green" style="font-size:14px;">Part II-2 · 記憶架構與隱私</span>
                <strong style="font-size:15px; color:#1B8A5A;">Slide 17 →</strong>
              </div>
              <strong style="font-size:18.5px; color:#1A1A1A;">從主動背指令到 Gemini 被動語意萃取與隱私揭露治理</strong>
              <span style="font-size:15.5px; color:#57544D; line-height:1.4;">比較兩代記憶架構如何落地無摩擦體驗，並剖析 2026/11 Memory Summary「自動化個人剖析」治理邊界。</span>
            </button>
          </div>
        </div>

        <div class="rd-toc-group" style="border-left: 11px solid #1B8A5A;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div style="display:flex; align-items:center; gap:12px;">
              <span class="rd-pill green">延伸 Part III</span>
              <strong style="font-size:22px;">大型企業行銷計量歸因架構（MMM）與 Kotler 原典理論基石</strong>
            </div>
            <span style="font-size:16px; font-weight:800; color:#757575;">Slide 18 – 19</span>
          </div>
          <div class="rd-toc-items">
            <button type="button" class="rd-toc-btn" data-goto="17" data-interactive="true">
              <div style="display:flex; justify-content:space-between; align-items:center; width:100%;">
                <span class="rd-pill soft-green" style="font-size:14px;">Part III-1 · 行銷計量方法論</span>
                <strong style="font-size:15px; color:#1B8A5A;">Slide 18 →</strong>
              </div>
              <strong style="font-size:18.5px; color:#1A1A1A;">超越單一評分盲點：企業三層實證歸因架構</strong>
              <span style="font-size:15.5px; color:#57544D; line-height:1.4;">結合常模前測（ESOV）、Geo-Holdout 地理保留因果實驗與 Google Meridian MMM 估算真實邊際 ROAS。</span>
            </button>
            <button type="button" class="rd-toc-btn" data-goto="18" data-interactive="true">
              <div style="display:flex; justify-content:space-between; align-items:center; width:100%;">
                <span class="rd-pill soft-gray" style="font-size:14px;">Part III-2 · 原典理論與波蘭尼悖論</span>
                <strong style="font-size:15px; color:#1A1A1A;">Slide 19 →</strong>
              </div>
              <strong style="font-size:18.5px; color:#1A1A1A;">Kotler 行銷 2.0／3.0／5.0 原典分野與波蘭尼悖論</strong>
              <span style="font-size:15.5px; color:#57544D; line-height:1.4;">嚴謹區辨個人消費愉悅（2.0）、人類精神（3.0）與仿生科技擴增（5.0），確立人機分工理論邊界。</span>
            </button>
          </div>
        </div>
      `,
      onBodyReady(rootDiv) {
        rootDiv.querySelectorAll('.rd-toc-btn[data-goto]').forEach((btn) => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const targetIdx = Number(btn.dataset.goto);
            window.__DECK__?.goTo(targetIdx, 0, { instant: true });
          });
        });
      },
    });
  },
};
