import { mountReadingSlide } from './readingSlideFrame.js';

export default {
  id: 'slide-14',
  title: '延伸 Part I-2：2026 超級盃雙雄策略矩陣（Google vs. Anthropic）',
  isAppendix: true,
  notes: {
    'step-0':
      '本頁將 Google Gemini《New Home》與 Anthropic Claude《Workout》進行五維度完整閱讀對照，說明為何溫馨生活賦能與辛辣反諷業配能在同一屆 Kellogg ADPLAN 評比雙雙拿下最高 A 級。',
  },
  mount(container) {
    return mountReadingSlide(container, {
      slideId: 'slide-14',
      pillText: '延伸 Part I · 2026 超級盃雙雄策略與 ADPLAN 對照（2 / 3）',
      pillVariant: 'blue',
      title: '同獲 Kellogg A 級的相反路徑：生態系領導者防禦 vs. 挑戰者純潔度切入',
      subtitle: '為何一支溫馨示範「AI 能做什麼」、另一支辛辣承諾「AI 絕不做什麼」，卻能同時贏得商學院最高評級？',
      sourceText: '資料依據：2026 Northwestern Kellogg School Super Bowl Ad Review & Cannes Lions 2026 獲獎紀錄',
      bodyHtml: `
        <div class="rd-table-wrap" style="flex:1;">
          <table class="rd-table">
            <thead>
              <tr>
                <th style="width:17%; background:#FAF9F6;">策略檢視維度</th>
                <th style="width:41.5%; background:#1B8A5A; color:#FFFFFF;">Google Gemini —《New Home》（領導者防禦）</th>
                <th style="width:41.5%; background:#E53935; color:#FFFFFF;">Anthropic Claude —《Workout》（挑戰者切入）</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="dim">市場地位與戰略任務</td>
                <td><strong>既有生態系霸主（7.5 億月活防禦）</strong>：核心任務在於消除大眾對 AI 冰冷難用的距離感，將龐大免費搜尋／相簿用戶無縫留存於 Gemini 生態。</td>
                <td><strong>高價值挑戰者品牌（差異化破圈）</strong>：面對競品規模優勢，抓準對手測試免費版廣告的爭議時機，一舉搶佔「最值得信賴、無業配污染」的心智定位。</td>
              </tr>
              <tr>
                <td class="dim">價值主張與敘事切角</td>
                <td><strong>正向賦能（展示 AI「能做什麼」）</strong>：聚焦搬家親子共創房間，讓 Google Photos 與空間生成自然服務親情，嚴守「人類主導、AI 具象化輔助」。</td>
                <td><strong>反向承諾（承諾 AI「絕不做什麼」）</strong>：隻字不提模型跑分或生成功能，改以真人黑色幽默放大「AI 被業配收買」的荒謬感，凸顯商業誘因純潔度。</td>
              </tr>
              <tr>
                <td class="dim">Kellogg ADPLAN 強項</td>
                <td><strong>A 級（全場總冠軍）</strong>：勝在極致<strong>產品介面連結（Linkage）</strong>與<strong>情感放大（Amplification）</strong>——觀眾看完立刻懂如何把自身相簿用於 Gemini。</td>
                <td><strong>A 級（並奪 2026 坎城 Film Grand Prix）</strong>：勝在極致<strong>市場區隔（Distinction）</strong>與<strong>定位（Positioning）</strong>——30 秒內建立無可取代的品牌信任差異。</td>
              </tr>
              <tr>
                <td class="dim">受眾反應與擴散結構</td>
                <td><strong>System1 獲 3.3★（勝 AI 同類均值 +1.2★）</strong>：跨世代家庭皆能直覺共鳴，穩定支撐大眾市場留存與首年 0.04% 極低毛利回本門檻。</td>
                <td><strong>科技圈病毒式擴散、App Store 排名急升</strong>：引爆白領與媒體熱議（競品高層亦公開回應）；惟一般非重度 AI 觀眾對「對話業配梗」需多一層轉譯。</td>
              </tr>
              <tr>
                <td class="dim">底層商業變現閉環</td>
                <td><strong>免費跨應用引流 ＋ Google AI Pro 訂閱（$200/年）</strong>：靠雲端訂閱與既有搜尋雙引擎支撐，無須在 Gemini 私密對話內硬插干擾式業配。</td>
                <td><strong>純付費訂閱（Claude Pro／Team）＋ 企業 API</strong>：營收 100% 來自訂閱與企業授權，使「絕不賣對話廣告」從道德口號變成可持續的財務護城河。</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="rd-callout dark">
          <strong>策略對照總結：</strong>Kellogg ADPLAN 並不偏袒溫馨或幽默單一風格，而是檢驗「創意執行是否精準咬合品牌當下的商業任務」——領導者靠<strong>無摩擦日常化</strong>鞏固生態護城河，挑戰者靠<strong>制度信任與誘因對齊</strong>切開結構性市場缺口。
        </div>
      `,
    });
  },
};
