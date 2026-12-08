import gsap from 'gsap';
import { Heart, Sparkles, TrendingUp } from 'lucide';
import {
  THEME,
  createBrandDots,
  createIcon,
  createPillTag,
  createStageSvg,
  createSvgEl,
} from '../components.js';

const PILLARS = [
  {
    num: '01',
    title: '堅守人本核心',
    subtitle: 'AI 輔助，人類主導情感',
    accent: THEME.blue,
    numTextColor: THEME.white,
    icon: Heart,
    goodTag: '✓ New Home',
    badTag: '✕ Dear Sydney',
  },
  {
    num: '02',
    title: '落實無摩擦體驗',
    subtitle: '消除指令門檻',
    accent: THEME.yellow,
    numTextColor: THEME.ink,
    icon: Sparkles,
    goodTag: '✓ Gemini 相簿',
    badTag: '✕ Loretta 指令',
  },
  {
    num: '03',
    title: '建構變現閉環',
    subtitle: '綁定訂閱或生態系',
    accent: THEME.green,
    numTextColor: THEME.white,
    icon: TrendingUp,
    goodTag: '✓ AI Pro 訂閱生態',
    badTag: '✕ 免費助理 $0',
  },
];

export default {
  id: 'slide-10',
  title: '總結與策略啟示：成功的行銷 5.0 公式',
  transition: 'zoom-dive',
  notes: {
    'step-0':
      '最後收斂我們全場的結論：成功的行銷 5.0 等於「人本 × 體驗 × 變現」三重乘法，缺一不可。',
    'step-1':
      '第一，堅守人本核心，由人類主導情感、AI 退居幕後；第二，落實無摩擦體驗，消除僵硬指令門檻；第三，建構變現閉環，綁定訂閱或生態系留存。',
    'step-2':
      '最後留給未來行銷與決策者的三個自問：誰主導？誰說出情感？有沒有揭露？以上是我們這組的報告，謝謝老師與各位同學，歡迎提問討論！',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-10');
    container.appendChild(svg);

    // === 頁首區 ===
    const headerGroup = createSvgEl('g', { id: 'slide10-header' });
    svg.appendChild(headerGroup);

    const sectionPill = createPillTag(headerGroup, {
      id: 'slide10-section-pill',
      x: 132,
      y: 128,
      text: '總結與策略啟示',
      variant: 'black',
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
      y: 214,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 56,
      'font-weight': 800,
    });
    title.textContent = '成功的 5.0 ＝ 人本 × 體驗 × 變現';
    headerGroup.appendChild(title);

    // === 三大成功要素卡片（寬 504 * 3 = 1512，兩個間距各 72px 放乘法號 ×，總寬 1656）===
    const cardW = 504;
    const cardH = 444;
    const cardY = 270;
    const gap = 72;
    const startX = 132;

    const cardEls = [];
    const multEls = [];

    PILLARS.forEach((p, idx) => {
      const cx = startX + idx * (cardW + gap);
      const g = createSvgEl('g', { id: `slide10-pillar-${p.num}` });
      svg.appendChild(g);

      const clipId = `slide10-clip-${p.num}`;
      const defs = createSvgEl('defs');
      const cp = createSvgEl('clipPath', { id: clipId });
      cp.appendChild(
        createSvgEl('rect', { x: cx, y: cardY, width: cardW, height: cardH, rx: 26 }),
      );
      defs.appendChild(cp);
      g.appendChild(defs);

      // 陰影與主白卡
      g.appendChild(
        createSvgEl('rect', {
          x: cx + 7,
          y: cardY + 7,
          width: cardW,
          height: cardH,
          rx: 26,
          fill: THEME.ink,
          opacity: 0.09,
        }),
      );
      g.appendChild(
        createSvgEl('rect', {
          x: cx,
          y: cardY,
          width: cardW,
          height: cardH,
          rx: 26,
          fill: THEME.white,
        }),
      );
      g.appendChild(
        createSvgEl('rect', {
          x: cx,
          y: cardY,
          width: cardW,
          height: 15,
          fill: p.accent,
          'clip-path': `url(#${clipId})`,
        }),
      );
      g.appendChild(
        createSvgEl('rect', {
          x: cx,
          y: cardY,
          width: cardW,
          height: cardH,
          rx: 26,
          fill: 'none',
          stroke: THEME.ink,
          'stroke-width': THEME.strokeWidth,
        }),
      );

      // 左上圓形編號章 + 右上 Lucide 圖示
      g.appendChild(
        createSvgEl('circle', {
          cx: cx + 68,
          cy: cardY + 80,
          r: 34,
          fill: p.accent,
        }),
      );
      const numTxt = createSvgEl('text', {
        x: cx + 68,
        y: cardY + 80,
        fill: p.numTextColor,
        'font-family': THEME.fontFamily,
        'font-size': 26,
        'font-weight': 800,
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
      });
      numTxt.textContent = p.num;
      g.appendChild(numTxt);

      createIcon(g, p.icon, {
        id: `slide10-icon-${p.num}`,
        x: cx + cardW - 64,
        y: cardY + 80,
        size: 36,
        stroke: p.num === '02' ? '#B88200' : p.accent,
      });

      // 支柱標題與簡述（版本 A 定案文字）
      const hTxt = createSvgEl('text', {
        x: cx + 38,
        y: cardY + 188,
        fill: THEME.ink,
        'font-family': THEME.fontFamily,
        'font-size': 38,
        'font-weight': 800,
      });
      hTxt.textContent = p.title;

      const sTxt = createSvgEl('text', {
        x: cx + 38,
        y: cardY + 246,
        fill: THEME.gray,
        'font-family': THEME.fontFamily,
        'font-size': 27,
        'font-weight': 700,
      });
      sTxt.textContent = p.subtitle;

      g.appendChild(hTxt);
      g.appendChild(sTxt);

      // 底部案例正反印章對照
      g.appendChild(
        createSvgEl('line', {
          x1: cx + 38,
          y1: cardY + 342,
          x2: cx + cardW - 38,
          y2: cardY + 342,
          stroke: THEME.border,
          'stroke-width': 2,
        }),
      );

      const goodPill = createPillTag(g, {
        id: `slide10-good-${p.num}`,
        x: cx + 100,
        y: cardY + 390,
        text: p.goodTag,
        variant: 'outline',
        fontSize: 18.5,
        height: 40,
        paddingX: 26,
      });
      goodPill.rect.setAttribute('fill', THEME.greenSoft);
      goodPill.rect.setAttribute('stroke', 'none');
      goodPill.textEl.setAttribute('fill', THEME.green);
      goodPill.group.setAttribute(
        'transform',
        `translate(${cx + 38 + goodPill.width / 2}, ${cardY + 390})`,
      );

      const badPill = createPillTag(g, {
        id: `slide10-bad-${p.num}`,
        x: cx + 300,
        y: cardY + 390,
        text: p.badTag,
        variant: 'outline',
        fontSize: 18.5,
        height: 40,
        paddingX: 26,
      });
      badPill.rect.setAttribute('fill', THEME.redSoft);
      badPill.rect.setAttribute('stroke', 'none');
      badPill.textEl.setAttribute('fill', THEME.red);
      badPill.group.setAttribute(
        'transform',
        `translate(${cx + 38 + goodPill.width + 12 + badPill.width / 2}, ${cardY + 390})`,
      );

      cardEls.push(g);

      // 卡片間的乘法符號 ×
      if (idx < PILLARS.length - 1) {
        const mx = cx + cardW + gap / 2;
        const my = cardY + cardH / 2;
        const mg = createSvgEl('g', { id: `slide10-mult-${idx + 1}` });
        svg.appendChild(mg);
        const mt = createSvgEl('text', {
          x: mx,
          y: my,
          fill: THEME.ink,
          'font-family': THEME.fontFamily,
          'font-size': 46,
          'font-weight': 800,
          'text-anchor': 'middle',
          'dominant-baseline': 'central',
        });
        mt.textContent = '×';
        mg.appendChild(mt);
        multEls.push(mg);
      }
    });

    // === 底部滿版碳黑反思金句框（y: 748..914，高 166）===
    const quoteGroup = createSvgEl('g', { id: 'slide10-quote' });
    svg.appendChild(quoteGroup);

    quoteGroup.appendChild(
      createSvgEl('rect', {
        x: 139,
        y: 755,
        width: 1656,
        height: 166,
        rx: 26,
        fill: THEME.ink,
        opacity: 0.14,
      }),
    );
    quoteGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 748,
        width: 1656,
        height: 166,
        rx: 26,
        fill: THEME.ink,
      }),
    );

    const qKicker = createSvgEl('text', {
      x: 184,
      y: 798,
      fill: '#93C5FD',
      'font-family': THEME.fontFamily,
      'font-size': 22,
      'font-weight': 800,
    });
    qKicker.textContent = '未來自問（延伸觀點）';
    quoteGroup.appendChild(qKicker);

    const qMain = createSvgEl('text', {
      x: 184,
      y: 866,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 44,
      'font-weight': 800,
      'letter-spacing': '0.02em',
    });
    qMain.textContent = '誰主導？誰說出情感？有沒有揭露？';
    quoteGroup.appendChild(qMain);

    const qaPill = createPillTag(quoteGroup, {
      id: 'slide10-qa-pill',
      x: 1640,
      y: 831,
      text: 'Q&A 互動討論',
      variant: 'outline',
      fontSize: 21,
      height: 48,
      paddingX: 36,
    });
    qaPill.group.setAttribute(
      'transform',
      `translate(${1744 - qaPill.width / 2}, 831)`,
    );

    // 左下常駐四色品牌點
    const brandDots = createBrandDots(svg, { id: 'slide10-dots', x: 142, y: 946, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // === GSAP 單一時間軸（自動一氣呵成 1.45s：01 × 02 × 03 → 底部碳黑金句框）===
    gsap.set(cardEls, { autoAlpha: 0, y: 28 });
    gsap.set(multEls, { autoAlpha: 0, scale: 0.6, transformOrigin: 'center center' });
    gsap.set(quoteGroup, { autoAlpha: 0, y: 24 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    tl.to(cardEls[0], { autoAlpha: 1, y: 0, duration: 0.36, ease: 'back.out(1.25)' })
      .to(multEls[0], { autoAlpha: 1, scale: 1, duration: 0.2, ease: 'back.out(1.6)' }, '-=0.14')
      .to(cardEls[1], { autoAlpha: 1, y: 0, duration: 0.36, ease: 'back.out(1.25)' }, '-=0.12')
      .to(multEls[1], { autoAlpha: 1, scale: 1, duration: 0.2, ease: 'back.out(1.6)' }, '-=0.14')
      .to(cardEls[2], { autoAlpha: 1, y: 0, duration: 0.36, ease: 'back.out(1.25)' }, '-=0.12')
      .addLabel('step-1')
      .to(quoteGroup, { autoAlpha: 1, y: 0, duration: 0.42, ease: 'power3.out' }, '-=0.06')
      .addLabel('step-2');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1', 'step-2'],
    };
  },
};
