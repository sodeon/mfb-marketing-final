import gsap from 'gsap';
import { CircleDollarSign, CircleHelp, CirclePlay } from 'lucide';
import lorettaPhoto from '../../img/loretta.jpeg';
import {
  THEME,
  createArrowPath,
  createBrandDots,
  createCasePhotoCard,
  createCinemaVideoLayer,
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
  transition: 'diagonal-pan',
  notes: {
    'step-0':
      '第一個正例是 Google 2020 年超級盃廣告《Loretta》，敘事極為成功，但當時技術其實尚未成熟卻強推。',
    'step-1':
      '這支廣告裡，AI 的功能角色是什麼？答案是「記憶助理」——由人類主導思念，AI 退居幕後負責檢索與喚起記憶。',
    'step-2':
      '然而看到底部兩組數字的反差：首晚 YouTube 觀看高達 1,040 萬次，但帶來的直接產品現金流卻是 $0！接著按下一步，我們直接看《Loretta》廣告影片。',
    'step-video':
      '【影片放映中】Google Super Bowl 2020 — Loretta。按空白鍵可暫停/繼續，按 →（右鍵/PageDown）立即離開影片並進入下一頁《New Home》。',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-03');
    container.appendChild(svg);

    // 頁首區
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

    // === 右側真實劇照英雄卡（無提示字樣、無右上圓形小圖示，按下一步直接放大放映影片）===
    const heroCard = createCasePhotoCard(svg, {
      id: 'slide03-hero-card',
      x: 1126,
      y: 260,
      width: 656,
      height: 642,
      photoHeight: 376,
      accentColor: THEME.blue,
      imageHref: lorettaPhoto,
      year: '2020',
      title: 'Loretta',
      roleText: 'AI ＝ 記憶助理',
      credit: 'Google Super Bowl 2020 — Loretta',
      morphId: 'hero-bridge',
    });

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

    const gapArrow = createArrowPath(svg, {
      id: 'slide03-contrast-arrow',
      d: 'M 580 746 L 626 746',
      headPoints: '612,734 627,746 612,758',
      stroke: THEME.red,
    });
    const gapShaft = prepareDrawPath(gapArrow.shaft);
    const gapHead = prepareDrawPath(gapArrow.head);

    const brandDots = createBrandDots(svg, { id: 'slide03-dots', x: 142, y: 946, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // === 劇院展開影片層（由右側劇照畫框無縫放大放映 ./videos/loretta.mp4）===
    const cinema = createCinemaVideoLayer(container, {
      id: 'slide03-video',
      src: './videos/loretta.mp4',
      poster: lorettaPhoto,
      accentColor: THEME.blue,
      badgeText: '2020 · Google Super Bowl — Loretta',
      originBox: heroCard.photoBox,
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

    // Step Video：淡出底層 SVG 直接露出全螢幕點狀背景，同時右側劇照框平滑放大至中央 16:9 放映
    tl.to(svg, { autoAlpha: 0, duration: 0.35, ease: 'power2.out' })
      .to(cinema.frame, { autoAlpha: 1, pointerEvents: 'auto', duration: 0.08 }, '<')
      .to(
        cinema.frame,
        {
          left: cinema.targetBox.x,
          top: cinema.targetBox.y,
          width: cinema.targetBox.width,
          height: cinema.targetBox.height,
          borderRadius: 20,
          duration: 0.58,
          ease: 'power3.inOut',
        },
        '<',
      )
      .to(cinema.chrome, { autoAlpha: 1, duration: 0.24, ease: 'power2.out' }, '-=0.18')
      .addLabel('step-video');

    void answerPill;

    return {
      timeline: tl,
      labels: ['step-0', 'step-1', 'step-2', 'step-video'],
      videoStepLabel: 'step-video',
      onStepEnter: (label, { instant }) => {
        if (label === 'step-video' && !instant) {
          cinema.playFromStart();
        } else {
          cinema.pauseAndReset();
        }
      },
      onSlideLeave: () => cinema.pauseAndReset(),
      toggleVideoPlay: () => cinema.togglePlayPause(),
      reset: () => cinema.pauseAndReset(),
    };
  },
};
