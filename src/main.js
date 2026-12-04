import gsap from 'gsap';
import './styles.css';
import { slides } from './slides/index.js';
import { SLIDE_PACING } from './pacing.js';
import { createSpeakerNotesController } from './speakerNotes.js';

const STAGE_WIDTH = 1920;
const STAGE_HEIGHT = 1080;
const SVG_NS = 'http://www.w3.org/2000/svg';
const GRID_STEP = 28; // 與 styles.css 點狀網格間距 28px 對齊
const PAN_BG_DISTANCE = GRID_STEP * 68; // 1904px ≈ 1920px，讓點狀底紋與整個畫面 1:1 物理同步平移！

const stageEl = document.getElementById('stage');
const slidesRoot = document.getElementById('slides-root');
const morphOverlay = document.getElementById('morph-overlay');
const hudEl = document.getElementById('hud');

function scaleStage() {
  const scale = Math.min(window.innerWidth / STAGE_WIDTH, window.innerHeight / STAGE_HEIGHT);
  stageEl.style.transform = `scale(${scale})`;
}

window.addEventListener('resize', scaleStage);
scaleStage();

// 掛載所有投影片（初始為 visibility: hidden，非 display: none），並套用 src/pacing.js 節奏設定
const mountedSlides = slides.map((slideDef, index) => {
  const container = document.createElement('section');
  container.className = 'slide-container';
  const slideId = slideDef.id || `slide-${String(index + 1).padStart(2, '0')}`;
  container.dataset.slideId = slideId;
  slidesRoot.appendChild(container);

  const instance = slideDef.mount(container);
  const rawLabels = instance.labels && instance.labels.length ? instance.labels : ['step-0'];
  const pacing = SLIDE_PACING[slideId] || {};
  const validStops = (pacing.stops || rawLabels).filter((lbl) => rawLabels.includes(lbl));
  const labels = validStops.length ? validStops : [rawLabels[rawLabels.length - 1]];
  const autoPlayFrom =
    pacing.autoPlayFrom && rawLabels.includes(pacing.autoPlayFrom) && pacing.autoPlayFrom !== labels[0]
      ? pacing.autoPlayFrom
      : null;
  const autoPlayDuration = pacing.autoPlayDuration ?? 0.9;

  instance.timeline.seek(autoPlayFrom || labels[0], false);

  return {
    id: slideId,
    title: slideDef.title || slideId,
    notes: slideDef.notes || instance.notes || {},
    container,
    timeline: instance.timeline,
    rawLabels,
    labels,
    autoPlayFrom,
    autoPlayDuration,
    reset: instance.reset || (() => {}),
  };
});

let currentSlideIdx = 0;
let currentStepIdx = 0;
let hudHidden = false;
let speakerNotes = null;

// 跨頁無縫轉場狀態追蹤（供連點防呆即時清理）
let activeTransition = null;
let bgPanX = 0;

// 建立滑鼠可點擊的精簡控台（Windows / Mac 雙擊 HTML 免鍵盤、免終端機也能操作；按 H 可隱藏）
hudEl.setAttribute('data-interactive', 'true');
hudEl.innerHTML = `
  <button type="button" class="hud-btn" data-action="prev" title="上一步 (← / PageUp)">‹</button>
  <span class="hud-status" id="hud-status"></span>
  <button type="button" class="hud-btn" data-action="next" title="下一步 (→ / Space / PageDown)">›</button>
  <span class="hud-sep"></span>
  <button type="button" class="hud-btn" data-action="notes" title="講者備忘錄 (N)">備忘錄</button>
  <button type="button" class="hud-btn" data-action="fullscreen" title="全螢幕切換 (F)">全螢幕</button>
`;
const hudStatusEl = hudEl.querySelector('#hud-status');

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
}

hudEl.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  e.stopPropagation();
  const action = btn.dataset.action;
  if (action === 'prev') prev();
  else if (action === 'next') next();
  else if (action === 'notes') speakerNotes?.openOrFocus();
  else if (action === 'fullscreen') toggleFullscreen();
  btn.blur();
});

function updateHud() {
  const slide = mountedSlides[currentSlideIdx];
  if (!slide) return;
  const sNum = String(currentSlideIdx + 1).padStart(2, '0');
  const sTotal = String(mountedSlides.length).padStart(2, '0');
  if (hudStatusEl) {
    const stepSuffix =
      slide.labels.length > 1 ? ` · Step ${currentStepIdx + 1}/${slide.labels.length}` : '';
    hudStatusEl.textContent = `${sNum} / ${sTotal}${stepSuffix}`;
  }
  hudEl.classList.toggle('is-hidden', hudHidden);
  speakerNotes?.sync();
}

function getStageBox(el) {
  const stageRect = stageEl.getBoundingClientRect();
  const rect = el.getBoundingClientRect();
  const sx = STAGE_WIDTH / (stageRect.width || STAGE_WIDTH);
  const sy = STAGE_HEIGHT / (stageRect.height || STAGE_HEIGHT);
  return {
    x: (rect.left - stageRect.left) * sx,
    y: (rect.top - stageRect.top) * sy,
    width: rect.width * sx,
    height: rect.height * sy,
  };
}

function isVisiblyShown(el) {
  const cs = getComputedStyle(el);
  if (cs.visibility === 'hidden' || Number(cs.opacity) < 0.08) return false;
  const r = el.getBoundingClientRect();
  return r.width > 0.5 && r.height > 0.5;
}

function findPrimaryRect(el) {
  if (el.tagName?.toLowerCase() === 'rect') return el;
  return el.querySelector('rect[data-morph-rect="true"]') || el.querySelector('rect');
}

function getRectVisualStyle(rectEl) {
  const cs = getComputedStyle(rectEl);
  const rx = Number(rectEl.getAttribute('rx')) || 0;
  const sw = Number(rectEl.getAttribute('stroke-width')) || parseFloat(cs.strokeWidth) || 0;
  return {
    fill: rectEl.getAttribute('fill') || cs.fill || 'none',
    stroke: rectEl.getAttribute('stroke') || cs.stroke || 'none',
    strokeWidth: sw,
    rx,
  };
}

function clearActiveTransition() {
  if (!activeTransition) return;
  const { tl, hiddenEls, prevSlide, targetSlide, targetLabel } = activeTransition;
  tl?.kill();
  hiddenEls.forEach(({ el, prevVis }) => {
    el.style.visibility = prevVis;
  });
  if (morphOverlay) morphOverlay.innerHTML = '';

  for (const s of [prevSlide, targetSlide]) {
    if (!s) continue;
    s.container.classList.remove('is-transitioning');
    gsap.set(s.container, { clearProps: 'x,opacity' });
    const il = s.container.querySelector('.interactive-layer');
    if (il) gsap.set(il, { clearProps: 'opacity' });
  }
  if (targetSlide && targetLabel) {
    gsap.killTweensOf(targetSlide.timeline);
    targetSlide.timeline.seek(targetLabel, false);
    targetSlide.container.classList.add('is-active');
  }
  activeTransition = null;
}

/**
 * 真無縫無限畫布運鏡（Full-Stage Continuous Camera Pan + Shared-Element Magic Move）
 * - 舊畫面整張平推「完全移出螢幕外（0 → -1920）」，新畫面緊貼邊緣從螢幕外滑入（+1920 → 0），
 *   點狀白板底紋以 1:1 物理距離（1904px）同步捲動，徹底消除「一頁一頁淡入淡出」的割裂感！
 * - 共享物件（data-morph-id）浮在鏡頭層持續變形銜接，落定位後自動連播該頁動畫（autoPlayFrom → targetLabel）。
 */
function runSeamlessSlideTransition(prevSlide, targetSlide, targetLabel, direction, shouldAutoPlay) {
  clearActiveTransition();

  gsap.killTweensOf(prevSlide.timeline);
  gsap.killTweensOf(targetSlide.timeline);

  // 若前進且有設定 autoPlayFrom，進場前先停在起始骨架，等鏡頭推入後再一氣呵成自動演完！
  const entryLabel = shouldAutoPlay && targetSlide.autoPlayFrom ? targetSlide.autoPlayFrom : targetLabel;
  targetSlide.timeline.seek(entryLabel, false);

  prevSlide.container.classList.remove('is-active');
  prevSlide.container.classList.add('is-transitioning');
  targetSlide.container.classList.add('is-transitioning');
  gsap.set(prevSlide.container, { x: 0, opacity: 1 });
  gsap.set(targetSlide.container, { x: 0, opacity: 1 });

  // 在兩頁都位於 x=0 時精準量測共享元素座標
  const prevNodes = new Map();
  prevSlide.container.querySelectorAll('[data-morph-id]').forEach((el) => {
    if (isVisiblyShown(el)) prevNodes.set(el.dataset.morphId, el);
  });

  const matchedPairs = [];
  targetSlide.container.querySelectorAll('[data-morph-id]').forEach((toEl) => {
    const id = toEl.dataset.morphId;
    const fromEl = prevNodes.get(id);
    if (fromEl && isVisiblyShown(toEl)) {
      matchedPairs.push({
        id,
        type: toEl.dataset.morphType || fromEl.dataset.morphType || 'shape',
        fromEl,
        toEl,
        fromBox: getStageBox(fromEl),
        toBox: getStageBox(toEl),
      });
    }
  });

  const panDuration = 0.82;
  const panEase = 'power3.inOut';
  const hiddenEls = [];

  const transTl = gsap.timeline({
    onComplete: () => {
      hiddenEls.forEach(({ el, prevVis }) => {
        el.style.visibility = prevVis;
      });
      if (morphOverlay) morphOverlay.innerHTML = '';
      prevSlide.container.classList.remove('is-transitioning');
      targetSlide.container.classList.remove('is-transitioning');
      targetSlide.container.classList.add('is-active');
      gsap.set([prevSlide.container, targetSlide.container], { clearProps: 'x,opacity' });
      const prevIlDone = prevSlide.container.querySelector('.interactive-layer');
      if (prevIlDone) gsap.set(prevIlDone, { clearProps: 'opacity' });
      const targetIlDone = targetSlide.container.querySelector('.interactive-layer');
      if (targetIlDone) gsap.set(targetIlDone, { clearProps: 'opacity' });
      activeTransition = null;

      // 鏡頭平滑落定後，若本頁設定自動連播，立刻順暢演完動畫（免手動狂按！）
      if (entryLabel !== targetLabel) {
        targetSlide.timeline.tweenTo(targetLabel, {
          duration: targetSlide.autoPlayDuration,
          ease: 'power2.inOut',
        });
      }
    },
  });

  // 1. 點狀白板背景與整張畫面 1:1 物理同步捲動（像攝影機在單一巨幅白板上橫移）
  const bgDelta = direction > 0 ? -PAN_BG_DISTANCE : PAN_BG_DISTANCE;
  bgPanX += bgDelta;
  transTl.to(
    stageEl,
    {
      backgroundPositionX: `${bgPanX}px`,
      duration: panDuration,
      ease: panEase,
    },
    0,
  );

  // 2. 共享元件於鏡頭層跨場景無縫變形（舊頁內容整張滑走時，主角留在場上直接接棒！）
  matchedPairs.forEach(({ type, fromEl, toEl, fromBox, toBox }) => {
    hiddenEls.push({ el: fromEl, prevVis: fromEl.style.visibility });
    hiddenEls.push({ el: toEl, prevVis: toEl.style.visibility });
    fromEl.style.visibility = 'hidden';
    toEl.style.visibility = 'hidden';

    if (type === 'group') {
      const clone = fromEl.cloneNode(true);
      clone.style.visibility = 'visible';
      clone.removeAttribute('id');
      morphOverlay.appendChild(clone);

      const dx = toBox.x - fromBox.x;
      const dy = toBox.y - fromBox.y;
      const sx = fromBox.width > 0 ? toBox.width / fromBox.width : 1;
      const sy = fromBox.height > 0 ? toBox.height / fromBox.height : 1;

      transTl.to(
        clone,
        {
          x: `+=${dx}`,
          y: `+=${dy}`,
          scaleX: sx,
          scaleY: sy,
          svgOrigin: `${fromBox.x} ${fromBox.y}`,
          duration: panDuration,
          ease: panEase,
        },
        0,
      );
      return;
    }

    const fromRectEl = findPrimaryRect(fromEl);
    const toRectEl = findPrimaryRect(toEl);
    if (!fromRectEl || !toRectEl) return;

    const fromRectBox = getStageBox(fromRectEl);
    const toRectBox = getStageBox(toRectEl);
    const fromStyle = getRectVisualStyle(fromRectEl);
    const toStyle = getRectVisualStyle(toRectEl);

    const proxy = document.createElementNS(SVG_NS, 'rect');
    proxy.setAttribute('x', String(fromRectBox.x));
    proxy.setAttribute('y', String(fromRectBox.y));
    proxy.setAttribute('width', String(fromRectBox.width));
    proxy.setAttribute('height', String(fromRectBox.height));
    proxy.setAttribute('rx', String(fromStyle.rx));
    proxy.setAttribute('ry', String(fromStyle.rx));
    proxy.setAttribute('fill', fromStyle.fill);
    proxy.setAttribute('stroke', fromStyle.stroke);
    proxy.setAttribute('stroke-width', String(fromStyle.strokeWidth));
    morphOverlay.appendChild(proxy);

    const fromClone = fromEl.cloneNode(true);
    fromClone.style.visibility = 'visible';
    fromClone.removeAttribute('id');
    fromClone.querySelectorAll('rect').forEach((r) => {
      r.setAttribute('fill', 'none');
      r.setAttribute('stroke', 'none');
    });
    morphOverlay.appendChild(fromClone);

    const toClone = toEl.cloneNode(true);
    toClone.style.visibility = 'visible';
    toClone.removeAttribute('id');
    toClone.querySelectorAll('rect').forEach((r) => {
      r.setAttribute('fill', 'none');
      r.setAttribute('stroke', 'none');
    });
    gsap.set(toClone, { opacity: 0 });
    morphOverlay.appendChild(toClone);

    transTl.to(fromClone, { opacity: 0, duration: 0.2, ease: 'power1.out' }, 0);
    transTl.to(
      proxy,
      {
        attr: {
          x: toRectBox.x,
          y: toRectBox.y,
          width: toRectBox.width,
          height: toRectBox.height,
          rx: toStyle.rx,
          ry: toStyle.rx,
          'stroke-width': toStyle.strokeWidth,
        },
        fill: toStyle.fill,
        stroke: toStyle.stroke,
        duration: panDuration,
        ease: panEase,
      },
      0,
    );
    transTl.to(toClone, { opacity: 1, duration: 0.24, ease: 'power2.out' }, panDuration - 0.24);
  });

  // 3. 整張畫面物理移出／移入螢幕（±1920px 全幅平推，僅在離場尾段微幅柔和淡出，絕不原地淡切）
  const fullShift = direction > 0 ? STAGE_WIDTH : -STAGE_WIDTH;
  const prevIl = prevSlide.container.querySelector('.interactive-layer');
  if (prevIl) {
    transTl.to(prevIl, { opacity: 0, duration: 0.16, ease: 'power1.out' }, 0);
  }

  transTl.to(
    prevSlide.container,
    {
      x: -fullShift,
      duration: panDuration,
      ease: panEase,
    },
    0,
  );
  // 僅在接近離開螢幕邊緣時微微柔化，保留強烈空間推移實體感
  transTl.to(
    prevSlide.container,
    {
      opacity: 0.35,
      duration: 0.35,
      ease: 'power1.in',
    },
    panDuration - 0.35,
  );

  const targetIl = targetSlide.container.querySelector('.interactive-layer');
  if (targetIl) {
    gsap.set(targetIl, { opacity: 0 });
  }

  transTl.fromTo(
    targetSlide.container,
    { x: fullShift, opacity: 0.72 },
    {
      x: 0,
      opacity: 1,
      duration: panDuration,
      ease: panEase,
    },
    0,
  );

  if (targetIl) {
    transTl.to(targetIl, { opacity: 1, duration: 0.22, ease: 'power2.out' }, panDuration - 0.2);
  }

  activeTransition = { tl: transTl, hiddenEls, prevSlide, targetSlide, targetLabel };
}

function showSlide(slideIdx, stepIdx = 0, { instant = false, autoPlay = false } = {}) {
  if (slideIdx < 0 || slideIdx >= mountedSlides.length) return false;
  const target = mountedSlides[slideIdx];
  const clampedStep = Math.max(0, Math.min(stepIdx, target.labels.length - 1));
  const targetLabel = target.labels[clampedStep];

  const prevSlideIdx = currentSlideIdx;
  const switchingSlide = slideIdx !== prevSlideIdx;

  // 若正處於跨頁轉場中，先完整結算清理，確保連點簡報筆絕不殘留狀態
  clearActiveTransition();

  if (switchingSlide) {
    const prev = mountedSlides[prevSlideIdx];
    currentSlideIdx = slideIdx;
    currentStepIdx = clampedStep;

    if (instant || !prev) {
      if (prev) {
        gsap.killTweensOf(prev.timeline);
        prev.container.classList.remove('is-active');
      }
      gsap.killTweensOf(target.timeline);
      target.container.classList.add('is-active');
      target.timeline.seek(targetLabel, false);
    } else {
      const direction = slideIdx > prevSlideIdx ? 1 : -1;
      const shouldAutoPlay = direction > 0 && clampedStep === 0 && Boolean(target.autoPlayFrom);
      runSeamlessSlideTransition(prev, target, targetLabel, direction, shouldAutoPlay);
    }

    updateHud();
    return true;
  }

  // 同頁內 step 切換（或首頁初次開播自動動畫）
  target.container.classList.add('is-active');
  currentStepIdx = clampedStep;
  gsap.killTweensOf(target.timeline);

  if (instant) {
    target.timeline.seek(targetLabel, false);
  } else if (autoPlay && target.autoPlayFrom) {
    target.timeline.seek(target.autoPlayFrom, false);
    target.timeline.tweenTo(targetLabel, {
      duration: target.autoPlayDuration,
      ease: 'power2.inOut',
    });
  } else {
    target.timeline.tweenTo(targetLabel, { duration: 0.65, ease: 'power2.inOut' });
  }

  updateHud();
  return true;
}

function next() {
  const slide = mountedSlides[currentSlideIdx];
  if (!slide) return false;
  if (currentStepIdx + 1 < slide.labels.length) {
    return showSlide(currentSlideIdx, currentStepIdx + 1);
  }
  if (currentSlideIdx + 1 < mountedSlides.length) {
    return showSlide(currentSlideIdx + 1, 0);
  }
  return false;
}

function prev() {
  const slide = mountedSlides[currentSlideIdx];
  if (!slide) return false;
  if (currentStepIdx > 0) {
    return showSlide(currentSlideIdx, currentStepIdx - 1);
  }
  if (currentSlideIdx > 0) {
    const prevSlide = mountedSlides[currentSlideIdx - 1];
    return showSlide(currentSlideIdx - 1, prevSlide.labels.length - 1);
  }
  return false;
}

function isInteractiveTarget(target) {
  if (!(target instanceof Element)) return false;
  return Boolean(
    target.closest(
      'input, textarea, select, button, a, [contenteditable="true"], [data-interactive="true"]',
    ),
  );
}

// 供 Playwright 視覺 QA 腳本與講者備忘錄精準控制
const deckApi = {
  getState: () => ({
    slideIndex: currentSlideIdx,
    stepIndex: currentStepIdx,
    slideId: mountedSlides[currentSlideIdx]?.id,
    label: mountedSlides[currentSlideIdx]?.labels[currentStepIdx],
  }),
  slidesMeta: () =>
    mountedSlides.map((s, index) => ({
      index,
      id: s.id,
      title: s.title,
      labels: s.labels,
      notes: s.notes,
    })),
  goTo: (slideIdx, stepIdx = 0, opts = {}) => showSlide(slideIdx, stepIdx, opts),
  next,
  prev,
  openSpeakerNotes: () => speakerNotes?.openOrFocus(),
};

speakerNotes = createSpeakerNotesController(deckApi);
window.__DECK__ = deckApi;

window.addEventListener('keydown', (e) => {
  if (isInteractiveTarget(e.target)) return;

  if (e.code === 'ArrowRight' || e.code === 'Space' || e.code === 'PageDown') {
    e.preventDefault();
    next();
  } else if (e.code === 'ArrowLeft' || e.code === 'PageUp') {
    e.preventDefault();
    prev();
  } else if (e.code === 'Home') {
    e.preventDefault();
    showSlide(0, 0, { instant: true });
  } else if (e.code === 'End') {
    e.preventDefault();
    const last = mountedSlides.length - 1;
    showSlide(last, mountedSlides[last].labels.length - 1, { instant: true });
  } else if (e.key === 'h' || e.key === 'H') {
    hudHidden = !hudHidden;
    updateHud();
  } else if (e.key === 'n' || e.key === 'N') {
    e.preventDefault();
    speakerNotes.openOrFocus();
  } else if (e.key === 'f' || e.key === 'F') {
    toggleFullscreen();
  } else if (e.key === 'r' || e.key === 'R') {
    mountedSlides[currentSlideIdx]?.reset();
  }
});

// 初始化第 1 頁（自動流暢展開封面進場動畫，0 額外點擊）
if (mountedSlides.length > 0) {
  showSlide(0, 0, { autoPlay: true });
}
