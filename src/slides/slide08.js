import gsap from 'gsap';
import {
  THEME,
  createBrandDots,
  createPillTag,
  createStageSvg,
  createSvgEl,
} from '../components.js';

const ADPLAN_CASES = [
  {
    id: 'loretta',
    name: '2020 · Loretta',
    grade: 'A 級 · 第 1 名',
    note: '策略連結強，但看不出產品零變現',
    bg: THEME.blueSoft,
    border: THEME.blue,
    color: THEME.blue,
    noteColor: '#3F3D38',
    dashed: false,
  },
  {
    id: 'sydney',
    name: '2024 · Dear Sydney',
    grade: '無評分',
    note: '非超級盃（依標準推估亦會拿高分）',
    bg: '#F3F1EC',
    border: '#9E998E',
    color: '#57544D',
    noteColor: THEME.red,
    dashed: true,
  },
  {
    id: 'newhome',
    name: '2026 · New Home',
    grade: 'A 級 · 第 1 名',
    note: '相簿介面與品牌連結度極高',
    bg: THEME.greenSoft,
    border: THEME.green,
    color: THEME.green,
    noteColor: '#3F3D38',
    dashed: false,
  },
];

export default {
  id: 'slide-08',
  title: '外部實證評估：ADPLAN 與 System1 對照',
  transition: 'pan-right',
  notes: {
    'step-0':
      '接著把兩把尺套進三支廣告，依 2020、2024、2026 時間順序排列。',
    'step-1':
      '先看 Kellogg ADPLAN：2020《Loretta》與 2026《New Home》都拿下 A 級第 1 名；中間 2024《Dear Sydney》因非超級盃沒有官方評分，但照它的品牌與產品連結標準推估，其實在 ADPLAN 應該也會拿高分。接著按一下，我們加入 System1 情感分數一起看！',
    'step-2':
      '加入 System1 星級量表後三大盲點一目了然：第一，2020《Loretta》只有 2.2 星，是因為悲傷催淚被系統的正向偏好扣分壓低（其實高達 87% 觀眾產生強烈情緒）；第二，2024《Dear Sydney》高達 4.4 星卻一週撤播，因為大眾均值掩蓋了少數創作者的強烈抵制；第三，2026《New Home》3.3 星表面看似普通，但對比同年 2026 AI 同類均值 2.1 星足足高出 1.2 星！因此我們推論：Google 內部在給《Dear Sydney》亮綠燈前，應該也跑過類似評分機制並高分通過，卻因系統盲點未能預警！',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-08');
    container.appendChild(svg);

    // === 頁首區 ===
    const headerGroup = createSvgEl('g', { id: 'slide08-header' });
    svg.appendChild(headerGroup);

    const sectionPill = createPillTag(headerGroup, {
      id: 'slide08-section-pill',
      x: 132,
      y: 128,
      text: '外部實證評估 · 依時間序對照 ADPLAN 與 System1',
      variant: 'blue',
      fontSize: 21.5,
      height: 46,
      paddingX: 38,
    });
    sectionPill.group.setAttribute('transform', `translate(${132 + sectionPill.width / 2}, 128)`);
    sectionPill.group.setAttribute('data-morph-id', 'section-pill');
    sectionPill.group.setAttribute('data-morph-type', 'shape');
    sectionPill.rect.setAttribute('data-morph-rect', 'true');

    const title = createSvgEl('text', {
      x: 132,
      y: 206,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 50,
      'font-weight': 800,
    });
    title.textContent = '實證評分對照：高分可能撤播，低分也可能是系統偏誤';
    headerGroup.appendChild(title);

    // 共用斜紋 pattern（用於 Dear Sydney 4.4★ 警示紅柱）
    const defs = createSvgEl('defs');
    const pat = createSvgEl('pattern', {
      id: 'slide08-warn-hatch',
      width: 14,
      height: 14,
      patternTransform: 'rotate(45 0 0)',
      patternUnits: 'userSpaceOnUse',
    });
    pat.appendChild(
      createSvgEl('line', {
        x1: 0,
        y1: 0,
        x2: 0,
        y2: 14,
        stroke: THEME.white,
        'stroke-width': 3.5,
        'stroke-opacity': 0.26,
      }),
    );
    defs.appendChild(pat);

    const clipStep1 = createSvgEl('clipPath', { id: 'slide08-clip-step1' });
    clipStep1.appendChild(
      createSvgEl('rect', { x: 132, y: 242, width: 312, height: 140, rx: 22 }),
    );
    const clipStep2 = createSvgEl('clipPath', { id: 'slide08-clip-step2' });
    clipStep2.appendChild(
      createSvgEl('rect', { x: 132, y: 400, width: 312, height: 432, rx: 22 }),
    );
    defs.appendChild(clipStep1);
    defs.appendChild(clipStep2);
    svg.appendChild(defs);

    // =========================================================================
    // ROW 1：STEP 1 · 理性策略 Kellogg ADPLAN（Step 1 先在畫面正中央，Step 2 往上移）
    // 最終定錨位置 y: 242..382 (高 140)，初始置中偏移 y: +210 -> y: 452..592
    // =========================================================================
    const kelloggRowGroup = createSvgEl('g', { id: 'slide08-kellogg-row' });
    svg.appendChild(kelloggRowGroup);

    // 左側對稱深色標題方塊 (x=132..444, y=242..382)
    kelloggRowGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 242,
        width: 312,
        height: 140,
        rx: 22,
        fill: THEME.ink,
      }),
    );
    kelloggRowGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 242,
        width: 312,
        height: 13,
        fill: THEME.blue,
        'clip-path': 'url(#slide08-clip-step1)',
      }),
    );
    const step1Kicker = createPillTag(kelloggRowGroup, {
      id: 'slide08-step1-kicker',
      x: 240,
      y: 280,
      text: 'STEP 1 · 理性策略',
      variant: 'blue',
      fontSize: 20.5,
      height: 40,
      paddingX: 28,
    });
    step1Kicker.group.setAttribute(
      'transform',
      `translate(${154 + step1Kicker.width / 2}, 280)`,
    );

    const step1Name = createSvgEl('text', {
      x: 154,
      y: 330,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 31.5,
      'font-weight': 800,
    });
    step1Name.textContent = 'Kellogg ADPLAN';
    const step1Sub = createSvgEl('text', {
      x: 154,
      y: 364,
      fill: '#EAE7E0',
      'font-family': THEME.fontFamily,
      'font-size': 21,
      'font-weight': 700,
    });
    step1Sub.textContent = '商學院評級（A ～ D 級）';
    kelloggRowGroup.appendChild(step1Name);
    kelloggRowGroup.appendChild(step1Sub);

    // 右側三張時間序 ADPLAN 卡（x=468 / 916 / 1364，寬 424，間距 24）
    const colStartX = 468;
    const colW = 424;
    const colGap = 24;

    ADPLAN_CASES.forEach((c, idx) => {
      const cx = colStartX + idx * (colW + colGap);
      const cg = createSvgEl('g', { id: `slide08-adplan-${c.id}` });
      kelloggRowGroup.appendChild(cg);

      cg.appendChild(
        createSvgEl('rect', {
          x: cx,
          y: 242,
          width: colW,
          height: 140,
          rx: 22,
          fill: c.bg,
          stroke: c.border,
          'stroke-width': THEME.strokeWidth,
          'stroke-dasharray': c.dashed ? '10 7' : undefined,
        }),
      );

      const caseLbl = createSvgEl('text', {
        x: cx + 18,
        y: 292,
        fill: c.dashed ? '#4A4842' : c.color,
        'font-family': THEME.fontFamily,
        'font-size': 22.5,
        'font-weight': 800,
      });
      caseLbl.textContent = c.name;

      const gradeLbl = createSvgEl('text', {
        x: cx + colW - 18,
        y: 293,
        fill: c.color,
        'font-family': THEME.fontFamily,
        'font-size': 26,
        'font-weight': 800,
        'text-anchor': 'end',
      });
      gradeLbl.textContent = c.grade;

      const noteLbl = createSvgEl('text', {
        x: cx + 18,
        y: 350,
        fill: c.noteColor,
        'font-family': THEME.fontFamily,
        'font-size': 22,
        'font-weight': 700,
      });
      noteLbl.textContent = c.note;

      cg.appendChild(caseLbl);
      cg.appendChild(gradeLbl);
      cg.appendChild(noteLbl);
    });

    // =========================================================================
    // ROW 2：STEP 2 · 直覺情感 System1 直立星級柱狀圖（Step 2 按一下後展開）
    // y: 400..832 (高 432)
    // =========================================================================
    const system1RowGroup = createSvgEl('g', { id: 'slide08-system1-row' });
    svg.appendChild(system1RowGroup);

    // 左側完全對稱標題方塊（與 STEP 1 同寬 312、同字級 31px）
    system1RowGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 400,
        width: 312,
        height: 432,
        rx: 22,
        fill: THEME.ink,
      }),
    );
    system1RowGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 400,
        width: 312,
        height: 13,
        fill: THEME.green,
        'clip-path': 'url(#slide08-clip-step2)',
      }),
    );
    const step2Kicker = createPillTag(system1RowGroup, {
      id: 'slide08-step2-kicker',
      x: 240,
      y: 444,
      text: 'STEP 2 · 直覺情感',
      variant: 'green',
      fontSize: 20.5,
      height: 40,
      paddingX: 28,
    });
    step2Kicker.group.setAttribute(
      'transform',
      `translate(${154 + step2Kicker.width / 2}, 444)`,
    );

    const step2Name = createSvgEl('text', {
      x: 154,
      y: 496,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 31.5,
      'font-weight': 800,
    });
    step2Name.textContent = 'System1 星級';
    const step2Sub = createSvgEl('text', {
      x: 154,
      y: 532,
      fill: '#EAE7E0',
      'font-family': THEME.fontFamily,
      'font-size': 21,
      'font-weight': 700,
    });
    step2Sub.textContent = '情緒前測（滿分 5.9 星）';
    system1RowGroup.appendChild(step2Name);
    system1RowGroup.appendChild(step2Sub);

    // 左下基準線圖例（僅適用於 2026）
    system1RowGroup.appendChild(
      createSvgEl('line', {
        x1: 154,
        y1: 718,
        x2: 422,
        y2: 718,
        stroke: '#3F3F46',
        'stroke-width': 2,
      }),
    );
    const legTitle = createSvgEl('text', {
      x: 154,
      y: 754,
      fill: '#D4D0C8',
      'font-family': THEME.fontFamily,
      'font-size': 20,
      'font-weight': 800,
    });
    legTitle.textContent = '同類對照基準（僅 2026）：';
    system1RowGroup.appendChild(legTitle);

    system1RowGroup.appendChild(
      createSvgEl('line', {
        x1: 154,
        y1: 792,
        x2: 182,
        y2: 792,
        stroke: '#E5E7EB',
        'stroke-width': 3.5,
        'stroke-dasharray': '6 5',
      }),
    );
    const legVal = createSvgEl('text', {
      x: 192,
      y: 800,
      fill: '#FFFFFF',
      'font-family': THEME.fontFamily,
      'font-size': 20.5,
      'font-weight': 800,
    });
    legVal.textContent = '2.1★ 2026 AI 同類均值';
    system1RowGroup.appendChild(legVal);

    // 右側 System1 三欄直立柱狀圖主白框 (x=468..1788, y=400..832)
    system1RowGroup.appendChild(
      createSvgEl('rect', {
        x: 474,
        y: 406,
        width: 1320,
        height: 432,
        rx: 22,
        fill: THEME.ink,
        opacity: 0.08,
      }),
    );
    system1RowGroup.appendChild(
      createSvgEl('rect', {
        x: 468,
        y: 400,
        width: 1320,
        height: 432,
        rx: 22,
        fill: THEME.white,
        stroke: THEME.ink,
        'stroke-width': THEME.strokeWidth,
      }),
    );

    // 與上方三欄 1:1 垂直對齊的分隔線 (x = 904, 1352)
    system1RowGroup.appendChild(
      createSvgEl('line', { x1: 904, y1: 416, x2: 904, y2: 816, stroke: '#E8E4DC', 'stroke-width': 2 }),
    );
    system1RowGroup.appendChild(
      createSvgEl('line', { x1: 1352, y1: 416, x2: 1352, y2: 816, stroke: '#E8E4DC', 'stroke-width': 2 }),
    );

    // Y 軸星級刻度（0★ 在 y=810，5.9★ 在 y=578，留足上方卡片呼吸空間且放大刻度字級）
    const baseY = 810;
    const maxH = 232;
    const starToY = (s) => Math.round((baseY - (s / 5.9) * maxH) * 10) / 10;

    [
      { s: 5.9, label: '5.9★', endX: 1764 },
      { s: 4.0, label: '4.0★', endX: 1764 },
      { s: 2.0, label: '2.0★', endX: 1352 },
    ].forEach((tk) => {
      const ty = starToY(tk.s);
      system1RowGroup.appendChild(
        createSvgEl('line', {
          x1: 548,
          y1: ty,
          x2: tk.endX,
          y2: ty,
          stroke: '#EFECE5',
          'stroke-width': 2,
        }),
      );
      const t = createSvgEl('text', {
        x: 538,
        y: ty + 7,
        fill: '#4A4842',
        'font-family': THEME.fontFamily,
        'font-size': 21,
        'font-weight': 800,
        'text-anchor': 'end',
      });
      t.textContent = tk.label;
      system1RowGroup.appendChild(t);
    });

    // 0★ 底部實線基準
    system1RowGroup.appendChild(
      createSvgEl('line', {
        x1: 548,
        y1: baseY,
        x2: 1764,
        y2: baseY,
        stroke: THEME.ink,
        'stroke-width': THEME.strokeWidth,
        'stroke-linecap': 'round',
      }),
    );
    const zeroStarLbl = createSvgEl('text', {
      x: 538,
      y: baseY + 7,
      fill: '#4A4842',
      'font-family': THEME.fontFamily,
      'font-size': 21,
      'font-weight': 800,
      'text-anchor': 'end',
    });
    zeroStarLbl.textContent = '0★';
    system1RowGroup.appendChild(zeroStarLbl);

    // 三欄上方解讀小卡（y: 414..548，高 134，放大字級便於大型投影幕遠距閱讀）
    const buildTopInsight = ({ x, w, bg, stroke, starText, badgeText, badgeVariant, line1, line2 }) => {
      const ig = createSvgEl('g');
      system1RowGroup.appendChild(ig);
      ig.appendChild(
        createSvgEl('rect', {
          x,
          y: 414,
          width: w,
          height: 134,
          rx: 18,
          fill: bg,
          stroke,
          'stroke-width': 2.5,
        }),
      );
      const st = createSvgEl('text', {
        x: x + 18,
        y: 457,
        fill: stroke,
        'font-family': THEME.fontFamily,
        'font-size': 31,
        'font-weight': 800,
      });
      st.textContent = starText;
      ig.appendChild(st);

      const bp = createPillTag(ig, {
        x: x + 190,
        y: 445,
        text: badgeText,
        variant: badgeVariant,
        fontSize: 20.5,
        height: 38,
        paddingX: 24,
      });
      bp.group.setAttribute('transform', `translate(${x + 132 + bp.width / 2}, 445)`);

      const l1 = createSvgEl('text', {
        x: x + 18,
        y: 498,
        fill: THEME.ink,
        'font-family': THEME.fontFamily,
        'font-size': 22.5,
        'font-weight': 800,
      });
      l1.textContent = line1;
      const l2 = createSvgEl('text', {
        x: x + 18,
        y: 532,
        fill: '#3F3D38',
        'font-family': THEME.fontFamily,
        'font-size': 21,
        'font-weight': 700,
      });
      l2.textContent = line2;
      ig.appendChild(l1);
      ig.appendChild(l2);
      return ig;
    };

    const insight1 = buildTopInsight({
      x: 482,
      w: 410,
      bg: THEME.blueSoft,
      stroke: THEME.blue,
      starText: '2.2 星',
      badgeText: '↑ 被系統壓低',
      badgeVariant: 'blue',
      line1: '悲傷遭折價（87% 強烈情緒）',
      line2: '系統偏好正向歡樂，解讀須放心中',
    });
    const insight2 = buildTopInsight({
      x: 918,
      w: 420,
      bg: THEME.redSoft,
      stroke: THEME.red,
      starText: '4.4 星',
      badgeText: '✕ 假高分撤播',
      badgeVariant: 'red',
      line1: '大眾均值掩蓋少數強烈反彈',
      line2: '5–10% 創作者與媒體抵制致下架',
    });
    const insight3 = buildTopInsight({
      x: 1364,
      w: 408,
      bg: THEME.greenSoft,
      stroke: THEME.green,
      starText: '3.3 星',
      badgeText: '✓ 同類突圍',
      badgeVariant: 'green',
      line1: '勝 2026 AI 同類均值 +1.2★',
      line2: '表面普通，對比同類 2.1★ 顯著領先',
    });

    // === 三根直立分數柱（純矩形 attr y/height 平滑生長，文字與標籤獨立柔和浮現，絕不壓縮變形）===
    // 1. 2020 Loretta (2.2★) + 上方被壓制虛線框
    const y22 = starToY(2.2); // ~716
    const h22 = baseY - y22;
    const barLorettaGroup = createSvgEl('g', { id: 'slide08-bar-loretta' });
    system1RowGroup.appendChild(barLorettaGroup);

    const bar1GhostMeta = createSvgEl('g');
    bar1GhostMeta.appendChild(
      createSvgEl('rect', {
        x: 584,
        y: 604,
        width: 228,
        height: y22 - 604,
        rx: 14,
        fill: THEME.blueSoft,
        stroke: THEME.blue,
        'stroke-width': 2.5,
        'stroke-dasharray': '7 5',
      }),
    );
    const ghostT1 = createSvgEl('text', {
      x: 698,
      y: 651,
      fill: THEME.blue,
      'font-family': THEME.fontFamily,
      'font-size': 21.5,
      'font-weight': 800,
      'text-anchor': 'middle',
    });
    ghostT1.textContent = '↑ 87% 強烈有感';
    const ghostT2 = createSvgEl('text', {
      x: 698,
      y: 689,
      fill: THEME.blue,
      'font-family': THEME.fontFamily,
      'font-size': 21,
      'font-weight': 800,
      'text-anchor': 'middle',
    });
    ghostT2.textContent = '遭悲傷扣分壓制';
    bar1GhostMeta.appendChild(ghostT1);
    bar1GhostMeta.appendChild(ghostT2);
    barLorettaGroup.appendChild(bar1GhostMeta);

    const bar1Rect = createSvgEl('rect', {
      x: 616,
      y: baseY,
      width: 164,
      height: 0,
      rx: 12,
      fill: THEME.blue,
      stroke: THEME.ink,
      'stroke-width': THEME.strokeWidth,
    });
    barLorettaGroup.appendChild(bar1Rect);

    const b1Val = createSvgEl('text', {
      x: 698,
      y: y22 + h22 / 2 + 9,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 27,
      'font-weight': 800,
      'text-anchor': 'middle',
    });
    b1Val.textContent = '2.2★';
    barLorettaGroup.appendChild(b1Val);

    // 2. 2024 Dear Sydney (4.4★ 警示斜紋紅柱)
    const y44 = starToY(4.4); // ~628
    const h44 = baseY - y44;
    const barSydneyGroup = createSvgEl('g', { id: 'slide08-bar-sydney' });
    system1RowGroup.appendChild(barSydneyGroup);

    const bar2Rect = createSvgEl('rect', {
      x: 1050,
      y: baseY,
      width: 156,
      height: 0,
      rx: 14,
      fill: THEME.red,
      stroke: THEME.ink,
      'stroke-width': THEME.strokeWidth,
    });
    const bar2HatchRect = createSvgEl('rect', {
      x: 1050,
      y: baseY,
      width: 156,
      height: 0,
      rx: 14,
      fill: 'url(#slide08-warn-hatch)',
      stroke: THEME.ink,
      'stroke-width': THEME.strokeWidth,
    });
    barSydneyGroup.appendChild(bar2Rect);
    barSydneyGroup.appendChild(bar2HatchRect);

    const b2Val = createSvgEl('text', {
      x: 1128,
      y: y44 + h44 / 2 + 8,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 27,
      'font-weight': 800,
      'text-anchor': 'middle',
    });
    b2Val.textContent = '4.4★';
    barSydneyGroup.appendChild(b2Val);

    // 3. 2026 New Home (3.3★) + 僅限 2026 右欄的 2.1★ AI 同類均值虛線與 +1.2★ 括號
    const y33 = starToY(3.3); // ~672
    const h33 = baseY - y33;
    const y21 = starToY(2.1); // ~720
    const barNewHomeGroup = createSvgEl('g', { id: 'slide08-bar-newhome' });
    system1RowGroup.appendChild(barNewHomeGroup);

    const bar3BenchMeta = createSvgEl('g');
    // 2026 專屬 2.1★ AI 同類均值水平虛線 (x: 1368..1768)
    bar3BenchMeta.appendChild(
      createSvgEl('line', {
        x1: 1368,
        y1: y21,
        x2: 1768,
        y2: y21,
        stroke: '#57544D',
        'stroke-width': 3,
        'stroke-dasharray': '8 6',
      }),
    );

    const bar3Rect = createSvgEl('rect', {
      x: 1380,
      y: baseY,
      width: 148,
      height: 0,
      rx: 14,
      fill: THEME.green,
      stroke: THEME.ink,
      'stroke-width': THEME.strokeWidth,
    });
    barNewHomeGroup.appendChild(bar3BenchMeta);
    barNewHomeGroup.appendChild(bar3Rect);

    const b3Val = createSvgEl('text', {
      x: 1454,
      y: y33 + h33 / 2 + 9,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 27,
      'font-weight': 800,
      'text-anchor': 'middle',
    });
    b3Val.textContent = '3.3★';
    barNewHomeGroup.appendChild(b3Val);

    // +1.2★ 勝同類差距括號 + 2.1★ AI 同類均值標籤（必須先掛載至 DOM 再呼叫 createPillTag 確保 getBBox 精準測寬）
    const bar3RightAnnotations = createSvgEl('g');
    barNewHomeGroup.appendChild(bar3RightAnnotations);
    bar3RightAnnotations.appendChild(
      createSvgEl('path', {
        d: `M 1538 ${y33} L 1552 ${y33} L 1552 ${y21} L 1538 ${y21}`,
        fill: 'none',
        stroke: THEME.green,
        'stroke-width': 3,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }),
    );
    const deltaPill = createPillTag(bar3RightAnnotations, {
      id: 'slide08-delta-pill',
      x: 1662,
      y: (y33 + y21) / 2 - 5,
      text: '+1.2★ 勝同類',
      variant: 'green',
      fontSize: 20.5,
      height: 39,
      paddingX: 22,
    });
    deltaPill.group.setAttribute(
      'transform',
      `translate(${1562 + deltaPill.width / 2}, ${(y33 + y21) / 2 - 5})`,
    );

    const avgPill = createPillTag(bar3RightAnnotations, {
      id: 'slide08-ai-avg-pill',
      x: 1662,
      y: y21 + 30,
      text: '2.1★ AI 同類均值',
      variant: 'outline',
      fontSize: 20,
      height: 38,
      paddingX: 20,
    });
    avgPill.rect.setAttribute('fill', '#EFECE6');
    avgPill.rect.setAttribute('stroke', '#757575');
    avgPill.rect.setAttribute('stroke-width', '2');
    avgPill.group.setAttribute(
      'transform',
      `translate(${1562 + avgPill.width / 2}, ${y21 + 30})`,
    );

    // =========================================================================
    // 底部 Google 內部亮綠燈盲點推論橫幅 (y: 848..916)
    // =========================================================================
    const deductionGroup = createSvgEl('g', { id: 'slide08-deduction' });
    svg.appendChild(deductionGroup);

    deductionGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 848,
        width: 1656,
        height: 68,
        rx: 18,
        fill: THEME.ink,
      }),
    );
    const deductionTxt = createSvgEl('text', {
      x: 960,
      y: 882,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 25,
      'font-weight': 800,
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
    });
    deductionTxt.textContent =
      '推論：依標準《Sydney》在 ADPLAN 亦應拿高分——Google 內部亮綠燈前應也通過類似評分機制，卻因系統盲點未能預警！';
    deductionGroup.appendChild(deductionTxt);

    // 左下四色點
    const brandDots = createBrandDots(svg, { id: 'slide08-dots', x: 142, y: 946, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // === GSAP 單一時間軸：Step 1 Kellogg 置中登場 → 按一下 Step 2 從容平滑上移並依序展開 System1 ===
    gsap.set(kelloggRowGroup, { autoAlpha: 0, y: 234 });
    gsap.set(system1RowGroup, { autoAlpha: 0, y: 20 });
    gsap.set([insight1, insight2, insight3], { autoAlpha: 0, y: 10 });
    gsap.set([bar1Rect, bar2Rect, bar2HatchRect, bar3Rect], { autoAlpha: 0 });
    gsap.set([b1Val, bar1GhostMeta, b2Val, b3Val, bar3BenchMeta, bar3RightAnnotations], {
      autoAlpha: 0,
      y: 6,
    });
    gsap.set(deductionGroup, { autoAlpha: 0, y: 12 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    // Step 1：Kellogg ADPLAN 在畫面中央大器登場
    tl.to(kelloggRowGroup, {
      autoAlpha: 1,
      y: 210,
      duration: 0.55,
      ease: 'power3.out',
    }).addLabel('step-1');

    // Step 2（按一下，再提速 10% 約 1.40s，維持平滑分層無急促彈跳或文字壓縮）：
    // 1) Kellogg 列平滑上移至頂部
    tl.to(kelloggRowGroup, {
      y: 0,
      duration: 0.6,
      ease: 'power2.inOut',
    })
      // 2) System1 外框與座標底線柔和浮現
      .to(
        system1RowGroup,
        { autoAlpha: 1, y: 0, duration: 0.464, ease: 'power2.out' },
        '-=0.382',
      )
      // 3) 2020 Loretta 柱體平滑長高 ＋ 摘要卡與 87% 虛線框淡入
      .set(bar1Rect, { autoAlpha: 1 }, '-=0.182')
      .to(
        bar1Rect,
        { attr: { y: y22, height: h22 }, duration: 0.464, ease: 'power3.out' },
        '<',
      )
      .to(
        [insight1, b1Val, bar1GhostMeta],
        { autoAlpha: 1, y: 0, duration: 0.355, ease: 'power2.out' },
        '<0.095',
      )
      // 4) 2024 Dear Sydney 紅柱平滑長高 ＋ 摘要卡淡入
      .set([bar2Rect, bar2HatchRect], { autoAlpha: 1 }, '-=0.314')
      .to(
        [bar2Rect, bar2HatchRect],
        { attr: { y: y44, height: h44 }, duration: 0.491, ease: 'power3.out' },
        '<',
      )
      .to(
        [insight2, b2Val],
        { autoAlpha: 1, y: 0, duration: 0.355, ease: 'power2.out' },
        '<0.109',
      )
      // 5) 2026 New Home 綠柱平滑長高 ＋ 同類 2.1★ 基準與 +1.2★ 括號淡入
      .set(bar3Rect, { autoAlpha: 1 }, '-=0.327')
      .to(
        bar3Rect,
        { attr: { y: y33, height: h33 }, duration: 0.477, ease: 'power3.out' },
        '<',
      )
      .to(
        [insight3, bar3BenchMeta, b3Val, bar3RightAnnotations],
        { autoAlpha: 1, y: 0, duration: 0.368, ease: 'power2.out' },
        '<0.109',
      )
      // 6) 最後收束底部 Google 內部綠燈盲點推論黑框
      .to(
        deductionGroup,
        { autoAlpha: 1, y: 0, duration: 0.355, ease: 'power2.out' },
        '-=0.15',
      )
      .addLabel('step-2');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1', 'step-2'],
    };
  },
};
