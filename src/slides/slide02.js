import gsap from 'gsap';
import { Heart, Package, Smartphone, Sparkles, Users } from 'lucide';
import {
  THEME,
  createArrowPath,
  createBrandDots,
  createIcon,
  createPillTag,
  createRoughBox,
  createStageSvg,
  createSvgEl,
  prepareDrawPath,
} from '../components.js';

const ERAS = [
  {
    ver: '1.0',
    label: '產品導向',
    fill: THEME.yellow,
    textColor: THEME.ink,
    icon: Package,
    detail: '行銷 1.0（產品導向）：核心焦點在於製造標準化產品與壓低成本，滿足基本功能需求。',
  },
  {
    ver: '2.0',
    label: '顧客中心',
    fill: THEME.green,
    textColor: THEME.white,
    icon: Users,
    detail: '行銷 2.0（顧客中心）：透過 STP 分群與差異化定位，滿足消費者的理性與個人情感體驗。',
  },
  {
    ver: '3.0',
    label: '以人為本',
    fill: THEME.red,
    textColor: THEME.white,
    icon: Heart,
    detail: '行銷 3.0（以人為本）：把顧客視為完整的人類精神主體，強調使命、信任與社會共好。',
  },
  {
    ver: '4.0',
    label: '數位轉型',
    fill: THEME.blue,
    textColor: THEME.white,
    icon: Smartphone,
    detail: '行銷 4.0（數位轉型）：串聯線上與線下顧客旅程，善用社群口碑與全通路互動。',
  },
  {
    ver: '5.0',
    label: '科技造福人類',
    fill: THEME.ink,
    textColor: THEME.white,
    icon: Sparkles,
    detail: '無摩擦：顧客不用學、不用背，就能自然使用（以 AI 擴增 3.0 的人本價值）。',
  },
];

export default {
  id: 'slide-02',
  title: '行銷理論背景：行銷 5.0 核心定義',
  notes: {
    'step-0':
      '在進入廣告案例之前，我們先快速回顧 Kotler 從行銷 1.0 到 5.0 的演進脈絡。',
    'step-1':
      '行銷從 1.0 產品導向、2.0 顧客中心、3.0 以人為本、4.0 數位轉型，一路演進到 5.0 的「科技造福人類」。',
    'step-2':
      '行銷 5.0 的關鍵公式是「3.0 人本核心 × 前瞻科技」，落地標準則是「無摩擦」：顧客不用學、不用背就能自然使用。現場點擊任一世代方塊可切換檢視定義。',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-02');
    container.appendChild(svg);

    // 頁首區（章節膠囊承接 Slide 01 的 Kotler 標籤，並銜接至 Slide 03 案例膠囊）
    const headerGroup = createSvgEl('g', { id: 'slide02-header' });
    svg.appendChild(headerGroup);

    const sectionPill = createPillTag(headerGroup, {
      id: 'slide02-section-pill',
      x: 132,
      y: 128,
      text: '行銷理論背景 · Kotler 1.0 → 5.0',
      variant: 'outline',
      fontSize: 20,
      height: 44,
      paddingX: 38,
    });
    // 左對齊對齊 x=132 安全線
    sectionPill.group.setAttribute('transform', `translate(${132 + sectionPill.width / 2}, 128)`);
    sectionPill.group.setAttribute('data-morph-id', 'section-pill');
    sectionPill.group.setAttribute('data-morph-type', 'shape');
    sectionPill.rect.setAttribute('data-morph-rect', 'true');

    const title = createSvgEl('text', {
      x: 132,
      y: 214,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 54,
      'font-weight': 800,
    });
    title.textContent = '行銷 5.0：用科技擴增 3.0 的人本價值';

    headerGroup.appendChild(title);

    // 計算五個方塊水平位置：x=132..1788 (總寬 1656)，寬 264 * 5 = 1320，4 個間距各 84px
    const cardW = 264;
    const cardH = 264;
    const cardY = 276;
    const gap = 84;
    const startX = 132;

    // 靜態虛線佔位骨架（step-0 即顯示 5 格演進結構）
    const ghostGroup = createSvgEl('g', { id: 'slide02-ghosts' });
    svg.appendChild(ghostGroup);
    ERAS.forEach((era, idx) => {
      const x = startX + idx * (cardW + gap);
      ghostGroup.appendChild(
        createSvgEl('rect', {
          x,
          y: cardY,
          width: cardW,
          height: cardH,
          rx: 26,
          fill: THEME.white,
          stroke: THEME.dotColor,
          'stroke-width': 3,
          'stroke-dasharray': '10 8',
        }),
      );
      const ghostTxt = createSvgEl('text', {
        x: x + cardW / 2,
        y: cardY + cardH / 2,
        fill: THEME.dotColor,
        'font-family': THEME.fontFamily,
        'font-size': 44,
        'font-weight': 800,
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
      });
      ghostTxt.textContent = era.ver;
      ghostGroup.appendChild(ghostTxt);
    });

    // 五個彩色世代方塊與四條連接箭頭
    const cardsGroup = createSvgEl('g', { id: 'slide02-eras' });
    svg.appendChild(cardsGroup);

    const arrowsDraw = [];
    const eraRefs = [];

    ERAS.forEach((era, idx) => {
      const x = startX + idx * (cardW + gap);
      const cx = x + cardW / 2;

      const g = createSvgEl('g', {
        id: `slide02-era-${idx + 1}`,
        style: 'cursor: pointer;',
        'data-interactive': 'true',
      });
      cardsGroup.appendChild(g);

      const rect = createSvgEl('rect', {
        x,
        y: cardY,
        width: cardW,
        height: cardH,
        rx: 26,
        fill: era.fill,
        stroke: THEME.ink,
        'stroke-width': THEME.strokeWidth,
      });
      if (idx === 4) {
        // 5.0 方塊作為跨頁 Magic Move 橋樑：進入 Slide 03 時無縫放大變色為 2020 Loretta 主視覺卡
        g.setAttribute('data-morph-id', 'hero-bridge');
        g.setAttribute('data-morph-type', 'shape');
        rect.setAttribute('data-morph-rect', 'true');
      }
      g.appendChild(rect);

      // 頂部 Lucide 圖示
      createIcon(g, era.icon, {
        id: `slide02-icon-${idx + 1}`,
        x: cx,
        y: cardY + 56,
        size: 34,
        stroke: era.textColor,
      });

      const verTxt = createSvgEl('text', {
        x: cx,
        y: cardY + 148,
        fill: era.textColor,
        'font-family': THEME.fontFamily,
        'font-size': 56,
        'font-weight': 800,
        'text-anchor': 'middle',
      });
      verTxt.textContent = era.ver;

      const labelTxt = createSvgEl('text', {
        x: cx,
        y: cardY + 216,
        fill: era.textColor,
        'font-family': THEME.fontFamily,
        'font-size': 28,
        'font-weight': 700,
        'text-anchor': 'middle',
      });
      labelTxt.textContent = era.label;

      g.appendChild(verTxt);
      g.appendChild(labelTxt);
      eraRefs.push({ era, group: g, rect, x, cx });

      // 方塊之間的箭頭
      if (idx < ERAS.length - 1) {
        const ax1 = x + cardW + 12;
        const ax2 = x + cardW + gap - 14;
        const ay = cardY + cardH / 2;
        const arrow = createArrowPath(cardsGroup, {
          id: `slide02-arrow-${idx + 1}`,
          d: `M ${ax1} ${ay} L ${ax2} ${ay}`,
          headPoints: `${ax2 - 14},${ay - 10} ${ax2},${ay} ${ax2 - 14},${ay + 10}`,
          stroke: THEME.ink,
        });
        arrowsDraw.push({
          shaft: prepareDrawPath(arrow.shaft),
          head: prepareDrawPath(arrow.head),
        });
      }
    });

    // Step 2：手繪強調框標記 3.0 與 5.0 + 匯聚連線 + 底部公式橫幅
    const focusGroup = createSvgEl('g', { id: 'slide02-focus' });
    svg.appendChild(focusGroup);

    const era3 = eraRefs[2];
    const era5 = eraRefs[4];

    createRoughBox(svg, focusGroup, {
      id: 'slide02-rough-3',
      x: era3.x - 10,
      y: cardY - 10,
      width: cardW + 20,
      height: cardH + 20,
      stroke: THEME.red,
      fill: 'none',
      roughness: 1.35,
      seed: 31,
    });
    createRoughBox(svg, focusGroup, {
      id: 'slide02-rough-5',
      x: era5.x - 10,
      y: cardY - 10,
      width: cardW + 20,
      height: cardH + 20,
      stroke: THEME.blue,
      fill: 'none',
      roughness: 1.35,
      seed: 51,
    });

    // 從 3.0 (cx=960) 與 5.0 (cx=1656) 向下匯聚到公式框
    const mergeLine3 = createArrowPath(svg, {
      id: 'slide02-merge-3',
      d: `M ${era3.cx} ${cardY + cardH + 14} L ${era3.cx} 618`,
      headPoints: `${era3.cx - 12},604 ${era3.cx},620 ${era3.cx + 12},604`,
      stroke: THEME.red,
    });
    const mergeLine5 = createArrowPath(svg, {
      id: 'slide02-merge-5',
      d: `M ${era5.cx} ${cardY + cardH + 14} C ${era5.cx} 594 1320 574 1320 618`,
      headPoints: '1308,604 1320,620 1332,604',
      stroke: THEME.blue,
    });
    const merge3Shaft = prepareDrawPath(mergeLine3.shaft);
    const merge3Head = prepareDrawPath(mergeLine3.head);
    const merge5Shaft = prepareDrawPath(mergeLine5.shaft);
    const merge5Head = prepareDrawPath(mergeLine5.head);

    // 公式橫幅（對應原 PPTX 淺藍公式框）
    const formulaGroup = createSvgEl('g', { id: 'slide02-formula' });
    svg.appendChild(formulaGroup);

    formulaGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 632,
        width: 1656,
        height: 132,
        rx: 26,
        fill: THEME.blueSoft,
        stroke: THEME.blue,
        'stroke-width': THEME.strokeWidth,
      }),
    );

    const formulaText = createSvgEl('text', {
      x: 960,
      y: 698,
      fill: THEME.blue,
      'font-family': THEME.fontFamily,
      'font-size': 46,
      'font-weight': 800,
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
    });
    formulaText.textContent = '5.0 ＝ 3.0 人本核心 × 前瞻科技';
    formulaGroup.appendChild(formulaText);

    // 底部無摩擦定義互動欄（點擊任一世代方塊可切換說明）
    const detailGroup = createSvgEl('g', { id: 'slide02-detail' });
    svg.appendChild(detailGroup);

    const detailBox = createSvgEl('rect', {
      x: 132,
      y: 794,
      width: 1656,
      height: 100,
      rx: 20,
      fill: THEME.white,
      stroke: THEME.border,
      'stroke-width': THEME.strokeWidth,
    });
    detailGroup.appendChild(detailBox);

    const detailPill = createPillTag(detailGroup, {
      id: 'slide02-detail-pill',
      x: 262,
      y: 844,
      text: '5.0 核心標準',
      variant: 'red',
      fontSize: 22,
      height: 48,
      paddingX: 38,
    });

    const detailText = createSvgEl('text', {
      x: 400,
      y: 844,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 28,
      'font-weight': 600,
      'dominant-baseline': 'central',
    });
    detailGroup.appendChild(detailText);

    // 左下品牌四色點（承接 Slide 01 滑移落地，並釘穩至 Slide 03）
    const brandDots = createBrandDots(svg, { id: 'slide02-dots', x: 142, y: 946, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    const selectEra = (idx) => {
      const target = ERAS[idx];
      if (!target) return;
      detailPill.textEl.textContent = idx === 4 ? '5.0 核心標準' : `行銷 ${target.ver}`;
      const newW = Math.ceil(detailPill.textEl.getBBox().width + 38);
      detailPill.rect.setAttribute('width', String(newW));
      detailPill.rect.setAttribute('x', String(-newW / 2));
      detailPill.rect.setAttribute('fill', idx === 4 ? THEME.red : target.fill);
      detailPill.textEl.setAttribute('fill', idx === 0 ? THEME.ink : THEME.white);

      detailText.setAttribute('x', String(262 + newW / 2 + 28));
      detailText.textContent = target.detail;

      eraRefs.forEach(({ group }, i) => {
        group.style.opacity = i === idx ? '1' : '0.82';
      });
    };

    eraRefs.forEach(({ group }, idx) => {
      group.addEventListener('click', (e) => {
        e.stopPropagation();
        selectEra(idx);
      });
    });

    selectEra(4);
    eraRefs.forEach(({ group }) => {
      group.style.opacity = '1';
    });

    // 初始 step-0 狀態
    const eraEls = eraRefs.map((r) => r.group);
    gsap.set(eraEls, { autoAlpha: 0, y: 24 });
    gsap.set([focusGroup, formulaGroup, detailGroup], { autoAlpha: 0 });
    gsap.set([formulaGroup, detailGroup], { y: 22 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    // Step 1：1.0 → 5.0 依序進場＋箭頭畫線串聯
    eraEls.forEach((el, idx) => {
      const offset = idx === 0 ? 0 : '-=0.14';
      tl.to(el, { autoAlpha: 1, y: 0, duration: 0.3, ease: 'back.out(1.2)' }, offset);
      if (arrowsDraw[idx]) {
        tl.to(
          arrowsDraw[idx].shaft.pathEl,
          { strokeDashoffset: 0, duration: 0.2, ease: 'power2.out' },
          '-=0.12',
        ).to(
          arrowsDraw[idx].head.pathEl,
          { strokeDashoffset: 0, duration: 0.12, ease: 'power2.out' },
          '-=0.06',
        );
      }
    });
    tl.to(ghostGroup, { autoAlpha: 0, duration: 0.15 }, '-=0.1');
    tl.addLabel('step-1');

    // Step 2：手繪標記 3.0 & 5.0、匯聚箭頭畫下、公式橫幅與無摩擦說明浮現
    tl.to(focusGroup, { autoAlpha: 1, duration: 0.32, ease: 'power2.out' })
      .to(
        [merge3Shaft.pathEl, merge5Shaft.pathEl],
        { strokeDashoffset: 0, duration: 0.38, ease: 'power2.out' },
        '-=0.12',
      )
      .to(
        [merge3Head.pathEl, merge5Head.pathEl],
        { strokeDashoffset: 0, duration: 0.15, ease: 'power2.out' },
        '-=0.08',
      )
      .to(formulaGroup, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'back.out(1.2)' }, '-=0.15')
      .to(detailGroup, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out' }, '-=0.18')
      .addLabel('step-2');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1', 'step-2'],
      reset: () => {
        selectEra(4);
        eraRefs.forEach(({ group }) => {
          group.style.opacity = '1';
        });
      },
    };
  },
};
