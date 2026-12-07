import gsap from 'gsap';
import { Award, CircleHelp, Star } from 'lucide';
import newHomePhoto from '../../img/new-home.jpg';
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
  id: 'slide-04',
  title: '正例二：New Home（2026）',
  transition: 'pan-right',
  notes: {
    'step-0':
      '接著看第二個正例：2026 年超級盃 Google Gemini 廣告《New Home》，這支廣告一舉拿下 Kellogg 評比全場第 1 名！',
    'step-1':
      'AI 在這裡展現了「空間共創夥伴」的能力——串接個人相簿，陪孩子想像並佈置新家。',
    'step-2':
      '雙指標同時達標：Kellogg 2026 拿下 A 級第 1 名，System1 獲得 3.3 星，超越 3.0 星商業回本門檻。按下一步直接看《New Home》廣告影片。',
    'step-video':
      '【影片放映中】Google Gemini Super Bowl 2026 — New Home。按空白鍵可暫停/繼續，按 → 立即離開影片進入下一頁《Dear Sydney》。',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-04');
    container.appendChild(svg);

    // 頁首區
    const headerGroup = createSvgEl('g', { id: 'slide04-header' });
    svg.appendChild(headerGroup);

    const sectionPill = createPillTag(headerGroup, {
      id: 'slide04-section-pill',
      x: 132,
      y: 128,
      text: '正例二 · 創造未來空間',
      variant: 'green',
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
    title.textContent = 'New Home（2026）：Kellogg 第 1 名';
    headerGroup.appendChild(title);

    // === 右側真實劇照英雄卡（無提示字樣、無右上圓形小圖示，按下一步直接放大放映影片）===
    const heroCard = createCasePhotoCard(svg, {
      id: 'slide04-hero-card',
      x: 1126,
      y: 260,
      width: 656,
      height: 642,
      photoHeight: 376,
      accentColor: THEME.green,
      imageHref: newHomePhoto,
      year: '2026',
      title: 'New Home',
      roleText: 'AI ＝ 空間共創夥伴',
      credit: 'Google Gemini Super Bowl 2026 — New Home',
      morphId: 'hero-bridge',
    });

    // === 左上提問與回答區（Step 1）===
    const qaGroup = createSvgEl('g', { id: 'slide04-qa' });
    svg.appendChild(qaGroup);

    qaGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 260,
        width: 944,
        height: 146,
        rx: 22,
        fill: THEME.greenSoft,
        stroke: THEME.green,
        'stroke-width': THEME.strokeWidth,
      }),
    );

    createIcon(qaGroup, CircleHelp, {
      id: 'slide04-help-icon',
      x: 196,
      y: 333,
      size: 38,
      stroke: THEME.white,
      badgeBg: THEME.green,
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
    questionText.textContent = 'AI 展現什麼協作能力？';
    qaGroup.appendChild(questionText);

    const answerPill = createPillTag(qaGroup, {
      id: 'slide04-answer-pill',
      x: 264,
      y: 486,
      text: '空間共創夥伴',
      variant: 'black',
      fontSize: 28,
      height: 58,
      paddingX: 44,
    });
    answerPill.group.setAttribute('transform', `translate(${132 + answerPill.width / 2}, 486)`);

    const answerText = createSvgEl('text', {
      x: 132 + answerPill.width + 26,
      y: 486,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 34,
      'font-weight': 700,
      'dominant-baseline': 'central',
    });
    answerText.textContent = '串接個人相簿，想像新家';
    qaGroup.appendChild(answerText);

    // === 左下兩張正向 KPI 達標卡（Step 2）===
    const kpiLeft = createSvgEl('g', { id: 'slide04-kpi-kellogg' });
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
    createIcon(kpiLeft, Award, {
      id: 'slide04-award-icon',
      x: 192,
      y: 650,
      size: 34,
      stroke: THEME.green,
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
    kpi1Label.textContent = '策略評比冠軍';

    const kpi1Num = createSvgEl('text', {
      x: 170,
      y: 766,
      fill: THEME.green,
      'font-family': THEME.fontFamily,
      'font-size': 68,
      'font-weight': 800,
    });
    kpi1Num.textContent = 'A 級 第 1';

    const kpi1Sub = createSvgEl('text', {
      x: 170,
      y: 842,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 26,
      'font-weight': 600,
    });
    kpi1Sub.textContent = 'Kellogg 2026 評比';

    kpiLeft.appendChild(kpi1Label);
    kpiLeft.appendChild(kpi1Num);
    kpiLeft.appendChild(kpi1Sub);

    const kpiRight = createSvgEl('g', { id: 'slide04-kpi-system1' });
    svg.appendChild(kpiRight);

    kpiRight.appendChild(
      createSvgEl('rect', {
        x: 632,
        y: 590,
        width: 444,
        height: 312,
        rx: 24,
        fill: THEME.greenSoft,
        stroke: THEME.green,
        'stroke-width': THEME.strokeWidth,
      }),
    );
    createIcon(kpiRight, Star, {
      id: 'slide04-star-icon',
      x: 692,
      y: 650,
      size: 34,
      stroke: THEME.green,
    });
    const kpi2Label = createSvgEl('text', {
      x: 730,
      y: 650,
      fill: THEME.green,
      'font-family': THEME.fontFamily,
      'font-size': 24,
      'font-weight': 700,
      'dominant-baseline': 'central',
    });
    kpi2Label.textContent = '超越 3.0 回本門檻';

    const kpi2Num = createSvgEl('text', {
      x: 786,
      y: 768,
      fill: THEME.green,
      'font-family': THEME.fontFamily,
      'font-size': 72,
      'font-weight': 800,
      'text-anchor': 'middle',
    });
    kpi2Num.textContent = '3.3 星';

    const kpi2Sub = createSvgEl('text', {
      x: 670,
      y: 842,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 26,
      'font-weight': 600,
    });
    kpi2Sub.textContent = 'System1 星級';

    kpiRight.appendChild(kpi2Label);
    kpiRight.appendChild(kpi2Num);
    kpiRight.appendChild(kpi2Sub);

    const starHighlight = createRoughHighlight(svg, kpiRight, {
      id: 'slide04-star-circle',
      type: 'ellipse',
      x: 786,
      y: 742,
      width: 248,
      height: 112,
      stroke: THEME.green,
      roughness: 1.4,
      seed: 44,
    });

    const bridgeArrow = createArrowPath(svg, {
      id: 'slide04-bridge-arrow',
      d: 'M 580 746 L 626 746',
      headPoints: '612,734 627,746 612,758',
      stroke: THEME.green,
    });
    const bridgeShaft = prepareDrawPath(bridgeArrow.shaft);
    const bridgeHead = prepareDrawPath(bridgeArrow.head);

    const brandDots = createBrandDots(svg, { id: 'slide04-dots', x: 142, y: 946, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // === 劇院展開影片層（由右側劇照畫框無縫放大放映 ./videos/new-home.webm）===
    const cinema = createCinemaVideoLayer(container, {
      id: 'slide04-video',
      src: './videos/new-home.webm',
      poster: newHomePhoto,
      accentColor: THEME.green,
      badgeText: '2026 · Google Gemini Super Bowl — New Home',
      originBox: heroCard.photoBox,
    });

    // 初始 step-0 狀態
    gsap.set([qaGroup, kpiLeft, kpiRight], { autoAlpha: 0, y: 24 });
    gsap.set(starHighlight, { autoAlpha: 0, scale: 0.85, transformOrigin: '786px 742px' });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    // Step 1：提問框與「空間共創夥伴」回答浮現
    tl.to(qaGroup, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out' }).addLabel('step-1');

    // Step 2：A 級第 1 → 箭頭畫向右側 → 3.3 星彈出並以手繪綠圈強調
    tl.to(kpiLeft, { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power2.out' })
      .to(bridgeShaft.pathEl, { strokeDashoffset: 0, duration: 0.24, ease: 'power2.out' }, '-=0.1')
      .to(bridgeHead.pathEl, { strokeDashoffset: 0, duration: 0.14, ease: 'power2.out' }, '-=0.06')
      .to(kpiRight, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'back.out(1.2)' }, '-=0.12')
      .to(starHighlight, { autoAlpha: 1, scale: 1, duration: 0.32, ease: 'back.out(1.4)' }, '-=0.1')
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
