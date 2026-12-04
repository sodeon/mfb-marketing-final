const SVG_NS = 'http://www.w3.org/2000/svg';

export const THEME = {
  bgPaper: '#F8F7F4',
  dotColor: '#D4D0C8',
  ink: '#1A1A1A',
  red: '#E53935',
  gray: '#757575',
  white: '#FFFFFF',
  blue: '#1E64D8',
  green: '#1B8A5A',
  strokeWidth: 3.5,
  fontFamily: '"Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif',
};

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
 * x, y 為膠囊中心座標。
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

  // 頭部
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

  // 軀幹、雙臂、雙腿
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
