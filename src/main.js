import gsap from 'gsap';
import './styles.css';
import { slides } from './slides/index.js';
import { createSpeakerNotesController } from './speakerNotes.js';

const STAGE_WIDTH = 1920;
const STAGE_HEIGHT = 1080;

const stageEl = document.getElementById('stage');
const slidesRoot = document.getElementById('slides-root');
const hudEl = document.getElementById('hud');

function scaleStage() {
  const scale = Math.min(window.innerWidth / STAGE_WIDTH, window.innerHeight / STAGE_HEIGHT);
  stageEl.style.transform = `scale(${scale})`;
}

window.addEventListener('resize', scaleStage);
scaleStage();

// 掛載所有投影片（初始為 visibility: hidden，非 display: none）
const mountedSlides = slides.map((slideDef, index) => {
  const container = document.createElement('section');
  container.className = 'slide-container';
  container.dataset.slideId = slideDef.id || `slide-${String(index + 1).padStart(2, '0')}`;
  slidesRoot.appendChild(container);

  const instance = slideDef.mount(container);
  const labels = instance.labels && instance.labels.length ? instance.labels : ['step-0'];
  instance.timeline.seek(labels[0], false);

  return {
    id: container.dataset.slideId,
    title: slideDef.title || container.dataset.slideId,
    notes: slideDef.notes || instance.notes || {},
    container,
    timeline: instance.timeline,
    labels,
    reset: instance.reset || (() => {}),
  };
});

let currentSlideIdx = 0;
let currentStepIdx = 0;
let hudHidden = false;
let speakerNotes = null;

function updateHud() {
  const slide = mountedSlides[currentSlideIdx];
  if (!slide) return;
  const sNum = String(currentSlideIdx + 1).padStart(2, '0');
  const sTotal = String(mountedSlides.length).padStart(2, '0');
  hudEl.textContent = `${sNum} / ${sTotal} · Step ${currentStepIdx}/${slide.labels.length - 1}`;
  hudEl.classList.toggle('is-hidden', hudHidden);
  speakerNotes?.sync();
}

function showSlide(slideIdx, stepIdx = 0, { instant = false } = {}) {
  if (slideIdx < 0 || slideIdx >= mountedSlides.length) return false;
  const target = mountedSlides[slideIdx];
  const clampedStep = Math.max(0, Math.min(stepIdx, target.labels.length - 1));
  const targetLabel = target.labels[clampedStep];

  const switchingSlide = slideIdx !== currentSlideIdx;
  if (switchingSlide) {
    const prev = mountedSlides[currentSlideIdx];
    if (prev) {
      gsap.killTweensOf(prev.timeline);
      prev.container.classList.remove('is-active');
    }
    currentSlideIdx = slideIdx;
    target.container.classList.add('is-active');
  } else {
    target.container.classList.add('is-active');
  }

  currentStepIdx = clampedStep;
  gsap.killTweensOf(target.timeline);

  if (instant || switchingSlide) {
    target.timeline.seek(targetLabel, false);
  } else {
    target.timeline.tweenTo(targetLabel, { duration: 0.6, ease: 'power2.inOut' });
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
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  } else if (e.key === 'r' || e.key === 'R') {
    mountedSlides[currentSlideIdx]?.reset();
  }
});

// 初始化第 1 頁
if (mountedSlides.length > 0) {
  showSlide(0, 0, { instant: true });
}
