import { mountReadingSlide } from './readingSlideFrame.js';

export default {
  id: 'slide-13',
  title: '延伸 Part I-1：Anthropic《Workout》影片拆解與雙重信任紅線',
  isAppendix: true,
  notes: {
    'step-0':
      '延伸第一篇還原 Anthropic 於 2026 超級盃首秀之《Workout（Can I Get a Six Pack Quickly?）》廣告劇情，並與本研究主軸對照：無論是《Dear Sydney》以 AI 代筆取代人類情感，或是競品在私密對話硬插業配廣告，本質上皆觸犯行銷 3.0 的人本信任紅線，進而印證訂閱生態閉環的必要性。',
  },
  mount(container) {
    return mountReadingSlide(container, {
      slideId: 'slide-13',
      pillText: '延伸 Part I · 2026 超級盃競品影片深度對照（1 / 3）',
      pillVariant: 'red',
      title: 'Anthropic《Workout》解析：當 AI 變成推銷員，與代筆信同屬 3.0 信任背叛',
      subtitle: '還原 2026 超級盃代表作《Can I Get a Six Pack Quickly?》（官方篇名 Violation · 坎城創意節 Film Grand Prix 大獎）',
      sourceText: '案例出處：Anthropic Super Bowl LX (2026/02) Campaign by Mother London · Cannes Lions 2026 Film Grand Prix',
      bodyHtml: `
        <div class="rd-card top-ink" style="padding: 16px 22px; flex-shrink: 0;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <div style="display:flex; align-items:center; gap:10px;">
              <span class="rd-pill ink">30 秒影片三幕還原</span>
              <strong style="font-size:21px;">戶外單槓健身篇（Workout）—— 用真人荒謬情境具象化「AI 對話被業配綁架」的瞬間</strong>
            </div>
            <span class="rd-pill soft-red">劍指競品免費版對話插播廣告策略</span>
          </div>
          <div style="display:grid; grid-template-columns: 1fr 1fr 1fr; gap:16px;">
            <div style="background:#FAF9F6; border:2px solid #E2DED5; border-radius:14px; padding:12px 15px;">
              <div style="font-size:15px; font-weight:800; color:#1E64D8; margin-bottom:4px;">ACT 1｜真實脆弱求助（0–10s）</div>
              <div style="font-size:17.5px; color:#262522; line-height:1.45;">公園單槓場上，身材單薄、拉單槓吃力的年輕男子誠懇向身旁壯碩教練請教：<strong>「Can I get a six pack quickly?（我能快速練出六塊肌嗎？）」</strong></div>
            </div>
            <div style="background:#FEF3F2; border:2px solid #F5B5B2; border-radius:14px; padding:12px 15px;">
              <div style="font-size:15px; font-weight:800; color:#E53935; margin-bottom:4px;">ACT 2｜機械式業配硬插（11–22s）</div>
              <div style="font-size:17.5px; color:#262522; line-height:1.45;">教練先用極度標準的「AI 客服腔」給予肯定，下一秒卻突兀變臉狂推<strong>「Step Boost Max 增高鞋墊，讓矮個子男生自信挺胸！」</strong>男子呆立錯愕。</div>
            </div>
            <div style="background:#1A1A1A; border:2px solid #1A1A1A; border-radius:14px; padding:12px 15px; color:#F8F7F4;">
              <div style="font-size:15px; font-weight:800; color:#FDE047; margin-bottom:4px;">ACT 3｜商業純潔度宣言（23–30s）</div>
              <div style="font-size:17.5px; line-height:1.45;">畫面收束於冷峻警語：<strong style="color:#FFFFFF;">「Ads are coming to AI. But not to Claude.」</strong>（廣告正在入侵 AI，但絕不會出現在 Claude。）</div>
            </div>
          </div>
        </div>

        <div class="rd-grid-3">
          <div class="rd-card top-red">
            <span class="rd-pill soft-red" style="align-self:flex-start;">對照一 · 行銷 3.0 雙重信任紅線</span>
            <h3>「情感代筆」與「業配入侵」的共同越界本質</h3>
            <p>Google《Dear Sydney》證明消費者排斥 <strong>AI 取代人類真誠心聲（破壞表達真實性）</strong>；Anthropic《Workout》則揭露另一條 3.0 紅線：當用戶向 AI 傾訴身材焦慮、家庭或職涯困擾等私密脆弱面時，預設 AI 是客觀中立的夥伴。一旦商業廣告介入回答，<strong>顧問中立性瞬間瓦解</strong>（故官方篇名定為 <em>Violation</em>「背叛」）。</p>
          </div>

          <div class="rd-card top-blue">
            <span class="rd-pill soft-blue" style="align-self:flex-start;">對照二 · 呼應《Loretta》變現死胡同</span>
            <h3>為何對話式 AI 天生無法複製「搜尋引擎廣告」？</h3>
            <p>傳統 Google 搜尋列出十個網頁連結供使用者自行判斷，頂部贊助連結不致摧毀信任；但無論是 2020 語音助理（《Loretta》）或 2026 生成式對話，皆屬於<strong>「單一擬人化權威回答」</strong>。只要在對話中暗藏贊助推薦，整套產品的可信度與可用性就會直接歸零。</p>
          </div>

          <div class="rd-card top-green">
            <span class="rd-pill soft-green" style="align-self:flex-start;">對照三 · 印證本研究財務結論</span>
            <h3>殊途同歸指向「純淨體驗 × 訂閱生態 LTV」</h3>
            <p>《Workout》對對話廣告的辛辣反諷，恰從反面印證主簡報第 9–10 頁之核心結論：生成式 AI 最健康且不傷及 3.0 信任根基的變現閉環，絕非在私密對話插播業配，而是如《New Home》與 Claude 所採用的<strong>「零摩擦純淨體驗引流 → 高價值 Pro 訂閱與生態留存」</strong>。</p>
          </div>
        </div>
      `,
    });
  },
};
