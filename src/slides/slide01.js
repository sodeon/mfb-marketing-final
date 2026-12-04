import gsap from 'gsap';
import { Cpu, HeartHandshake } from 'lucide';
import {
  THEME,
  createArrowPath,
  createIcon,
  createPillTag,
  createStageSvg,
  createStickFigure,
  createSvgEl,
  prepareDrawPath,
} from '../components.js';

export default {
  id: 'slide-01',
  title: '行銷 5.0 互動簡報引擎（Demo）',
  notes: {
    'step-0': '歡迎來到我們的清大金融行銷報告——這是一份用程式碼驅動的互動式向量簡報。左右兩側分別代表「科技（AI）」與「人性（顧客）」。',
    'step-1': '行銷 5.0 的核心不是用科技取代人，而是用資料與 AI 放大以人為本的情感連結與顧客體驗。',
    'step-2': '現場可以直接點擊下方切換按鈕，即時比較「傳統推播」與「行銷 5.0 個人化」的差異（按 N 可開講者備忘錄，按 PageDown 進下一頁互動圖表範例）。',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-01');
    container.appendChild(svg);

    // 標題群組
    const headerGroup = createSvgEl('g', { id: 'slide01-header' });
    const eyebrow = createSvgEl('text', {
      x: 960,
      y: 155,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 26,
      'font-weight': 600,
      'text-anchor': 'middle',
      'letter-spacing': '0.12em',
    });
    eyebrow.textContent = '清大・金融行銷報告｜互動式簡報模板驗證';

    const title = createSvgEl('text', {
      x: 960,
      y: 235,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 62,
      'font-weight': 800,
      'text-anchor': 'middle',
    });
    title.textContent = '當 AI 科技遇見以人為本的行銷';

    headerGroup.appendChild(eyebrow);
    headerGroup.appendChild(title);
    svg.appendChild(headerGroup);

    // 左右兩個極簡向量火柴人 + Lucide 概念圖示徽章
    const techFigure = createStickFigure(svg, {
      id: 'figure-tech',
      x: 520,
      y: 670,
      scale: 1.2,
      hasGlasses: true,
    });
    const techIcon = createIcon(svg, Cpu, {
      id: 'icon-tech',
      x: 520,
      y: 385,
      size: 40,
      stroke: THEME.ink,
      badgeBg: THEME.white,
      badgeRadius: 34,
    });
    const humanFigure = createStickFigure(svg, {
      id: 'figure-human',
      x: 1400,
      y: 670,
      scale: 1.2,
      hasGlasses: false,
    });
    const humanIcon = createIcon(svg, HeartHandshake, {
      id: 'icon-human',
      x: 1400,
      y: 385,
      size: 40,
      stroke: THEME.red,
      badgeBg: THEME.white,
      badgeRadius: 34,
    });

    // 底部腳色標籤（動態 getBBox 測寬）
    const leftPill = createPillTag(svg, {
      id: 'pill-data',
      x: 520,
      y: 740,
      text: '資料驅動 × AI 預測',
      variant: 'black',
      fontSize: 28,
      height: 60,
    });
    const rightPill = createPillTag(svg, {
      id: 'pill-human',
      x: 1400,
      y: 740,
      text: '情感連結 × 顧客洞察',
      variant: 'black',
      fontSize: 28,
      height: 60,
    });

    // 連接橋樑線條（原生 stroke-dashoffset 畫線）
    const bridge = createArrowPath(svg, {
      id: 'bridge-arrow',
      d: 'M 635 550 Q 960 440 1285 550',
      headPoints: '1262,532 1288,551 1258,563',
      stroke: THEME.red,
    });
    const bridgeDraw = prepareDrawPath(bridge.shaft);
    const bridgeHeadDraw = prepareDrawPath(bridge.head);

    // 中央強調紅膠囊
    const corePill = createPillTag(svg, {
      id: 'pill-core',
      x: 960,
      y: 415,
      text: '行銷 5.0 ＝ 科技 × 人性',
      variant: 'red',
      fontSize: 36,
      height: 76,
      paddingX: 60,
    });

    // 互動模式標註文字
    const modeNoteGroup = createSvgEl('g', { id: 'mode-callout' });
    const modeNoteBox = createSvgEl('rect', {
      x: 410,
      y: 825,
      width: 1100,
      height: 76,
      rx: 18,
      fill: THEME.white,
      stroke: THEME.ink,
      'stroke-width': THEME.strokeWidth,
    });
    const modeNoteText = createSvgEl('text', {
      x: 960,
      y: 863,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 28,
      'font-weight': 600,
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
    });
    modeNoteText.textContent = '行銷 5.0 個人化：在顧客最需要的瞬間，提供有溫度的精準解決方案';
    modeNoteGroup.appendChild(modeNoteBox);
    modeNoteGroup.appendChild(modeNoteText);
    svg.appendChild(modeNoteGroup);

    // 互動控制層（固定於 1920x1080 座標內，避免誤觸發翻頁）
    const interactiveLayer = document.createElement('div');
    interactiveLayer.className = 'interactive-layer';
    interactiveLayer.innerHTML = `
      <div
        id="slide01-switcher"
        data-interactive="true"
        style="
          position: absolute;
          left: 960px;
          top: 932px;
          transform: translateX(-50%);
          display: flex;
          gap: 16px;
          opacity: 0;
          pointer-events: none;
        "
      >
        <button
          type="button"
          data-mode="legacy"
          data-interactive="true"
          style="
            padding: 12px 28px;
            border-radius: 999px;
            border: 3px solid #1A1A1A;
            background: #F8F7F4;
            color: #1A1A1A;
            font-size: 22px;
            font-weight: 700;
            cursor: pointer;
            font-family: inherit;
          "
        >傳統推播視角</button>
        <button
          type="button"
          data-mode="m5"
          data-interactive="true"
          style="
            padding: 12px 28px;
            border-radius: 999px;
            border: 3px solid #E53935;
            background: #E53935;
            color: #FFFFFF;
            font-size: 22px;
            font-weight: 700;
            cursor: pointer;
            font-family: inherit;
          "
        >行銷 5.0 個人化視角</button>
      </div>
    `;
    container.appendChild(interactiveLayer);

    const switcher = interactiveLayer.querySelector('#slide01-switcher');
    const modeButtons = Array.from(switcher.querySelectorAll('button'));

    const applyMode = (mode) => {
      if (mode === 'legacy') {
        modeNoteText.textContent = '傳統推播：單向大量發送促銷訊息，忽略個人情境與情感需求';
        modeNoteBox.setAttribute('stroke', THEME.gray);
      } else {
        modeNoteText.textContent = '行銷 5.0 個人化：在顧客最需要的瞬間，提供有溫度的精準解決方案';
        modeNoteBox.setAttribute('stroke', THEME.red);
      }
      for (const btn of modeButtons) {
        const active = btn.dataset.mode === mode;
        btn.style.background = active ? (mode === 'm5' ? THEME.red : THEME.ink) : THEME.bgPaper;
        btn.style.color = active ? THEME.white : THEME.ink;
        btn.style.borderColor = active && mode === 'm5' ? THEME.red : THEME.ink;
      }
    };

    for (const btn of modeButtons) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        applyMode(btn.dataset.mode);
      });
    }
    applyMode('m5');

    // 初始 DOM 狀態（先用 gsap.set 鎖定 step-0 初始狀態，再建立單一 paused timeline，確保 step-0 與倒退 100% 精準）
    gsap.set([leftPill.group, rightPill.group, corePill.group, modeNoteGroup], {
      autoAlpha: 0,
      y: '+=24',
    });
    gsap.set(switcher, { autoAlpha: 0, pointerEvents: 'none' });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    // Step 1：畫出紅橋、彈出核心紅膠囊與角色標籤
    tl.to(bridgeDraw.pathEl, { strokeDashoffset: 0, duration: 0.55, ease: 'power2.out' })
      .to(bridgeHeadDraw.pathEl, { strokeDashoffset: 0, duration: 0.2, ease: 'power2.out' }, '-=0.12')
      .to(corePill.group, { autoAlpha: 1, y: '-=24', duration: 0.4, ease: 'back.out(1.4)' }, '-=0.25')
      .to(
        [leftPill.group, rightPill.group],
        { autoAlpha: 1, y: '-=24', duration: 0.35, stagger: 0.08, ease: 'power2.out' },
        '-=0.2',
      )
      .addLabel('step-1');

    // Step 2：顯示互動視角切換卡與現場按鈕
    tl.to(modeNoteGroup, { autoAlpha: 1, y: '-=24', duration: 0.4, ease: 'power2.out' })
      .to(
        switcher,
        { autoAlpha: 1, pointerEvents: 'auto', duration: 0.3, ease: 'power2.out' },
        '-=0.15',
      )
      .addLabel('step-2');

    // 保留進場基準位置
    void techFigure;
    void humanFigure;
    void techIcon;
    void humanIcon;

    return {
      timeline: tl,
      labels: ['step-0', 'step-1', 'step-2'],
      reset: () => applyMode('m5'),
    };
  },
};
