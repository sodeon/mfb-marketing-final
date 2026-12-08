import gsap from 'gsap';
import {
  THEME,
  createBrandDots,
  createPillTag,
  createStageSvg,
  createSvgEl,
} from '../components.js';

const RULERS = [
  {
    id: 'adplan',
    x: 132,
    accent: THEME.blue,
    accentSoft: THEME.blueSoft,
    pillVariant: 'blue',
    kicker: '尺規一 · 理性策略（慢想）',
    gradeText: '評級：A ～ D 級',
    title: 'Kellogg ADPLAN',
    subnote: 'A·D·P·L·A·N 六維度 · 專家商業策略檢核',
    rows: [
      { label: '評什麼', labelColor: THEME.gray, text: '商學院專家看商業定位', warn: false },
      { label: '✓ 強項', labelColor: THEME.blue, text: '嚴抓品牌連結（防笑話蓋過品牌）', warn: false },
      { label: '! 缺口', labelColor: THEME.red, text: '第一印象情感力道不足', warn: true },
    ],
  },
  {
    id: 'system1',
    x: 984,
    accent: THEME.green,
    accentSoft: THEME.greenSoft,
    pillVariant: 'green',
    kicker: '尺規二 · 直覺情感（快思）',
    gradeText: '1.0–5.9 星（3.0 回本）',
    title: 'System1 情感前測',
    subnote: '快思慢想直覺系統 · 長期市佔相關 r = 0.85',
    rows: [
      { label: '評什麼', labelColor: THEME.gray, text: '觀眾第一秒直覺情緒', warn: false },
      { label: '✓ 強項', labelColor: THEME.green, text: '量化情感張力、預測長期市佔', warn: false },
      { label: '! 缺口', labelColor: THEME.red, text: '偏好正向歡樂、只看大眾均值', warn: true },
    ],
  },
];

export default {
  id: 'slide-07',
  title: '業界雙軌尺規：ADPLAN × System1',
  transition: 'pan-down',
  notes: {
    'step-0':
      '【郭彥鼎接棒 · 40 秒內講完雙尺規】謝謝怡君。定性看完後，業界怎麼量化好廣告？我們用各 20 秒快速認識兩套權威工具。',
    'step-1':
      '左邊 Kellogg ADPLAN 是商學院專家從商業角度給 A 到 D 級，強在抓品牌連結，但第一印象情感力道不足；所以要配右邊 System1，測觀眾看完第一秒的直覺情緒給 1 到 5.9 星，但它天生偏愛正向歡樂、而且只看大眾平均值——解讀時一定要把這個系統偏好放在心上！',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-07');
    container.appendChild(svg);

    // === 頁首區 ===
    const headerGroup = createSvgEl('g', { id: 'slide07-header' });
    svg.appendChild(headerGroup);

    const sectionPill = createPillTag(headerGroup, {
      id: 'slide07-section-pill',
      x: 132,
      y: 128,
      text: '業界評估方法論 · 各 20 秒速覽',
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
      y: 210,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 52,
      'font-weight': 800,
    });
    title.textContent = '業界如何衡量好廣告？ADPLAN × System1 雙軌尺規';
    headerGroup.appendChild(title);

    // === 左右雙卡（x: 132..936 與 984..1788，y: 256..820）===
    const cardW = 804;
    const cardH = 564;
    const cardY = 256;

    const cardEls = RULERS.map((ruler) => {
      const g = createSvgEl('g', { id: `slide07-card-${ruler.id}` });
      svg.appendChild(g);

      const clipId = `slide07-clip-${ruler.id}`;
      const defs = createSvgEl('defs');
      const cp = createSvgEl('clipPath', { id: clipId });
      cp.appendChild(
        createSvgEl('rect', {
          x: ruler.x,
          y: cardY,
          width: cardW,
          height: cardH,
          rx: 26,
        }),
      );
      defs.appendChild(cp);
      g.appendChild(defs);

      // 陰影與主白卡
      g.appendChild(
        createSvgEl('rect', {
          x: ruler.x + 7,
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
          x: ruler.x,
          y: cardY,
          width: cardW,
          height: cardH,
          rx: 26,
          fill: THEME.white,
        }),
      );

      // 頂部語意色條
      g.appendChild(
        createSvgEl('rect', {
          x: ruler.x,
          y: cardY,
          width: cardW,
          height: 15,
          fill: ruler.accent,
          'clip-path': `url(#${clipId})`,
        }),
      );
      g.appendChild(
        createSvgEl('rect', {
          x: ruler.x,
          y: cardY,
          width: cardW,
          height: cardH,
          rx: 26,
          fill: 'none',
          stroke: THEME.ink,
          'stroke-width': THEME.strokeWidth,
        }),
      );

      // 左上尺規膠囊 ＋ 右上放大評級膠囊
      const kickerPill = createPillTag(g, {
        id: `slide07-kicker-${ruler.id}`,
        x: ruler.x + 40,
        y: cardY + 58,
        text: ruler.kicker,
        variant: ruler.pillVariant,
        fontSize: 20,
        height: 44,
        paddingX: 34,
      });
      kickerPill.group.setAttribute(
        'transform',
        `translate(${ruler.x + 38 + kickerPill.width / 2}, ${cardY + 58})`,
      );

      const gradePill = createPillTag(g, {
        id: `slide07-grade-${ruler.id}`,
        x: ruler.x + cardW - 160,
        y: cardY + 58,
        text: ruler.gradeText,
        variant: 'outline',
        fontSize: 24,
        fontWeight: 800,
        height: 50,
        paddingX: 36,
      });
      gradePill.rect.setAttribute('fill', ruler.accentSoft);
      gradePill.rect.setAttribute('stroke', ruler.accent);
      gradePill.textEl.setAttribute('fill', ruler.accent);
      gradePill.group.setAttribute(
        'transform',
        `translate(${ruler.x + cardW - 38 - gradePill.width / 2}, ${cardY + 58})`,
      );

      // 系統名稱大標與學術小角標
      const nameTxt = createSvgEl('text', {
        x: ruler.x + 38,
        y: cardY + 138,
        fill: ruler.accent,
        'font-family': THEME.fontFamily,
        'font-size': 44,
        'font-weight': 800,
      });
      nameTxt.textContent = ruler.title;
      g.appendChild(nameTxt);

      const subPill = createPillTag(g, {
        id: `slide07-sub-${ruler.id}`,
        x: ruler.x + 200,
        y: cardY + 184,
        text: ruler.subnote,
        variant: 'outline',
        fontSize: 18,
        fontWeight: 700,
        height: 36,
        paddingX: 26,
      });
      subPill.rect.setAttribute('fill', '#F4F2ED');
      subPill.rect.setAttribute('stroke', 'none');
      subPill.textEl.setAttribute('fill', THEME.gray);
      subPill.group.setAttribute(
        'transform',
        `translate(${ruler.x + 38 + subPill.width / 2}, ${cardY + 184})`,
      );

      // 三列極簡掃描列（評什麼 / ✓ 強項 / ! 缺口）
      ruler.rows.forEach((row, rIdx) => {
        const ry = cardY + 228 + rIdx * 106;
        const rw = cardW - 76;
        const rh = 88;

        g.appendChild(
          createSvgEl('rect', {
            x: ruler.x + 38,
            y: ry,
            width: rw,
            height: rh,
            rx: 18,
            fill: row.warn ? THEME.redSoft : THEME.bgPaper,
            stroke: row.warn ? THEME.red : THEME.border,
            'stroke-width': row.warn ? 3 : 2,
          }),
        );

        const lbl = createSvgEl('text', {
          x: ruler.x + 64,
          y: ry + rh / 2,
          fill: row.labelColor,
          'font-family': THEME.fontFamily,
          'font-size': 22,
          'font-weight': 800,
          'dominant-baseline': 'central',
        });
        lbl.textContent = row.label;
        g.appendChild(lbl);

        const val = createSvgEl('text', {
          x: ruler.x + 178,
          y: ry + rh / 2,
          fill: THEME.ink,
          'font-family': THEME.fontFamily,
          'font-size': 29,
          'font-weight': 800,
          'dominant-baseline': 'central',
        });
        val.textContent = row.text;
        g.appendChild(val);
      });

      return g;
    });

    // === 底部雙軌互補結論橫幅（y: 842..914）===
    const bannerGroup = createSvgEl('g', { id: 'slide07-banner' });
    svg.appendChild(bannerGroup);

    bannerGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 842,
        width: 1656,
        height: 72,
        rx: 20,
        fill: THEME.ink,
      }),
    );
    const bannerTxt = createSvgEl('text', {
      x: 960,
      y: 878,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 27,
      'font-weight': 800,
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
    });
    bannerTxt.textContent = '策略（慢想）× 情感（快思）→ 雙軌並看，同時留心系統偏好';
    bannerGroup.appendChild(bannerTxt);

    // 左下常駐四色品牌點
    const brandDots = createBrandDots(svg, { id: 'slide07-dots', x: 142, y: 946, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // === GSAP 單一時間軸（自動連播 1.2 秒：左卡 → 右卡 → 底部結論）===
    gsap.set(cardEls, { autoAlpha: 0, y: 26 });
    gsap.set(bannerGroup, { autoAlpha: 0, y: 18 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    tl.to(cardEls[0], { autoAlpha: 1, y: 0, duration: 0.42, ease: 'back.out(1.2)' })
      .to(cardEls[1], { autoAlpha: 1, y: 0, duration: 0.42, ease: 'back.out(1.2)' }, '-=0.22')
      .to(bannerGroup, { autoAlpha: 1, y: 0, duration: 0.34, ease: 'power2.out' }, '-=0.16')
      .addLabel('step-1');

    return {
      timeline: tl,
      labels: ['step-0', 'step-1'],
    };
  },
};
