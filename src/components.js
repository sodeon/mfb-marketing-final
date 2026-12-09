import gsap from 'gsap';
import rough from 'roughjs';
import { PERF_FLAGS } from './perfConfig.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

export const THEME = {
  bgPaper: '#F8F7F4',
  dotColor: '#D4D0C8',
  ink: '#1A1A1A',
  red: '#E53935',
  gray: '#757575',
  border: '#D6D3CB',
  white: '#FFFFFF',
  blue: '#1E64D8',
  green: '#1B8A5A',
  yellow: '#F4B400',
  blueSoft: '#EAF1FC',
  greenSoft: '#E7F5EE',
  redSoft: '#FDECEC',
  yellowSoft: '#FEF7E0',
  strokeWidth: 3.5,
  fontFamily: '"Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif',
};

/**
 * Google 四色語意識別點（保留原 PPTX 品牌識別，落在安全邊界內）
 */
export function createBrandDots(parent, { id = 'brand-dots', x = 130, y = 122, r = 9, gap = 28 } = {}) {
  const g = createSvgEl('g', { id, 'data-component': 'brand-dots' });
  const colors = [THEME.blue, THEME.red, THEME.yellow, THEME.green];
  colors.forEach((fill, idx) => {
    g.appendChild(
      createSvgEl('circle', {
        cx: x + idx * gap,
        cy: y,
        r,
        fill,
      }),
    );
  });
  parent.appendChild(g);
  return g;
}

export function createSvgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v !== undefined && v !== null) {
      el.setAttribute(k, String(v));
    }
  }
  return el;
}

export function createStageSvg(id) {
  return createSvgEl('svg', {
    id,
    class: 'slide-svg',
    viewBox: '0 0 1920 1080',
    width: '1920',
    height: '1080',
  });
}

/**
 * 掛載 <text> 後以 getBBox() 動態反推膠囊 <rect> 寬度，100% 根治繁體中文爆框。
 * x, y 為膠囊中心座標；SVG 圓角必須使用 height / 2（禁止 rx="999"）。
 */
export function createPillTag(
  parent,
  {
    id,
    x = 960,
    y = 540,
    text = '',
    variant = 'red',
    fontSize = 32,
    fontWeight = 700,
    paddingX = 48,
    height = 68,
  } = {},
) {
  const palettes = {
    red: { fill: THEME.red, text: THEME.white, stroke: 'none' },
    black: { fill: THEME.ink, text: THEME.white, stroke: 'none' },
    outline: { fill: THEME.bgPaper, text: THEME.ink, stroke: THEME.ink },
    blue: { fill: THEME.blue, text: THEME.white, stroke: 'none' },
    green: { fill: THEME.green, text: THEME.white, stroke: 'none' },
  };
  const palette = palettes[variant] || palettes.red;

  const g = createSvgEl('g', {
    id,
    transform: `translate(${x}, ${y})`,
    'data-component': 'pill-tag',
  });

  const radius = height / 2;
  const rect = createSvgEl('rect', {
    x: 0,
    y: -height / 2,
    width: 100,
    height,
    rx: radius,
    ry: radius,
    fill: palette.fill,
    stroke: palette.stroke,
    'stroke-width': palette.stroke === 'none' ? 0 : THEME.strokeWidth,
  });

  const textEl = createSvgEl('text', {
    x: 0,
    y: 0,
    fill: palette.text,
    'font-family': THEME.fontFamily,
    'font-size': fontSize,
    'font-weight': fontWeight,
    'text-anchor': 'middle',
    'dominant-baseline': 'central',
  });
  textEl.textContent = text;

  g.appendChild(rect);
  g.appendChild(textEl);
  parent.appendChild(g);

  // 掛載後再量測文字實際寬度
  const bbox = textEl.getBBox();
  const totalWidth = Math.ceil(bbox.width + paddingX);
  rect.setAttribute('width', String(totalWidth));
  rect.setAttribute('x', String(-totalWidth / 2));

  return { group: g, rect, textEl, width: totalWidth, height };
}

/**
 * 極簡向量火柴人（x, y 為腳底中心基準點）
 */
export function createStickFigure(
  parent,
  { id, x = 960, y = 720, scale = 1, hasGlasses = false, stroke = THEME.ink } = {},
) {
  const g = createSvgEl('g', {
    id,
    transform: `translate(${x}, ${y}) scale(${scale})`,
    'data-component': 'stick-figure',
  });

  const strokeAttrs = {
    fill: 'none',
    stroke,
    'stroke-width': THEME.strokeWidth,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  };

  g.appendChild(
    createSvgEl('circle', {
      ...strokeAttrs,
      fill: THEME.bgPaper,
      cx: 0,
      cy: -168,
      r: 30,
    }),
  );

  if (hasGlasses) {
    g.appendChild(createSvgEl('circle', { ...strokeAttrs, cx: -11, cy: -168, r: 8 }));
    g.appendChild(createSvgEl('circle', { ...strokeAttrs, cx: 11, cy: -168, r: 8 }));
    g.appendChild(createSvgEl('line', { ...strokeAttrs, x1: -3, y1: -168, x2: 3, y2: -168 }));
  }

  const limbs = [
    'M 0 -138 L 0 -58',
    'M -42 -106 L 0 -118 L 42 -106',
    'M -30 0 L 0 -58 L 30 0',
  ];
  for (const d of limbs) {
    g.appendChild(createSvgEl('path', { ...strokeAttrs, d }));
  }

  parent.appendChild(g);
  return g;
}

/**
 * 掛載 Lucide SVG 圖示（自動按 size 反算線寬以對齊全場 3.5px 畫風；支援 Tree-Shaking）。
 * 使用方式：import { TrendingUp } from 'lucide'; createIcon(svg, TrendingUp, { x: 960, y: 300, size: 56 })
 */
export function createIcon(
  parent,
  iconNode,
  {
    id,
    x = 0,
    y = 0,
    size = 48,
    stroke = THEME.ink,
    strokeWidth,
    badgeBg = null,
    badgeRadius = null,
  } = {},
) {
  const g = createSvgEl('g', {
    id,
    transform: `translate(${x}, ${y})`,
    'data-component': 'lucide-icon',
  });

  if (badgeBg) {
    const r = badgeRadius ?? Math.round(size * 0.72);
    g.appendChild(
      createSvgEl('circle', {
        cx: 0,
        cy: 0,
        r,
        fill: badgeBg,
        stroke: badgeBg === THEME.white || badgeBg === THEME.bgPaper ? THEME.ink : 'none',
        'stroke-width': THEME.strokeWidth,
      }),
    );
  }

  const scale = size / 24;
  const sw = strokeWidth ?? Number((THEME.strokeWidth / scale).toFixed(2));
  const inner = createSvgEl('g', {
    transform: `scale(${scale}) translate(-12, -12)`,
    fill: 'none',
    stroke,
    'stroke-width': sw,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  });

  for (const [tag, attrs] of iconNode) {
    inner.appendChild(createSvgEl(tag, attrs));
  }

  g.appendChild(inner);
  parent.appendChild(g);
  return g;
}

/**
 * 手繪質感方框（使用 Rough.js，固定 seed 確保每次渲染與截圖一致）
 */
export function createRoughBox(
  svgRoot,
  parent,
  {
    id,
    x = 0,
    y = 0,
    width = 300,
    height = 140,
    stroke = THEME.ink,
    fill = THEME.white,
    fillStyle = 'solid',
    roughness = 1.1,
    seed = 42,
  } = {},
) {
  const rc = rough.svg(svgRoot);
  const g = createSvgEl('g', { id, 'data-component': 'rough-box' });
  const node = rc.rectangle(x, y, width, height, {
    stroke,
    strokeWidth: THEME.strokeWidth,
    fill,
    fillStyle,
    roughness,
    bowing: 1.2,
    seed,
  });
  g.appendChild(node);
  parent.appendChild(g);
  return g;
}

/**
 * 手繪重點底線／圈選標記（Rough.js）
 */
export function createRoughHighlight(
  svgRoot,
  parent,
  {
    id,
    type = 'underline',
    x = 0,
    y = 0,
    width = 240,
    height = 70,
    stroke = THEME.red,
    roughness = 1.3,
    seed = 77,
  } = {},
) {
  const rc = rough.svg(svgRoot);
  const g = createSvgEl('g', { id, 'data-component': 'rough-highlight' });
  const opts = { stroke, strokeWidth: THEME.strokeWidth, roughness, seed };
  const node =
    type === 'ellipse'
      ? rc.ellipse(x, y, width, height, opts)
      : rc.line(x, y, x + width, y, opts);
  g.appendChild(node);
  parent.appendChild(g);
  return g;
}

/**
 * 向量連線／箭頭（可搭配 prepareDrawPath 實作「畫出來」動畫）
 */
export function createArrowPath(
  parent,
  { id, d, headPoints, stroke = THEME.ink, dashed = false } = {},
) {
  const g = createSvgEl('g', { id, 'data-component': 'arrow' });
  const shaft = createSvgEl('path', {
    d,
    fill: 'none',
    stroke,
    'stroke-width': THEME.strokeWidth,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    ...(dashed ? { 'stroke-dasharray': '12 10' } : {}),
  });
  g.appendChild(shaft);

  let head = null;
  if (headPoints) {
    head = createSvgEl('polyline', {
      points: headPoints,
      fill: 'none',
      stroke,
      'stroke-width': THEME.strokeWidth,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    });
    g.appendChild(head);
  }

  parent.appendChild(g);
  return { group: g, shaft, head };
}

/**
 * 免費原生「畫線」初始化（禁止使用付費 DrawSVGPlugin）
 * 注意：呼叫時 SVG 不得處於 display: none，否則 getTotalLength() 會為 0。
 */
export function prepareDrawPath(pathEl) {
  const len = pathEl.getTotalLength();
  pathEl.style.strokeDasharray = `${len}`;
  pathEl.style.strokeDashoffset = `${len}`;
  return { pathEl, len };
}

/**
 * 極簡向量互動折線圖元件（支援原生畫線動畫、事件標記線、點擊節點與外部滑桿聯動）
 * data: Array<{ label: string, value: number, secondary?: string, note?: string, eventTag?: string }>
 */
export function createInteractiveLineChart(
  parent,
  {
    id = 'chart',
    x = 200,
    y = 260,
    width = 1120,
    height = 460,
    data = [],
    minY,
    maxY,
    yTicks = 4,
    yFormatter = (v) => String(v),
    lineColor = THEME.ink,
    highlightColor = THEME.red,
    onSelect = () => {},
  } = {},
) {
  const g = createSvgEl('g', { id, 'data-component': 'interactive-chart' });
  parent.appendChild(g);

  const values = data.map((d) => d.value);
  const lo = minY ?? Math.floor(Math.min(...values) * 0.9);
  const hi = maxY ?? Math.ceil(Math.max(...values) * 1.08);
  const padLeft = 92;
  const padRight = 40;
  const padTop = 44;
  const padBottom = 64;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const originX = x + padLeft;
  const originY = y + padTop + plotH;

  const toX = (i) =>
    data.length <= 1 ? originX + plotW / 2 : originX + (plotW * i) / (data.length - 1);
  const toY = (v) => originY - ((v - lo) / (hi - lo || 1)) * plotH;

  // 水平虛線格線與 Y 軸刻度
  for (let t = 0; t <= yTicks; t += 1) {
    const val = lo + ((hi - lo) * t) / yTicks;
    const yy = toY(val);
    g.appendChild(
      createSvgEl('line', {
        x1: originX,
        y1: yy,
        x2: originX + plotW,
        y2: yy,
        stroke: THEME.dotColor,
        'stroke-width': 2,
        'stroke-dasharray': t === 0 ? 'none' : '8 8',
      }),
    );
    const label = createSvgEl('text', {
      x: originX - 18,
      y: yy,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 22,
      'font-weight': 600,
      'text-anchor': 'end',
      'dominant-baseline': 'central',
    });
    label.textContent = yFormatter(Math.round(val));
    g.appendChild(label);
  }

  // 主座標軸
  g.appendChild(
    createSvgEl('path', {
      d: `M ${originX} ${y + padTop} L ${originX} ${originY} L ${originX + plotW} ${originY}`,
      fill: 'none',
      stroke: THEME.ink,
      'stroke-width': THEME.strokeWidth,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    }),
  );

  // 事件垂直標記線（先掛載到已入 DOM 的 g，確保 createPillTag 的 getBBox() 精準量測）
  const eventGroup = createSvgEl('g', { id: `${id}-events` });
  g.appendChild(eventGroup);
  data.forEach((d, i) => {
    if (!d.eventTag) return;
    const px = toX(i);
    eventGroup.appendChild(
      createSvgEl('line', {
        x1: px,
        y1: y + padTop,
        x2: px,
        y2: originY,
        stroke: highlightColor,
        'stroke-width': 3,
        'stroke-dasharray': '10 8',
      }),
    );
    createPillTag(eventGroup, {
      id: `${id}-event-${i}`,
      x: px,
      y: y + 18,
      text: d.eventTag,
      variant: 'red',
      fontSize: 22,
      height: 44,
      paddingX: 34,
    });
  });

  // 折線主路徑（預設可搭配 prepareDrawPath 畫出來）
  const points = data.map((d, i) => ({ x: toX(i), y: toY(d.value), ...d }));
  const lineD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const linePath = createSvgEl('path', {
    id: `${id}-line`,
    d: lineD,
    fill: 'none',
    stroke: lineColor,
    'stroke-width': 4.5,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  });
  g.appendChild(linePath);

  // 互動選取外圈
  const activeRing = createSvgEl('circle', {
    cx: points[0]?.x ?? originX,
    cy: points[0]?.y ?? originY,
    r: 18,
    fill: 'rgba(229, 57, 53, 0.14)',
    stroke: highlightColor,
    'stroke-width': 3.5,
  });
  g.appendChild(activeRing);

  // X 軸標籤與可點擊節點
  const dotsGroup = createSvgEl('g', { id: `${id}-dots` });
  const dotEls = [];

  points.forEach((p, i) => {
    const xLabel = createSvgEl('text', {
      x: p.x,
      y: originY + 38,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 22,
      'font-weight': 600,
      'text-anchor': 'middle',
    });
    xLabel.textContent = p.label;
    g.appendChild(xLabel);

    // 加大透明點擊熱區（避免投影或滑鼠難點）
    const hit = createSvgEl('circle', {
      cx: p.x,
      cy: p.y,
      r: 26,
      fill: 'transparent',
      style: 'cursor: pointer;',
      'data-interactive': 'true',
    });
    const dot = createSvgEl('circle', {
      cx: p.x,
      cy: p.y,
      r: 9,
      fill: THEME.bgPaper,
      stroke: p.eventTag ? highlightColor : lineColor,
      'stroke-width': THEME.strokeWidth,
      style: 'cursor: pointer;',
      'data-interactive': 'true',
    });

    const handleClick = (e) => {
      e.stopPropagation();
      selectIndex(i);
    };
    hit.addEventListener('click', handleClick);
    dot.addEventListener('click', handleClick);

    dotsGroup.appendChild(hit);
    dotsGroup.appendChild(dot);
    dotEls.push(dot);
  });
  g.appendChild(dotsGroup);

  let selectedIndex = 0;
  function selectIndex(idx) {
    if (!points[idx]) return;
    selectedIndex = idx;
    const p = points[idx];
    activeRing.setAttribute('cx', String(p.x));
    activeRing.setAttribute('cy', String(p.y));
    dotEls.forEach((el, i) => {
      el.setAttribute('fill', i === idx ? highlightColor : THEME.bgPaper);
      el.setAttribute('r', i === idx ? '10' : '8');
    });
    onSelect(idx, p);
  }

  const lineDraw = prepareDrawPath(linePath);
  selectIndex(0);

  return {
    group: g,
    linePath,
    lineDraw,
    dotsGroup,
    eventGroup,
    activeRing,
    points,
    selectIndex,
    getSelectedIndex: () => selectedIndex,
  };
}


/**
 * 案例實景圖片英雄卡片（專為 Slide 03 / 04 / 05 設計，支援 16:9 劇照無裁切人臉＋Vite 單檔 Base64 內嵌）
 * x, y, width, height 預設對應右側主視覺區 (1126, 260, 656x642)
 */
export function createCasePhotoCard(
  svgRoot,
  {
    id = 'case-photo-card',
    x = 1126,
    y = 260,
    width = 656,
    height = 642,
    photoHeight = 376,
    accentColor = THEME.blue,
    imageHref = '',
    year = '2020',
    title = '',
    roleText = '',
    credit = '',
    morphId = 'hero-bridge',
  } = {},
) {
  const g = createSvgEl('g', {
    id,
    'data-component': 'case-photo-card',
    ...(morphId ? { 'data-morph-id': morphId, 'data-morph-type': 'shape' } : {}),
  });
  svgRoot.appendChild(g);

  // 建立頂部 16:9 實景劇照圓角遮罩
  const clipId = `${id}-photo-clip`;
  const defs = createSvgEl('defs');
  const clipPath = createSvgEl('clipPath', { id: clipId });
  const r = 26;
  const clipD = [
    `M ${x + r} ${y}`,
    `H ${x + width - r}`,
    `Q ${x + width} ${y} ${x + width} ${y + r}`,
    `V ${y + photoHeight}`,
    `H ${x}`,
    `V ${y + r}`,
    `Q ${x} ${y} ${x + r} ${y}`,
    'Z',
  ].join(' ');
  clipPath.appendChild(createSvgEl('path', { d: clipD }));
  defs.appendChild(clipPath);
  svgRoot.appendChild(defs);

  // 偏移向量陰影
  g.appendChild(
    createSvgEl('rect', {
      x: x + 8,
      y: y + 8,
      width,
      height,
      rx: 28,
      fill: THEME.ink,
      opacity: 0.14,
      'data-morph-shadow': 'true',
    }),
  );

  // 外框主色底板（作為跨頁 Magic Move 變形主體）
  g.appendChild(
    createSvgEl('rect', {
      x,
      y,
      width,
      height,
      rx: 28,
      fill: accentColor,
      stroke: THEME.ink,
      'stroke-width': THEME.strokeWidth,
      'data-morph-rect': 'true',
    }),
  );

  // 上半部真實廣告劇照（xMidYMid slice 填滿 656x356，1.84:1 幾乎完美貼合 16:9 劇照）
  const photoEl = createSvgEl('image', {
    x,
    y,
    width,
    height: photoHeight,
    href: imageHref,
    preserveAspectRatio: 'xMidYMid slice',
    'clip-path': `url(#${clipId})`,
  });
  g.appendChild(photoEl);

  // 圖片與下方色塊的乾淨分隔線
  g.appendChild(
    createSvgEl('line', {
      x1: x,
      y1: y + photoHeight,
      x2: x + width,
      y2: y + photoHeight,
      stroke: THEME.ink,
      'stroke-width': THEME.strokeWidth,
    }),
  );

  // 頂部外框描邊重繪（確保圓角框線壓在圖片邊緣之上、邊角銳利）
  g.appendChild(
    createSvgEl('rect', {
      x,
      y,
      width,
      height,
      rx: 28,
      fill: 'none',
      stroke: THEME.ink,
      'stroke-width': THEME.strokeWidth,
      'data-morph-shadow': 'true',
    }),
  );

  // 照片左上年份標籤膠囊（右上保持畫面純淨，不疊圓形小圖示）
  const yearPill = createPillTag(g, {
    id: `${id}-year-pill`,
    x: x + 78,
    y: y + 46,
    text: year,
    variant: 'black',
    fontSize: 26,
    height: 48,
    paddingX: 38,
  });
  yearPill.rect.setAttribute('fill', accentColor);
  yearPill.rect.setAttribute('stroke', THEME.white);
  yearPill.rect.setAttribute('stroke-width', '3');

  // 下半部高對比語意色塊（y: y + photoHeight .. y + height）
  const bodyTop = y + photoHeight;
  const titleEl = createSvgEl('text', {
    x: x + 36,
    y: bodyTop + 82,
    fill: THEME.white,
    'font-family': THEME.fontFamily,
    'font-size': 48,
    'font-weight': 800,
  });
  titleEl.textContent = title;
  g.appendChild(titleEl);

  // 角色定位膠囊（右對齊 x + width - 36）
  if (roleText) {
    const rolePill = createPillTag(g, {
      id: `${id}-role-pill`,
      x: x + width - 140,
      y: bodyTop + 68,
      text: roleText,
      variant: 'outline',
      fontSize: 21,
      height: 44,
      paddingX: 32,
    });
    rolePill.rect.setAttribute('fill', 'rgba(255,255,255,0.18)');
    rolePill.rect.setAttribute('stroke', 'rgba(255,255,255,0.65)');
    rolePill.rect.setAttribute('stroke-width', '2');
    rolePill.textEl.setAttribute('fill', THEME.white);
    rolePill.group.setAttribute(
      'transform',
      `translate(${x + width - 36 - rolePill.width / 2}, ${bodyTop + 68})`,
    );
  }

  // 分隔細線
  g.appendChild(
    createSvgEl('line', {
      x1: x + 36,
      y1: bodyTop + 132,
      x2: x + width - 36,
      y2: bodyTop + 132,
      stroke: THEME.white,
      'stroke-width': 2,
      opacity: 0.3,
    }),
  );

  // 底部出處小字
  const creditEl = createSvgEl('text', {
    x: x + 36,
    y: y + height - 44,
    fill: THEME.white,
    'font-family': THEME.fontFamily,
    'font-size': 22,
    'font-weight': 500,
    opacity: 0.92,
  });
  creditEl.textContent = credit;
  g.appendChild(creditEl);

  return {
    group: g,
    photoEl,
    bodyTop,
    photoBox: { x, y, width, height: photoHeight },
  };
}

/**
 * 電影院展開式影片播放層（由右側實景劇照座標平滑放大至中央 16:9 劇院框，與無縫運鏡視覺完全一致）
 * - 支援倒退縮回原劇照框、按右鍵（→ / PageDown）俐落平推離場並進下一頁
 * - 影片採外部相對路徑 ./videos/...（不塞進 Base64，確保開啟飛快且 Windows 離線相容）
 */
export function createCinemaVideoLayer(
  container,
  {
    id = 'cinema-video',
    src = '',
    poster = '',
    accentColor = THEME.blue,
    badgeText = '',
    hintText = '空白鍵 暫停/播放 · 按 → 離開影片並進下一頁',
    originBox = { x: 1126, y: 260, width: 656, height: 356 },
    targetBox = { x: 120, y: 68, width: 1680, height: 945 },
  } = {},
) {
  const layer = document.createElement('div');
  layer.className = 'interactive-layer cinema-video-layer';
  layer.dataset.videoLayer = 'true';
  layer.innerHTML = `
    <div
      id="${id}-frame"
      data-interactive="true"
      style="
        position: absolute;
        left: ${targetBox.x}px;
        top: ${targetBox.y}px;
        width: ${targetBox.width}px;
        height: ${targetBox.height}px;
        border-radius: 20px;
        border: 4px solid #1A1A1A;
        background: #000000;
        overflow: hidden;
        box-shadow: 0 22px 60px rgba(26, 26, 26, 0.18);
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        will-change: transform, opacity;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
        z-index: 22;
      "
    >
      <video
        id="${id}-el"
        src="${src}"
        poster="${poster}"
        playsinline
        preload="${PERF_FLAGS.lazyVideoPreload ? 'none' : 'metadata'}"
        controls
        data-interactive="true"
        style="width: 100%; height: 100%; object-fit: cover; display: block; background: #000;"
      ></video>
    </div>
    <div
      id="${id}-chrome"
      style="
        position: absolute;
        left: ${targetBox.x}px;
        top: 16px;
        width: ${targetBox.width}px;
        padding-right: 196px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        z-index: 24;
      "
    >
      <span
        style="
          padding: 6px 18px;
          border-radius: 999px;
          background: ${accentColor};
          color: #FFFFFF;
          font-size: 20px;
          font-weight: 700;
          letter-spacing: 0.04em;
        "
      >${badgeText}</span>
      <div style="display: flex; align-items: center; gap: 10px;">
        <span
          class="cinema-kbd-hint"
          style="
            padding: 6px 16px;
            border-radius: 999px;
            background: rgba(26, 26, 26, 0.08);
            color: #555555;
            font-size: 17px;
            font-weight: 600;
          "
        >${hintText}</span>
        <button
          type="button"
          class="cinema-nav-prev"
          data-interactive="true"
          style="
            padding: 7px 18px;
            border-radius: 999px;
            border: 2px solid #1A1A1A;
            background: #FFFFFF;
            color: #1A1A1A;
            font-family: inherit;
            font-size: 18px;
            font-weight: 800;
            cursor: pointer;
          "
        >← 返回本頁</button>
        <button
          type="button"
          class="cinema-nav-next"
          data-interactive="true"
          style="
            padding: 7px 18px;
            border-radius: 999px;
            border: 2px solid #1A1A1A;
            background: #1A1A1A;
            color: #FFFFFF;
            font-family: inherit;
            font-size: 18px;
            font-weight: 800;
            cursor: pointer;
          "
        >下一頁 →</button>
      </div>
    </div>
  `;
  container.appendChild(layer);

  const frame = layer.querySelector(`#${id}-frame`);
  const videoEl = layer.querySelector(`#${id}-el`);
  const chrome = layer.querySelector(`#${id}-chrome`);
  const prevBtn = layer.querySelector('.cinema-nav-prev');
  const nextBtn = layer.querySelector('.cinema-nav-next');

  // 以純 GPU transform 將 targetBox 精準對齊右側劇照 originBox（0 Layout 重算，支援 Tab 工具列即時開關 3D）
  const originCx = originBox.x + originBox.width / 2;
  const originCy = originBox.y + originBox.height / 2;
  const targetCx = targetBox.x + targetBox.width / 2;
  const targetCy = targetBox.y + targetBox.height / 2;
  const originOffsetX = originCx - targetCx;
  const originOffsetY = originCy - targetCy;
  const originScaleX = originBox.width / targetBox.width;
  const originScaleY = originBox.height / targetBox.height;

  const applyFrameOriginPose = () => {
    const use3D = Boolean(PERF_FLAGS.enable3DEffects);
    gsap.set(
      frame,
      use3D
        ? {
            x: originOffsetX,
            y: originOffsetY,
            z: -48,
            scaleX: originScaleX,
            scaleY: originScaleY,
            rotationY: -12,
            rotationX: 4,
            transformPerspective: 1800,
            transformOrigin: '50% 50%',
            autoAlpha: 0,
            pointerEvents: 'none',
          }
        : {
            x: originOffsetX,
            y: originOffsetY,
            z: 0,
            scaleX: originScaleX,
            scaleY: originScaleY,
            rotationY: 0,
            rotationX: 0,
            transformOrigin: '50% 50%',
            autoAlpha: 0,
            pointerEvents: 'none',
          },
    );
  };
  applyFrameOriginPose();

  const addVideoStep = (timeline, svgEl) => {
    const videoSubTl = gsap.timeline();
    const populateVideoSubTl = () => {
      const use3D = Boolean(PERF_FLAGS.enable3DEffects);
      videoSubTl.clear();
      if (use3D) {
        videoSubTl
          .fromTo(
            svgEl,
            { autoAlpha: 1, scale: 1, z: 0, rotationX: 0, transformPerspective: 2000, transformOrigin: '50% 50%' },
            { autoAlpha: 0, scale: 0.94, z: -120, rotationX: 2.5, duration: 0.42, ease: 'power2.out', immediateRender: false },
            0,
          )
          .fromTo(
            frame,
            { autoAlpha: 0, pointerEvents: 'none' },
            { autoAlpha: 1, pointerEvents: 'auto', duration: 0.08, immediateRender: false },
            0,
          )
          .fromTo(
            frame,
            {
              x: originOffsetX,
              y: originOffsetY,
              z: -48,
              scaleX: originScaleX,
              scaleY: originScaleY,
              rotationY: -12,
              rotationX: 4,
              transformPerspective: 1800,
              transformOrigin: '50% 50%',
            },
            {
              x: 0,
              y: 0,
              z: 0,
              scaleX: 1,
              scaleY: 1,
              rotationY: 0,
              rotationX: 0,
              duration: 0.62,
              ease: 'power3.inOut',
              immediateRender: false,
            },
            0,
          )
          .fromTo(
            chrome,
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.24, ease: 'power2.out', immediateRender: false },
            0.44,
          );
      } else {
        videoSubTl
          .fromTo(
            svgEl,
            { autoAlpha: 1, scale: 1, z: 0, rotationX: 0 },
            { autoAlpha: 0, scale: 1, z: 0, rotationX: 0, duration: 0.35, ease: 'power2.out', immediateRender: false },
            0,
          )
          .fromTo(
            frame,
            { autoAlpha: 0, pointerEvents: 'none' },
            { autoAlpha: 1, pointerEvents: 'auto', duration: 0.08, immediateRender: false },
            0,
          )
          .fromTo(
            frame,
            {
              x: originOffsetX,
              y: originOffsetY,
              z: 0,
              scaleX: originScaleX,
              scaleY: originScaleY,
              rotationY: 0,
              rotationX: 0,
              transformOrigin: '50% 50%',
            },
            {
              x: 0,
              y: 0,
              z: 0,
              scaleX: 1,
              scaleY: 1,
              rotationY: 0,
              rotationX: 0,
              duration: 0.58,
              ease: 'power3.inOut',
              immediateRender: false,
            },
            0,
          )
          .fromTo(
            chrome,
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.24, ease: 'power2.out', immediateRender: false },
            0.4,
          );
      }
    };

    populateVideoSubTl();
    const startAt = timeline.duration();
    timeline.add(videoSubTl, startAt).addLabel('step-video');

    if (typeof window !== 'undefined') {
      window.addEventListener('deck-3d-change', () => {
        const curT = timeline.time();
        const atVideo = curT >= startAt + 0.05;
        populateVideoSubTl();
        timeline.addLabel('step-video', startAt + videoSubTl.duration());
        if (!atVideo) {
          applyFrameOriginPose();
          gsap.set(svgEl, { scale: 1, z: 0, rotationX: 0 });
        } else {
          timeline.seek('step-video', false);
        }
      });
    }
  };

  prevBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    prevBtn.blur();
    window.__DECK__?.prev();
  });
  nextBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    nextBtn.blur();
    window.__DECK__?.next();
  });

  const playFromStart = () => {
    if (!videoEl) return;
    try {
      videoEl.currentTime = 0;
    } catch {
      // ignore if metadata not loaded yet
    }
    videoEl.muted = false;
    const p = videoEl.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        // 若瀏覽器阻擋有聲自動播放，自動靜音起播，讓講者點一下即可開聲
        videoEl.muted = true;
        videoEl.play?.().catch(() => {});
      });
    }
  };

  const pauseAndReset = () => {
    if (!videoEl) return;
    videoEl.pause();
    videoEl.blur();
  };

  const togglePlayPause = () => {
    if (!videoEl) return;
    if (videoEl.paused) {
      videoEl.play?.().catch(() => {});
    } else {
      videoEl.pause();
    }
  };

  return {
    layer,
    frame,
    videoEl,
    chrome,
    targetBox,
    addVideoStep,
    playFromStart,
    pauseAndReset,
    togglePlayPause,
  };
}
