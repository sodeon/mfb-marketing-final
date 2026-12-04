import gsap from 'gsap';
import { SlidersHorizontal, TrendingUp } from 'lucide';
import {
  THEME,
  createIcon,
  createInteractiveLineChart,
  createPillTag,
  createRoughBox,
  createStageSvg,
  createSvgEl,
} from '../components.js';

const DEMO_SERIES = [
  {
    label: 'Q1',
    value: 78,
    secondary: '續約率 89.2%',
    note: '基準期：尚未導入 AI 個人化溝通與會員分群策略。',
  },
  {
    label: 'Q2',
    value: 84,
    secondary: '續約率 90.4%',
    note: '導入情境觸發：針對高潛力客群推送專屬理財提醒。',
  },
  {
    label: 'Q3',
    value: 92,
    secondary: '續約率 92.1%',
    eventTag: '關鍵事件節點',
    note: '關鍵轉折點：結合情感訴求與數據預測，互動轉換率顯著攀升。',
  },
  {
    label: 'Q4',
    value: 106,
    secondary: '續約率 93.0%',
    note: '效益擴張期：品牌信任感發酵，客單價與留存率同步提升。',
  },
  {
    label: 'Q1+1',
    value: 118,
    secondary: '續約率 93.8%',
    note: '長期複利：從一次性促銷轉化為可持續的顧客終身價值。',
  },
];

export default {
  id: 'slide-02',
  title: '互動數據圖表元件（Demo）',
  notes: {
    'step-0': '這一頁展示本簡報系統內建的互動向量圖表、Lucide 圖示與 Rough.js 手繪強調框（此頁為示意模板數據，正式報告將換入筆記本真實數據）。',
    'step-1': '按下一步後，折線會用原生 stroke-dashoffset 平滑畫出，並標記關鍵事件紅線與手繪洞察摘要框。',
    'step-2': '現在講者可以直接點擊圖表上任一節點，或拖動下方時間軸滑桿，即時切換各季度指標與口說重點，不會誤觸發換頁。',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-02');
    container.appendChild(svg);

    // 標題列（含 Lucide TrendingUp 圖示）
    const headerGroup = createSvgEl('g', { id: 'slide02-header' });
    createIcon(headerGroup, TrendingUp, {
      id: 'icon-trend',
      x: 220,
      y: 170,
      size: 44,
      stroke: THEME.white,
      badgeBg: THEME.red,
      badgeRadius: 36,
    });

    const eyebrow = createSvgEl('text', {
      x: 280,
      y: 146,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 24,
      'font-weight': 600,
      'letter-spacing': '0.1em',
    });
    eyebrow.textContent = '互動元件模板｜LUCIDE × ROUGH.JS × INTERACTIVE CHART';

    const title = createSvgEl('text', {
      x: 280,
      y: 204,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 52,
      'font-weight': 800,
    });
    title.textContent = '以互動時間軸呈現金融行銷成效演變（示意）';

    headerGroup.appendChild(eyebrow);
    headerGroup.appendChild(title);
    svg.appendChild(headerGroup);

    // 右側手繪風洞察卡（先將 cardGroup 掛載進 svg，確保 getBBox 精準）
    const cardGroup = createSvgEl('g', { id: 'slide02-insight-card' });
    svg.appendChild(cardGroup);
    createRoughBox(svg, cardGroup, {
      id: 'rough-insight-frame',
      x: 1320,
      y: 295,
      width: 440,
      height: 410,
      stroke: THEME.ink,
      fill: THEME.white,
      roughness: 1.15,
      seed: 42,
    });

    const cardPeriodPill = createPillTag(cardGroup, {
      id: 'card-period-pill',
      x: 1540,
      y: 355,
      text: '階段：Q1',
      variant: 'black',
      fontSize: 26,
      height: 54,
      paddingX: 44,
    });

    const cardMetricVal = createSvgEl('text', {
      x: 1540,
      y: 455,
      fill: THEME.red,
      'font-family': THEME.fontFamily,
      'font-size': 76,
      'font-weight': 800,
      'text-anchor': 'middle',
    });
    cardMetricVal.textContent = '78';

    const cardMetricSub = createSvgEl('text', {
      x: 1540,
      y: 506,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 26,
      'font-weight': 700,
      'text-anchor': 'middle',
    });
    cardMetricSub.textContent = '續約率 89.2%';

    // 兩行自適應中文摘要文字
    const cardNoteLine1 = createSvgEl('text', {
      x: 1540,
      y: 575,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 24,
      'font-weight': 600,
      'text-anchor': 'middle',
    });
    const cardNoteLine2 = createSvgEl('text', {
      x: 1540,
      y: 615,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 24,
      'font-weight': 600,
      'text-anchor': 'middle',
    });

    cardGroup.appendChild(cardMetricVal);
    cardGroup.appendChild(cardMetricSub);
    cardGroup.appendChild(cardNoteLine1);
    cardGroup.appendChild(cardNoteLine2);

    const setCardContent = (point) => {
      cardPeriodPill.textEl.textContent = `階段：${point.label}`;
      const newW = Math.ceil(cardPeriodPill.textEl.getBBox().width + 44);
      cardPeriodPill.rect.setAttribute('width', String(newW));
      cardPeriodPill.rect.setAttribute('x', String(-newW / 2));

      cardMetricVal.textContent = String(point.value);
      cardMetricSub.textContent = point.secondary || '';

      const raw = point.note || '';
      const mid = Math.min(15, raw.length);
      cardNoteLine1.textContent = raw.slice(0, mid);
      cardNoteLine2.textContent = raw.slice(mid);
    };

    // 底部互動時間軸滑桿（先宣告參考供圖表點擊雙向同步）
    const interactiveLayer = document.createElement('div');
    interactiveLayer.className = 'interactive-layer';
    interactiveLayer.innerHTML = `
      <div
        id="slide02-slider-bar"
        data-interactive="true"
        style="
          position: absolute;
          left: 240px;
          top: 855px;
          width: 1440px;
          padding: 18px 32px;
          border-radius: 999px;
          background: #FFFFFF;
          border: 3px solid #1A1A1A;
          display: flex;
          align-items: center;
          gap: 24px;
          opacity: 0;
          pointer-events: none;
        "
      >
        <span style="font-size: 24px; font-weight: 700; color: #1A1A1A; white-space: nowrap;">
          現場互動時間軸
        </span>
        <input
          id="slide02-range"
          type="range"
          min="0"
          max="${DEMO_SERIES.length - 1}"
          step="1"
          value="2"
          data-interactive="true"
          style="flex: 1; accent-color: #E53935; height: 8px; cursor: pointer;"
        />
        <span
          id="slide02-range-badge"
          style="
            padding: 6px 20px;
            border-radius: 999px;
            background: #E53935;
            color: #FFFFFF;
            font-size: 22px;
            font-weight: 700;
            white-space: nowrap;
          "
        >Q3</span>
      </div>
    `;
    container.appendChild(interactiveLayer);

    const sliderBar = interactiveLayer.querySelector('#slide02-slider-bar');
    const rangeInput = interactiveLayer.querySelector('#slide02-range');
    const rangeBadge = interactiveLayer.querySelector('#slide02-range-badge');

    // 建立向量互動折線圖
    const chart = createInteractiveLineChart(svg, {
      id: 'demo-line-chart',
      x: 160,
      y: 280,
      width: 1100,
      height: 490,
      data: DEMO_SERIES,
      minY: 60,
      maxY: 140,
      yTicks: 4,
      yFormatter: (v) => `${v}pt`,
      onSelect: (idx, point) => {
        setCardContent(point);
        if (rangeInput) rangeInput.value = String(idx);
        if (rangeBadge) rangeBadge.textContent = point.label;
      },
    });

    // 小提示圖示（標註可點擊）
    const hintIcon = createIcon(svg, SlidersHorizontal, {
      id: 'icon-slider-hint',
      x: 170,
      y: 896,
      size: 32,
      stroke: THEME.gray,
    });

    rangeInput.addEventListener('input', (e) => {
      e.stopPropagation();
      chart.selectIndex(Number(e.target.value));
    });
    rangeInput.addEventListener('keydown', (e) => {
      // 讓左右鍵在滑桿內微調滑桿，不誤觸翻頁
      e.stopPropagation();
    });

    // 預設鎖定關鍵事件節點（index 2）
    chart.selectIndex(2);

    // 初始 Step 0 狀態（先用 gsap.set 鎖定，再建立 paused timeline）
    gsap.set([chart.dotsGroup, chart.eventGroup, chart.activeRing, cardGroup, hintIcon], {
      autoAlpha: 0,
    });
    gsap.set(cardGroup, { y: 24 });
    gsap.set(sliderBar, { autoAlpha: 0, pointerEvents: 'none', y: 18 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    // Step 1：畫出折線、彈出事件標記與手繪洞察卡
    tl.to(chart.lineDraw.pathEl, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.out' })
      .to([chart.dotsGroup, chart.eventGroup, chart.activeRing], {
        autoAlpha: 1,
        duration: 0.35,
        ease: 'power2.out',
      }, '-=0.2')
      .to(cardGroup, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out' }, '-=0.2')
      .addLabel('step-1');

    // Step 2：顯示底部現場互動時間軸滑桿
    tl.to(hintIcon, { autoAlpha: 1, duration: 0.25 })
      .to(
        sliderBar,
        { autoAlpha: 1, y: 0, pointerEvents: 'auto', duration: 0.35, ease: 'power2.out' },
        '-=0.15',
      )
      .addLabel('step-2');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1', 'step-2'],
      reset: () => chart.selectIndex(2),
    };
  },
};
