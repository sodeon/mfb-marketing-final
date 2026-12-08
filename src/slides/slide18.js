import { mountReadingSlide } from './readingSlideFrame.js';

export default {
  id: 'slide-18',
  title: '延伸 Part III-1：超越單一評分盲點的企業三層實證歸因架構',
  isAppendix: true,
  notes: {
    'step-0':
      '本頁回應主簡報第 7–8 頁 Kellogg ADPLAN 與 System1 的系統盲點，完整說明科技巨頭在實務上如何串聯播映前常模前測、地理保留因果增量實驗（Geo-Holdout）與貝氏行銷組合模型（Meridian MMM）計算真實財務報酬率。',
  },
  mount(container) {
    return mountReadingSlide(container, {
      slideId: 'slide-18',
      pillText: '延伸 Part III · 行銷計量方法論與原典理論（1 / 2）',
      pillVariant: 'green',
      title: '為何 ADPLAN 與 System1 仍不夠？大型企業衡量真實 ROAS 的三層歸因架構',
      subtitle: '回應主簡報第 7–8 頁評分盲點——實務界如何結合「常模前測 × 地理因果實驗 × 貝氏行銷組合模型（MMM）」配置資本',
      sourceText: '方法論依據：System1 / Kantar LINK+ × Matched Geo-Holdout Experiments × Google Meridian Bayesian MMM',
      bodyHtml: `
        <div class="rd-callout blue">
          <strong>方法論邊界釐清：</strong><code>Kellogg ADPLAN</code> 是低成本「質化策略檢核表」（防範笑話蓋過品牌的吸血鬼創意），<code>System1</code> 則量化第一秒情緒張力；但兩者皆<strong>未納入媒體成本、推論算力毛利率、價格彈性與自然成長基線（Organic Baseline）</strong>。投入 $30M–$40M 預算時，企業必須建立以下三層計量閉環：
        </div>

        <div class="rd-grid-3">
          <div class="rd-card top-blue">
            <span class="rd-pill soft-blue" style="align-self:flex-start;">第一層 · 播映前常模與尾部風險</span>
            <h3 style="color:#1E64D8;">System1／Kantar LINK+ ＋ 核心群體反感篩檢</h3>
            <p>對標逾 12 萬支歷史廣告常模，以星級預測<strong>超額聲量（ESOV）</strong>轉化為長期市佔成長的乘數。但汲取《Dear Sydney》4.4★ 卻撤播的教訓後，前測必須額外拆解<strong>「核心利害關係人（如創作者、家長）之負向極端值分布」</strong>，避免大眾均值掩蓋局部強烈抵制風險。</p>
          </div>

          <div class="rd-card top-green">
            <span class="rd-pill soft-green" style="align-self:flex-start;">第二層 · 投放期因果增量驗證</span>
            <h3 style="color:#1B8A5A;">地理保留實驗（Matched Geo-Holdout）</h3>
            <p>超級盃雖為全美聯播，但後續數位與聯網電視（CTV）追投會劃分<strong>配對實驗組與保留對照組地理市場（或合成控制法 Synthetic Control）</strong>，嚴格剝離「原本就會訂閱 AI 的自然成長趨勢」，精準量測廣告真正創造的<strong>淨增量付費轉換（Incremental Lift）</strong>。</p>
          </div>

          <div class="rd-card top-red">
            <span class="rd-pill soft-red" style="align-self:flex-start;">第三層 · 跨通路財務投組最佳化</span>
            <h3 style="color:#E53935;">貝氏行銷組合模型（Google Meridian MMM）</h3>
            <p>運用多變量貝氏時間序列迴歸，同時控制季節性、競品動態（如 OpenAI／Anthropic 行銷攻勢）與年繳定價調整，將<strong>扣除算力成本後的增量毛利與留存 LTV</strong> 對比總行銷支出，算出真實<strong>邊際投資報酬率（Marginal ROAS）</strong>以指導下年度資本配置。</p>
          </div>
        </div>
      `,
    });
  },
};
