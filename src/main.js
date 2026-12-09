import gsap from 'gsap';
import './styles.css';
import { slides } from './slides/index.js';
import { SLIDE_PACING } from './pacing.js';
import { PERF_FLAGS, set3DEffectsEnabled } from './perfConfig.js';
import { createSpeakerNotesController } from './speakerNotes.js';

const STAGE_WIDTH = 1920;
const STAGE_HEIGHT = 1080;
const SVG_NS = 'http://www.w3.org/2000/svg';
const GRID_STEP = 28; // 與 styles.css 點狀網格間距 28px 對齊
const PAN_X_DIST = GRID_STEP * 68; // 1904px ≈ 1920px，水平全幅同步平移
const PAN_Y_DIST = GRID_STEP * 38; // 1064px ≈ 1080px，垂直全幅同步平移
const DIAG_X_DIST = GRID_STEP * 42; // 1176px，斜向平移 X
const DIAG_Y_DIST = GRID_STEP * 22; // 616px，斜向平移 Y

const TRANSITION_CYCLE = ['pan-right', 'zoom-dive', 'pan-down', 'diagonal-pan'];
const DECK_TITLE = '成功的行銷 5.0 有多困難';
const POS_STORAGE_KEY = 'nthu_marketing5_deck_pos';

const viewportEl = document.getElementById('viewport');
const stageEl = document.getElementById('stage');
const slidesRoot = document.getElementById('slides-root');
const morphOverlay = document.getElementById('morph-overlay');

let currentScale = 1;
let currentZoomFactor = 1;
const bgPanState = { x: 0, y: 0 };

// 用 .stage-sizer 包裹 #stage，保留瀏覽器原生 Cmd+/Cmd-/Cmd+0 縮放並於放大 >100% 時支援拖曳捲動
let stageSizerEl = document.getElementById('stage-sizer');
if (!stageSizerEl && viewportEl && stageEl && stageEl.parentNode === viewportEl) {
  stageSizerEl = document.createElement('div');
  stageSizerEl.id = 'stage-sizer';
  stageSizerEl.className = 'stage-sizer';
  viewportEl.insertBefore(stageSizerEl, stageEl);
  stageSizerEl.appendChild(stageEl);
}

// 動態 GPU 合成層、3D 透視舞台與獨立點狀背景層（可由 Tab 總覽工具列、PERF_FLAGS、?rawfx=1 或 ?no3d=1 即時切換）
document.body.classList.toggle('perf-compositing', Boolean(PERF_FLAGS.dynamicSlideCompositing));
slidesRoot?.classList.toggle('is-3d-stage', Boolean(PERF_FLAGS.enable3DEffects));

function sync3DToolbarUi() {
  const enabled = Boolean(PERF_FLAGS.enable3DEffects);
  slidesRoot?.classList.toggle('is-3d-stage', enabled);
  const btn = overviewEl?.querySelector('#slide-overview-3d-btn');
  if (btn) {
    btn.classList.toggle('is-on', enabled);
    btn.setAttribute('aria-pressed', String(enabled));
    btn.textContent = enabled ? '✦ 3D 運鏡：開' : '○ 3D 運鏡：關';
    btn.title = enabled
      ? '目前已啟用 3D 空間運鏡與特攝景深（點擊切換為純 2D）'
      : '目前已停用 3D 效果，為純 2D 運鏡（點擊開啟 3D）';
  }
}

window.addEventListener('deck-3d-change', sync3DToolbarUi);
let gridBgEl = document.getElementById('viewport-grid-bg');
if (PERF_FLAGS.gpuGridTranslate && viewportEl && !gridBgEl) {
  gridBgEl = document.createElement('div');
  gridBgEl.id = 'viewport-grid-bg';
  gridBgEl.className = 'viewport-grid-bg';
  gridBgEl.setAttribute('aria-hidden', 'true');
  viewportEl.insertBefore(gridBgEl, viewportEl.firstChild);
  viewportEl.classList.add('has-gpu-grid');
}

function detectTouchDevice() {
  return Boolean(
    window.matchMedia?.('(pointer: coarse)').matches ||
      navigator.maxTouchPoints > 0 ||
      'ontouchstart' in window,
  );
}

function detectFullscreenSupport() {
  const root = document.documentElement;
  return Boolean(
    document.fullscreenEnabled ||
      document.webkitFullscreenEnabled ||
      root?.requestFullscreen ||
      root?.webkitRequestFullscreen,
  );
}

let isTouchDevice = detectTouchDevice();
document.body.classList.toggle('is-touch', isTouchDevice);
document.body.classList.toggle('no-fullscreen-api', !detectFullscreenSupport());

function isMobilePinchZoomed() {
  return Boolean(isTouchDevice && (window.visualViewport?.scale || 1) > 1.05);
}

function inferBaseDpr() {
  const dpr = window.devicePixelRatio || 1;
  if (isTouchDevice) return dpr;
  if (window.outerWidth > 0 && window.innerWidth > 0) {
    const approxZoom = window.outerWidth / window.innerWidth;
    if (approxZoom >= 0.45 && approxZoom <= 3.5) {
      const rawBase = dpr / approxZoom;
      for (const cand of [1, 1.25, 1.5, 1.75, 2, 2.5, 3]) {
        if (Math.abs(rawBase - cand) < 0.14) return cand;
      }
    }
  }
  const nearestInt = Math.max(1, Math.round(dpr));
  if (Math.abs(dpr - nearestInt) < 0.02) return nearestInt;
  return dpr;
}

let baseDpr = inferBaseDpr();
let lastScreenKey = `${window.screen?.width || 0}x${window.screen?.height || 0}`;
let lastAnnouncedZoomPct = Math.round(((window.devicePixelRatio || 1) / baseDpr) * 100);
let portraitHintShown = false;
let portraitHintActive = false;

let toastEl = null;
let toastTimer = null;

function showToast(message, durationMs = 2200) {
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.className = 'deck-toast';
    toastEl.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl?.classList.remove('is-visible');
    portraitHintActive = false;
  }, durationMs);
}

function checkPortraitOrientationHint(layoutVw, layoutVh) {
  if (!isTouchDevice) return;
  const isPhonePortrait = layoutVh > layoutVw && layoutVw < 720;
  if (isPhonePortrait && !portraitHintShown) {
    portraitHintShown = true;
    portraitHintActive = true;
    showToast('建議將手機橫向旋轉，或雙指放大觀看細節', 3000);
  } else if (!isPhonePortrait && portraitHintActive) {
    portraitHintActive = false;
    clearTimeout(toastTimer);
    toastEl?.classList.remove('is-visible');
  }
}

let lastGridScale = -1;

function syncViewportGridScale() {
  if (!viewportEl) return;
  if (Math.abs(currentScale - lastGridScale) > 0.0001) {
    lastGridScale = currentScale;
    const dotSize = GRID_STEP * currentScale;
    const dotRadius = Math.max(1, 1.5 * currentScale);
    const target = PERF_FLAGS.gpuGridTranslate && gridBgEl ? gridBgEl : viewportEl;
    target.style.setProperty('--dot-size', `${dotSize}px`);
    target.style.setProperty('--dot-r', `${dotRadius}px`);
  }
  applyViewportGrid();
}

function applyViewportGrid() {
  if (!viewportEl) return;
  if (PERF_FLAGS.gpuGridTranslate && gridBgEl) {
    const step = GRID_STEP * currentScale;
    if (step > 0.5) {
      const rawX = bgPanState.x * currentScale;
      const rawY = bgPanState.y * currentScale;
      const tx = ((rawX % step) - step) % step;
      const ty = ((rawY % step) - step) % step;
      gridBgEl.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0px)`;
    }
    return;
  }
  const dotSize = GRID_STEP * currentScale;
  const dotRadius = Math.max(1, 1.5 * currentScale);
  viewportEl.style.setProperty('--dot-size', `${dotSize}px`);
  viewportEl.style.setProperty('--dot-r', `${dotRadius}px`);
  viewportEl.style.setProperty('--dot-pan-x', `${bgPanState.x * currentScale}px`);
  viewportEl.style.setProperty('--dot-pan-y', `${bgPanState.y * currentScale}px`);
}

function scaleStage() {
  isTouchDevice = detectTouchDevice();
  document.body.classList.toggle('is-touch', isTouchDevice);
  document.body.classList.toggle('no-fullscreen-api', !detectFullscreenSupport());

  const screenKey = `${window.screen?.width || 0}x${window.screen?.height || 0}`;
  if (screenKey !== lastScreenKey) {
    lastScreenKey = screenKey;
    baseDpr = inferBaseDpr();
  }

  if (isTouchDevice) {
    // 行動裝置：以未經雙指放大的 Layout Viewport（visualViewport * scale）等比擬合 1920x1080，
    // 確保雙指 Pinch-to-Zoom 放大時舞台不會反向縮小，讓瀏覽器原生 GPU 縮放與平移順暢運作！
    currentZoomFactor = 1;
    const vv = window.visualViewport;
    const pinchScale = vv?.scale || 1;
    const layoutVw = vv ? vv.width * pinchScale : window.innerWidth;
    const layoutVh = vv ? vv.height * pinchScale : window.innerHeight;
    currentScale = Math.min(layoutVw / STAGE_WIDTH, layoutVh / STAGE_HEIGHT);

    if (stageSizerEl) {
      stageSizerEl.style.width = `${Math.round(STAGE_WIDTH * currentScale)}px`;
      stageSizerEl.style.height = `${Math.round(STAGE_HEIGHT * currentScale)}px`;
    }
    stageEl.style.transform = `scale(${currentScale})`;
    viewportEl?.classList.remove('is-zoomed');
    syncViewportGridScale();
    checkPortraitOrientationHint(layoutVw, layoutVh);
    return;
  }

  const dpr = window.devicePixelRatio || 1;
  const zoomFactor = Math.max(0.25, Math.min(5, dpr / baseDpr));
  currentZoomFactor = zoomFactor;

  const vw = window.visualViewport?.width || window.innerWidth;
  const vh = window.visualViewport?.height || window.innerHeight;
  const unzoomedVw = vw * zoomFactor;
  const unzoomedVh = vh * zoomFactor;
  currentScale = Math.min(unzoomedVw / STAGE_WIDTH, unzoomedVh / STAGE_HEIGHT);

  if (stageSizerEl) {
    stageSizerEl.style.width = `${Math.round(STAGE_WIDTH * currentScale)}px`;
    stageSizerEl.style.height = `${Math.round(STAGE_HEIGHT * currentScale)}px`;
  }
  stageEl.style.transform = `scale(${currentScale})`;

  const isZoomedIn = zoomFactor > 1.03;
  if (viewportEl) {
    const wasZoomed = viewportEl.classList.contains('is-zoomed');
    viewportEl.classList.toggle('is-zoomed', isZoomedIn);
    if (wasZoomed && !isZoomedIn) {
      viewportEl.scrollTo(0, 0);
    }
  }

  const zoomPct = Math.round(zoomFactor * 100);
  if (Math.abs(zoomPct - lastAnnouncedZoomPct) >= 4) {
    lastAnnouncedZoomPct = zoomPct;
    showToast(
      zoomPct === 100
        ? '縮放已還原（100%）'
        : `頁面縮放：${zoomPct}%（Cmd+0 還原${isZoomedIn ? '・可拖曳捲動' : ''}）`,
      1600,
    );
  }

  syncViewportGridScale();
}

window.addEventListener('resize', scaleStage);
window.addEventListener('orientationchange', () => setTimeout(scaleStage, 80));
window.visualViewport?.addEventListener('resize', scaleStage);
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
  const pacing = SLIDE_PACING[slideId] || slideDef.pacing || {};
  const validStops = (pacing.stops || rawLabels).filter((lbl) => rawLabels.includes(lbl));
  const labels = validStops.length ? validStops : [rawLabels[rawLabels.length - 1]];
  const autoPlayFrom =
    pacing.autoPlayFrom && rawLabels.includes(pacing.autoPlayFrom) && pacing.autoPlayFrom !== labels[0]
      ? pacing.autoPlayFrom
      : null;
  const autoPlayDuration = pacing.autoPlayDuration ?? 0.9;
  const autoPlayEase = pacing.autoPlayEase || 'power2.inOut';

  instance.timeline.seek(autoPlayFrom || labels[0], false);

  return {
    id: slideId,
    title: slideDef.title || slideId,
    isAppendix: Boolean(slideDef.isAppendix || instance.isAppendix),
    transition: slideDef.transition || null,
    transitionDuration: slideDef.transitionDuration || null,
    notes: slideDef.notes || instance.notes || {},
    container,
    timeline: instance.timeline,
    rawLabels,
    labels,
    autoPlayFrom,
    autoPlayDuration,
    autoPlayEase,
    videoStepLabel: instance.videoStepLabel || null,
    onBeforeEnter: instance.onBeforeEnter || (() => {}),
    onStepEnter: instance.onStepEnter || (() => {}),
    onSlideLeave: instance.onSlideLeave || (() => {}),
    toggleVideoPlay: instance.toggleVideoPlay || null,
    reset: instance.reset || (() => {}),
  };
});

let currentSlideIdx = 0;
let currentStepIdx = 0;
let speakerNotes = null;
let overviewOpen = false;
let overviewSelectedIdx = 0;
let overviewEl = null;
let cursorIdleTimer = null;
let activeTransition = null;

function getLastContentStepIdx(slide) {
  let idx = slide.labels.length - 1;
  if (slide.videoStepLabel && slide.labels[idx] === slide.videoStepLabel && idx > 0) {
    idx -= 1;
  }
  return idx;
}

// === 重整不丟頁：URL Hash (#s=頁&p=步) ＋ sessionStorage 位置記憶 ===
function savePosition(slideIdx, stepIdx) {
  try {
    sessionStorage.setItem(POS_STORAGE_KEY, JSON.stringify({ slideIdx, stepIdx }));
  } catch {}
  try {
    const nextHash = `#s=${slideIdx + 1}&p=${stepIdx}`;
    if (window.location.hash !== nextHash) {
      history.replaceState(null, '', nextHash);
    }
  } catch {}
}

function loadSavedPosition() {
  const clampSafe = (slideIdx, stepIdx) => {
    const s = Math.max(0, Math.min(mountedSlides.length - 1, slideIdx));
    const slide = mountedSlides[s];
    let p = Math.max(0, Math.min(slide.labels.length - 1, stepIdx));
    // 若重整前正好停在影片步，回到該頁內容步，避免一重新整理就突兀自動播影片
    if (slide.videoStepLabel && slide.labels[p] === slide.videoStepLabel && p > 0) {
      p -= 1;
    }
    return { slideIdx: s, stepIdx: p };
  };

  const hash = window.location.hash || '';
  const m = hash.match(/s=(\d+)(?:&p=(\d+))?/);
  if (m) {
    return clampSafe(Number(m[1]) - 1, m[2] !== undefined ? Number(m[2]) : 0);
  }
  try {
    const raw = sessionStorage.getItem(POS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Number.isInteger(parsed?.slideIdx)) {
        return clampSafe(parsed.slideIdx, Number(parsed.stepIdx) || 0);
      }
    }
  } catch {}
  return { slideIdx: 0, stepIdx: 0 };
}

// === 跨瀏覽器全螢幕強化（Shift+F / Option+Shift+F / F ＋ 右上角淡雅全螢幕鈕 ＋ 全螢幕 2.4 秒游標自動隱藏）===
// 注意：不可用 matchMedia('(display-mode: fullscreen)')，因為 macOS 視窗最大化（綠燈 Space）時網址列仍在卻會回傳 true，導致按鈕被誤藏！
function isFullscreenActive() {
  return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
}

function syncFullscreenClass() {
  const active = isFullscreenActive();
  document.body.classList.toggle('is-fullscreen', active);
  return active;
}

function toggleFullscreen() {
  if (!isFullscreenActive()) {
    const root = document.documentElement;
    const req = root.requestFullscreen
      ? root.requestFullscreen({ navigationUI: 'hide' })
      : root.webkitRequestFullscreen?.();
    Promise.resolve(req)
      .then(() => {
        syncFullscreenClass();
        showToast('已進入全螢幕模式（Shift+F / Esc 退出 · Tab 總覽 · N 講稿）');
      })
      .catch(() => showToast('請使用瀏覽器全螢幕（Mac: Cmd+Ctrl+F / Windows: F11）'));
  } else {
    const exit = document.exitFullscreen
      ? document.exitFullscreen()
      : document.webkitExitFullscreen?.();
    Promise.resolve(exit).catch(() => {});
  }
}

function bindCornerButtons() {
  const ovBtn = document.getElementById('deck-ov-btn');
  if (ovBtn) {
    ovBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      ovBtn.blur();
      toggleOverview();
    });
  }

  let btn = document.getElementById('deck-fs-btn');
  if (!btn) {
    btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'deck-fs-btn';
    btn.className = 'deck-corner-btn deck-fs-btn';
    btn.dataset.interactive = 'true';
    btn.title = '進入全螢幕 (F)';
    btn.setAttribute('aria-label', '進入全螢幕');
    btn.innerHTML = `
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="15 3 21 3 21 9"></polyline>
        <polyline points="9 21 3 21 3 15"></polyline>
        <line x1="21" y1="3" x2="14" y2="10"></line>
        <line x1="3" y1="21" x2="10" y2="14"></line>
      </svg>
      <span>全螢幕</span>
    `;
    document.body.appendChild(btn);
  }
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    btn.blur();
    toggleFullscreen();
  });
  syncFullscreenClass();
}

function handleFullscreenChange() {
  const active = syncFullscreenClass();
  if (!active) {
    document.body.classList.remove('cursor-idle');
    clearTimeout(cursorIdleTimer);
  }
  scaleStage();
}

bindCornerButtons();

document.addEventListener('fullscreenchange', handleFullscreenChange);
document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
window.addEventListener('mousemove', () => {
  if (!isFullscreenActive()) return;
  document.body.classList.remove('cursor-idle');
  clearTimeout(cursorIdleTimer);
  cursorIdleTimer = setTimeout(() => {
    if (isFullscreenActive() && !overviewOpen && !isCurrentStepVideo()) {
      document.body.classList.add('cursor-idle');
    }
  }, 2400);
});

// === Tab 鍵全頁即時縮圖總覽與快速跳頁面板 ===
function getPlanningHref(slideNum) {
  if (window.location.protocol === 'file:') {
    return `./planning/index.html#s=${slideNum}`;
  }
  const dir = (window.location.pathname || '/').replace(/\/index\.html$/, '').replace(/\/?$/, '/');
  return `${dir}planning/#s=${slideNum}`;
}

function getPrintPdfHref() {
  if (window.location.protocol === 'file:') {
    return './marketing-final-slides.pdf';
  }
  const dir = (window.location.pathname || '/').replace(/\/index\.html$/, '').replace(/\/?$/, '/');
  return `${dir}marketing-final-slides.pdf`;
}

function ensureOverviewModal() {
  if (overviewEl) return overviewEl;
  const overlay = document.createElement('div');
  overlay.id = 'slide-overview-modal';
  overlay.className = 'slide-overview-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-label', '所有投影片預覽');
  overlay.dataset.interactive = 'true';

  const mainCount = mountedSlides.filter((s) => !s.isAppendix).length;
  const appxCount = mountedSlides.length - mainCount;
  const firstAppxIdx = mountedSlides.findIndex((s) => s.isAppendix);

  overlay.innerHTML = `
    <div class="slide-overview-header">
      <div class="slide-overview-title">
        <span class="slide-overview-dots" aria-hidden="true">
          <i style="background:#1E64D8;"></i>
          <i style="background:#E53935;"></i>
          <i style="background:#F4B400;"></i>
          <i style="background:#1B8A5A;"></i>
        </span>
        <span>${DECK_TITLE}｜主簡報 ${mainCount} 頁${appxCount > 0 ? ` ＋ 附錄 ${appxCount} 頁` : ''}</span>
      </div>
      <div class="slide-overview-hints">
        <span class="slide-overview-kbd-hint"><kbd>←</kbd><kbd>→</kbd><kbd>↑</kbd><kbd>↓</kbd> 選擇</span>
        <span class="slide-overview-kbd-hint"><kbd>Enter</kbd> 跳頁</span>
        <span class="slide-overview-kbd-hint"><kbd>Tab</kbd> / <kbd>Esc</kbd> 關閉</span>
        ${
          firstAppxIdx >= 0
            ? `<button type="button" id="slide-overview-appendix-btn" class="slide-overview-jump-btn" data-interactive="true">附錄 (12–19) ↓</button>`
            : ''
        }
        <button
          type="button"
          id="slide-overview-3d-btn"
          class="slide-overview-3d-btn${PERF_FLAGS.enable3DEffects ? ' is-on' : ''}"
          aria-pressed="${PERF_FLAGS.enable3DEffects ? 'true' : 'false'}"
          data-interactive="true"
          title="即時切換 3D 空間運鏡與特攝景深開關"
        >${PERF_FLAGS.enable3DEffects ? '✦ 3D 運鏡：開' : '○ 3D 運鏡：關'}</button>
        <a
          id="slide-overview-pdf-link"
          class="slide-overview-plan-link"
          href="${getPrintPdfHref()}"
          target="_blank"
          rel="noopener"
          data-interactive="true"
          title="開啟／下載 19 頁列印版向量 PDF"
        >⎙ 列印版 PDF</a>
        <a
          id="slide-overview-planning-link"
          class="slide-overview-plan-link"
          href="${getPlanningHref(currentSlideIdx + 1)}"
          target="_blank"
          rel="noopener"
          data-interactive="true"
          title="開啟 19 頁完整審閱與意見回饋版 (/planning)"
        >✎ 規劃審閱版 (/planning) ↗</a>
        <button type="button" id="slide-overview-close-btn" class="slide-overview-close-btn" data-interactive="true">✕ 關閉</button>
      </div>
    </div>
    <div class="slide-overview-grid" id="slide-overview-grid"></div>
  `;

  const closeBtn = overlay.querySelector('#slide-overview-close-btn');
  closeBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    closeOverview();
  });

  const toggle3DBtn = overlay.querySelector('#slide-overview-3d-btn');
  toggle3DBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggle3DBtn.blur();
    const nextEnabled = set3DEffectsEnabled(!PERF_FLAGS.enable3DEffects);
    showToast(nextEnabled ? '✦ 已開啟 3D 空間運鏡與特攝景深' : '已切換為純 2D 平面運鏡', 1800);
  });

  const appxBtn = overlay.querySelector('#slide-overview-appendix-btn');
  if (appxBtn && firstAppxIdx >= 0) {
    appxBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      updateOverviewSelection(firstAppxIdx);
      const secHeader = overlay.querySelector('#overview-section-appendix');
      secHeader?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    });
  }

  overlay.addEventListener('click', (e) => {
    e.stopPropagation();
    if (e.target === overlay) closeOverview();
  });

  document.body.appendChild(overlay);
  overviewEl = overlay;
  return overlay;
}

function renderOverviewThumbnails() {
  const overlay = ensureOverviewModal();
  const planLink = overlay.querySelector('#slide-overview-planning-link');
  if (planLink) planLink.href = getPlanningHref(currentSlideIdx + 1);
  const grid = overlay.querySelector('#slide-overview-grid');
  grid.innerHTML = '';

  let renderedMainHeader = false;
  let renderedAppxHeader = false;

  mountedSlides.forEach((slide, idx) => {
    if (!slide.isAppendix && !renderedMainHeader) {
      renderedMainHeader = true;
      const divider = document.createElement('div');
      divider.className = 'slide-overview-section';
      divider.innerHTML = `
        <span class="slide-overview-section-badge main">正式演講</span>
        <strong>主簡報（Slide 01 – 11）</strong>
        <span class="slide-overview-section-sub">無縫運鏡 · 第 11 頁為演講終點</span>
      `;
      grid.appendChild(divider);
    } else if (slide.isAppendix && !renderedAppxHeader) {
      renderedAppxHeader = true;
      const divider = document.createElement('div');
      divider.id = 'overview-section-appendix';
      divider.className = 'slide-overview-section is-appendix';
      divider.innerHTML = `
        <span class="slide-overview-section-badge appx">附錄備詢</span>
        <strong>延伸參考資料（Slide 12 – 19）</strong>
        <span class="slide-overview-section-sub">基本單頁翻閱（無無縫運鏡）· 點選任一頁直接開啟</span>
      `;
      grid.appendChild(divider);
    }

    const card = document.createElement('button');
    card.type = 'button';
    card.className = `slide-thumb-card${slide.isAppendix ? ' is-appendix-card' : ''}`;
    card.dataset.slideIndex = String(idx);
    card.dataset.interactive = 'true';
    if (idx === currentSlideIdx) card.classList.add('is-current');
    if (idx === overviewSelectedIdx) card.classList.add('is-selected');

    const preview = document.createElement('div');
    preview.className = 'slide-thumb-preview';

    // 暫時切換至該頁最後一個「非影片」內容步，確保含影片頁的縮圖永遠顯示完整實景卡片與數據！
    const origTime = slide.timeline.time();
    const contentIdx = getLastContentStepIdx(slide);
    const contentLabel = slide.labels[contentIdx];
    if (contentLabel) {
      slide.timeline.seek(contentLabel, false);
    }

    const stageSnapshot = document.createElement('div');
    stageSnapshot.className = 'slide-thumb-stage';

    const dedupeCloneIds = (root, subIdx = 0) => {
      root.removeAttribute('id');
      root.querySelectorAll('[id]').forEach((node) => {
        const oldId = node.getAttribute('id');
        const newId = `thumb-${idx}-${subIdx}-${oldId}`;
        node.setAttribute('id', newId);
        ['clip-path', 'fill', 'stroke', 'filter'].forEach((attr) => {
          root.querySelectorAll(`[${attr}="url(#${oldId})"]`).forEach((ref) => {
            ref.setAttribute(attr, `url(#${newId})`);
          });
        });
      });
    };

    const visualLayers = slide.container.querySelectorAll(
      'svg.slide-svg, .sentai-camera-rig-wrap, svg.sentai-hud-svg',
    );
    visualLayers.forEach((layerEl, lIdx) => {
      const clone = layerEl.cloneNode(true);
      if (clone.tagName.toLowerCase() === 'svg') {
        clone.style.opacity = '1';
        clone.style.visibility = 'visible';
      }
      dedupeCloneIds(clone, lIdx);
      stageSnapshot.appendChild(clone);
    });

    preview.appendChild(stageSnapshot);
    slide.timeline.seek(origTime, false);
    if (origTime === 0 && slide.autoPlayFrom) {
      slide.onBeforeEnter(slide.autoPlayFrom, { instant: false });
    }

    const meta = document.createElement('div');
    meta.className = 'slide-thumb-meta';
    meta.innerHTML = `
      <span class="slide-thumb-num">${String(idx + 1).padStart(2, '0')}</span>
      <span class="slide-thumb-label">${slide.title}</span>
      ${slide.isAppendix ? '<span class="slide-thumb-tag">附錄</span>' : ''}
    `;

    card.appendChild(preview);
    card.appendChild(meta);
    card.addEventListener('click', (e) => {
      e.stopPropagation();
      closeOverview();
      showSlide(idx, 0, { instant: true });
    });
    grid.appendChild(card);
  });

  requestAnimationFrame(() => {
    grid.querySelectorAll('.slide-thumb-preview').forEach((pv) => {
      const w = pv.clientWidth || 300;
      const st = pv.querySelector('.slide-thumb-stage');
      if (st) st.style.transform = `scale(${w / STAGE_WIDTH})`;
    });
  });
}

function updateOverviewSelection(newIdx) {
  overviewSelectedIdx = Math.max(0, Math.min(mountedSlides.length - 1, newIdx));
  if (!overviewEl) return;
  const planLink = overviewEl.querySelector('#slide-overview-planning-link');
  if (planLink) planLink.href = getPlanningHref(overviewSelectedIdx + 1);
  const cards = overviewEl.querySelectorAll('.slide-thumb-card');
  cards.forEach((c, i) => {
    c.classList.toggle('is-selected', i === overviewSelectedIdx);
    if (i === overviewSelectedIdx) {
      c.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  });
}

function moveOverviewVertical(dir) {
  if (!overviewEl) return;
  const cards = Array.from(overviewEl.querySelectorAll('.slide-thumb-card'));
  const curCard = cards[overviewSelectedIdx];
  if (!curCard) return;
  const curRect = curCard.getBoundingClientRect();
  const candidates = cards
    .map((c, idx) => ({ idx, rect: c.getBoundingClientRect() }))
    .filter(({ rect }) => (dir > 0 ? rect.top > curRect.top + 40 : rect.top < curRect.top - 40));
  if (!candidates.length) return;
  const targetRowTop =
    dir > 0
      ? Math.min(...candidates.map((c) => c.rect.top))
      : Math.max(...candidates.map((c) => c.rect.top));
  const sameRow = candidates.filter((c) => Math.abs(c.rect.top - targetRowTop) < 36);
  sameRow.sort((a, b) => Math.abs(a.rect.left - curRect.left) - Math.abs(b.rect.left - curRect.left));
  if (sameRow[0]) updateOverviewSelection(sameRow[0].idx);
}

function openOverview() {
  overviewSelectedIdx = currentSlideIdx;
  renderOverviewThumbnails();
  overviewOpen = true;
  overviewEl.classList.add('is-open');
  document.body.classList.remove('cursor-idle');
  updateOverviewSelection(currentSlideIdx);
}

function closeOverview() {
  overviewOpen = false;
  if (
    overviewEl &&
    document.activeElement instanceof HTMLElement &&
    overviewEl.contains(document.activeElement)
  ) {
    document.activeElement.blur();
  }
  overviewEl?.classList.remove('is-open');
}

function toggleOverview() {
  if (overviewOpen) closeOverview();
  else openOverview();
}

function isCurrentStepVideo() {
  const slide = mountedSlides[currentSlideIdx];
  if (!slide || !slide.videoStepLabel) return false;
  return slide.labels[currentStepIdx] === slide.videoStepLabel;
}

function warmNearbySlideMedia(centerIdx) {
  if (!PERF_FLAGS.lazyVideoPreload) return;
  for (const idx of [centerIdx, centerIdx + 1]) {
    const s = mountedSlides[idx];
    if (!s) continue;
    s.container.querySelectorAll('video[preload="none"]').forEach((v) => {
      v.setAttribute('preload', 'metadata');
    });
  }
}

function updateHud() {
  warmNearbySlideMedia(currentSlideIdx);
  savePosition(currentSlideIdx, currentStepIdx);
  speakerNotes?.sync();
}

function getStageBox(el, cachedStageRect = null) {
  const stageRect = cachedStageRect || stageEl.getBoundingClientRect();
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
    gsap.set(s.container, {
      clearProps: 'x,y,z,scale,rotation,rotationX,rotationY,transformPerspective,transformOrigin,opacity',
    });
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

function pickTransitionMode(fromIdx, toIdx, targetSlide, prevSlide) {
  // 前進看目標頁的語意運鏡；倒退時採用剛剛離開頁的反向運鏡，保持空間方位 100% 物理對稱！
  const owner = toIdx > fromIdx ? targetSlide : prevSlide;
  if (owner?.transition) return owner.transition;
  const edgeIdx = Math.min(fromIdx, toIdx);
  return TRANSITION_CYCLE[edgeIdx % TRANSITION_CYCLE.length];
}

/**
 * 2D 多元無限白板運鏡 ＋ 雙向共享物件 Magic Move
 * - 支援 pan-right（水平全幅）、pan-down（垂直全幅）、zoom-dive（景深推進）、diagonal-pan（斜向平移），
 *   點狀網格同步 2D (x, y) 捲動，無縫呈現單一巨幅無限白板！
 * - 完整保留 shape + group 共享卡片變形與劇院影片無閃回離場。
 */
function runSeamlessSlideTransition(
  prevSlide,
  targetSlide,
  targetLabel,
  direction,
  shouldAutoPlay,
  leavingVideo,
  fromIdx,
  toIdx,
) {
  clearActiveTransition();

  prevSlide.onSlideLeave();
  gsap.killTweensOf(prevSlide.timeline);
  gsap.killTweensOf(targetSlide.timeline);

  const entryLabel = shouldAutoPlay && targetSlide.autoPlayFrom ? targetSlide.autoPlayFrom : targetLabel;
  targetSlide.timeline.seek(entryLabel, false);
  targetSlide.onBeforeEnter(entryLabel, { instant: false });

  prevSlide.container.classList.remove('is-active');
  prevSlide.container.classList.add('is-transitioning');
  targetSlide.container.classList.add('is-transitioning');
  gsap.set(prevSlide.container, {
    x: 0,
    y: 0,
    z: 0,
    scale: 1,
    rotation: 0,
    rotationX: 0,
    rotationY: 0,
    transformOrigin: '50% 50%',
    opacity: 1,
  });
  gsap.set(targetSlide.container, {
    x: 0,
    y: 0,
    z: 0,
    scale: 1,
    rotation: 0,
    rotationX: 0,
    rotationY: 0,
    transformOrigin: '50% 50%',
    opacity: 1,
  });

  // 收集兩頁共享的 data-morph-id 物件（嚴格讀寫分離：先一次讀完所有幾何與樣式，避免交錯寫入 visibility 觸發首幀 Forced Reflow）
  const matchedPairs = [];
  if (!leavingVideo) {
    const stageRect = stageEl.getBoundingClientRect();
    const prevNodes = new Map();
    prevSlide.container.querySelectorAll('[data-morph-id]').forEach((el) => {
      if (isVisiblyShown(el)) prevNodes.set(el.dataset.morphId, el);
    });

    targetSlide.container.querySelectorAll('[data-morph-id]').forEach((toEl) => {
      const id = toEl.dataset.morphId;
      const fromEl = prevNodes.get(id);
      if (fromEl && isVisiblyShown(toEl)) {
        const type = toEl.dataset.morphType || fromEl.dataset.morphType || 'shape';
        const pair = {
          id,
          type,
          fromEl,
          toEl,
          fromBox: getStageBox(fromEl, stageRect),
          toBox: getStageBox(toEl, stageRect),
        };
        if (type !== 'group') {
          const fromRectEl = findPrimaryRect(fromEl);
          const toRectEl = findPrimaryRect(toEl);
          if (fromRectEl && toRectEl) {
            pair.fromRectEl = fromRectEl;
            pair.toRectEl = toRectEl;
            pair.fromRectBox = getStageBox(fromRectEl, stageRect);
            pair.toRectBox = getStageBox(toRectEl, stageRect);
            pair.fromStyle = getRectVisualStyle(fromRectEl);
            pair.toStyle = getRectVisualStyle(toRectEl);
          }
        }
        matchedPairs.push(pair);
      }
    });
  }

  const mode = pickTransitionMode(fromIdx, toIdx, targetSlide, prevSlide);
  const ownerSlide = toIdx > fromIdx ? targetSlide : prevSlide;
  const panDuration = ownerSlide?.transitionDuration || (mode === 'zoom-dive' ? 0.76 : 0.82);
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
      gsap.set([prevSlide.container, targetSlide.container], {
        clearProps: 'x,y,z,scale,rotation,rotationX,rotationY,transformPerspective,transformOrigin,opacity',
      });
      const prevIlDone = prevSlide.container.querySelector('.interactive-layer');
      if (prevIlDone) gsap.set(prevIlDone, { clearProps: 'opacity' });
      const targetIlDone = targetSlide.container.querySelector('.interactive-layer');
      if (targetIlDone) gsap.set(targetIlDone, { clearProps: 'opacity' });
      activeTransition = null;

      if (entryLabel !== targetLabel) {
        targetSlide.timeline.tweenTo(targetLabel, {
          duration: targetSlide.autoPlayDuration,
          ease: targetSlide.autoPlayEase || 'power2.inOut',
          onComplete: () => targetSlide.onStepEnter(targetLabel, { instant: false }),
        });
      } else {
        targetSlide.onStepEnter(targetLabel, { instant: false });
      }
    },
  });

  // 1. 共享元件於鏡頭層跨場景無縫變形（shape 支援色塊與尺寸變形＋文字交叉淡化；group 支援四色點滑移）
  matchedPairs.forEach((pair) => {
    const { type, fromEl, toEl, fromBox, toBox } = pair;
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

    if (!pair.fromRectEl || !pair.toRectEl) return;
    const { fromRectBox, toRectBox, fromStyle, toStyle } = pair;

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

    const stripOuterRects = (cloneRoot) => {
      const marked = cloneRoot.querySelectorAll(
        'rect[data-morph-rect="true"], rect[data-morph-shadow="true"]',
      );
      if (marked.length > 0) {
        marked.forEach((r) => {
          r.setAttribute('fill', 'none');
          r.setAttribute('stroke', 'none');
        });
      } else {
        const firstRect = cloneRoot.querySelector('rect');
        if (firstRect) {
          firstRect.setAttribute('fill', 'none');
          firstRect.setAttribute('stroke', 'none');
        }
      }
    };

    const fromClone = fromEl.cloneNode(true);
    fromClone.style.visibility = 'visible';
    fromClone.removeAttribute('id');
    stripOuterRects(fromClone);
    morphOverlay.appendChild(fromClone);

    const toClone = toEl.cloneNode(true);
    toClone.style.visibility = 'visible';
    toClone.removeAttribute('id');
    stripOuterRects(toClone);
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

  // 2. 互動層柔順收放（影片離場時維持實心框一起移出，絕不閃回底層舊圖）
  const prevIl = prevSlide.container.querySelector('.interactive-layer');
  if (prevIl && !leavingVideo) {
    transTl.to(prevIl, { opacity: 0, duration: 0.16, ease: 'power1.out' }, 0);
  }
  const targetIl = targetSlide.container.querySelector('.interactive-layer');
  if (targetIl && !targetIl.dataset.videoLayer) {
    gsap.set(targetIl, { opacity: 0 });
  }

  // 3. 2D/3D 多元無限白板運鏡 ＋ 視窗點狀網格同步平移（啟用 enable3DEffects 時套用 Keynote 克制景深與 10→11 穿牆破場）
  const use3D = Boolean(PERF_FLAGS.enable3DEffects);
  const isSentaiBreakthrough = targetSlide.id === 'slide-11' || prevSlide.id === 'slide-11';

  if (mode === 'pan-down') {
    const shiftY = direction > 0 ? STAGE_HEIGHT : -STAGE_HEIGHT;
    const bgDeltaY = direction > 0 ? -PAN_Y_DIST : PAN_Y_DIST;
    transTl.to(
      bgPanState,
      { y: bgPanState.y + bgDeltaY, duration: panDuration, ease: panEase, onUpdate: applyViewportGrid },
      0,
    );
    transTl.to(
      prevSlide.container,
      use3D
        ? {
            y: -shiftY,
            z: -110,
            rotationX: direction > 0 ? -6.5 : 6.5,
            duration: panDuration,
            ease: panEase,
          }
        : { y: -shiftY, duration: panDuration, ease: panEase },
      0,
    );
    transTl.to(
      prevSlide.container,
      { opacity: leavingVideo ? 0.6 : 0.3, duration: 0.34, ease: 'power1.in' },
      panDuration - 0.34,
    );
    transTl.fromTo(
      targetSlide.container,
      use3D
        ? { y: shiftY, z: -90, rotationX: direction > 0 ? 6.5 : -6.5, opacity: 0.78 }
        : { y: shiftY, opacity: 0.78 },
      use3D
        ? { y: 0, z: 0, rotationX: 0, opacity: 1, duration: panDuration, ease: panEase }
        : { y: 0, opacity: 1, duration: panDuration, ease: panEase },
      0,
    );
  } else if (mode === 'zoom-dive') {
    const bgDriftX = direction > 0 ? -GRID_STEP * 18 : GRID_STEP * 18;
    const bgDriftY = direction > 0 ? -GRID_STEP * 10 : GRID_STEP * 10;
    transTl.to(
      bgPanState,
      {
        x: bgPanState.x + bgDriftX,
        y: bgPanState.y + bgDriftY,
        duration: panDuration,
        ease: panEase,
        onUpdate: applyViewportGrid,
      },
      0,
    );
    if (direction > 0) {
      if (use3D && isSentaiBreakthrough) {
        // Slide 10 → 11 壓軸破牆切入：第 10 頁沿 Z 軸朝鏡頭穿過消散，特攝舞台從深景立體推進！
        transTl.to(
          prevSlide.container,
          { z: 340, scale: 1.16, rotationX: 5, opacity: 0, duration: panDuration * 0.44, ease: 'power2.in' },
          0,
        );
        transTl.fromTo(
          targetSlide.container,
          { z: -420, scale: 0.84, rotationX: -6, opacity: 0 },
          { z: 0, scale: 1, rotationX: 0, opacity: 1, duration: panDuration * 0.58, ease: 'power3.out' },
          panDuration * 0.42,
        );
      } else {
        transTl.to(
          prevSlide.container,
          use3D
            ? { z: 180, scale: 1.1, rotationX: 3.5, opacity: 0, duration: panDuration * 0.42, ease: 'power2.in' }
            : { scale: 1.12, opacity: 0, duration: panDuration * 0.42, ease: 'power2.in' },
          0,
        );
        transTl.fromTo(
          targetSlide.container,
          use3D ? { z: -210, scale: 0.9, rotationX: -3.5, opacity: 0 } : { scale: 0.9, opacity: 0 },
          use3D
            ? { z: 0, scale: 1, rotationX: 0, opacity: 1, duration: panDuration * 0.54, ease: 'power3.out' }
            : { scale: 1, opacity: 1, duration: panDuration * 0.54, ease: 'power3.out' },
          panDuration * 0.46,
        );
      }
    } else if (use3D && isSentaiBreakthrough) {
      // 反向物理鏡像（11 → 10）
      transTl.to(
        prevSlide.container,
        { z: -340, scale: 0.86, rotationX: -5, opacity: 0, duration: panDuration * 0.42, ease: 'power2.in' },
        0,
      );
      transTl.fromTo(
        targetSlide.container,
        { z: 320, scale: 1.14, rotationX: 5, opacity: 0 },
        { z: 0, scale: 1, rotationX: 0, opacity: 1, duration: panDuration * 0.56, ease: 'power3.out' },
        panDuration * 0.44,
      );
    } else {
      transTl.to(
        prevSlide.container,
        use3D
          ? { z: -180, scale: 0.9, rotationX: -3.5, opacity: 0, duration: panDuration * 0.42, ease: 'power2.in' }
          : { scale: 0.9, opacity: 0, duration: panDuration * 0.42, ease: 'power2.in' },
        0,
      );
      transTl.fromTo(
        targetSlide.container,
        use3D ? { z: 210, scale: 1.1, rotationX: 3.5, opacity: 0 } : { scale: 1.12, opacity: 0 },
        use3D
          ? { z: 0, scale: 1, rotationX: 0, opacity: 1, duration: panDuration * 0.54, ease: 'power3.out' }
          : { scale: 1, opacity: 1, duration: panDuration * 0.54, ease: 'power3.out' },
        panDuration * 0.46,
      );
    }
  } else if (mode === 'diagonal-pan') {
    const shiftX = direction > 0 ? 1280 : -1280;
    const shiftY = direction > 0 ? 640 : -640;
    const bgDeltaX = direction > 0 ? -DIAG_X_DIST : DIAG_X_DIST;
    const bgDeltaY = direction > 0 ? -DIAG_Y_DIST : DIAG_Y_DIST;
    transTl.to(
      bgPanState,
      {
        x: bgPanState.x + bgDeltaX,
        y: bgPanState.y + bgDeltaY,
        duration: panDuration,
        ease: panEase,
        onUpdate: applyViewportGrid,
      },
      0,
    );
    transTl.to(
      prevSlide.container,
      use3D
        ? {
            x: -shiftX,
            y: -shiftY,
            z: -120,
            scale: 0.94,
            rotationY: direction > 0 ? 6 : -6,
            rotationX: direction > 0 ? -4 : 4,
            opacity: 0,
            duration: panDuration,
            ease: panEase,
          }
        : { x: -shiftX, y: -shiftY, scale: 0.94, opacity: 0, duration: panDuration, ease: panEase },
      0,
    );
    transTl.fromTo(
      targetSlide.container,
      use3D
        ? {
            x: shiftX,
            y: shiftY,
            z: -120,
            scale: 0.94,
            rotationY: direction > 0 ? -6 : 6,
            rotationX: direction > 0 ? 4 : -4,
            opacity: 0.35,
          }
        : { x: shiftX, y: shiftY, scale: 0.94, opacity: 0.35 },
      use3D
        ? { x: 0, y: 0, z: 0, scale: 1, rotationX: 0, rotationY: 0, opacity: 1, duration: panDuration, ease: panEase }
        : { x: 0, y: 0, scale: 1, opacity: 1, duration: panDuration, ease: panEase },
      0,
    );
  } else {
    // pan-right：經典全幅水平 1:1 物理推軌（啟用 3D 時加 Keynote 7° 空間透視微傾）
    const fullShift = direction > 0 ? STAGE_WIDTH : -STAGE_WIDTH;
    const bgDeltaX = direction > 0 ? -PAN_X_DIST : PAN_X_DIST;
    transTl.to(
      bgPanState,
      { x: bgPanState.x + bgDeltaX, duration: panDuration, ease: panEase, onUpdate: applyViewportGrid },
      0,
    );
    transTl.to(
      prevSlide.container,
      use3D
        ? {
            x: -fullShift,
            z: -110,
            rotationY: direction > 0 ? 7 : -7,
            duration: panDuration,
            ease: panEase,
          }
        : { x: -fullShift, duration: panDuration, ease: panEase },
      0,
    );
    transTl.to(
      prevSlide.container,
      { opacity: leavingVideo ? 0.6 : 0.35, duration: 0.35, ease: 'power1.in' },
      panDuration - 0.35,
    );
    transTl.fromTo(
      targetSlide.container,
      use3D
        ? { x: fullShift, z: -90, rotationY: direction > 0 ? -7 : 7, opacity: 0.78 }
        : { x: fullShift, opacity: 0.78 },
      use3D
        ? { x: 0, z: 0, rotationY: 0, opacity: 1, duration: panDuration, ease: panEase }
        : { x: 0, opacity: 1, duration: panDuration, ease: panEase },
      0,
    );
  }

  if (targetIl && !targetIl.dataset.videoLayer) {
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
  const prevStepIdx = currentStepIdx;
  const switchingSlide = slideIdx !== prevSlideIdx;

  clearActiveTransition();

  if (switchingSlide) {
    const prev = mountedSlides[prevSlideIdx];
    if (
      prev &&
      document.activeElement instanceof HTMLElement &&
      prev.container.contains(document.activeElement)
    ) {
      document.activeElement.blur();
    }
    const prevLabel = prev?.labels[prevStepIdx];
    const leavingVideo = Boolean(prev && prev.videoStepLabel && prevLabel === prev.videoStepLabel);

    currentSlideIdx = slideIdx;
    currentStepIdx = clampedStep;

    // 附錄頁（12–19）一律採用乾淨基本換頁，不套用無縫白板運鏡
    const useBasicPageSwitch = instant || !prev || prev.isAppendix || target.isAppendix;

    if (useBasicPageSwitch) {
      if (prev) {
        prev.onSlideLeave();
        gsap.killTweensOf(prev.timeline);
        prev.container.classList.remove('is-active');
      }
      gsap.killTweensOf(target.timeline);
      target.onBeforeEnter(targetLabel, { instant: true });
      target.container.classList.add('is-active');
      target.timeline.seek(targetLabel, false);
      target.onStepEnter(targetLabel, { instant: true });
    } else {
      const direction = slideIdx > prevSlideIdx ? 1 : -1;
      const shouldAutoPlay = direction > 0 && clampedStep === 0 && Boolean(target.autoPlayFrom);
      runSeamlessSlideTransition(
        prev,
        target,
        targetLabel,
        direction,
        shouldAutoPlay,
        leavingVideo,
        prevSlideIdx,
        slideIdx,
      );
    }

    updateHud();
    return true;
  }

  // 同頁內 step 切換（含進入 / 退出影片步）
  target.container.classList.add('is-active');
  const prevLabel = target.labels[prevStepIdx];
  if (target.videoStepLabel && prevLabel === target.videoStepLabel && targetLabel !== target.videoStepLabel) {
    target.onSlideLeave();
  }

  currentStepIdx = clampedStep;
  gsap.killTweensOf(target.timeline);

  if (instant) {
    target.timeline.seek(targetLabel, false);
    target.onStepEnter(targetLabel, { instant: true });
  } else if (autoPlay && target.autoPlayFrom) {
    target.timeline.seek(target.autoPlayFrom, false);
    target.timeline.tweenTo(targetLabel, {
      duration: target.autoPlayDuration,
      ease: target.autoPlayEase || 'power2.inOut',
      onComplete: () => target.onStepEnter(targetLabel, { instant: false }),
    });
  } else {
    const isEnteringVideo = Boolean(target.videoStepLabel && targetLabel === target.videoStepLabel);
    const targetTime = target.timeline.labels[targetLabel];
    const curTime = target.timeline.time();
    const naturalDur = typeof targetTime === 'number' ? Math.abs(targetTime - curTime) : 0.6;
    const goingForward = typeof targetTime === 'number' ? targetTime >= curTime : true;
    const stepDur = isEnteringVideo
      ? 0.65
      : goingForward
        ? Math.max(0.65, naturalDur)
        : Math.min(1.0, Math.max(0.6, naturalDur * 0.55));
    const stepEase = !isEnteringVideo && naturalDur > 0.78 ? 'none' : 'power2.inOut';
    target.timeline.tweenTo(targetLabel, {
      duration: stepDur,
      ease: stepEase,
      onComplete: () => target.onStepEnter(targetLabel, { instant: false }),
    });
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
    const nextSlide = mountedSlides[currentSlideIdx + 1];
    // 主簡報於第 11 頁（特攝戰隊）正式收尾；附錄（12–19）需按 Tab 選取進入，避免演講結束誤按跑進附錄
    if (!slide.isAppendix && nextSlide.isAppendix) {
      return false;
    }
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
    // 在附錄首頁（第 12 頁）按上一頁時停在附錄首頁，避免誤退回第 11 頁特攝結尾；回主簡報請按 Tab 或 Home
    if (slide.isAppendix && !prevSlide.isAppendix) {
      return false;
    }
    return showSlide(currentSlideIdx - 1, getLastContentStepIdx(prevSlide));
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
      isAppendix: s.isAppendix,
      labels: s.labels,
      notes: s.notes,
    })),
  goTo: (slideIdx, stepIdx = 0, opts = {}) => showSlide(slideIdx, stepIdx, opts),
  next,
  prev,
  toggleFullscreen,
  toggleOverview,
  set3DEffectsEnabled,
  openSpeakerNotes: () => speakerNotes?.openOrFocus(),
};

speakerNotes = createSpeakerNotesController(deckApi);
window.__DECK__ = deckApi;

// Capture-phase keydown：確保 macOS Vivaldi (Alt+Shift+F / Shift+F) 與 Tab 總覽穩定攔截，同時放行 Cmd/Ctrl 系統快捷鍵
window.addEventListener(
  'keydown',
  (e) => {
    if (e.code === 'Tab') {
      e.preventDefault();
      toggleOverview();
      return;
    }

    if (overviewOpen) {
      if (e.code === 'Escape') {
        e.preventDefault();
        closeOverview();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        updateOverviewSelection(overviewSelectedIdx + 1);
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        updateOverviewSelection(overviewSelectedIdx - 1);
      } else if (e.code === 'ArrowDown') {
        e.preventDefault();
        moveOverviewVertical(1);
      } else if (e.code === 'ArrowUp') {
        e.preventDefault();
        moveOverviewVertical(-1);
      } else if (e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        const targetIdx = overviewSelectedIdx;
        closeOverview();
        showSlide(targetIdx, 0, { instant: true });
      }
      return;
    }

    const openInlineVideoModal = document.querySelector('.rd-video-modal.is-open');
    if (openInlineVideoModal) {
      if (e.code === 'Escape') {
        e.preventDefault();
        openInlineVideoModal.dispatchEvent(new CustomEvent('rd-close-video'));
        return;
      }
      if (e.code === 'Space' && e.target?.tagName !== 'VIDEO' && e.target?.tagName !== 'BUTTON') {
        e.preventDefault();
        const vid = openInlineVideoModal.querySelector('video');
        if (vid) {
          if (vid.paused) vid.play().catch(() => {});
          else vid.pause();
        }
        return;
      }
    }

    // 放行所有瀏覽器原生 Cmd / Ctrl 快捷鍵（Cmd+/Cmd-/Cmd+0 縮放、Cmd+R 重整、Cmd+W 等）
    if (e.metaKey || e.ctrlKey) return;

    const onVideo = isCurrentStepVideo();

    // 在影片放映步時：方向鍵／翻頁鍵永遠生效（按右直接離開影片進下一頁、按左縮回該頁），空白鍵切換播放/暫停！
    if (onVideo) {
      if (e.code === 'ArrowRight' || e.code === 'PageDown') {
        e.preventDefault();
        next();
        return;
      }
      if (e.code === 'ArrowLeft' || e.code === 'PageUp') {
        e.preventDefault();
        prev();
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        mountedSlides[currentSlideIdx]?.toggleVideoPlay?.();
        return;
      }
    }

    if (isInteractiveTarget(e.target)) return;

    // 跨瀏覽器全螢幕快捷鍵：支援 Shift+F、Option+Shift+F（含 Vivaldi Ï / ƒ）、以及單鍵 F
    const isAltShiftF =
      e.altKey &&
      e.shiftKey &&
      (e.code === 'KeyF' || e.key === 'Ï' || e.key === 'ƒ' || e.key.toLowerCase() === 'f');
    const isShiftOrPlainF = !e.altKey && e.code === 'KeyF';

    if (isAltShiftF || isShiftOrPlainF) {
      e.preventDefault();
      e.stopPropagation();
      toggleFullscreen();
      return;
    }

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
      const onAppx = Boolean(mountedSlides[currentSlideIdx]?.isAppendix);
      let last = mountedSlides.length - 1;
      if (!onAppx) {
        const lastMain = mountedSlides.findLastIndex((s) => !s.isAppendix);
        if (lastMain >= 0) last = lastMain;
      }
      showSlide(last, getLastContentStepIdx(mountedSlides[last]), { instant: true });
    } else if (e.key === 'n' || e.key === 'N') {
      e.preventDefault();
      speakerNotes.openOrFocus();
    } else if (e.key === 'r' || e.key === 'R') {
      mountedSlides[currentSlideIdx]?.reset();
      showToast('已重置本頁互動狀態', 1400);
    }
  },
  { capture: true },
);

// === 觸控左右滑動翻頁（支援雙指放大防誤觸）、輕點左右半邊翻頁 ＋ 桌面放大拖曳捲動 ===
let touchTracking = false;
let touchStartX = 0;
let touchStartY = 0;
let touchLastX = 0;
let touchLastY = 0;
let touchStartTime = 0;
let pinchGuardUntil = 0;
let suppressClickUntil = 0;

let isPanning = false;
let panStartX = 0;
let panStartY = 0;
let panScrollLeft = 0;
let panScrollTop = 0;
let panMoved = false;

viewportEl?.addEventListener(
  'scroll',
  () => {
    if (currentZoomFactor > 1.03) {
      suppressClickUntil = Date.now() + 260;
    }
  },
  { passive: true },
);

viewportEl?.addEventListener('mousedown', (e) => {
  if (currentZoomFactor <= 1.03 || e.button !== 0) return;
  if (isInteractiveTarget(e.target)) return;
  isPanning = true;
  panMoved = false;
  panStartX = e.clientX;
  panStartY = e.clientY;
  panScrollLeft = viewportEl.scrollLeft;
  panScrollTop = viewportEl.scrollTop;
  viewportEl.classList.add('is-panning');
});

window.addEventListener('mousemove', (e) => {
  if (!isPanning || !viewportEl) return;
  const dx = e.clientX - panStartX;
  const dy = e.clientY - panStartY;
  if (Math.abs(dx) > 6 || Math.abs(dy) > 6) panMoved = true;
  if (panMoved) {
    viewportEl.scrollLeft = panScrollLeft - dx;
    viewportEl.scrollTop = panScrollTop - dy;
  }
});

window.addEventListener('mouseup', () => {
  if (!isPanning) return;
  isPanning = false;
  viewportEl?.classList.remove('is-panning');
  if (panMoved) {
    suppressClickUntil = Date.now() + 300;
  }
});

viewportEl?.addEventListener(
  'touchstart',
  (e) => {
    if (e.touches.length > 1) {
      touchTracking = false;
      pinchGuardUntil = Date.now() + 450;
      return;
    }
    if (
      e.touches.length !== 1 ||
      Date.now() < pinchGuardUntil ||
      isMobilePinchZoomed() ||
      currentZoomFactor > 1.03 ||
      overviewOpen
    ) {
      touchTracking = false;
      return;
    }
    if (
      e.target instanceof Element &&
      e.target.closest('input, textarea, select, [contenteditable="true"], .rd-video-modal.is-open')
    ) {
      touchTracking = false;
      return;
    }
    touchTracking = true;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    touchLastX = touchStartX;
    touchLastY = touchStartY;
    touchStartTime = Date.now();
  },
  { passive: true },
);

viewportEl?.addEventListener(
  'touchmove',
  (e) => {
    if (e.touches.length > 1) {
      touchTracking = false;
      pinchGuardUntil = Date.now() + 450;
      return;
    }
    if (!touchTracking || isMobilePinchZoomed()) {
      touchTracking = false;
      return;
    }
    touchLastX = e.touches[0].clientX;
    touchLastY = e.touches[0].clientY;
  },
  { passive: true },
);

viewportEl?.addEventListener(
  'touchend',
  (e) => {
    if (e.touches.length > 0) {
      touchTracking = false;
      pinchGuardUntil = Date.now() + 360;
      return;
    }
    if (
      !touchTracking ||
      Date.now() < pinchGuardUntil ||
      isMobilePinchZoomed() ||
      currentZoomFactor > 1.03 ||
      overviewOpen
    ) {
      touchTracking = false;
      return;
    }
    touchTracking = false;
    const endTouch = e.changedTouches[0];
    const endX = endTouch ? endTouch.clientX : touchLastX;
    const endY = endTouch ? endTouch.clientY : touchLastY;
    const dx = endX - touchStartX;
    const dy = endY - touchStartY;
    const elapsed = Date.now() - touchStartTime;
    if (Math.abs(dx) >= 38 && Math.abs(dx) > Math.abs(dy) * 1.25 && elapsed < 900) {
      suppressClickUntil = Date.now() + 420;
      if (dx < 0) next();
      else prev();
    }
  },
  { passive: true },
);

viewportEl?.addEventListener(
  'touchcancel',
  () => {
    touchTracking = false;
  },
  { passive: true },
);

viewportEl?.addEventListener('click', (e) => {
  if (Date.now() < suppressClickUntil || Date.now() < pinchGuardUntil) return;
  if (isMobilePinchZoomed() || currentZoomFactor > 1.03) return;
  if (isInteractiveTarget(e.target)) return;
  const vw = window.innerWidth || document.documentElement.clientWidth;
  if (e.clientX >= vw / 2) {
    next();
  } else {
    prev();
  }
});

// 初始化（優先還原上次瀏覽位置；首次開啟則由第 1 頁開場）
if (mountedSlides.length > 0) {
  const saved = loadSavedPosition();
  if (saved.slideIdx === 0 && saved.stepIdx === 0) {
    showSlide(0, 0, { autoPlay: true });
  } else {
    showSlide(saved.slideIdx, saved.stepIdx, { instant: true });
  }
}
