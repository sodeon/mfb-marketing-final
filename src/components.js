import rough from 'roughjs';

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
