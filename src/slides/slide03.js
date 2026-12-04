import gsap from 'gsap';
import { CircleDollarSign, CircleHelp, CirclePlay, Mic } from 'lucide';
import {
  THEME,
  createArrowPath,
  createBrandDots,
  createIcon,
  createPillTag,
  createRoughHighlight,
  createStageSvg,
  createSvgEl,
  prepareDrawPath,
} from '../components.js';

export default {
  id: 'slide-03',
  title: '正例一：Loretta（2020）',
  notes: {
    'step-0':
      '第一個正例是 Google 2020 年超級盃廣告《Loretta》，敘事極為成功，但當時技術其實尚未成熟卻強推。點擊右側「▶ 播放影片」可彈出離線劇情提示卡。',
    'step-1':
      '這支廣告裡，AI 的功能角色是什麼？答案是「記憶助理」——由人類主導思念，AI 退居幕後負責檢索與喚起記憶。',
    'step-2':
      '然而看到底部兩組數字的反差：首晚 YouTube 觀看高達 1,040 萬次，但帶來的直接產品現金流卻是 $0！這就是敘事成功、技術未成熟而強推的商業斷層。',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-03');
    container.appendChild(svg);

    // 頁首區（承接 Slide 02 章節膠囊無縫轉色為藍色案例標籤）
    const headerGroup = createSvgEl('g', { id: 'slide03-header' });
    svg.appendChild(headerGroup);

    const sectionPill = createPillTag(headerGroup, {
      id: 'slide03-section-pill',
      x: 132,
      y: 128,
      text: '正例一 · 守護過往記憶',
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
      y: 214,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 54,
      'font-weight': 800,
    });
    title.textContent = 'Loretta（2020）：敘事成功，技術未成熟而強推';

    headerGroup.appendChild(title);

    // === 右側滿版藍色英雄卡片（由 Slide 02 的 5.0 方塊無縫放大轉色銜接而來！）===
    const heroCard = createSvgEl('g', {
      id: 'slide03-hero-card',
      'data-morph-id': 'hero-bridge',
      'data-morph-type': 'shape',
    });
    svg.appendChild(heroCard);

    heroCard.appendChild(
      createSvgEl('rect', {
        x: 1134,
        y: 268,
        width: 656,
        height: 642,
        rx: 28,
        fill: THEME.ink,
        opacity: 0.14,
      }),
    );

    heroCard.appendChild(
      createSvgEl('rect', {
        x: 1126,
        y: 260,
        width: 656,
        height: 642,
        rx: 28,
        fill: THEME.blue,
        stroke: THEME.ink,
        'stroke-width': THEME.strokeWidth,
        'data-morph-rect': 'true',
      }),
    );

    // 右上裝飾白圓＋語音 Mic 圖示
    heroCard.appendChild(
      createSvgEl('circle', {
        cx: 1666,
        cy: 374,
        r: 72,
        fill: THEME.white,
        opacity: 0.16,
      }),
    );
    createIcon(heroCard, Mic, {
      id: 'slide03-mic-icon',
      x: 1666,
      y: 374,
      size: 42,
      stroke: THEME.blue,
      badgeBg: THEME.white,
      badgeRadius: 42,
    });

    const heroYear = createSvgEl('text', {
      x: 1184,
      y: 424,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 104,
      'font-weight': 800,
    });
    heroYear.textContent = '2020';

    const heroName = createSvgEl('text', {
      x: 1184,
      y: 504,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 48,
      'font-weight': 800,
    });
    heroName.textContent = 'Loretta';

    const heroRole = createSvgEl('text', {
      x: 1184,
      y: 564,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 28,
      'font-weight': 600,
      opacity: 0.92,
    });
    heroRole.textContent = 'AI ＝ 記憶助理';

    // 卡片內分隔線
    heroCard.appendChild(
      createSvgEl('line', {
        x1: 1184,
        y1: 616,
        x2: 1720,
        y2: 616,
        stroke: THEME.white,
        'stroke-width': 2.5,
        opacity: 0.35,
      }),
    );

    const heroCredit = createSvgEl('text', {
      x: 1184,
      y: 840,
      fill: THEME.white,
      'font-family': THEME.fontFamily,
      'font-size': 22,
      'font-weight': 500,
      opacity: 0.88,
    });
    heroCredit.textContent = 'Google Super Bowl 2020 — Loretta';

    heroCard.appendChild(heroYear);
    heroCard.appendChild(heroName);
    heroCard.appendChild(heroRole);
    heroCard.appendChild(heroCredit);

    // === 左上提問與回答區（Step 1）===
    const qaGroup = createSvgEl('g', { id: 'slide03-qa' });
    svg.appendChild(qaGroup);

    qaGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 260,
        width: 944,
        height: 146,
        rx: 22,
        fill: THEME.blueSoft,
        stroke: THEME.blue,
        'stroke-width': THEME.strokeWidth,
      }),
    );

    createIcon(qaGroup, CircleHelp, {
      id: 'slide03-help-icon',
      x: 196,
      y: 333,
      size: 38,
      stroke: THEME.white,
      badgeBg: THEME.blue,
      badgeRadius: 30,
    });

    const questionText = createSvgEl('text', {
      x: 248,
      y: 333,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 40,
      'font-weight': 800,
      'dominant-baseline': 'central',
    });
    questionText.textContent = 'AI 的功能角色是什麼？';
    qaGroup.appendChild(questionText);

    // 回答膠囊＋核心句
    const answerPill = createPillTag(qaGroup, {
      id: 'slide03-answer-pill',
      x: 224,
      y: 486,
      text: '記憶助理',
      variant: 'black',
      fontSize: 28,
      height: 58,
      paddingX: 44,
    });

    const answerText = createSvgEl('text', {
      x: 344,
      y: 486,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 34,
      'font-weight': 700,
      'dominant-baseline': 'central',
    });
    answerText.textContent = '人類主導思念，AI 退居幕後';
    qaGroup.appendChild(answerText);

    // === 左下兩張 KPI 對比卡（Step 2）===
    const kpiLeft = createSvgEl('g', { id: 'slide03-kpi-views' });
    svg.appendChild(kpiLeft);

    kpiLeft.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 590,
        width: 444,
        height: 312,
        rx: 24,
        fill: THEME.white,
        stroke: THEME.ink,
        'stroke-width': THEME.strokeWidth,
      }),
    );
    createIcon(kpiLeft, CirclePlay, {
      id: 'slide03-views-icon',
      x: 192,
      y: 650,
      size: 34,
      stroke: THEME.blue,
    });
    const kpi1Label = createSvgEl('text', {
      x: 230,
      y: 650,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 24,
      'font-weight': 700,
      'dominant-baseline': 'central',
    });
    kpi1Label.textContent = '品牌聲量爆發';

    const kpi1Num = createSvgEl('text', {
      x: 170,
      y: 766,
      fill: THEME.blue,
      'font-family': THEME.fontFamily,
      'font-size': 70,
      'font-weight': 800,
    });
    kpi1Num.textContent = '1,040 萬';

    const kpi1Sub = createSvgEl('text', {
      x: 170,
      y: 842,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 26,
      'font-weight': 600,
    });
    kpi1Sub.textContent = '首晚 YouTube 觀看';

    kpiLeft.appendChild(kpi1Label);
    kpiLeft.appendChild(kpi1Num);
    kpiLeft.appendChild(kpi1Sub);

    // 右側 KPI 卡（$0 直接產品現金流）
    const kpiRight = createSvgEl('g', { id: 'slide03-kpi-cash' });
    svg.appendChild(kpiRight);

    kpiRight.appendChild(
      createSvgEl('rect', {
        x: 632,
        y: 590,
        width: 444,
        height: 312,
        rx: 24,
        fill: THEME.redSoft,
        stroke: THEME.red,
        'stroke-width': THEME.strokeWidth,
      }),
    );
    createIcon(kpiRight, CircleDollarSign, {
      id: 'slide03-cash-icon',
      x: 692,
      y: 650,
      size: 34,
      stroke: THEME.red,
    });
    const kpi2Label = createSvgEl('text', {
      x: 730,
      y: 650,
      fill: THEME.red,
      'font-family': THEME.fontFamily,
      'font-size': 24,
      'font-weight': 700,
      'dominant-baseline': 'central',
    });
    kpi2Label.textContent = '商業變現斷層';

    const kpi2Num = createSvgEl('text', {
      x: 745,
      y: 770,
      fill: THEME.red,
      'font-family': THEME.fontFamily,
      'font-size': 86,
      'font-weight': 800,
      'text-anchor': 'middle',
    });
    kpi2Num.textContent = '$0';

    const kpi2Sub = createSvgEl('text', {
      x: 670,
      y: 842,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 26,
      'font-weight': 600,
    });
    kpi2Sub.textContent = '直接產品現金流';

    kpiRight.appendChild(kpi2Label);
    kpiRight.appendChild(kpi2Num);
    kpiRight.appendChild(kpi2Sub);

    // 手繪紅圈圈選 $0
    const zeroCircle = createRoughHighlight(svg, kpiRight, {
      id: 'slide03-zero-circle',
      type: 'ellipse',
      x: 746,
      y: 740,
      width: 158,
      height: 112,
      stroke: THEME.red,
      roughness: 1.5,
      seed: 93,
    });

    // 兩張 KPI 卡之間的反差箭頭
    const gapArrow = createArrowPath(svg, {
      id: 'slide03-contrast-arrow',
      d: 'M 580 746 L 626 746',
      headPoints: '612,734 627,746 612,758',
      stroke: THEME.red,
    });
    const gapShaft = prepareDrawPath(gapArrow.shaft);
    const gapHead = prepareDrawPath(gapArrow.head);

    // 左下四色點（與 Slide 02 同座標釘穩，跨頁零跳動）
    const brandDots = createBrandDots(svg, { id: 'slide03-dots', x: 142, y: 946, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // === 互動控制層：右側「▶ 播放影片」按鈕與離線劇情提示彈窗 ===
    const interactiveLayer = document.createElement('div');
    interactiveLayer.className = 'interactive-layer';
    interactiveLayer.innerHTML = `
      <button
        id="slide03-play-btn"
        type="button"
        data-interactive="true"
        style="
          position: absolute;
          left: 1184px;
          top: 672px;
          padding: 18px 40px;
          border-radius: 999px;
          border: 3.5px solid #1A1A1A;
          background: #FFFFFF;
          color: #1E64D8;
          font-family: inherit;
          font-size: 26px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 6px 0 rgba(26, 26, 26, 0.25);
        "
      >▶ 播放影片（劇情速覽）</button>

      <div
        id="slide03-modal"
        data-interactive="true"
        style="
          position: absolute;
          inset: 0;
          background: rgba(26, 26, 26, 0.62);
          display: none;
          align-items: center;
          justify-content: center;
          z-index: 30;
        "
      >
        <div
          data-interactive="true"
          style="
            width: 980px;
            background: #F8F7F4;
            border: 4px solid #1A1A1A;
            border-radius: 28px;
            padding: 44px 52px;
            box-shadow: 0 24px 64px rgba(0, 0, 0, 0.35);
          "
        >
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
            <span style="padding: 6px 18px; border-radius: 999px; background: #1E64D8; color: #FFFFFF; font-size: 20px; font-weight: 700;">
              Google Super Bowl 2020 — Loretta
            </span>
            <button
              id="slide03-modal-close"
              type="button"
              data-interactive="true"
              style="
                border: 3px solid #1A1A1A;
                background: #FFFFFF;
                color: #1A1A1A;
                border-radius: 999px;
                padding: 8px 22px;
                font-size: 20px;
                font-weight: 700;
                cursor: pointer;
                font-family: inherit;
              "
            >✕ 關閉</button>
          </div>
          <h3 style="margin: 0 0 18px 0; font-size: 36px; color: #1A1A1A;">廣告關鍵情節提示（離線簡報模式）</h3>
          <ol style="margin: 0 0 28px 0; padding-left: 30px; font-size: 25px; line-height: 1.7; color: #1A1A1A;">
            <li><strong>記憶恐懼</strong>：85 歲鰥夫擔心遺忘亡妻 Loretta 的細節，向 Google 搜尋如何記得她。</li>
            <li><strong>AI 退居幕後</strong>：透過「Remember that…」語音指令紀錄愛吃的甜點、蜜月地點與她的笑聲。</li>
            <li><strong>情感高潮</strong>：人類自始至終主導思念，AI 只是安靜的記憶檢索助理，引發全美熱淚迴響。</li>
          </ol>
          <div style="font-size: 20px; color: #757575; background: #FFFFFF; border: 2px dashed #D4D0C8; border-radius: 14px; padding: 14px 20px;">
            提示：若正式報告需要直接開啟外部 YouTube 影片，可於 <code>docs/slides-content.md</code> 補上連結，下次打包即可一鍵外連播放。
          </div>
        </div>
      </div>
    `;
    container.appendChild(interactiveLayer);

    const playBtn = interactiveLayer.querySelector('#slide03-play-btn');
    const modal = interactiveLayer.querySelector('#slide03-modal');
    const closeBtn = interactiveLayer.querySelector('#slide03-modal-close');

    const closeModal = () => {
      modal.style.display = 'none';
    };
    const openModal = () => {
      modal.style.display = 'flex';
    };

    playBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openModal();
    });
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeModal();
    });
    modal.addEventListener('click', (e) => {
      e.stopPropagation();
      if (e.target === modal) closeModal();
    });

    // 初始 step-0 狀態
    gsap.set([qaGroup, kpiLeft, kpiRight], { autoAlpha: 0, y: 24 });
    gsap.set(zeroCircle, { autoAlpha: 0, scale: 0.85, transformOrigin: '746px 740px' });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    // Step 1：浮現提問框與「記憶助理」回答
    tl.to(qaGroup, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out' }).addLabel('step-1');

    // Step 2：1,040 萬 → 反差箭頭畫出 → $0 數據卡彈出 → 手繪紅圈圈選 $0
    tl.to(kpiLeft, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' })
      .to(gapShaft.pathEl, { strokeDashoffset: 0, duration: 0.25, ease: 'power2.out' }, '-=0.1')
      .to(gapHead.pathEl, { strokeDashoffset: 0, duration: 0.14, ease: 'power2.out' }, '-=0.06')
      .to(kpiRight, { autoAlpha: 1, y: 0, duration: 0.42, ease: 'back.out(1.25)' }, '-=0.12')
      .to(zeroCircle, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(1.5)' }, '-=0.12')
      .addLabel('step-2');

    void answerPill;

    return {
      timeline: tl,
      labels: ['step-0', 'step-1', 'step-2'],
      reset: () => closeModal(),
    };
  },
};
