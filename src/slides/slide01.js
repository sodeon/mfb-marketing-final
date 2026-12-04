import gsap from 'gsap';
import { Brain, Home, TriangleAlert } from 'lucide';
import {
  THEME,
  createArrowPath,
  createBrandDots,
  createIcon,
  createPillTag,
  createStageSvg,
  createSvgEl,
  prepareDrawPath,
} from '../components.js';

// 依真實年份順序排列（2020 → 2024 → 2026），以不等距節點凸顯 +4 年與 +2 年的時間推移
const TIMELINE_CASES = [
  {
    id: 'loretta',
    year: '2020',
    title: 'Loretta',
    tag: '正例一 · 守護過往記憶',
    era: 'Google Assistant 時期',
    summary: '2020 Loretta：AI 退居幕後擔任記憶助理 — 敘事成功，但技術未成熟而強推、現金流 $0。',
    color: THEME.blue,
    soft: THEME.blueSoft,
    icon: Brain,
    cx: 348,
    cardX: 132,
  },
  {
    id: 'sydney',
    year: '2024',
    title: 'Dear Sydney',
    tag: '反例警示 · 情感與道德界線',
    era: 'Gemini 奧運推廣期',
    summary: '2024 Dear Sydney：父親請 Gemini 代寫粉絲信 — 越過人類情感界線，約一週撤出奧運輪播。',
    color: THEME.red,
    soft: THEME.redSoft,
    icon: TriangleAlert,
    cx: 1044,
    cardX: 828,
  },
  {
    id: 'newhome',
    year: '2026',
    title: 'New Home',
    tag: '正例二 · 創造未來空間',
    era: 'Gemini 多模態生態期',
    summary: '2026 New Home：串接相簿成為空間共創夥伴 — Kellogg 第 1 名並綁定訂閱留存變現。',
    color: THEME.green,
    soft: THEME.greenSoft,
    icon: Home,
    cx: 1564,
    cardX: 1348,
  },
];

// 中間過渡年份刻度（2021~2023 與 2025），讓時間流逝具象化
const INTERMEDIATE_TICKS = [
  { year: '2021', x: 522 },
  { year: '2022', x: 696 },
  { year: '2023', x: 870 },
  { year: '2025', x: 1304 },
];

export default {
  id: 'slide-01',
  title: '封面：成功的行銷 5.0 有多困難',
  notes: {
    'step-0':
      '各位老師、同學大家好，我們是武怡君、郭彥鼎、鄭學駿、李坤澤。今天要報告的主題是《成功的行銷 5.0 有多困難》——從超級盃 Google Assistant 到 Gemini 廣告，檢視人本核心（3.0）、科技賦能（5.0）與現金流變現。',
    'step-1':
      '我們沿著 2020 到 2026 年的時間軸，挑選了三支最具代表性的 Google 廣告：2020 年的《Loretta》、4 年後 2024 年的反例《Dear Sydney》，以及 2026 年的《New Home》。點擊任一張卡片可先預覽案例重點。',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-01');
    container.appendChild(svg);

    // 左上 Google 四色識別點（跨頁無縫滑移至 Slide 02 左下角）
    const brandDots = createBrandDots(svg, { id: 'slide01-dots', x: 142, y: 136, r: 9, gap: 28 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // 頂部標題群組（Step 0 乾淨聚焦）
    const heroGroup = createSvgEl('g', { id: 'slide01-header' });
    svg.appendChild(heroGroup);

    const eyebrow = createSvgEl('text', {
      x: 264,
      y: 136,
      fill: THEME.blue,
      'font-family': THEME.fontFamily,
      'font-size': 25,
      'font-weight': 700,
      'letter-spacing': '0.06em',
      'dominant-baseline': 'central',
    });
    eyebrow.textContent = '國立清華大學 · 金融行銷期末報告';

    const title = createSvgEl('text', {
      x: 132,
      y: 238,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 78,
      'font-weight': 800,
    });
    title.textContent = '成功的行銷 5.0 有多困難';

    const subtitle1 = createSvgEl('text', {
      x: 132,
      y: 304,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 30,
      'font-weight': 500,
    });
    subtitle1.textContent = '從超級盃 Google Assistant 到 Gemini 廣告';

    const subtitle2 = createSvgEl('text', {
      x: 132,
      y: 348,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 30,
      'font-weight': 500,
    });
    subtitle2.textContent = '檢視人本核心（3.0）、科技賦能（5.0）與現金流變現';

    const accentRule = createSvgEl('line', {
      x1: 132,
      y1: 386,
      x2: 392,
      y2: 386,
      stroke: THEME.ink,
      'stroke-width': THEME.strokeWidth,
      'stroke-linecap': 'round',
    });

    heroGroup.appendChild(eyebrow);
    heroGroup.appendChild(title);
    heroGroup.appendChild(subtitle1);
    heroGroup.appendChild(subtitle2);
    heroGroup.appendChild(accentRule);

    // 左下組員標籤膠囊（getBBox 自動測寬，左對齊 x=132）
    const membersPill = createPillTag(svg, {
      id: 'slide01-members-pill',
      x: 132,
      y: 906,
      text: '武怡君、郭彥鼎、鄭學駿、李坤澤',
      variant: 'outline',
      fontSize: 22,
      height: 54,
      paddingX: 44,
    });
    membersPill.group.setAttribute(
      'transform',
      `translate(${132 + membersPill.width / 2}, 906)`,
    );

    // === 橫向時間軸區（Step 1 按一下後沿時間從 2020 → 2024 → 2026 展開！）===
    const axisY = 516;
    const timelineGroup = createSvgEl('g', { id: 'slide01-timeline' });
    svg.appendChild(timelineGroup);

    // 主時間軸箭頭線（原生 stroke-dashoffset 從左畫到右）
    const spine = createArrowPath(timelineGroup, {
      id: 'slide01-spine',
      d: `M 140 ${axisY} L 1776 ${axisY}`,
      headPoints: `1758,${axisY - 12} 1778,${axisY} 1758,${axisY + 12}`,
      stroke: THEME.ink,
    });
    const spineShaft = prepareDrawPath(spine.shaft);
    const spineHead = prepareDrawPath(spine.head);

    // 中間年份刻度（2021、2022、2023 與 2025）與跨距標註（+4 年 / +2 年）
    const ticksGroup = createSvgEl('g', { id: 'slide01-ticks' });
    timelineGroup.appendChild(ticksGroup);

    INTERMEDIATE_TICKS.forEach((tk) => {
      ticksGroup.appendChild(
        createSvgEl('line', {
          x1: tk.x,
          y1: axisY - 8,
          x2: tk.x,
          y2: axisY + 8,
          stroke: THEME.gray,
          'stroke-width': 2.5,
          'stroke-linecap': 'round',
        }),
      );
      const t = createSvgEl('text', {
        x: tk.x,
        y: axisY + 32,
        fill: THEME.gray,
        'font-family': THEME.fontFamily,
        'font-size': 18,
        'font-weight': 600,
        'text-anchor': 'middle',
      });
      t.textContent = tk.year;
      ticksGroup.appendChild(t);
    });

    // 跨距時間膠囊（讓觀眾直覺感受 4 年 vs 2 年跨度）
    createPillTag(ticksGroup, {
      id: 'slide01-gap-4yr',
      x: 696,
      y: axisY - 46,
      text: '+4 年 · Assistant → Gemini',
      variant: 'outline',
      fontSize: 18,
      height: 38,
      paddingX: 30,
    });
    createPillTag(ticksGroup, {
      id: 'slide01-gap-2yr',
      x: 1304,
      y: axisY - 46,
      text: '+2 年',
      variant: 'outline',
      fontSize: 18,
      height: 38,
      paddingX: 28,
    });

    // 三張依時間節點展開的案例卡片（2020 藍 → 2024 紅 → 2026 綠）
    const cardW = 432;
    const cardH = 222;
    const cardY = 582;

    const nodeRefs = TIMELINE_CASES.map((item) => {
      const g = createSvgEl('g', {
        id: `slide01-case-${item.id}`,
        style: 'cursor: pointer;',
        'data-interactive': 'true',
      });
      timelineGroup.appendChild(g);

      // 年份標誌（軸線正上方）
      const yearLabel = createSvgEl('text', {
        x: item.cx,
        y: axisY - 36,
        fill: item.color,
        'font-family': THEME.fontFamily,
        'font-size': 34,
        'font-weight': 800,
        'text-anchor': 'middle',
      });
      yearLabel.textContent = item.year;

      // 軸線節點圓點
      const dotOuter = createSvgEl('circle', {
        cx: item.cx,
        cy: axisY,
        r: 16,
        fill: THEME.bgPaper,
        stroke: item.color,
        'stroke-width': 4,
      });
      const dotInner = createSvgEl('circle', {
        cx: item.cx,
        cy: axisY,
        r: 7,
        fill: item.color,
      });

      // 節點連到卡片頂端的短支線
      const stem = createSvgEl('line', {
        x1: item.cx,
        y1: axisY + 16,
        x2: item.cx,
        y2: cardY,
        stroke: item.color,
        'stroke-width': THEME.strokeWidth,
      });

      // 卡片陰影與主體
      const shadow = createSvgEl('rect', {
        x: item.cardX + 7,
        y: cardY + 7,
        width: cardW,
        height: cardH,
        rx: 24,
        fill: THEME.ink,
        opacity: 0.14,
      });

      const rect = createSvgEl('rect', {
        x: item.cardX,
        y: cardY,
        width: cardW,
        height: cardH,
        rx: 24,
        fill: item.color,
        stroke: THEME.ink,
        'stroke-width': THEME.strokeWidth,
      });

      const eraTxt = createSvgEl('text', {
        x: item.cardX + 28,
        y: cardY + 48,
        fill: THEME.white,
        'font-family': THEME.fontFamily,
        'font-size': 20,
        'font-weight': 600,
        opacity: 0.88,
      });
      eraTxt.textContent = item.era;

      const nameTxt = createSvgEl('text', {
        x: item.cardX + 28,
        y: cardY + 112,
        fill: THEME.white,
        'font-family': THEME.fontFamily,
        'font-size': 42,
        'font-weight': 800,
      });
      nameTxt.textContent = item.title;

      const divLine = createSvgEl('line', {
        x1: item.cardX + 28,
        y1: cardY + 140,
        x2: item.cardX + cardW - 28,
        y2: cardY + 140,
        stroke: THEME.white,
        'stroke-width': 2,
        opacity: 0.35,
      });

      const tagTxt = createSvgEl('text', {
        x: item.cardX + 28,
        y: cardY + 184,
        fill: THEME.white,
        'font-family': THEME.fontFamily,
        'font-size': 22,
        'font-weight': 700,
      });
      tagTxt.textContent = item.tag;

      g.appendChild(yearLabel);
      g.appendChild(stem);
      g.appendChild(dotOuter);
      g.appendChild(dotInner);
      g.appendChild(shadow);
      g.appendChild(rect);
      g.appendChild(eraTxt);
      g.appendChild(nameTxt);
      g.appendChild(divLine);
      g.appendChild(tagTxt);

      // 右上角圓形圖示徽章
      createIcon(g, item.icon, {
        id: `slide01-icon-${item.id}`,
        x: item.cardX + cardW - 52,
        y: cardY + 56,
        size: 28,
        stroke: item.color,
        badgeBg: THEME.white,
        badgeRadius: 26,
      });

      return { item, group: g };
    });

    // 右下互動預覽列（點擊時間軸上任一張卡片即時切換說明）
    const previewGroup = createSvgEl('g', { id: 'slide01-preview' });
    svg.appendChild(previewGroup);

    const previewX = 132 + membersPill.width + 28;
    const previewW = 1780 - previewX;

    const previewBox = createSvgEl('rect', {
      x: previewX,
      y: 874,
      width: previewW,
      height: 64,
      rx: 18,
      fill: THEME.white,
      stroke: THEME.border,
      'stroke-width': THEME.strokeWidth,
    });

    const previewText = createSvgEl('text', {
      x: previewX + 26,
      y: 906,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 21,
      'font-weight': 600,
      'dominant-baseline': 'central',
    });

    previewGroup.appendChild(previewBox);
    previewGroup.appendChild(previewText);

    let selectedId = null;

    const applySelection = (id) => {
      selectedId = id;
      const found = TIMELINE_CASES.find((c) => c.id === id);
      if (!found) {
        previewBox.setAttribute('fill', THEME.white);
        previewBox.setAttribute('stroke', THEME.border);
        previewText.setAttribute('fill', THEME.gray);
        previewText.textContent = '點擊時間軸上任一案例卡片，即可預覽該時期的核心定位（按 R 重置）';
        nodeRefs.forEach(({ group }) => {
          group.style.opacity = '1';
        });
      } else {
        previewBox.setAttribute('fill', found.soft);
        previewBox.setAttribute('stroke', found.color);
        previewText.setAttribute('fill', THEME.ink);
        previewText.textContent = found.summary;
        nodeRefs.forEach(({ item, group }) => {
          group.style.opacity = item.id === id ? '1' : '0.45';
        });
      }
    };

    nodeRefs.forEach(({ item, group }) => {
      group.addEventListener('click', (e) => {
        e.stopPropagation();
        applySelection(selectedId === item.id ? null : item.id);
      });
    });

    applySelection(null);

    // 初始 Step 0：只留標題與組員名單，隱藏時間軸與三張卡片（等講者按一下再沿時間展開！）
    const nodeEls = nodeRefs.map((n) => n.group);
    gsap.set(timelineGroup, { autoAlpha: 0 });
    gsap.set(ticksGroup, { autoAlpha: 0 });
    gsap.set(nodeEls, { autoAlpha: 0, y: 26 });
    gsap.set(previewGroup, { autoAlpha: 0, y: 14 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    // Step 1：時間軸從 2020 一路向右畫到 2026，刻度與三張卡片按年份順序依序浮現！
    tl.to(timelineGroup, { autoAlpha: 1, duration: 0.04 })
      .to(spineShaft.pathEl, { strokeDashoffset: 0, duration: 0.55, ease: 'power2.inOut' })
      .to(spineHead.pathEl, { strokeDashoffset: 0, duration: 0.16, ease: 'power2.out' }, '-=0.1')
      .to(ticksGroup, { autoAlpha: 1, duration: 0.3, ease: 'power2.out' }, '-=0.35')
      .to(
        nodeEls,
        { autoAlpha: 1, y: 0, duration: 0.42, stagger: 0.18, ease: 'back.out(1.25)' },
        '-=0.38',
      )
      .to(previewGroup, { autoAlpha: 1, y: 0, duration: 0.3, ease: 'power2.out' }, '-=0.15')
      .addLabel('step-1');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1'],
      reset: () => applySelection(null),
    };
  },
};
