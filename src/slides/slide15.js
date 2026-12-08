import { mountReadingSlide } from './readingSlideFrame.js';

export default {
  id: 'slide-15',
  title: '延伸 Part I-3：2026 超級盃 AI 廣告疲勞全場數據剖析',
  isAppendix: true,
  notes: {
    'step-0':
      '本頁補充主簡報第 8 頁「2.1★ AI 同類均值」背後的 2026 超級盃全場數據，比較前五名傳統 2.0/3.0 人文敘事與逾 23% AI 廣告低迷表現的結構性原因。',
  },
  mount(container) {
    const rows = [
      {
        name: '#1 NFL《You Are Special》',
        score: 5.9,
        color: '#1B8A5A',
        cls: '',
        note: '純行銷 3.0 社會價值共鳴，零科技噱頭，聚焦青少年自我肯定與關懷，奪全場滿分。',
      },
      {
        name: '#3 Budweiser《American Icon》',
        score: 5.6,
        color: '#1B8A5A',
        cls: '',
        note: '經典 2.0／3.0 文化傳承敘事（小馬與老鷹成長），同時奪下 USA Today Ad Meter 民調第 1。',
      },
      {
        name: '#4 Universal《Lil’ Bro》',
        score: 5.3,
        color: '#1B8A5A',
        cls: '',
        note: '高品質行銷 2.0 家庭樂園歡樂體驗，憑手足真摯互動取得極高正向情緒張力。',
      },
      {
        name: 'Google Gemini《New Home》',
        score: 3.3,
        color: '#1E64D8',
        cls: 'hi-blue',
        note: '將 AI 退居幕後服務搬家親情（Ad Meter 排第 23），成功跨過 3.0★ 商業回本門檻。',
      },
      {
        name: '2026 超級盃全場平均',
        score: 2.7,
        color: '#757575',
        cls: '',
        note: '較 2025 年全場均值（3.0★）下滑 0.3★，主因正是大量冰冷科技廣告拉低整體情緒均值。',
      },
      {
        name: '2026 AI 廣告類別平均',
        score: 2.1,
        color: '#E53935',
        cls: 'hi-red',
        note: '逾 23% 廣告主打 AI 卻深陷觀眾疲勞；如 Svedka 全 AI 生成機器人廣告引發反感與低迷互動。',
      },
    ];

    const barsHtml = rows
      .map(
        (r) => `
          <div class="rd-bar-row ${r.cls}">
            <div style="font-size:18.5px; font-weight:800; color:${
              r.cls === 'hi-blue' ? '#1E64D8' : r.cls === 'hi-red' ? '#E53935' : '#1A1A1A'
            };">${r.name}</div>
            <div style="display:flex; align-items:center; gap:12px;">
              <div class="rd-bar-track">
                <div class="rd-bar-line30" title="3.0★ 商業回本線"></div>
                <div class="rd-bar-fill" style="width:${((r.score / 5.9) * 100).toFixed(1)}%; background:${r.color};"></div>
              </div>
              <strong style="font-size:19px; font-weight:900; width:64px; text-align:right; color:${r.color};">${r.score.toFixed(1)}★</strong>
            </div>
            <div style="font-size:17px; color:#2B2A27; line-height:1.4;">${r.note}</div>
          </div>
        `,
      )
      .join('');

    return mountReadingSlide(container, {
      slideId: 'slide-15',
      pillText: '延伸 Part I · 2026 超級盃產業宏觀數據（3 / 3）',
      pillVariant: 'blue',
      title: '逾 23% 超級盃廣告主打 AI 卻跌破回本線：觀眾「AI 疲勞」全場實證',
      subtitle: 'System1 星級分布對照（紅虛線 ＝ 3.0★ 商業回本門檻；滿分 5.9★）—— 為何炫耀算力反而遭消費者情緒懲罰？',
      sourceText: '數據來源：System1 Super Bowl LX (2026) Test Your Ad 全場評測報告 & USA Today Ad Meter',
      bodyHtml: `
        <div style="display:flex; flex-direction:column; gap:10px; flex:1; justify-content:center;">
          ${barsHtml}
        </div>
        <div class="rd-callout blue">
          <strong>宏觀數據啟示：</strong>大眾即時喜好民調（如 USA Today Ad Meter）對科技題材存在普遍逆風；2026 年唯有<strong>把科技徹底隱藏於人性故事背後（如《New Home》）</strong>或<strong>直接替消費者捍衛人機信任邊界（如 Claude《Workout》）</strong>，才能跳脫「AI 疲勞」泥淖。
        </div>
      `,
    });
  },
};
