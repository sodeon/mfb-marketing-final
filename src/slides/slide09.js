import gsap from 'gsap';
import {
  THEME,
  createBrandDots,
  createPillTag,
  createRoughBox,
  createStageSvg,
  createSvgEl,
} from '../components.js';

export default {
  id: 'slide-09',
  title: '財務與策略檢視：好廣告不等於好投資',
  transition: 'diagonal-pan',
  notes: {
    'step-0':
      '看完評分系統的盲點後，我們進入最硬核的財務與策略檢視：好廣告真的等於好投資嗎？',
    'step-1':
      '先看前四列背景條件：預估總支出從 1,500 萬一路拉高到 4,000 萬美元；特別注意策略目標與變現載體——2024《Dear Sydney》和 2026《New Home》其實目標完全相同（都是推廣 Gemini 生成、鞏固生態），而且已經擁有完全相同的「免費引流＋Google AI 訂閱生態」商模！那財務結果差在哪？按一下揭曉後三列！',
    'step-2':
      '看損益兩平點（我們不把營收當純利潤，保守以扣除算力成本後 60% 毛利率試算）：2020 單客收入 $0 根本無兩平點；2024 當時年化 $240、需約 14 萬訂戶，但依美國司法部反壟斷庭審文件，當時 Gemini 月活僅 9,000 萬，門檻佔 0.16%，且一週撤播直接斷流造成資本減損；反觀 2026 年繳優惠 $200 雖需約 29 萬訂戶，但因月活已放大 8 倍達 7.5 億，回本門檻驟降至僅 0.04%，成功實現 LTV 變現！',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-09');
    container.appendChild(svg);

    // === 頁首區 ===
    const headerGroup = createSvgEl('g', { id: 'slide09-header' });
    svg.appendChild(headerGroup);

    const sectionPill = createPillTag(headerGroup, {
      id: 'slide09-section-pill',
      x: 132,
      y: 128,
      text: '財務視角評估 · 支出、損益兩平與變現對照',
      variant: 'green',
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
      y: 208,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 52,
      'font-weight': 800,
    });
    title.textContent = '財務與策略檢視：好廣告不等於好投資';
    headerGroup.appendChild(title);

    // === 7 列財報表格幾何定義 (x: 132..1788, 寬 1656) ===
    // 欄界：x0=132 (維度 w=272) | x1=404 (Loretta w=460) | x2=864 (Sydney w=462) | x3=1326 (New Home w=462) | x4=1788
    const tX = 132;
    const tW = 1656;
    const colX = [132, 404, 864, 1326, 1788];
    // 7 列 Y 座標（前 4 列高 76+82+82+82 = 322；後 3 列高 126+94+94 = 314；總高 636 => y: 240..876）
    const rowY = [240, 316, 398, 480, 562, 688, 782, 876];
    const top4H = rowY[4] - rowY[0]; // 322
    const fullH = rowY[7] - rowY[0]; // 636
    const headerH = rowY[1] - rowY[0]; // 76

    // 動態裁切框（Step 1 僅露出前 4 列高 322，Step 2 平滑展開至全高 624）
    const defs = createSvgEl('defs');
    const clipTable = createSvgEl('clipPath', { id: 'slide09-table-clip' });
    const clipRect = createSvgEl('rect', {
      x: tX,
      y: rowY[0],
      width: tW,
      height: top4H,
      rx: 24,
    });
    clipTable.appendChild(clipRect);
    defs.appendChild(clipTable);
    svg.appendChild(defs);

    const tableWrapper = createSvgEl('g', { id: 'slide09-table-wrapper' });
    svg.appendChild(tableWrapper);

    // 表格外陰影（同步隨高度平滑伸展）
    const shadowRect = createSvgEl('rect', {
      x: tX + 7,
      y: rowY[0] + 7,
      width: tW,
      height: top4H,
      rx: 24,
      fill: THEME.ink,
      opacity: 0.09,
    });
    tableWrapper.appendChild(shadowRect);

    const clippedTopBody = createSvgEl('g', { 'clip-path': 'url(#slide09-table-clip)' });
    tableWrapper.appendChild(clippedTopBody);

    // 主白底與左欄維度淺暖灰底（初始高 top4H，確保 Step 1 未展開時幾何邊界嚴格留在安全區內）
    const bgRect = createSvgEl('rect', {
      x: tX,
      y: rowY[0],
      width: tW,
      height: top4H,
      fill: THEME.white,
    });
    clippedTopBody.appendChild(bgRect);

    const col0BgRect = createSvgEl('rect', {
      x: colX[0],
      y: rowY[1],
      width: colX[1] - colX[0],
      height: top4H - headerH,
      fill: '#F7F5F0',
    });
    clippedTopBody.appendChild(col0BgRect);

    // ================= 前四列群組 (Header + 支出 + 策略合併格 + 載體合併格) =================
    const topRowsGroup = createSvgEl('g', { id: 'slide09-top4-rows' });
    clippedTopBody.appendChild(topRowsGroup);

    // Row 0: 表頭色塊
    const headerCells = [
      { x: colX[0], w: colX[1] - colX[0], fill: '#FAF9F6', text: '評估維度', color: THEME.ink },
      { x: colX[1], w: colX[2] - colX[1], fill: THEME.blue, text: '2020 · Loretta', color: THEME.white },
      { x: colX[2], w: colX[3] - colX[2], fill: THEME.red, text: '2024 · Dear Sydney', color: THEME.white },
      { x: colX[3], w: colX[4] - colX[3], fill: THEME.green, text: '2026 · New Home', color: THEME.white },
    ];
    headerCells.forEach((hc) => {
      topRowsGroup.appendChild(
        createSvgEl('rect', {
          x: hc.x,
          y: rowY[0],
          width: hc.w,
          height: rowY[1] - rowY[0],
          fill: hc.fill,
        }),
      );
      const t = createSvgEl('text', {
        x: hc.x + 22,
        y: (rowY[0] + rowY[1]) / 2,
        fill: hc.color,
        'font-family': THEME.fontFamily,
        'font-size': 26,
        'font-weight': 800,
        'dominant-baseline': 'central',
      });
      t.textContent = hc.text;
      topRowsGroup.appendChild(t);
    });

    // 合併格淺暖米底（Row 2 策略目標 & Row 3 產品變現載體 的 2024+2026 合併區）
    topRowsGroup.appendChild(
      createSvgEl('rect', {
        x: colX[2],
        y: rowY[2],
        width: colX[4] - colX[2],
        height: rowY[4] - rowY[2],
        fill: '#FAF9F5',
      }),
    );

    // 前四列分隔線
    topRowsGroup.appendChild(
      createSvgEl('line', {
        x1: tX,
        y1: rowY[1],
        x2: tX + tW,
        y2: rowY[1],
        stroke: THEME.ink,
        'stroke-width': THEME.strokeWidth,
      }),
    );
    [rowY[2], rowY[3]].forEach((ry) => {
      topRowsGroup.appendChild(
        createSvgEl('line', { x1: tX, y1: ry, x2: tX + tW, y2: ry, stroke: THEME.border, 'stroke-width': 2 }),
      );
    });
    // 垂直欄線（注意 Row 2 & Row 3 中間 colX[3] 不畫線以呈現真實合併儲存格！）
    topRowsGroup.appendChild(
      createSvgEl('line', { x1: colX[1], y1: rowY[0], x2: colX[1], y2: rowY[4], stroke: THEME.border, 'stroke-width': 2 }),
    );
    topRowsGroup.appendChild(
      createSvgEl('line', { x1: colX[2], y1: rowY[0], x2: colX[2], y2: rowY[4], stroke: THEME.border, 'stroke-width': 2 }),
    );
    topRowsGroup.appendChild(
      createSvgEl('line', { x1: colX[3], y1: rowY[0], x2: colX[3], y2: rowY[2], stroke: THEME.border, 'stroke-width': 2 }),
    );

    const addCellText = (parent, { x, y, text, size = 24.5, weight = 700, fill = THEME.ink, anchor = 'start' }) => {
      const el = createSvgEl('text', {
        x,
        y,
        fill,
        'font-family': THEME.fontFamily,
        'font-size': size,
        'font-weight': weight,
        'text-anchor': anchor,
        'dominant-baseline': 'central',
      });
      el.textContent = text;
      parent.appendChild(el);
      return el;
    };

    // Row 1: 預估總行銷支出
    const r1Mid = (rowY[1] + rowY[2]) / 2;
    addCellText(topRowsGroup, { x: colX[0] + 22, y: r1Mid, text: '預估總行銷支出', weight: 800 });
    addCellText(topRowsGroup, { x: colX[1] + 22, y: r1Mid, text: '$15M – $18M', size: 27, weight: 800 });
    addCellText(topRowsGroup, { x: colX[2] + 22, y: r1Mid, text: '$15M – $25M', size: 27, weight: 800 });
    addCellText(topRowsGroup, { x: colX[3] + 22, y: r1Mid, text: '$30M – $40M', size: 27, weight: 800 });

    // Row 2: Google 策略目標（2024 & 2026 合併置中）
    const r2Mid = (rowY[2] + rowY[3]) / 2;
    const mergedCenterX = (colX[2] + colX[4]) / 2;
    addCellText(topRowsGroup, { x: colX[0] + 22, y: r2Mid, text: 'Google 策略目標', weight: 800 });
    addCellText(topRowsGroup, { x: colX[1] + 22, y: r2Mid, text: '推動語音助理普及與品牌形象', size: 24.5, weight: 700 });
    addCellText(topRowsGroup, {
      x: mergedCenterX,
      y: r2Mid,
      text: '推廣 Gemini 生成 · 鞏固生態',
      size: 26.5,
      weight: 800,
      anchor: 'middle',
    });

    // Row 3: 產品變現載體（2024 & 2026 合併置中，純黑字無藍底）
    const r3Mid = (rowY[3] + rowY[4]) / 2;
    addCellText(topRowsGroup, { x: colX[0] + 22, y: r3Mid, text: '產品變現載體', weight: 800 });
    addCellText(topRowsGroup, { x: colX[1] + 22, y: r3Mid, text: '無收費機制（純免費助理）', size: 24.5, weight: 700 });
    addCellText(topRowsGroup, {
      x: mergedCenterX,
      y: r3Mid,
      text: '免費引流 ＋ Google AI 訂閱生態',
      size: 26.5,
      weight: 800,
      anchor: 'middle',
    });

    // ================= 後三列獨立頂層群組 (Step 1 隱藏不佔安全邊界，Step 2 隨表格從容上移並逐列展開) =================
    const bottomWrapper = createSvgEl('g', { id: 'slide09-bottom3-wrapper' });
    svg.appendChild(bottomWrapper);
    const clippedBottomBody = createSvgEl('g', { 'clip-path': 'url(#slide09-table-clip)' });
    bottomWrapper.appendChild(clippedBottomBody);
    const bottomRowsGroup = createSvgEl('g', { id: 'slide09-bottom3-rows' });
    clippedBottomBody.appendChild(bottomRowsGroup);

    const bottomGridGroup = createSvgEl('g', { id: 'slide09-bottom3-grid' });
    const row4Group = createSvgEl('g', { id: 'slide09-row-breakeven' });
    const row5Group = createSvgEl('g', { id: 'slide09-row-outcome' });
    const row6Group = createSvgEl('g', { id: 'slide09-row-verdict' });

    // 判定列底色放在 row6Group 最底層，接著疊上格線與三列文字
    row6Group.appendChild(
      createSvgEl('rect', {
        x: colX[0],
        y: rowY[6],
        width: colX[3] - colX[0],
        height: rowY[7] - rowY[6],
        fill: '#EFECE6',
      }),
    );
    row6Group.appendChild(
      createSvgEl('rect', {
        x: colX[3],
        y: rowY[6],
        width: colX[4] - colX[3],
        height: rowY[7] - rowY[6],
        fill: THEME.greenSoft,
      }),
    );

    bottomRowsGroup.appendChild(row6Group);
    bottomRowsGroup.appendChild(bottomGridGroup);
    bottomRowsGroup.appendChild(row4Group);
    bottomRowsGroup.appendChild(row5Group);

    // 後三列橫線與垂直欄線
    [rowY[4], rowY[5]].forEach((ry) => {
      bottomGridGroup.appendChild(
        createSvgEl('line', { x1: tX, y1: ry, x2: tX + tW, y2: ry, stroke: THEME.border, 'stroke-width': 2 }),
      );
    });
    bottomGridGroup.appendChild(
      createSvgEl('line', { x1: tX, y1: rowY[6], x2: tX + tW, y2: rowY[6], stroke: THEME.ink, 'stroke-width': 3 }),
    );
    [colX[1], colX[2], colX[3]].forEach((cx) => {
      bottomGridGroup.appendChild(
        createSvgEl('line', { x1: cx, y1: rowY[4], x2: cx, y2: rowY[7], stroke: THEME.border, 'stroke-width': 2 }),
      );
    });

    // Row 4: 損益兩平點（扣算力 60% 毛利）— 放大次要說明字級與加深對比，確保大型投影幕清晰可讀
    addCellText(row4Group, { x: colX[0] + 22, y: rowY[4] + 43, text: '損益兩平點', weight: 800 });
    addCellText(row4Group, {
      x: colX[0] + 22,
      y: rowY[4] + 87,
      text: '扣算力 60% 毛利',
      size: 22,
      weight: 700,
      fill: '#3F3D38',
    });

    addCellText(row4Group, {
      x: colX[1] + 22,
      y: rowY[4] + 43,
      text: '無損益兩平點',
      size: 25.5,
      weight: 800,
      fill: THEME.red,
    });
    addCellText(row4Group, {
      x: colX[1] + 22,
      y: rowY[4] + 87,
      text: '單客收入 $0，無法回本',
      size: 22.5,
      weight: 700,
      fill: '#3F3D38',
    });

    addCellText(row4Group, {
      x: colX[2] + 22,
      y: rowY[4] + 43,
      text: '約 14 萬訂戶｜佔月活 0.16%',
      size: 25.5,
      weight: 800,
      fill: THEME.red,
    });
    addCellText(row4Group, {
      x: colX[2] + 22,
      y: rowY[4] + 87,
      text: '9,000 萬月活 · 年化 $240（毛利 $144）',
      size: 22,
      weight: 700,
      fill: '#3F3D38',
    });

    addCellText(row4Group, {
      x: colX[3] + 22,
      y: rowY[4] + 43,
      text: '約 29 萬訂戶｜佔月活 0.04%',
      size: 25.5,
      weight: 800,
      fill: THEME.green,
    });
    addCellText(row4Group, {
      x: colX[3] + 22,
      y: rowY[4] + 87,
      text: '7.5 億月活 · 年繳 $200（毛利 $120）',
      size: 22,
      weight: 700,
      fill: '#3F3D38',
    });

    // Row 5: 實質財務結果
    const r5Mid = (rowY[5] + rowY[6]) / 2;
    addCellText(row5Group, { x: colX[0] + 22, y: r5Mid, text: '實質財務結果', weight: 800 });
    addCellText(row5Group, {
      x: colX[1] + 22,
      y: r5Mid,
      text: '$0 直接收入（難插廣告 → 2026 停用）',
      size: 24,
      weight: 800,
      fill: THEME.red,
    });
    addCellText(row5Group, {
      x: colX[2] + 22,
      y: r5Mid,
      text: '一週撤播傷品牌，未達兩平即斷流',
      size: 24,
      weight: 700,
    });
    addCellText(row5Group, {
      x: colX[3] + 22,
      y: r5Mid,
      text: '跨過極低門檻，挹注毛利與留存 LTV',
      size: 24,
      weight: 700,
    });

    // Row 6: 財務績效判定（文字疊於格線上方）
    const row6TextGroup = createSvgEl('g');
    bottomRowsGroup.appendChild(row6TextGroup);
    const r6Mid = (rowY[6] + rowY[7]) / 2;
    addCellText(row6TextGroup, { x: colX[0] + 22, y: r6Mid, text: '財務績效判定', weight: 800 });
    addCellText(row6TextGroup, {
      x: colX[1] + 22,
      y: r6Mid,
      text: '✕ 有聲量、無收入',
      size: 26,
      weight: 800,
      fill: THEME.red,
    });
    addCellText(row6TextGroup, {
      x: colX[2] + 22,
      y: r6Mid,
      text: '✕ 資本配置減損',
      size: 26,
      weight: 800,
      fill: THEME.red,
    });
    addCellText(row6TextGroup, {
      x: colX[3] + 22,
      y: r6Mid,
      text: '✓ 留存終身價值（LTV）變現',
      size: 26,
      weight: 800,
      fill: THEME.green,
    });

    // 動態高度表格外框描邊（獨立頂層覆蓋於前後列色塊之上）
    const borderWrapper = createSvgEl('g', { id: 'slide09-border-wrapper' });
    svg.appendChild(borderWrapper);
    const borderRect = createSvgEl('rect', {
      x: tX,
      y: rowY[0],
      width: tW,
      height: top4H,
      rx: 24,
      fill: 'none',
      stroke: THEME.ink,
      'stroke-width': THEME.strokeWidth,
    });
    borderWrapper.appendChild(borderRect);

    // 手繪綠框強調右下 New Home LTV 變現格
    const roughVerdictGroup = createSvgEl('g', { id: 'slide09-rough-ltv' });
    svg.appendChild(roughVerdictGroup);
    createRoughBox(svg, roughVerdictGroup, {
      id: 'slide09-rough-box',
      x: colX[3] + 6,
      y: rowY[6] + 6,
      width: colX[4] - colX[3] - 12,
      height: rowY[7] - rowY[6] - 12,
      stroke: THEME.green,
      fill: 'none',
      roughness: 1.35,
      seed: 91,
    });

    // 底部資料基準註腳
    const footnoteTxt = createSvgEl('g', { id: 'slide09-footnote' });
    const footnoteTextEl = createSvgEl('text', {
      x: 1788,
      y: 926,
      fill: '#3F3D38',
      'font-family': THEME.fontFamily,
      'font-size': 22.5,
      'font-weight': 700,
      'text-anchor': 'end',
    });
    footnoteTextEl.textContent =
      '毛利兩平基準（假設扣算力成本後毛利率 60%）：2024 月活 9,000 萬（DOJ 庭審）；2026 月活 7.5 億（Alphabet 財報）';
    footnoteTxt.appendChild(footnoteTextEl);
    svg.appendChild(footnoteTxt);

    // 左下常駐四色品牌點
    const brandDots = createBrandDots(svg, { id: 'slide09-dots', x: 142, y: 946, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // === GSAP 單一時間軸：Step 1 前四列置中登場 → 按一下 Step 2 從容上移並依序展開後三列 ===
    gsap.set([tableWrapper, borderWrapper], { autoAlpha: 0, y: 164 });
    gsap.set(bottomWrapper, { autoAlpha: 0, y: 142 });
    gsap.set(bottomGridGroup, { autoAlpha: 0 });
    gsap.set([row4Group, row5Group, row6Group, row6TextGroup], { autoAlpha: 0, y: 10 });
    gsap.set([roughVerdictGroup, footnoteTxt], { autoAlpha: 0, y: 6 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    // Step 1：前四列於畫面中央穩重浮現
    tl.to([tableWrapper, borderWrapper], {
      autoAlpha: 1,
      y: 142,
      duration: 0.55,
      ease: 'power3.out',
    }).addLabel('step-1');

    // Step 2（按一下，再提速 20% 約 1.53s，先拉開抽屜再逐列流暢浮現）：
    // 1) 表格平滑上移歸位 ＋ 外框向下拉開至全高 624
    tl.to([tableWrapper, borderWrapper, bottomWrapper], {
      y: 0,
      duration: 0.638,
      ease: 'power2.inOut',
    })
      .to(
        [clipRect, shadowRect, borderRect, bgRect],
        {
          attr: { height: fullH },
          duration: 0.675,
          ease: 'power2.inOut',
        },
        '<0.025',
      )
      .to(
        col0BgRect,
        {
          attr: { height: fullH - headerH },
          duration: 0.675,
          ease: 'power2.inOut',
        },
        '<',
      )
      .set(bottomWrapper, { autoAlpha: 1 }, '<0.138')
      .to(
        bottomGridGroup,
        { autoAlpha: 1, duration: 0.363, ease: 'power2.out' },
        '<0.088',
      )
      // 2) 後三列由上而下逐列流暢浮現（損益兩平點 → 實質財務結果 → 財務績效判定）
      .to(
        row4Group,
        { autoAlpha: 1, y: 0, duration: 0.388, ease: 'power2.out' },
        '-=0.138',
      )
      .to(
        row5Group,
        { autoAlpha: 1, y: 0, duration: 0.388, ease: 'power2.out' },
        '-=0.175',
      )
      .to(
        [row6Group, row6TextGroup],
        { autoAlpha: 1, y: 0, duration: 0.388, ease: 'power2.out' },
        '-=0.175',
      )
      // 3) 最後點亮右下 LTV 手繪綠框與毛利基準註腳
      .to(
        [roughVerdictGroup, footnoteTxt],
        { autoAlpha: 1, y: 0, duration: 0.325, ease: 'power2.out' },
        '-=0.125',
      )
      .addLabel('step-2');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1', 'step-2'],
    };
  },
};
