import gsap from 'gsap';
import {
  THEME,
  createArrowPath,
  createBrandDots,
  createPillTag,
  createRoughBox,
  createStageSvg,
  createSvgEl,
  prepareDrawPath,
} from '../components.js';

export default {
  id: 'slide-06',
  title: '理論檢視：3.0 人本界線 × 5.0 技術落地',
  transition: 'pan-right',
  notes: {
    'step-0':
      '看完三支廣告後，我們不看量化分數，先用行銷 3.0 人本界線（Y 軸）與 5.0 技術落地（X 軸）的座標系收束上半場結論。',
    'step-1':
      '以 0 點為基準：2020《Loretta》守住了上方 3.0 真誠情感，但當時語音技術還在左半部未到位；到了 2024《Dear Sydney》，生成技術跨到右半部能流暢寫信了，卻往下跌破 3.0 人本界線，由 AI 代筆引發排斥。',
    'step-2':
      '直到 2026《New Home》，才在右半部成熟多模態技術上重新拉回上方人本核心，成為唯一雙達標的案例。但定性理論上《New Home》勝出，業界量化評分系統與真實財務報表也這麼看嗎？接下來交給彥鼎繼續拆解。',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-06');
    container.appendChild(svg);

    // === 頁首區（與前 5 頁嚴格對齊 x=132, y=128 / 210）===
    const headerGroup = createSvgEl('g', { id: 'slide06-header' });
    svg.appendChild(headerGroup);

    const sectionPill = createPillTag(headerGroup, {
      id: 'slide06-section-pill',
      x: 132,
      y: 128,
      text: '理論檢視 · 3.0 與 5.0 定性總結',
      variant: 'blue',
      fontSize: 20,
      height: 44,
      paddingX: 38,
    });
    sectionPill.group.setAttribute('transform', `translate(${132 + sectionPill.width / 2}, 128)`);
    sectionPill.group.setAttribute('data-morph-id', 'section-pill');
    sectionPill.group.setAttribute('data-morph-type', 'shape');
    sectionPill.rect.setAttribute('data-morph-rect', 'true');

    const title = createSvgEl('text', {
      x: 132,
      y: 210,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 52,
      'font-weight': 800,
    });
    title.textContent = '三支皆從人本出發，成敗分在「界線」與「落地」';
    headerGroup.appendChild(title);

    // === 數學十字座標系幾何參數（安全邊界 x: 120~1800, y: 100~980）===
    const x0 = 1006; // 原點 X（左右象限各寬 560px）
    const y0 = 586; // 原點 Y（與頂部主標題保留充裕間距）
    const xLeft = 414;
    const xRight = 1618;
    const yBottom = 860;
    const yTop = 306;

    // 1. 主座標軸（X 軸：5.0 技術落地；Y 軸：3.0 人本界線）
    const axesGroup = createSvgEl('g', { id: 'slide06-axes' });
    svg.appendChild(axesGroup);

    const xAxis = createArrowPath(axesGroup, {
      id: 'slide06-x-axis',
      d: `M ${xLeft} ${y0} L ${xRight} ${y0}`,
      headPoints: `${xRight - 18},${y0 - 11} ${xRight + 2},${y0} ${xRight - 18},${y0 + 11}`,
      stroke: THEME.ink,
    });
    const yAxis = createArrowPath(axesGroup, {
      id: 'slide06-y-axis',
      d: `M ${x0} ${yBottom} L ${x0} ${yTop}`,
      headPoints: `${x0 - 11},${yTop + 18} ${x0},${yTop - 2} ${x0 + 11},${yTop + 18}`,
      stroke: THEME.ink,
    });
    const xAxisShaft = prepareDrawPath(xAxis.shaft);
    const xAxisHead = prepareDrawPath(xAxis.head);
    const yAxisShaft = prepareDrawPath(yAxis.shaft);
    const yAxisHead = prepareDrawPath(yAxis.head);

    // 軸名稱標示與原點 0 標記
    const axisLabelsGroup = createSvgEl('g', { id: 'slide06-axis-titles' });
    svg.appendChild(axisLabelsGroup);

    const yAxisTitle = createPillTag(axisLabelsGroup, {
      id: 'slide06-y-title',
      x: x0,
      y: 268,
      text: 'Y 軸｜3.0 人本界線',
      variant: 'black',
      fontSize: 20,
      height: 40,
      paddingX: 30,
    });

    const xAxisTitle = createPillTag(axisLabelsGroup, {
      id: 'slide06-x-title',
      x: 1712,
      y: y0,
      text: 'X 軸｜5.0 技術',
      variant: 'black',
      fontSize: 19,
      height: 40,
      paddingX: 26,
    });
    // 確保 X 軸標籤右緣嚴格留在安全邊界 x <= 1796 內
    const xPillRightEdge = 1712 + xAxisTitle.width / 2;
    if (xPillRightEdge > 1794) {
      const safeCenterX = 1794 - xAxisTitle.width / 2;
      xAxisTitle.group.setAttribute('transform', `translate(${safeCenterX}, ${y0})`);
    }
    void yAxisTitle;

    // 原點 0 點標記
    axisLabelsGroup.appendChild(
      createSvgEl('circle', {
        cx: x0,
        cy: y0,
        r: 6.5,
        fill: THEME.ink,
      }),
    );
    const originZeroTxt = createSvgEl('text', {
      x: x0 - 18,
      y: y0 + 26,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 21,
      'font-weight': 800,
      'text-anchor': 'end',
    });
    originZeroTxt.textContent = '0';
    axisLabelsGroup.appendChild(originZeroTxt);

    // === 2. 數學式「以 0 點為基準」雙向指示箭頭與旁註解說 ===
    const mathGuidesGroup = createSvgEl('g', { id: 'slide06-math-guides' });
    svg.appendChild(mathGuidesGroup);

    // ---- 左側 Y=0 基準延伸虛線 + 往上 / 往下箭頭 ----
    const yGuideX = 368;
    mathGuidesGroup.appendChild(
      createSvgEl('line', {
        x1: yGuideX - 14,
        y1: y0,
        x2: xLeft,
        y2: y0,
        stroke: THEME.border,
        'stroke-width': 2.5,
        'stroke-dasharray': '6 6',
      }),
    );
    mathGuidesGroup.appendChild(
      createSvgEl('circle', {
        cx: yGuideX,
        cy: y0,
        r: 5,
        fill: THEME.gray,
      }),
    );

    // Y > 0 往上箭頭（守住 3.0 界線）
    const yUpArrow = createArrowPath(mathGuidesGroup, {
      id: 'slide06-y-up-arrow',
      d: `M ${yGuideX} ${y0 - 16} L ${yGuideX} 370`,
      headPoints: `${yGuideX - 10},386 ${yGuideX},366 ${yGuideX + 10},386`,
      stroke: THEME.green,
    });
    const yUpTxt1 = createSvgEl('text', {
      x: yGuideX - 22,
      y: 456,
      fill: THEME.green,
      'font-family': THEME.fontFamily,
      'font-size': 26,
      'font-weight': 800,
      'text-anchor': 'end',
    });
    yUpTxt1.textContent = '✓ 守住 3.0 界線';
    const yUpTxt2 = createSvgEl('text', {
      x: yGuideX - 22,
      y: 492,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 21,
      'font-weight': 600,
      'text-anchor': 'end',
    });
    yUpTxt2.textContent = '人類主導真誠情感';
    mathGuidesGroup.appendChild(yUpTxt1);
    mathGuidesGroup.appendChild(yUpTxt2);

    // Y < 0 往下箭頭（越過 3.0 界線）
    const yDownArrow = createArrowPath(mathGuidesGroup, {
      id: 'slide06-y-down-arrow',
      d: `M ${yGuideX} ${y0 + 16} L ${yGuideX} 800`,
      headPoints: `${yGuideX - 10},784 ${yGuideX},804 ${yGuideX + 10},784`,
      stroke: THEME.red,
    });
    const yDownTxt1 = createSvgEl('text', {
      x: yGuideX - 22,
      y: 686,
      fill: THEME.red,
      'font-family': THEME.fontFamily,
      'font-size': 26,
      'font-weight': 800,
      'text-anchor': 'end',
    });
    yDownTxt1.textContent = '✕ 越過 3.0 界線';
    const yDownTxt2 = createSvgEl('text', {
      x: yGuideX - 22,
      y: 722,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 21,
      'font-weight': 600,
      'text-anchor': 'end',
    });
    yDownTxt2.textContent = 'AI 代筆取代心聲';
    mathGuidesGroup.appendChild(yDownTxt1);
    mathGuidesGroup.appendChild(yDownTxt2);

    // ---- 下方 X=0 基準延伸虛線 + 往右 / 往左箭頭 ----
    const xGuideY = 902;
    mathGuidesGroup.appendChild(
      createSvgEl('line', {
        x1: x0,
        y1: yBottom,
        x2: x0,
        y2: xGuideY + 14,
        stroke: THEME.border,
        'stroke-width': 2.5,
        'stroke-dasharray': '6 6',
      }),
    );
    mathGuidesGroup.appendChild(
      createSvgEl('circle', {
        cx: x0,
        cy: xGuideY,
        r: 5,
        fill: THEME.gray,
      }),
    );

    // X > 0 往右箭頭（5.0 生成技術流暢可用）
    const xRightArrow = createArrowPath(mathGuidesGroup, {
      id: 'slide06-x-right-arrow',
      d: `M ${x0 + 18} ${xGuideY} L 1548 ${xGuideY}`,
      headPoints: `1532,${xGuideY - 10} 1552,${xGuideY} 1532,${xGuideY + 10}`,
      stroke: THEME.blue,
    });
    const xRightTxt = createSvgEl('text', {
      x: x0 + 28,
      y: xGuideY + 42,
      fill: THEME.blue,
      'font-family': THEME.fontFamily,
      'font-size': 24,
      'font-weight': 800,
      'text-anchor': 'start',
    });
    xRightTxt.textContent = '✓ 5.0 技術流暢落地（自然語意／多模態）';
    mathGuidesGroup.appendChild(xRightTxt);

    // X < 0 往左箭頭（5.0 技術未到位）
    const xLeftArrow = createArrowPath(mathGuidesGroup, {
      id: 'slide06-x-left-arrow',
      d: `M ${x0 - 18} ${xGuideY} L 464 ${xGuideY}`,
      headPoints: `480,${xGuideY - 10} 460,${xGuideY} 480,${xGuideY + 10}`,
      stroke: THEME.gray,
    });
    const xLeftTxt = createSvgEl('text', {
      x: x0 - 28,
      y: xGuideY + 42,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 24,
      'font-weight': 800,
      'text-anchor': 'end',
    });
    xLeftTxt.textContent = '✕ 5.0 技術未到位（高摩擦／背指令）';
    mathGuidesGroup.appendChild(xLeftTxt);

    void yUpArrow;
    void yDownArrow;
    void xRightArrow;
    void xLeftArrow;

    // === 3. 四象限案例卡片與演進軌跡 ===
    // 左下空象限淡字說明
    const emptyQuadTxt = createSvgEl('text', {
      x: 706,
      y: 732,
      fill: '#A6A196',
      'font-family': THEME.fontFamily,
      'font-size': 23,
      'font-weight': 700,
      'text-anchor': 'middle',
    });
    emptyQuadTxt.textContent = '（無技術亦無人本 · 純噱頭區）';
    svg.appendChild(emptyQuadTxt);

    // 左上象限：2020 · Loretta (x=444..956, y=350..534)
    const cardLoretta = createSvgEl('g', { id: 'slide06-card-loretta' });
    svg.appendChild(cardLoretta);
    cardLoretta.appendChild(
      createSvgEl('rect', {
        x: 450,
        y: 356,
        width: 512,
        height: 184,
        rx: 24,
        fill: THEME.ink,
        opacity: 0.08,
      }),
    );
    cardLoretta.appendChild(
      createSvgEl('rect', {
        x: 444,
        y: 350,
        width: 512,
        height: 184,
        rx: 24,
        fill: THEME.white,
        stroke: THEME.blue,
        'stroke-width': THEME.strokeWidth,
      }),
    );
    const lorettaPill = createPillTag(cardLoretta, {
      id: 'slide06-pill-loretta',
      x: 472,
      y: 392,
      text: '敘事成功 · 產品斷層',
      variant: 'blue',
      fontSize: 19,
      height: 38,
      paddingX: 28,
    });
    lorettaPill.group.setAttribute(
      'transform',
      `translate(${472 + lorettaPill.width / 2}, 392)`,
    );
    const lorettaTitle = createSvgEl('text', {
      x: 472,
      y: 458,
      fill: THEME.blue,
      'font-family': THEME.fontFamily,
      'font-size': 36,
      'font-weight': 800,
    });
    lorettaTitle.textContent = '2020 · Loretta';
    const lorettaDesc = createSvgEl('text', {
      x: 472,
      y: 504,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 22,
      'font-weight': 600,
    });
    lorettaDesc.textContent = '有人本初心，但傳統語音助理未落地';
    cardLoretta.appendChild(lorettaTitle);
    cardLoretta.appendChild(lorettaDesc);

    // 右下象限：2024 · Dear Sydney (x=1056..1580, y=636..820)
    const cardSydney = createSvgEl('g', { id: 'slide06-card-sydney' });
    svg.appendChild(cardSydney);
    cardSydney.appendChild(
      createSvgEl('rect', {
        x: 1062,
        y: 642,
        width: 524,
        height: 184,
        rx: 24,
        fill: THEME.ink,
        opacity: 0.08,
      }),
    );
    cardSydney.appendChild(
      createSvgEl('rect', {
        x: 1056,
        y: 636,
        width: 524,
        height: 184,
        rx: 24,
        fill: THEME.white,
        stroke: THEME.red,
        'stroke-width': THEME.strokeWidth,
      }),
    );
    const sydneyPill = createPillTag(cardSydney, {
      id: 'slide06-pill-sydney',
      x: 1084,
      y: 678,
      text: '技術到位 · 破壞 3.0',
      variant: 'red',
      fontSize: 19,
      height: 38,
      paddingX: 28,
    });
    sydneyPill.group.setAttribute(
      'transform',
      `translate(${1084 + sydneyPill.width / 2}, 678)`,
    );
    const sydneyTitle = createSvgEl('text', {
      x: 1084,
      y: 744,
      fill: THEME.red,
      'font-family': THEME.fontFamily,
      'font-size': 36,
      'font-weight': 800,
    });
    sydneyTitle.textContent = '2024 · Dear Sydney';
    const sydneyDesc = createSvgEl('text', {
      x: 1084,
      y: 790,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 22,
      'font-weight': 600,
    });
    sydneyDesc.textContent = '已能流暢寫信，卻越界代筆引發排斥';
    cardSydney.appendChild(sydneyTitle);
    cardSydney.appendChild(sydneyDesc);

    // 右上黃金象限：2026 · New Home (x=1056..1580, y=346..534) + Rough.js 手繪綠框
    const cardNewHome = createSvgEl('g', { id: 'slide06-card-newhome' });
    svg.appendChild(cardNewHome);
    cardNewHome.appendChild(
      createSvgEl('rect', {
        x: 1063,
        y: 353,
        width: 524,
        height: 188,
        rx: 24,
        fill: THEME.ink,
        opacity: 0.14,
      }),
    );
    cardNewHome.appendChild(
      createSvgEl('rect', {
        x: 1056,
        y: 346,
        width: 524,
        height: 188,
        rx: 24,
        fill: THEME.green,
        stroke: THEME.ink,
        'stroke-width': THEME.strokeWidth,
      }),
    );
    const nhPill = createPillTag(cardNewHome, {
      id: 'slide06-pill-newhome',
      x: 1084,
      y: 390,
      text: '★ 唯一滿足 3.0 ＋ 5.0',
      variant: 'black',
      fontSize: 19,
      height: 38,
      paddingX: 28,
    });
    nhPill.group.setAttribute('transform', `translate(${1084 + nhPill.width / 2}, 390)`);
    const nhTitle = createSvgEl('text', {
      x: 1084,
      y: 458,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 38,
      'font-weight': 800,
    });
    nhTitle.textContent = '2026 · New Home';
    const nhDesc = createSvgEl('text', {
      x: 1084,
      y: 504,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 22,
      'font-weight': 700,
      opacity: 0.95,
    });
    nhDesc.textContent = '親子主導情感 × 串接相簿無縫共創';
    cardNewHome.appendChild(nhTitle);
    cardNewHome.appendChild(nhDesc);

    const roughWinnerGroup = createSvgEl('g', { id: 'slide06-rough-winner' });
    svg.appendChild(roughWinnerGroup);
    createRoughBox(svg, roughWinnerGroup, {
      id: 'slide06-rough-newhome',
      x: 1042,
      y: 332,
      width: 552,
      height: 216,
      stroke: THEME.green,
      fill: 'none',
      roughness: 1.4,
      seed: 62,
    });

    // === 4. 六年演進軌跡箭頭（2020 左上 → 2024 右下 → 2026 右上）===
    const arc1 = createArrowPath(svg, {
      id: 'slide06-arc-2020-2024',
      d: 'M 960 494 C 1002 536 1014 630 1050 680',
      headPoints: '1034,676 1052,683 1049,664',
      stroke: THEME.gray,
    });
    const arc2 = createArrowPath(svg, {
      id: 'slide06-arc-2024-2026',
      d: 'M 1318 630 L 1318 556',
      headPoints: '1307,572 1318,553 1329,572',
      stroke: THEME.green,
    });
    const arc1Shaft = prepareDrawPath(arc1.shaft);
    const arc1Head = prepareDrawPath(arc1.head);
    const arc2Shaft = prepareDrawPath(arc2.shaft);
    const arc2Head = prepareDrawPath(arc2.head);

    // 左下常駐四色品牌點（承接前頁）
    const brandDots = createBrandDots(svg, { id: 'slide06-dots', x: 142, y: 946, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // === 5. 單一 GSAP Timeline（支援雙向 tweenTo 完整還原，搭配 pacing.js 自動一氣呵成）===
    gsap.set([axisLabelsGroup, mathGuidesGroup, emptyQuadTxt, roughWinnerGroup], { autoAlpha: 0 });
    gsap.set([cardLoretta, cardSydney, cardNewHome], { autoAlpha: 0, y: 20 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    // Step 1：畫出 X / Y 座標軸 ＋ 原點雙向基準箭頭 → 依序浮現 2020 Loretta 與 2024 Dear Sydney
    tl.to(
      [xAxisShaft.pathEl, yAxisShaft.pathEl],
      { strokeDashoffset: 0, duration: 0.42, ease: 'power2.out' },
    )
      .to(
        [xAxisHead.pathEl, yAxisHead.pathEl],
        { strokeDashoffset: 0, duration: 0.14, ease: 'power2.out' },
        '-=0.1',
      )
      .to([axisLabelsGroup, mathGuidesGroup, emptyQuadTxt], {
        autoAlpha: 1,
        duration: 0.32,
        ease: 'power2.out',
      }, '-=0.18')
      .to(cardLoretta, { autoAlpha: 1, y: 0, duration: 0.34, ease: 'back.out(1.2)' }, '-=0.12')
      .to(arc1Shaft.pathEl, { strokeDashoffset: 0, duration: 0.28, ease: 'power2.inOut' }, '-=0.08')
      .to(arc1Head.pathEl, { strokeDashoffset: 0, duration: 0.12, ease: 'power2.out' }, '-=0.06')
      .to(cardSydney, { autoAlpha: 1, y: 0, duration: 0.34, ease: 'back.out(1.2)' }, '-=0.08')
      .addLabel('step-1');

    // Step 2：垂直跨越 3.0 界線向上衝入右上黃金象限 → 2026 New Home ＋ 手繪綠框強調
    tl.to(arc2Shaft.pathEl, { strokeDashoffset: 0, duration: 0.24, ease: 'power2.out' })
      .to(arc2Head.pathEl, { strokeDashoffset: 0, duration: 0.12, ease: 'power2.out' }, '-=0.06')
      .to(cardNewHome, { autoAlpha: 1, y: 0, duration: 0.38, ease: 'back.out(1.3)' }, '-=0.08')
      .to(roughWinnerGroup, { autoAlpha: 1, duration: 0.26, ease: 'power2.out' }, '-=0.14')
      .addLabel('step-2');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1', 'step-2'],
    };
  },
};
