import gsap from 'gsap';
import { TriangleAlert } from 'lucide';
import dearSydneyPhoto from '../../img/dear-sydney.webp';
import {
  THEME,
  createBrandDots,
  createCasePhotoCard,
  createCinemaVideoLayer,
  createIcon,
  createPillTag,
  createStageSvg,
  createSvgEl,
} from '../components.js';

const BOUNDARY_CHECKS = [
  { num: '1', question: '誰主導？', good: '✓ 人', bad: '✕ AI', y: 392 },
  { num: '2', question: '誰說出情感？', good: '✓ 本人', bad: '✕ AI 代筆', y: 568 },
  { num: '3', question: 'AI 做什麼？', good: '✓ 檢索與具象化', bad: '✕ 取代情感表達', y: 744 },
];

export default {
  id: 'slide-05',
  title: '反例警示：Dear Sydney（2024）',
  transition: 'pan-down',
  notes: {
    'step-0':
      '看完兩支正例，我們來看最發人深省的反例：2024 巴黎奧運 Google Gemini 廣告《Dear Sydney》。',
    'step-1':
      '這支廣告裡，父親請 Gemini 代寫女兒給偶像的粉絲信，引發劇烈反彈，播映約一週後就被撤出奧運輪播。我們用三道界線檢視：誰主導？誰說出情感？AI 做什麼？',
    'step-2':
      '三道界線全踩紅線：主導權從人交給 AI、情感從本人變成 AI 代筆、AI 從檢索具象化越界去取代情感表達。按下一步直接播影片看這段爭議廣告。',
    'step-video':
      '【影片放映中】2024 巴黎奧運 — Dear Sydney。按空白鍵可暫停/繼續，按 → 離開影片。',
  },
  mount(container) {
    const svg = createStageSvg('svg-slide-05');
    container.appendChild(svg);

    // 頁首區（紅色反例警示標籤）
    const headerGroup = createSvgEl('g', { id: 'slide05-header' });
    svg.appendChild(headerGroup);

    const sectionPill = createPillTag(headerGroup, {
      id: 'slide05-section-pill',
      x: 132,
      y: 128,
      text: '反例警示 · 情感與道德界線',
      variant: 'red',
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
    title.textContent = 'Dear Sydney（2024）：AI 代筆，越過界線';
    headerGroup.appendChild(title);

    // === 右側真實劇照英雄卡（無提示字樣、無右上圓形小圖示，按下一步直接放大放映影片）===
    const heroCard = createCasePhotoCard(svg, {
      id: 'slide05-hero-card',
      x: 1126,
      y: 260,
      width: 656,
      height: 642,
      photoHeight: 376,
      accentColor: THEME.red,
      imageHref: dearSydneyPhoto,
      year: '2024',
      title: 'Dear Sydney',
      roleText: '反例：越過界線',
      credit: '2024 巴黎奧運 — Dear Sydney',
      morphId: 'hero-bridge',
    });

    // === 左上事件摘要橫條 ===
    const summaryGroup = createSvgEl('g', { id: 'slide05-summary' });
    svg.appendChild(summaryGroup);

    summaryGroup.appendChild(
      createSvgEl('rect', {
        x: 132,
        y: 260,
        width: 944,
        height: 100,
        rx: 20,
        fill: THEME.redSoft,
        stroke: THEME.red,
        'stroke-width': THEME.strokeWidth,
      }),
    );

    createIcon(summaryGroup, TriangleAlert, {
      id: 'slide05-alert-icon',
      x: 186,
      y: 310,
      size: 32,
      stroke: THEME.white,
      badgeBg: THEME.red,
      badgeRadius: 26,
    });

    const summaryText = createSvgEl('text', {
      x: 234,
      y: 310,
      fill: THEME.ink,
      'font-family': THEME.fontFamily,
      'font-size': 30,
      'font-weight': 800,
      'dominant-baseline': 'central',
    });
    summaryText.textContent = '父親請 Gemini 代寫粉絲信，約一週後撤出奧運輪播';
    summaryGroup.appendChild(summaryText);

    // === 左側三道界線檢核列（保留原 PPTX 編號 1 / 2 / 3 ＋ ✓ vs ✕ 雙行結構）===
    const checksGroup = createSvgEl('g', { id: 'slide05-checks' });
    svg.appendChild(checksGroup);

    const rowEls = [];
    const badEls = [];

    BOUNDARY_CHECKS.forEach((row) => {
      const g = createSvgEl('g', { id: `slide05-check-${row.num}` });
      checksGroup.appendChild(g);

      g.appendChild(
        createSvgEl('rect', {
          x: 132,
          y: row.y,
          width: 944,
          height: 152,
          rx: 22,
          fill: THEME.white,
          stroke: THEME.ink,
          'stroke-width': THEME.strokeWidth,
        }),
      );

      // 紅色編號圓章
      g.appendChild(
        createSvgEl('circle', {
          cx: 196,
          cy: row.y + 76,
          r: 32,
          fill: THEME.red,
        }),
      );
      const numTxt = createSvgEl('text', {
        x: 196,
        y: row.y + 76,
        fill: THEME.white,
        'font-family': THEME.fontFamily,
        'font-size': 28,
        'font-weight': 800,
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
      });
      numTxt.textContent = row.num;
      g.appendChild(numTxt);

      // 檢核提問
      const qTxt = createSvgEl('text', {
        x: 256,
        y: row.y + 76,
        fill: THEME.ink,
        'font-family': THEME.fontFamily,
        'font-size': 34,
        'font-weight': 800,
        'dominant-baseline': 'central',
      });
      qTxt.textContent = row.question;
      g.appendChild(qTxt);

      // 中間細分隔線
      g.appendChild(
        createSvgEl('line', {
          x1: 556,
          y1: row.y + 28,
          x2: 556,
          y2: row.y + 124,
          stroke: THEME.border,
          'stroke-width': 2.5,
        }),
      );

      // 正向作法（綠 ✓）
      const goodTxt = createSvgEl('text', {
        x: 590,
        y: row.y + 52,
        fill: THEME.green,
        'font-family': THEME.fontFamily,
        'font-size': 28,
        'font-weight': 800,
        'dominant-baseline': 'central',
      });
      goodTxt.textContent = row.good;
      g.appendChild(goodTxt);

      // 越界行為（紅 ✕，獨立群組供動畫強調浮現）
      const badGroup = createSvgEl('g', { id: `slide05-bad-${row.num}` });
      g.appendChild(badGroup);

      const badPill = createPillTag(badGroup, {
        id: `slide05-bad-pill-${row.num}`,
        x: 590,
        y: row.y + 104,
        text: row.bad,
        variant: 'red',
        fontSize: 24,
        height: 44,
        paddingX: 30,
      });
      badPill.group.setAttribute(
        'transform',
        `translate(${590 + badPill.width / 2}, ${row.y + 104})`,
      );

      rowEls.push(g);
      badEls.push(badGroup);
    });

    // 左下四色點
    const brandDots = createBrandDots(svg, { id: 'slide05-dots', x: 142, y: 946, r: 7, gap: 22 });
    brandDots.setAttribute('data-morph-id', 'brand-dots');
    brandDots.setAttribute('data-morph-type', 'group');

    // === 劇院展開影片層（由右側劇照畫框無縫放大放映 ./videos/dear-sydney.webm）===
    const cinema = createCinemaVideoLayer(container, {
      id: 'slide05-video',
      src: './videos/dear-sydney.webm',
      poster: dearSydneyPhoto,
      accentColor: THEME.red,
      badgeText: '2024 巴黎奧運 — Dear Sydney（反例）',
      hintText: '空白鍵 暫停/播放 · 按 ← 返回投影片',
      originBox: heroCard.photoBox,
    });

    // 初始 step-0 狀態
    gsap.set([summaryGroup, ...rowEls], { autoAlpha: 0, y: 22 });
    gsap.set(badEls, { autoAlpha: 0, x: -16 });

    const tl = gsap.timeline({ paused: true });
    tl.addLabel('step-0', 0);

    // Step 1：事件摘要與三道界線檢核列依序登場（先亮正向標準 ✓）
    tl.to(summaryGroup, { autoAlpha: 1, y: 0, duration: 0.36, ease: 'power2.out' })
      .to(rowEls, { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.12, ease: 'power2.out' }, '-=0.14')
      .addLabel('step-1');

    // Step 2：三條紅色越界標籤依序拍上！
    tl.to(badEls, { autoAlpha: 1, x: 0, duration: 0.3, stagger: 0.1, ease: 'back.out(1.4)' })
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
