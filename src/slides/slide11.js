import gsap from 'gsap';
import { PERF_FLAGS } from '../perfConfig.js';
import { SENTAI_STAGE_INNER_SVG } from './sentaiStageSvg.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

const RANGERS = [
  {
    id: 'andy',
    name: '郭彥鼎',
    role: 'YELLOW RANGER · 琥珀剛腕',
    quote: '琥珀重擊・策略破防！',
    suitMain: '#D97706',
    pose: {
      hipDrop: 17,
      torso: 7,
      head: -5,
      thighL: 44,
      kneeL: -48,
      ankleL: 4,
      thighR: -32,
      kneeR: 8,
      ankleR: 24,
      uarmL: 138,
      farmL: 18,
      uarmR: -44,
      farmR: 92,
    },
    soloEntry: { fx: -260, fy: -40, rot: -26 },
    teamEntry: { fx: -280, fy: -140, rot: -26 },
  },
  {
    id: 'jenny',
    name: '武怡君',
    role: 'PINK RANGER · 薔薇閃光',
    quote: '薔薇閃光・人本共鳴！',
    suitMain: '#DB2777',
    isFemale: true,
    pose: {
      hipDrop: 2,
      torso: -6,
      head: 5,
      thighL: 6,
      kneeL: -6,
      ankleL: 0,
      thighR: -34,
      kneeR: 96,
      ankleR: 26,
      uarmL: 36,
      farmL: 122,
      uarmR: -42,
      farmR: 84,
    },
    soloEntry: { fx: 380, fy: -380, rot: -16 },
    teamEntry: { fx: 420, fy: -400, rot: -16 },
  },
  {
    id: 'kt',
    name: '李坤澤',
    role: 'GREEN RANGER · 翡翠戰術',
    quote: '翡翠戰術・精準鎖定！',
    suitMain: '#059669',
    pose: {
      hipDrop: 21,
      torso: -9,
      head: 7,
      thighL: 24,
      kneeL: -26,
      ankleL: 2,
      thighR: -50,
      kneeR: 12,
      ankleR: 38,
      uarmL: 42,
      farmL: -108,
      uarmR: -28,
      farmR: -122,
    },
    soloEntry: { fx: 1540, fy: -380, rot: 16 },
    teamEntry: { fx: 1500, fy: -400, rot: 16 },
  },
  {
    id: 'julien',
    name: '鄭學駿',
    role: 'BLUE RANGER · 蒼藍音速',
    quote: '蒼藍音速・零摩擦突進！',
    suitMain: '#1D4ED8',
    pose: {
      hipDrop: 3,
      torso: -5,
      head: 4,
      thighL: 7,
      kneeL: -7,
      ankleL: 0,
      thighR: -76,
      kneeR: 108,
      ankleR: 24,
      uarmL: 44,
      farmL: -104,
      uarmR: -136,
      farmR: -16,
    },
    soloEntry: { fx: 2180, fy: -40, rot: 26 },
    teamEntry: { fx: 2200, fy: -140, rot: 26 },
  },
  {
    id: 'prof',
    name: '丘宏昌 老師',
    role: 'RED KING · 赤紅皇金隊長',
    quote: '赤紅皇金・行銷 5.0 滿分參上！！',
    suitMain: '#DC2626',
    isLeader: true,
    pose: {
      hipDrop: 32,
      torso: -4,
      head: 4,
      thighL: 46,
      kneeL: -48,
      ankleL: 2,
      thighR: -46,
      kneeR: 48,
      ankleR: -2,
      uarmL: 36,
      farmL: -54,
      uarmR: -158,
      farmR: -6,
    },
    soloEntry: { fx: 960, fy: -420, rot: 0 },
    teamEntry: { fx: 960, fy: -440, rot: 0 },
  },
];

const HERO_PAINTER_ORDER = ['andy', 'julien', 'jenny', 'kt', 'prof'];
const SOLO_ORDER = ['andy', 'julien', 'jenny', 'kt', 'prof'];

const FORMATION = {
  andy: { x: 545, y: 846, scale: 1 },
  julien: { x: 1375, y: 846, scale: 1 },
  jenny: { x: 750, y: 878, scale: 1.03 },
  kt: { x: 1170, y: 878, scale: 1.03 },
  prof: { x: 960, y: 922, scale: 1.08 },
};

const MORTAR_PALETTES = [
  { ox: 480, oy: 826, ang: -2.08, rgbHi: [254, 240, 138], rgbMid: [245, 158, 11], rgbDark: [92, 40, 10], hex: '#FBBF24' },
  { ox: 720, oy: 841, ang: -1.8, rgbHi: [251, 207, 232], rgbMid: [236, 72, 153], rgbDark: [98, 18, 52], hex: '#F472B6' },
  { ox: 960, oy: 854, ang: -1.57, rgbHi: [254, 240, 138], rgbMid: [239, 68, 68], rgbDark: [95, 16, 16], hex: '#FEF08A', boss: true },
  { ox: 1200, oy: 841, ang: -1.34, rgbHi: [167, 243, 208], rgbMid: [16, 185, 129], rgbDark: [8, 68, 49], hex: '#34D399' },
  { ox: 1440, oy: 826, ang: -1.06, rgbHi: [191, 219, 254], rgbMid: [37, 99, 235], rgbDark: [18, 42, 108], hex: '#60A5FA' },
];

function hash2(ix, iy, seed) {
  let n = ix * 374761393 + iy * 668265263 + seed * 1442695041;
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function vnoise(x, y, seed) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy, seed);
  const b = hash2(ix + 1, iy, seed);
  const c = hash2(ix, iy + 1, seed);
  const d = hash2(ix + 1, iy + 1, seed);
  return a + (b - a) * ux + (c - a + (a - b - c + d) * ux) * uy;
}

function fbm(x, y, seed) {
  let v = 0;
  let amp = 0.52;
  let freq = 1;
  for (let i = 0; i < 4; i += 1) {
    v += amp * vnoise(x * freq, y * freq, seed + i * 17);
    freq *= 2.05;
    amp *= 0.5;
  }
  return v;
}

function bakePyroSprite(size, seed, colorMapper) {
  const cv = document.createElement('canvas');
  cv.width = size;
  cv.height = size;
  const ctx = cv.getContext('2d');
  const img = ctx.createImageData(size, size);
  const data = img.data;
  const half = size / 2;
  for (let py = 0; py < size; py += 1) {
    const ny = (py - half) / half;
    for (let px = 0; px < size; px += 1) {
      const nx = (px - half) / half;
      const dist2 = nx * nx + ny * ny;
      if (dist2 >= 1) continue;

      const wx = fbm(nx * 2.4 + 3.1, ny * 2.4 + 1.7, seed);
      const wy = fbm(nx * 2.4 + 8.3, ny * 2.4 + 5.9, seed + 31);
      const turb = fbm(nx * 3.4 + wx * 1.35, ny * 3.4 + wy * 1.35, seed + 73);

      const radial = 1 - Math.sqrt(dist2);
      const density = Math.max(0, Math.min(1, radial * 1.35 + (turb - 0.52) * 0.95));
      if (density <= 0.02) continue;

      const lit = Math.max(0, Math.min(1, turb * 0.72 + ny * 0.34 + radial * 0.25));
      const rgba = colorMapper(density, lit, turb);
      const idx = (py * size + px) * 4;
      data[idx] = rgba[0];
      data[idx + 1] = rgba[1];
      data[idx + 2] = rgba[2];
      data[idx + 3] = Math.round(Math.pow(density, 1.35) * rgba[3]);
    }
  }
  ctx.putImageData(img, 0, 0);
  return cv;
}

const FINALE_DURATION = 13.8;
const MAX_BLEED_X = 640;
const MAX_BLEED_Y = 460;
const BASE_CANVAS_SCALE = 0.75;

function computeViewportBleed(dynamicEnabled) {
  if (!dynamicEnabled || typeof window === 'undefined') {
    return {
      bx: MAX_BLEED_X,
      by: MAX_BLEED_Y,
      bw: 1920 + MAX_BLEED_X * 2,
      bh: 1080 + MAX_BLEED_Y * 2,
    };
  }
  const vw = Math.max(320, window.innerWidth || 1920);
  const vh = Math.max(320, window.innerHeight || 1080);
  const sc = Math.min(vw / 1920, vh / 1080) || 1;
  const visW = vw / sc;
  const visH = vh / sc;
  // 僅針對實際非 16:9 視窗補齊所需出血＋48px 震動安全邊距（16:9 螢幕立減 63% 無效像素）
  const bx = Math.min(MAX_BLEED_X, Math.max(48, Math.ceil((visW - 1920) / 2) + 48));
  const by = Math.min(MAX_BLEED_Y, Math.max(48, Math.ceil((visH - 1080) / 2) + 48));
  return { bx, by, bw: 1920 + bx * 2, bh: 1080 + by * 2 };
}

export default {
  id: 'slide-11',
  title: '清大行銷 5.0 特攝戰隊 參上！',
  transition: 'zoom-dive',
  transitionDuration: 0.44,
  notes: {
    'step-1':
      '【壓軸特攝戰隊登場 · 無感謝聆聽假收尾】第 10 頁按一下直接展開變身徽章「行銷 5.0 戰隊・變身！！」，依序空降郭彥鼎、鄭學駿、武怡君、李坤澤與丘宏昌老師五人特攝戰隊，五分割特寫後引爆 FBM 體積火藥大爆破定格，進入 Q&A（點擊隊員可顯示台詞，按 R 重播登場）。',
  },

  mount(container) {
    const useDualExplosion = Boolean(PERF_FLAGS.cacheExplosionAndSparkSprites);
    let bleed = computeViewportBleed(useDualExplosion);
    let fxScale = BASE_CANVAS_SCALE;
    let qualityTier = 0; // 0: 全高畫質 (0.75x + 240 火星), 1: 自適應穩幀 (0.52x + 120 火星；底層濃煙維持全高畫質)

    // 1. 雙層分離背景特效 Canvas：
    //    - plumeBaseCanvas：前頁閒置分片預烘焙 257 層 FBM 火山濃煙，爆破時以純 GPU scale 炸開，全程 0 次現場重繪！
    //    - bgCanvas (pyroFxCanvas)：僅繪製動態速度線、硬體 'lighter' 核心火光與預烘焙火星貼圖
    let plumeBaseCanvas = null;
    let plumeBaseCtx = null;
    if (useDualExplosion) {
      plumeBaseCanvas = document.createElement('canvas');
      plumeBaseCanvas.className = 'sentai-canvas sentai-bg-canvas sentai-plume-base';
      plumeBaseCanvas.style.opacity = '0';
      container.appendChild(plumeBaseCanvas);
      plumeBaseCtx = plumeBaseCanvas.getContext('2d');
    }

    const bgCanvas = document.createElement('canvas');
    bgCanvas.className = 'sentai-canvas sentai-bg-canvas sentai-pyro-fx';
    container.appendChild(bgCanvas);
    const bgCtx = bgCanvas.getContext('2d');

    function syncCanvasGeometry(resizePlume = true) {
      const originPctX = (((bleed.bx + 960) / bleed.bw) * 100).toFixed(2);
      const originPctY = (((bleed.by + 826) / bleed.bh) * 100).toFixed(2);
      if (plumeBaseCanvas && resizePlume) {
        plumeBaseCanvas.width = Math.round(bleed.bw * BASE_CANVAS_SCALE);
        plumeBaseCanvas.height = Math.round(bleed.bh * BASE_CANVAS_SCALE);
        plumeBaseCanvas.style.left = `${-bleed.bx}px`;
        plumeBaseCanvas.style.top = `${-bleed.by}px`;
        plumeBaseCanvas.style.width = `${bleed.bw}px`;
        plumeBaseCanvas.style.height = `${bleed.bh}px`;
        plumeBaseCanvas.style.transformOrigin = `${originPctX}% ${originPctY}%`;
      }
      bgCanvas.width = Math.round(bleed.bw * fxScale);
      bgCanvas.height = Math.round(bleed.bh * fxScale);
      bgCanvas.style.left = `${-bleed.bx}px`;
      bgCanvas.style.top = `${-bleed.by}px`;
      bgCanvas.style.width = `${bleed.bw}px`;
      bgCanvas.style.height = `${bleed.bh}px`;
    }
    syncCanvasGeometry(true);

    // 2. 主向量舞台 SVG（保留 .slide-svg 與 <defs> 共用漸層／裁切定義）
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'slide-svg sentai-svg');
    svg.setAttribute('viewBox', '0 0 1920 1080');
    svg.setAttribute('width', '1920');
    svg.setAttribute('height', '1080');
    svg.innerHTML = SENTAI_STAGE_INNER_SVG;
    container.appendChild(svg);

    const scheduleIdle = (fn, delay = 24) => {
      if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
        window.requestIdleCallback(fn, { timeout: 1400 });
      } else {
        setTimeout(fn, delay);
      }
    };

    // =========================================================================
    // Phase 1：非破壞性 SVG 濾鏡與網紋預烘焙（先於圖層拆分前執行，確保所有子圖層繼承無濾鏡幾何）
    // =========================================================================
    if (PERF_FLAGS.disableSquadLiveDropFilter) {
      const squadLayer = svg.querySelector('#squad-layer');
      if (squadLayer && squadLayer.hasAttribute('filter')) {
        squadLayer.dataset.origFilter = squadLayer.getAttribute('filter') || '';
        squadLayer.removeAttribute('filter');
      }
      svg.querySelectorAll('.ground-shadow').forEach((sh) => {
        sh.dataset.origFill = sh.getAttribute('fill') || '';
        sh.setAttribute('fill', 'rgba(15,23,42,0.29)');
      });
    }

    if (PERF_FLAGS.vectorizeArmorShadows) {
      svg.querySelectorAll('[filter="url(#armorPlateDrop)"]').forEach((armorG) => {
        armorG.dataset.origFilter = 'url(#armorPlateDrop)';
        armorG.removeAttribute('filter');

        const shadowG = document.createElementNS(SVG_NS, 'g');
        shadowG.setAttribute('class', 'perf-baked-armor-shadow');
        shadowG.setAttribute('transform', 'translate(0, 3.2)');
        shadowG.setAttribute('pointer-events', 'none');

        const styleShadowShape = (el) => {
          el.removeAttribute('id');
          el.removeAttribute('filter');
          el.setAttribute('fill', 'rgba(15, 23, 42, 0.28)');
          el.setAttribute('stroke', 'rgba(15, 23, 42, 0.14)');
          el.setAttribute('stroke-width', '2.4');
          el.setAttribute('stroke-linejoin', 'round');
        };

        const first = armorG.firstElementChild;
        if (first && first.tagName.toLowerCase() === 'path') {
          const clone = first.cloneNode(true);
          styleShadowShape(clone);
          shadowG.appendChild(clone);
        } else {
          Array.from(armorG.children).forEach((child) => {
            const tag = child.tagName.toLowerCase();
            if (tag === 'rect') {
              const clone = child.cloneNode(true);
              styleShadowShape(clone);
              shadowG.appendChild(clone);
            } else if (tag === 'g') {
              const poly = child.querySelector('polygon');
              if (poly) {
                const subG = document.createElementNS(SVG_NS, 'g');
                if (child.hasAttribute('transform')) {
                  subG.setAttribute('transform', child.getAttribute('transform'));
                }
                const polyClone = poly.cloneNode(true);
                styleShadowShape(polyClone);
                subG.appendChild(polyClone);
                shadowG.appendChild(subG);
              }
            }
          });
        }

        if (shadowG.childNodes.length > 0) {
          armorG.insertBefore(shadowG, armorG.firstChild);
        }
      });
    }

    if (PERF_FLAGS.rasterizeSpandexPattern) {
      const meshPat = svg.querySelector('#spandexMesh');
      if (meshPat) {
        meshPat.dataset.origInner = meshPat.innerHTML;
        const S = 4;
        const tileCv = document.createElement('canvas');
        tileCv.width = 7 * S;
        tileCv.height = 7 * S;
        const tCtx = tileCv.getContext('2d');
        tCtx.scale(S, S);
        tCtx.beginPath();
        tCtx.moveTo(3.5, 0);
        tCtx.lineTo(7, 1.75);
        tCtx.lineTo(7, 5.25);
        tCtx.lineTo(3.5, 7);
        tCtx.lineTo(0, 5.25);
        tCtx.lineTo(0, 1.75);
        tCtx.closePath();
        tCtx.strokeStyle = 'rgba(0, 0, 0, 0.58)';
        tCtx.lineWidth = 0.65;
        tCtx.stroke();

        const imgNode = document.createElementNS(SVG_NS, 'image');
        imgNode.setAttribute('href', tileCv.toDataURL('image/png'));
        imgNode.setAttribute('x', '0');
        imgNode.setAttribute('y', '0');
        imgNode.setAttribute('width', '7');
        imgNode.setAttribute('height', '7');
        meshPat.innerHTML = '';
        meshPat.appendChild(imgNode);
      }
    }

    // =========================================================================
    // Phase 2：獨立 HTML GPU 角色槽位層、鏡頭震動層與五分割硬體滑移層（?rawfx=1 時完全跳過）
    // =========================================================================
    const useGpuHeroLayers = Boolean(PERF_FLAGS.gpuHeroAndCameraLayers);
    const useGpuFiveSplit = Boolean(PERF_FLAGS.gpuFiveSplitLayers);
    const is3DEnabled = () => Boolean(PERF_FLAGS.enable3DEffects);
    // 五分割各切片在 3320x2160 (viewBox -700 -540) 畫布中的各自垂直旋轉軸中心 X
    const SPLIT_SLICE_ORIGINS = ['885px 1080px', '1255px 1080px', '1640px 1080px', '2025px 1080px', '2415px 1080px'];

    let cameraRigWrap = null;
    let hudSvg = null;
    const gpuHeroSlots = {};
    let splitGpuRoot = null;
    const gpuSplitSlices = [];

    if (useGpuHeroLayers) {
      cameraRigWrap = document.createElement('div');
      cameraRigWrap.className = 'sentai-camera-rig-wrap';
      container.appendChild(cameraRigWrap);

      HERO_PAINTER_ORDER.forEach((id) => {
        const actor = svg.querySelector(`#hero-${id}`);
        if (!actor) return;
        const slotDiv = document.createElement('div');
        slotDiv.className = 'sentai-hero-gpu-slot';
        slotDiv.id = `gpu-slot-${id}`;

        const heroSvg = document.createElementNS(SVG_NS, 'svg');
        heroSvg.setAttribute('viewBox', '-250 -510 520 580');
        heroSvg.setAttribute('width', '520');
        heroSvg.setAttribute('height', '580');
        heroSvg.appendChild(actor);

        slotDiv.appendChild(heroSvg);
        cameraRigWrap.appendChild(slotDiv);
        gpuHeroSlots[id] = slotDiv;
      });

      // 隱藏原 SVG 內已清空的 #camera-rig 空殼，避免幾何邊界檢查掃到 [0,0] 空群組
      const emptyRig = svg.querySelector('#camera-rig');
      if (emptyRig) {
        emptyRig.style.visibility = 'hidden';
        emptyRig.style.opacity = '0';
      }

      // 將前景 HUD（變身徽章、Solo 名牌、五人姓名膠囊、Q&A 橫幅、閃光層）移至獨立頂層輕量 SVG，保持正確前後遮擋順序
      hudSvg = document.createElementNS(SVG_NS, 'svg');
      hudSvg.setAttribute('class', 'sentai-hud-svg');
      hudSvg.setAttribute('viewBox', '0 0 1920 1080');
      hudSvg.setAttribute('width', '1920');
      hudSvg.setAttribute('height', '1080');
      ['#intro-overlay', '#solo-overlay', '#finale-names', '#finale-subtitle-wrap', '#impact-flash'].forEach((sel) => {
        const node = svg.querySelector(sel);
        if (node) hudSvg.appendChild(node);
      });
      container.appendChild(hudSvg);
    }

    if (useGpuFiveSplit) {
      const origSplitGroup = svg.querySelector('#five-split-screen');
      if (origSplitGroup) {
        splitGpuRoot = document.createElement('div');
        splitGpuRoot.className = 'sentai-split-gpu-root';
        for (let i = 0; i < 5; i += 1) {
          const sliceG = origSplitGroup.querySelector(`#split-slice-${i}`);
          if (!sliceG) continue;
          const sliceWrap = document.createElement('div');
          sliceWrap.className = 'sentai-split-gpu-slice';
          sliceWrap.id = `gpu-split-slice-${i}`;

          const sliceSvg = document.createElementNS(SVG_NS, 'svg');
          sliceSvg.setAttribute('viewBox', '-700 -540 3320 2160');
          sliceSvg.setAttribute('width', '3320');
          sliceSvg.setAttribute('height', '2160');
          sliceSvg.appendChild(sliceG);

          sliceWrap.appendChild(sliceSvg);
          splitGpuRoot.appendChild(sliceWrap);
          gpuSplitSlices.push(sliceWrap);
        }
        origSplitGroup.setAttribute('display', 'none');
        container.appendChild(splitGpuRoot);
      }
    }

    // 3. 互動台詞氣泡層（掛在最頂層）
    const interactiveLayer = document.createElement('div');
    interactiveLayer.className = 'interactive-layer';
    const quoteBubble = document.createElement('div');
    quoteBubble.className = 'sentai-quote-bubble';
    interactiveLayer.appendChild(quoteBubble);
    container.appendChild(interactiveLayer);

    const q = (sel) => container.querySelector(sel);

    // 閒置烘焙全部 10 張大頭照高斯陰影（涵蓋獨立角色層與五分割獨立層）
    if (PERF_FLAGS.bakePhotoHeadShadows) {
      scheduleIdle(() => {
        const headImgs = Array.from(container.querySelectorAll('image[filter="url(#photoHeadShadow)"]'));
        const decodedCache = new Map();
        const bakedUrlCache = new Map();
        const PAD = 16;
        const BAKE_SCALE = 2;

        const loadDecoded = (href) => {
          if (!decodedCache.has(href)) {
            decodedCache.set(
              href,
              new Promise((resolve) => {
                const im = new Image();
                im.onload = () => resolve(im);
                im.onerror = () => resolve(null);
                im.src = href;
              }),
            );
          }
          return decodedCache.get(href);
        };

        headImgs.forEach((imgEl) => {
          const href = imgEl.getAttribute('href');
          if (!href) return;
          const origX = Number(imgEl.getAttribute('x') || 0);
          const origY = Number(imgEl.getAttribute('y') || 0);
          const origW = Number(imgEl.getAttribute('width') || 144);
          const origH = Number(imgEl.getAttribute('height') || 156);

          loadDecoded(href).then((im) => {
            if (!im || !im.naturalWidth || !im.naturalHeight) return;
            const cacheKey = `${href.length}:${href.slice(-32)}:${origW}x${origH}`;
            let bakedUrl = bakedUrlCache.get(cacheKey);
            if (!bakedUrl) {
              const outW = origW + PAD * 2;
              const outH = origH + PAD * 2;
              const cv = document.createElement('canvas');
              cv.width = Math.round(outW * BAKE_SCALE);
              cv.height = Math.round(outH * BAKE_SCALE);
              const c = cv.getContext('2d');
              const fit = Math.min(origW / im.naturalWidth, origH / im.naturalHeight);
              const dw = im.naturalWidth * fit;
              const dh = im.naturalHeight * fit;
              const dx = PAD + (origW - dw) / 2;
              const dy = PAD + (origH - dh) / 2;

              c.scale(BAKE_SCALE, BAKE_SCALE);
              c.shadowColor = 'rgba(15, 23, 42, 0.33)';
              c.shadowOffsetX = 0;
              c.shadowOffsetY = 4 * BAKE_SCALE;
              c.shadowBlur = 7 * BAKE_SCALE;
              c.drawImage(im, dx, dy, dw, dh);
              bakedUrl = cv.toDataURL('image/png');
              bakedUrlCache.set(cacheKey, bakedUrl);
            }

            imgEl.dataset.origX = String(origX);
            imgEl.dataset.origY = String(origY);
            imgEl.dataset.origW = String(origW);
            imgEl.dataset.origH = String(origH);
            imgEl.dataset.origFilter = 'url(#photoHeadShadow)';
            imgEl.setAttribute('x', String(origX - PAD));
            imgEl.setAttribute('y', String(origY - PAD));
            imgEl.setAttribute('width', String(origW + PAD * 2));
            imgEl.setAttribute('height', String(origH + PAD * 2));
            imgEl.setAttribute('href', bakedUrl);
            imgEl.removeAttribute('filter');
          });
        });
      }, 60);
    }

    // =========================================================================
    // 圍巾飄動引擎（Phase 2 改用純 transform 矩陣擺動且自動跳過隱藏角色，零 path d 字串解析）
    // =========================================================================
    const scarfEntries = HERO_PAINTER_ORDER.map((id) => {
      const actor = q(`#hero-${id}`);
      const back = actor?.querySelector('.sentai-scarf-back');
      const front = actor?.querySelector('.sentai-scarf-front');
      return {
        id,
        back,
        front,
        phBack: Number(back?.dataset.phase || 0),
        phFront: Number(front?.dataset.phase || 0),
      };
    });

    const heroVisibleState = {
      andy: false,
      julien: false,
      jenny: false,
      kt: false,
      prof: false,
    };

    function updateScarves(t, blastAge = -1) {
      if (useGpuHeroLayers) {
        // 爆破結束進入 Q&A 定格後（blastAge > 3.2s），平滑收斂至靜止微揚，讓 5 個角色圖層完全凍結為 0% CPU 靜態 GPU 貼圖
        const settle = blastAge > 2.2 ? Math.max(0, 1 - (blastAge - 2.2) / 1.2) : 1;
        if (settle <= 0.001) return;

        for (let i = 0; i < scarfEntries.length; i += 1) {
          const s = scarfEntries[i];
          if (!heroVisibleState[s.id]) continue;
          if (s.back) {
            const rotB = Math.sin(t * 7.2 + s.phBack) * 6.8 * settle;
            const skB = Math.cos(t * 8.8 + s.phBack) * 4.5 * settle;
            s.back.setAttribute('transform', `translate(8,-4) rotate(${rotB.toFixed(2)}) skewY(${skB.toFixed(2)}) translate(-8,4)`);
          }
          if (s.front) {
            const rotF = Math.cos(t * 7.8 + s.phFront) * 5.8 * settle;
            const skF = Math.sin(t * 9.4 + s.phFront) * 4.0 * settle;
            s.front.setAttribute('transform', `translate(6,2) rotate(${rotF.toFixed(2)}) skewY(${skF.toFixed(2)}) translate(-6,-2)`);
          }
        }
        return;
      }

      scarfEntries.forEach((s) => {
        if (s.back) {
          const w1 = Math.sin(t * 7.2 + s.phBack) * 13;
          const w2 = Math.cos(t * 8.8 + s.phBack) * 18;
          s.back.setAttribute(
            'd',
            `M8,-6 C58,${(-18 + w1).toFixed(1)} 114,${(2 - w1).toFixed(1)} 160,${(-20 + w2).toFixed(1)} C142,${(10 + w2 * 0.6).toFixed(1)} 94,${(18 - w1 * 0.5).toFixed(1)} 12,5 Z`,
          );
        }
        if (s.front) {
          const w1 = Math.cos(t * 7.8 + s.phFront) * 11;
          const w2 = Math.sin(t * 9.4 + s.phFront) * 16;
          s.front.setAttribute(
            'd',
            `M5,-2 C52,${(6 + w1).toFixed(1)} 102,${(26 - w1).toFixed(1)} 144,${(12 + w2).toFixed(1)} C126,${(36 + w2 * 0.6).toFixed(1)} 80,${(34 - w1 * 0.5).toFixed(1)} 8,10 Z`,
          );
        }
      });
    }

    // =========================================================================
    // 前頁分片預烘焙雙層 FBM 火山爆破引擎（消除 216ms 現場烘焙斷崖 ＋ 硬體 'lighter' 混合 ＋ FPS 守門員）
    // =========================================================================
    const SPRITE_SZ = 168;
    let pyroReady = false;
    const sootSprites = [null, null];
    const fireSprites = [null, null, null];
    const powderSprites = [null, null, null, null, null];
    let sparkSprite = null;
    let bgGlowSprite = null;
    let mortarGlowSprite = null;
    const emberSprites = {};

    const sootPuffs = [];
    const powderPuffs = [];
    const firePuffs = [];
    const coreFirePuffs = [];
    const additiveFirePuffs = [];
    const sparks = [];
    const embers = [];

    let plumeBakeQueue = [];
    let plumeBakeCursor = 0;
    let plumeFullyBaked = false;

    function bakeSparkAndGlowHelpers() {
      if (sparkSprite) return;

      const scv = document.createElement('canvas');
      scv.width = 72;
      scv.height = 18;
      const sctx = scv.getContext('2d');
      const sg = sctx.createLinearGradient(2, 9, 62, 9);
      sg.addColorStop(0, 'rgba(249, 115, 22, 0)');
      sg.addColorStop(0.55, '#F59E0B');
      sg.addColorStop(1, '#FFFFFF');
      sctx.strokeStyle = sg;
      sctx.lineCap = 'round';
      sctx.lineWidth = 4.4;
      sctx.beginPath();
      sctx.moveTo(4, 9);
      sctx.lineTo(62, 9);
      sctx.stroke();
      sctx.fillStyle = '#FFFBEB';
      sctx.beginPath();
      sctx.arc(62, 9, 3.6, 0, Math.PI * 2);
      sctx.fill();
      sparkSprite = scv;

      ['#FEF08A', '#FB923C'].forEach((col) => {
        const ecv = document.createElement('canvas');
        ecv.width = 16;
        ecv.height = 16;
        const ectx = ecv.getContext('2d');
        ectx.fillStyle = col;
        ectx.beginPath();
        ectx.arc(8, 8, 6, 0, Math.PI * 2);
        ectx.fill();
        emberSprites[col] = ecv;
      });

      const gcv = document.createElement('canvas');
      gcv.width = 512;
      gcv.height = 512;
      const gctx = gcv.getContext('2d');
      const bgGlow = gctx.createRadialGradient(256, 267, 8, 256, 256, 256);
      bgGlow.addColorStop(0, 'rgba(254, 240, 138, 0.95)');
      bgGlow.addColorStop(0.28, 'rgba(251, 146, 60, 0.52)');
      bgGlow.addColorStop(0.58, 'rgba(220, 38, 38, 0.18)');
      bgGlow.addColorStop(0.84, 'rgba(249, 115, 22, 0.05)');
      bgGlow.addColorStop(1, 'rgba(248, 247, 244, 0)');
      gctx.fillStyle = bgGlow;
      gctx.fillRect(0, 0, 512, 512);
      bgGlowSprite = gcv;

      const mcv = document.createElement('canvas');
      mcv.width = 256;
      mcv.height = 256;
      const mctx = mcv.getContext('2d');
      const mg = mctx.createRadialGradient(128, 128, 3, 128, 128, 128);
      mg.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
      mg.addColorStop(0.32, 'rgba(254, 240, 138, 0.72)');
      mg.addColorStop(0.68, 'rgba(249, 115, 22, 0.28)');
      mg.addColorStop(1, 'rgba(249, 115, 22, 0)');
      mctx.fillStyle = mg;
      mctx.beginPath();
      mctx.arc(128, 128, 128, 0, Math.PI * 2);
      mctx.fill();
      mortarGlowSprite = mcv;
    }

    const spriteBakeTasks = [
      () => {
        if (!sootSprites[0]) {
          sootSprites[0] = bakePyroSprite(SPRITE_SZ, 11, (_den, lit) => [24 + lit * 48, 20 + lit * 30, 22 + lit * 24, 238]);
        }
      },
      () => {
        if (!sootSprites[1]) {
          sootSprites[1] = bakePyroSprite(SPRITE_SZ, 29, (_den, lit) => [24 + lit * 48, 20 + lit * 30, 22 + lit * 24, 238]);
        }
      },
      ...[47, 83, 131].map((seed, idx) => () => {
        if (!fireSprites[idx]) {
          fireSprites[idx] = bakePyroSprite(SPRITE_SZ, seed, (den, lit) => {
            const heat = Math.min(1, den * 0.65 + lit * 0.55);
            if (heat > 0.78) return [255, 250, 220, 250];
            if (heat > 0.56) return [254, 215, 65, 242];
            if (heat > 0.34) return [249, 115, 22, 230];
            return [205, 32, 28, 210];
          });
        }
      }),
      ...MORTAR_PALETTES.map((m, idx) => () => {
        if (!powderSprites[idx]) {
          powderSprites[idx] = bakePyroSprite(SPRITE_SZ, 211 + idx * 37, (_den, lit) => {
            const t = Math.max(0, Math.min(1, lit * 1.1));
            const c1 = t > 0.55 ? m.rgbMid : m.rgbDark;
            const c2 = t > 0.55 ? m.rgbHi : m.rgbMid;
            const k = t > 0.55 ? (t - 0.55) / 0.45 : t / 0.55;
            return [c1[0] + (c2[0] - c1[0]) * k, c1[1] + (c2[1] - c1[1]) * k, c1[2] + (c2[2] - c1[2]) * k, 228];
          });
        }
      }),
      () => bakeSparkAndGlowHelpers(),
    ];

    function stampSinglePuff(ctx, p, age, t, alphaMul, baseScale) {
      const prog = Math.max(0, Math.min(1, (age - p.delay) / 0.36));
      if (prog <= 0) return;
      const ep = prog >= 1 ? 1 : 1 - Math.pow(1 - prog, 2.7);
      const wx = Math.sin(t * 2.1 + p.ph) * 10;
      const wy = Math.cos(t * 1.8 + p.ph) * 8;
      const x = p.ox + (p.tx - p.ox) * ep + wx;
      const y = p.oy + (p.ty - p.oy) * ep + wy;
      const sz = p.size * (0.35 + 0.65 * ep);
      const ang = p.rot + p.vr * t;
      const cos = Math.cos(ang) * baseScale;
      const sin = Math.sin(ang) * baseScale;
      const oxOff = bleed.bx * baseScale;
      const oyOff = bleed.by * baseScale;

      ctx.setTransform(cos, sin, -sin, cos, x * baseScale + oxOff, y * baseScale + oyOff);
      ctx.globalAlpha = Math.min(1, prog * 1.4) * alphaMul;
      ctx.drawImage(p.sprite, -sz / 2, -sz / 2, sz, sz);
    }

    function stampPuffList(ctx, list, age, t, compositeMode = 'source-over', alphaMul = 1, baseScale = fxScale, stride = 1) {
      ctx.save();
      ctx.globalCompositeOperation = compositeMode;
      for (let i = 0; i < list.length; i += stride) {
        stampSinglePuff(ctx, list[i], age, t, alphaMul, baseScale);
      }
      ctx.restore();
      ctx.setTransform(baseScale, 0, 0, baseScale, bleed.bx * baseScale, bleed.by * baseScale);
    }

    function prepareProgressivePlumeBake() {
      if (!useDualExplosion || !plumeBaseCtx) return;
      plumeFullyBaked = false;
      plumeBakeCursor = 0;
      plumeBakeQueue = [];

      const S = BASE_CANVAS_SCALE;
      // Slice 0：清空畫布＋背景大範圍暖橘放射光＋42 道爆破放射線
      plumeBakeQueue.push(() => {
        plumeBaseCtx.setTransform(S, 0, 0, S, bleed.bx * S, bleed.by * S);
        plumeBaseCtx.clearRect(-bleed.bx, -bleed.by, bleed.bw, bleed.bh);
        if (bgGlowSprite) {
          plumeBaseCtx.drawImage(bgGlowSprite, 960 - 1360, 626 - 1360, 2720, 2720);
        }
        plumeBaseCtx.save();
        for (let i = 0; i < 42; i += 1) {
          const a = -Math.PI * 1.12 + (i / 41) * Math.PI * 1.24;
          const rIn = 220;
          const rOut = 840 + ((i * 151) % 640);
          const halfA = i % 3 === 0 ? 0.012 : 0.006;
          plumeBaseCtx.fillStyle = i % 2 === 0 ? 'rgba(249, 115, 22, 0.22)' : 'rgba(24, 24, 27, 0.12)';
          plumeBaseCtx.beginPath();
          plumeBaseCtx.moveTo(960 + Math.cos(a - halfA) * rIn, 826 + Math.sin(a - halfA) * rIn);
          plumeBaseCtx.lineTo(960 + Math.cos(a) * rOut, 826 + Math.sin(a) * rOut);
          plumeBaseCtx.lineTo(960 + Math.cos(a + halfA) * rIn, 826 + Math.sin(a + halfA) * rIn);
          plumeBaseCtx.closePath();
          plumeBaseCtx.fill();
        }
        plumeBaseCtx.restore();
      });

      // 將 214 顆濃煙與火底拆成每片 26 顆的微切片（每片僅 ~3ms，前頁閒置時無感完成！）
      const allBaseLayers = [
        ...sootPuffs.map((p) => ({ p, alpha: 0.94, mode: 'source-over' })),
        ...powderPuffs.map((p) => ({ p, alpha: 0.92, mode: 'source-over' })),
        ...firePuffs.map((p) => ({ p, alpha: 0.95, mode: 'source-over' })),
      ];
      const CHUNK = 26;
      for (let start = 0; start < allBaseLayers.length; start += CHUNK) {
        const slice = allBaseLayers.slice(start, start + CHUNK);
        plumeBakeQueue.push(() => {
          plumeBaseCtx.save();
          plumeBaseCtx.globalCompositeOperation = 'source-over';
          for (let k = 0; k < slice.length; k += 1) {
            stampSinglePuff(plumeBaseCtx, slice[k].p, 1.35, 1.35, slice[k].alpha, S);
          }
          plumeBaseCtx.restore();
        });
      }

      // 最後一片：烘焙底層中心高光，讓靜態濃煙自帶厚實火光核心
      plumeBakeQueue.push(() => {
        plumeBaseCtx.save();
        plumeBaseCtx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < additiveFirePuffs.length; i += 2) {
          stampSinglePuff(plumeBaseCtx, additiveFirePuffs[i], 1.35, 1.35, 0.36, S);
        }
        plumeBaseCtx.restore();
        plumeBaseCtx.setTransform(S, 0, 0, S, bleed.bx * S, bleed.by * S);
        plumeFullyBaked = true;
      });
    }

    function ensurePlumeFullyBaked() {
      if (!useDualExplosion) return;
      ensurePyroSprites();
      if (plumeBakeQueue.length === 0) {
        prepareProgressivePlumeBake();
      }
      while (plumeBakeCursor < plumeBakeQueue.length) {
        plumeBakeQueue[plumeBakeCursor]();
        plumeBakeCursor += 1;
      }
      plumeFullyBaked = true;
    }

    function buildPyroDescriptors() {
      if (pyroReady) return;
      pyroReady = true;

      MORTAR_PALETTES.forEach((m, mIdx) => {
        const count = m.boss ? 22 : 16;
        for (let i = 0; i < count; i += 1) {
          const frac = i / count;
          const spread = Math.sin(i * 6.1 + mIdx * 2.3) * (0.18 + frac * (m.boss ? 0.45 : 0.32));
          const dist = 70 + frac * (m.boss ? 670 : 590);
          const size = (m.boss ? 220 : 175) + Math.sin(frac * Math.PI) * (m.boss ? 240 : 175) + (i % 3) * 32;
          const tx = m.ox + Math.cos(m.ang + spread) * dist;
          const ty = m.oy + Math.sin(m.ang + spread) * dist;

          sootPuffs.push({
            sprite: sootSprites[(i + mIdx) % 2],
            ox: m.ox,
            oy: m.oy,
            tx,
            ty: ty - 18,
            size: size * 1.18,
            delay: frac * 0.2,
            rot: i * 1.1 + mIdx,
            vr: (i % 2 === 0 ? 1 : -1) * 0.18,
            ph: i + mIdx,
          });
          powderPuffs.push({
            sprite: powderSprites[mIdx],
            ox: m.ox,
            oy: m.oy,
            tx,
            ty,
            size: size * 0.98,
            delay: frac * 0.21 + 0.02,
            rot: i * 0.9 - mIdx,
            vr: (i % 2 === 0 ? -1 : 1) * 0.22,
            ph: i * 1.4 + mIdx,
          });
        }
      });

      for (let i = 0; i < 42; i += 1) {
        const u = ((i * 23) % 42) / 41;
        const ang = -Math.PI * 0.92 + u * Math.PI * 0.84;
        const dist = 35 + Math.pow(((i * 13) % 42) / 42, 0.72) * 530;
        const size = 190 + (1 - dist / 600) * 235 + (i % 4) * 28;
        const puff = {
          sprite: fireSprites[i % 3],
          ox: 960 + ((i % 5) - 2) * 65,
          oy: 830,
          tx: 960 + Math.cos(ang) * dist * 1.22,
          ty: 820 + Math.sin(ang) * dist * 0.92,
          size,
          delay: (dist / 580) * 0.18,
          rot: i * 0.8,
          vr: (i % 2 === 0 ? 1 : -1) * 0.32,
          additive: dist < 350,
          ph: i * 1.7,
        };
        firePuffs.push(puff);
        if (puff.additive && i % 3 === 0) additiveFirePuffs.push(puff);
        if (i % 4 === 0) coreFirePuffs.push(puff);
      }

      const sparkTotal = useDualExplosion ? 168 : 240;
      for (let i = 0; i < sparkTotal; i += 1) {
        const m = MORTAR_PALETTES[i % 5];
        const a = m.ang + Math.sin(i * 12.9898) * 0.74;
        const spd = 540 + ((i * 83) % 960);
        sparks.push({
          ox: m.ox + ((i % 7) - 3) * 16,
          oy: m.oy - 26,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd - 160,
          r: 1.5 + (i % 4) * 0.95,
          c: i % 3 === 0 ? '#FFFFFF' : i % 2 === 0 ? '#FEF08A' : m.hex,
        });
      }

      const emberTotal = useDualExplosion ? 52 : 75;
      for (let i = 0; i < emberTotal; i += 1) {
        embers.push({
          x: 120 + ((i * 97) % 1680),
          y: -180 + ((i * 67) % 1460),
          vy: -55 - (i % 5) * 22,
          r: 2 + (i % 3) * 1.4,
          ph: i * 0.9,
          c: i % 2 === 0 ? '#FEF08A' : '#FB923C',
        });
      }

      prepareProgressivePlumeBake();
    }

    function ensurePyroSprites() {
      if (pyroReady) return;
      for (let i = 0; i < spriteBakeTasks.length; i += 1) {
        spriteBakeTasks[i]();
      }
      buildPyroDescriptors();
    }

    // 前頁背景閒置時自動將 11 個貼圖任務 ＋ 10 個底層火山濃煙切片全部預先算完！
    if (useDualExplosion) {
      let idleSpriteIdx = 0;
      const runIdlePipeline = () => {
        if (!pyroReady) {
          if (idleSpriteIdx < spriteBakeTasks.length) {
            spriteBakeTasks[idleSpriteIdx]();
            idleSpriteIdx += 1;
            scheduleIdle(runIdlePipeline, 18);
            return;
          }
          buildPyroDescriptors();
          scheduleIdle(runIdlePipeline, 18);
          return;
        }
        if (!plumeFullyBaked && plumeBakeCursor < plumeBakeQueue.length) {
          plumeBakeQueue[plumeBakeCursor]();
          plumeBakeCursor += 1;
          scheduleIdle(runIdlePipeline, 18);
        }
      };
      setTimeout(() => scheduleIdle(runIdlePipeline, 20), 280);

      // 視窗放大超過現有出血邊界時自動擴充並重繪靜態底圖
      if (typeof window !== 'undefined') {
        window.addEventListener('resize', () => {
          const next = computeViewportBleed(true);
          if (next.bx > bleed.bx + 8 || next.by > bleed.by + 8) {
            bleed = next;
            syncCanvasGeometry(true);
            if (pyroReady) {
              prepareProgressivePlumeBake();
              if (container.classList.contains('is-active')) {
                ensurePlumeFullyBaked();
              }
            }
          }
        });
      }
    }

    // ?rawfx=1 原始逐幀重繪路徑（保留 100% 原始對照能力）
    function drawVolcanicExplosionRaw(bg, age, t) {
      ensurePyroSprites();
      const expand = Math.min(1, age / 0.36);
      const easeOut = 1 - Math.pow(1 - expand, 3);
      const glowR = Math.max(80, 1360 * easeOut);

      const bgGlow = bg.createRadialGradient(960, 686, 40, 960, 626, glowR);
      bgGlow.addColorStop(0, 'rgba(254, 240, 138, 0.95)');
      bgGlow.addColorStop(0.28, 'rgba(251, 146, 60, 0.52)');
      bgGlow.addColorStop(0.58, 'rgba(220, 38, 38, 0.18)');
      bgGlow.addColorStop(0.84, 'rgba(249, 115, 22, 0.05)');
      bgGlow.addColorStop(1, 'rgba(248, 247, 244, 0)');
      bg.fillStyle = bgGlow;
      bg.fillRect(-bleed.bx, -bleed.by, bleed.bw, bleed.bh);

      bg.save();
      for (let i = 0; i < 42; i += 1) {
        const a = -Math.PI * 1.12 + (i / 41) * Math.PI * 1.24;
        const rIn = 220 * easeOut;
        const rOut = (840 + ((i * 151) % 640)) * easeOut;
        const halfA = i % 3 === 0 ? 0.012 : 0.006;
        bg.fillStyle = i % 2 === 0 ? 'rgba(249, 115, 22, 0.22)' : 'rgba(24, 24, 27, 0.12)';
        bg.beginPath();
        bg.moveTo(960 + Math.cos(a - halfA) * rIn, 826 + Math.sin(a - halfA) * rIn);
        bg.lineTo(960 + Math.cos(a) * rOut, 826 + Math.sin(a) * rOut);
        bg.lineTo(960 + Math.cos(a + halfA) * rIn, 826 + Math.sin(a + halfA) * rIn);
        bg.closePath();
        bg.fill();
      }
      bg.restore();

      stampPuffList(bg, sootPuffs, age, t, 'source-over', 0.94, fxScale, 1);
      stampPuffList(bg, powderPuffs, age, t, 'source-over', 0.92, fxScale, 1);
      stampPuffList(bg, firePuffs, age, t, 'source-over', 0.96, fxScale, 1);
      stampPuffList(bg, firePuffs.filter((p) => p.additive), age, t, 'screen', 0.82, fxScale, 1);

      bg.save();
      bg.globalCompositeOperation = 'screen';
      MORTAR_PALETTES.forEach((m) => {
        const rx = Math.max(20, (m.boss ? 290 : 195) * easeOut);
        const fg2 = bg.createRadialGradient(m.ox, m.oy - 25, 6, m.ox, m.oy - 25, rx);
        fg2.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
        fg2.addColorStop(0.32, 'rgba(254, 240, 138, 0.85)');
        fg2.addColorStop(0.68, 'rgba(249, 115, 22, 0.35)');
        fg2.addColorStop(1, 'rgba(249, 115, 22, 0)');
        bg.fillStyle = fg2;
        bg.beginPath();
        bg.arc(m.ox, m.oy - 25, rx, 0, Math.PI * 2);
        bg.fill();
      });
      bg.restore();

      if (age < 0.9) {
        const sr = 140 + age * 1720;
        bg.save();
        bg.globalCompositeOperation = 'screen';
        bg.strokeStyle = 'rgba(254, 243, 199, 0.92)';
        bg.globalAlpha = Math.max(0, 1 - age / 0.9);
        bg.lineWidth = Math.max(2, 22 * (1 - age / 0.9));
        bg.beginPath();
        bg.ellipse(960, 708, sr, sr * 0.46, 0, 0, Math.PI * 2);
        bg.stroke();
        bg.restore();
      }

      const sparkTime = Math.min(age, 2.5);
      if (sparkTime > 0) {
        const fade = age > 2.6 ? 0.78 : Math.max(0.55, 1 - age / 4.4);
        bg.save();
        bg.lineCap = 'round';
        sparks.forEach((sp, idx) => {
          const st = age > 2.4 ? 0.75 + ((idx * 0.11 + t * 0.55) % 1.55) : sparkTime;
          const sx = sp.ox + sp.vx * st;
          const sy = sp.oy + sp.vy * st + 0.5 * 690 * st * st;
          const prevT = Math.max(0, st - 0.055);
          const px = sp.ox + sp.vx * prevT;
          const py = sp.oy + sp.vy * prevT + 0.5 * 690 * prevT * prevT;
          if (sy > 1560 || sx < -660 || sx > 2580) return;

          const sg = bg.createLinearGradient(px, py, sx, sy);
          sg.addColorStop(0, 'rgba(249, 115, 22, 0)');
          sg.addColorStop(0.55, '#F59E0B');
          sg.addColorStop(1, '#FFFFFF');
          bg.strokeStyle = sg;
          bg.globalAlpha = fade;
          bg.lineWidth = Math.max(1.2, sp.r * 1.15);
          bg.beginPath();
          bg.moveTo(px, py);
          bg.lineTo(sx, sy);
          bg.stroke();

          bg.fillStyle = '#FFFBEB';
          bg.globalAlpha = fade;
          bg.beginPath();
          bg.arc(sx, sy, Math.max(1.3, sp.r * 0.85), 0, Math.PI * 2);
          bg.fill();
        });

        embers.forEach((em) => {
          const ey = (((em.y + em.vy * t) % 1460) + 1460) % 1460 - 220;
          const ex = em.x + Math.sin(t * 2.8 + em.ph) * 26;
          bg.fillStyle = em.c;
          bg.globalAlpha = 0.55 + 0.35 * Math.sin(t * 6 + em.ph);
          bg.beginPath();
          bg.arc(ex, ey, em.r, 0, Math.PI * 2);
          bg.fill();
        });
        bg.restore();
      }
    }

    // Phase 2 高速雙層爆破繪製：底層濃煙維持 visibility:visible + opacity:0 常駐 VRAM，10.73s 零貼圖上傳延遲！
    let plumeLayerVisible = false;
    let plumeLockedFull = false;
    if (plumeBaseCanvas) {
      plumeBaseCanvas.style.visibility = 'visible';
      plumeBaseCanvas.style.opacity = '0';
    }

    function hidePlumeBaseLayer() {
      if (plumeBaseCanvas) {
        plumeBaseCanvas.style.opacity = '0';
      }
      plumeLayerVisible = false;
      plumeLockedFull = false;
    }

    function clearExplosionCanvases() {
      hidePlumeBaseLayer();
      bgCtx.setTransform(1, 0, 0, 1, 0, 0);
      bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
      canvasWasDirty = false;
    }

    function drawVolcanicExplosionFast(bg, age, t) {
      ensurePlumeFullyBaked();
      const expand = Math.min(1, age / 0.36);
      const easeOut = 1 - Math.pow(1 - expand, 3);

      // 1. 底層 257 層預烘焙火山濃煙：僅透過 GPU Compositor transform/opacity 炸開，到位後完全鎖定不重繪！
      if (plumeBaseCanvas) {
        if (!plumeLayerVisible) {
          plumeBaseCanvas.style.visibility = 'visible';
          plumeLayerVisible = true;
        }
        if (age < 0.38) {
          const sc = 0.24 + 0.76 * easeOut;
          const op = Math.min(1, age / 0.14);
          plumeBaseCanvas.style.opacity = op.toFixed(3);
          plumeBaseCanvas.style.transform = `translate3d(0px, ${(1 - easeOut) * 34}px, 0px) scale(${sc.toFixed(4)})`;
          plumeLockedFull = false;
        } else if (!plumeLockedFull) {
          plumeBaseCanvas.style.opacity = '1';
          plumeBaseCanvas.style.transform = 'translate3d(0px, 0px, 0px) scale(1)';
          plumeLockedFull = true;
        }
      }

      // 2. 上層輕量動態核心火團與硬體 'lighter' 加法高光（零 'screen' Framebuffer Readback！）
      const puffStride = qualityTier > 0 ? 2 : 1;
      stampPuffList(bg, coreFirePuffs, age, t, 'source-over', 0.44, fxScale, puffStride);
      stampPuffList(bg, additiveFirePuffs, age, t, 'lighter', 0.42, fxScale, puffStride);

      bg.save();
      bg.globalCompositeOperation = 'lighter';
      const pulse = age >= 0.45 ? 0.92 + 0.08 * Math.sin(t * 7.5) : 1;
      bg.globalAlpha = 0.76;
      for (let i = 0; i < MORTAR_PALETTES.length; i += 1) {
        const m = MORTAR_PALETTES[i];
        const rx = Math.max(20, (m.boss ? 280 : 185) * easeOut * pulse);
        bg.drawImage(mortarGlowSprite, m.ox - rx, m.oy - 25 - rx, rx * 2, rx * 2);
      }
      bg.restore();

      if (age < 0.9) {
        const sr = 140 + age * 1720;
        bg.save();
        bg.globalCompositeOperation = 'lighter';
        bg.strokeStyle = 'rgba(254, 243, 199, 0.88)';
        bg.globalAlpha = Math.max(0, 1 - age / 0.9);
        bg.lineWidth = Math.max(2, 22 * (1 - age / 0.9));
        bg.beginPath();
        bg.ellipse(960, 708, sr, sr * 0.46, 0, 0, Math.PI * 2);
        bg.stroke();
        bg.restore();
      }

      // 3. 零 GC 預烘焙發光火星與飄浮餘燼
      const sparkTime = Math.min(age, 2.5);
      if (sparkTime > 0 && sparkSprite) {
        const fade = age > 2.6 ? 0.78 : Math.max(0.55, 1 - age / 4.4);
        const sparkStride = qualityTier > 0 ? 2 : 1;
        const oxOff = bleed.bx * fxScale;
        const oyOff = bleed.by * fxScale;

        bg.save();
        bg.globalAlpha = fade;
        for (let idx = 0; idx < sparks.length; idx += sparkStride) {
          const sp = sparks[idx];
          const st = age > 2.4 ? 0.75 + ((idx * 0.11 + t * 0.55) % 1.55) : sparkTime;
          const sx = sp.ox + sp.vx * st;
          const sy = sp.oy + sp.vy * st + 0.5 * 690 * st * st;
          if (sy > 1560 || sx < -660 || sx > 2580) continue;
          const prevT = Math.max(0, st - 0.055);
          const px = sp.ox + sp.vx * prevT;
          const py = sp.oy + sp.vy * prevT + 0.5 * 690 * prevT * prevT;
          const dx = sx - px;
          const dy = sy - py;
          const segLen = Math.hypot(dx, dy);
          if (segLen < 0.5) continue;

          const inv = fxScale / segLen;
          const cos = dx * inv;
          const sin = dy * inv;
          const thickness = Math.max(4.5, sp.r * 4.4);
          bg.setTransform(cos, sin, -sin, cos, px * fxScale + oxOff, py * fxScale + oyOff);
          bg.drawImage(sparkSprite, -2, -thickness * 0.5, segLen * 1.14 + 4, thickness);
        }

        bg.setTransform(fxScale, 0, 0, fxScale, oxOff, oyOff);
        for (let i = 0; i < embers.length; i += sparkStride) {
          const em = embers[i];
          const ey = (((em.y + em.vy * t) % 1460) + 1460) % 1460 - 220;
          const ex = em.x + Math.sin(t * 2.8 + em.ph) * 26;
          const eSprite = emberSprites[em.c];
          bg.globalAlpha = 0.55 + 0.35 * Math.sin(t * 6 + em.ph);
          const d = em.r * 2.3;
          bg.drawImage(eSprite, ex - d * 0.5, ey - d * 0.5, d, d);
        }
        bg.restore();
      }
    }

    const vfx = { mode: 'intro', color: '#E53935', t: 0, blastAge: -1 };
    let tickerActive = false;
    let lastTs = performance.now();
    let slowFrameStreak = 0;
    let canvasWasDirty = true;

    function downgradePyroTierIfNeeded(rawDtMs) {
      if (!useDualExplosion || qualityTier > 0 || vfx.mode !== 'finale') return;
      if (rawDtMs > 20.5 && rawDtMs < 180) {
        slowFrameStreak += 1;
        if (slowFrameStreak >= 6) {
          qualityTier = 1;
          fxScale = 0.52;
          syncCanvasGeometry(false);
        }
      } else if (rawDtMs <= 18) {
        slowFrameStreak = Math.max(0, slowFrameStreak - 1);
      }
    }

    function renderFrame(dt) {
      if (tl) {
        syncVfxWithTimeline(tl.time());
      }
      vfx.t += dt;
      if (vfx.mode === 'finale' && vfx.blastAge >= 0) {
        vfx.blastAge += dt;
      }

      updateScarves(vfx.t, vfx.blastAge);

      if (vfx.mode === 'solo') {
        hidePlumeBaseLayer();
        bgCtx.setTransform(fxScale, 0, 0, fxScale, bleed.bx * fxScale, bleed.by * fxScale);
        bgCtx.clearRect(-bleed.bx, -bleed.by, bleed.bw, bleed.bh);
        canvasWasDirty = true;

        bgCtx.save();
        bgCtx.strokeStyle = vfx.color;
        bgCtx.globalAlpha = 0.22;
        bgCtx.beginPath();
        for (let i = 0; i < 36; i += 1) {
          if (i % 3 !== 0) continue;
          const a = ((i * 10 + 4) * Math.PI) / 180;
          bgCtx.moveTo(960 + Math.cos(a) * 250, 540 + Math.sin(a) * 250);
          bgCtx.lineTo(960 + Math.cos(a) * 1880, 540 + Math.sin(a) * 1880);
        }
        bgCtx.lineWidth = 3.5;
        bgCtx.stroke();
        bgCtx.beginPath();
        for (let i = 0; i < 36; i += 1) {
          if (i % 3 === 0) continue;
          const a = ((i * 10 + 4) * Math.PI) / 180;
          bgCtx.moveTo(960 + Math.cos(a) * 250, 540 + Math.sin(a) * 250);
          bgCtx.lineTo(960 + Math.cos(a) * 1880, 540 + Math.sin(a) * 1880);
        }
        bgCtx.lineWidth = 1.6;
        bgCtx.stroke();
        bgCtx.restore();
      } else if (vfx.mode === 'finale' && vfx.blastAge >= 0) {
        bgCtx.setTransform(fxScale, 0, 0, fxScale, bleed.bx * fxScale, bleed.by * fxScale);
        bgCtx.clearRect(-bleed.bx, -bleed.by, bleed.bw, bleed.bh);
        canvasWasDirty = true;
        if (useDualExplosion) {
          drawVolcanicExplosionFast(bgCtx, vfx.blastAge, vfx.t);
        } else {
          drawVolcanicExplosionRaw(bgCtx, vfx.blastAge, vfx.t);
        }
      } else {
        hidePlumeBaseLayer();
        if (canvasWasDirty) {
          bgCtx.setTransform(fxScale, 0, 0, fxScale, bleed.bx * fxScale, bleed.by * fxScale);
          bgCtx.clearRect(-bleed.bx, -bleed.by, bleed.bw, bleed.bh);
          canvasWasDirty = false;
        }
      }
    }

    function onGsapTick() {
      const now = performance.now();
      const rawDtMs = now - lastTs;
      const dt = Math.min(0.05, Math.max(0.001, rawDtMs / 1000));
      lastTs = now;
      downgradePyroTierIfNeeded(rawDtMs);
      renderFrame(dt);
    }

    function startRenderLoop() {
      if (tickerActive) return;
      ensurePyroSprites();
      tickerActive = true;
      lastTs = performance.now();
      gsap.ticker.add(onGsapTick);
    }

    function stopRenderLoop() {
      if (tickerActive) {
        gsap.ticker.remove(onGsapTick);
        tickerActive = false;
      }
    }

    updateScarves(0, -1);

    // =========================================================================
    // 正向運動學（FK）骨架綁定與空中落地關節控制器
    // =========================================================================
    const slots = {};
    const scales = {};
    const rigParts = {};
    RANGERS.forEach((r) => {
      const actor = q(`#hero-${r.id}`);
      if (useGpuHeroLayers && gpuHeroSlots[r.id]) {
        slots[r.id] = gpuHeroSlots[r.id];
        scales[r.id] = gpuHeroSlots[r.id];
      } else {
        slots[r.id] = q(`#slot-${r.id}`);
        scales[r.id] = q(`#scale-${r.id}`);
      }
      rigParts[r.id] = {
        hipBase: Number(actor.dataset.hipBase),
        shadow: actor.querySelector('.ground-shadow'),
        hips: actor.querySelector('.bone-hips'),
        torso: actor.querySelector('.bone-torso'),
        head: actor.querySelector('.bone-head'),
        thighL: actor.querySelector('.bone-thigh-l'),
        shinL: actor.querySelector('.bone-shin-l'),
        footL: actor.querySelector('.bone-foot-l'),
        thighR: actor.querySelector('.bone-thigh-r'),
        shinR: actor.querySelector('.bone-shin-r'),
        footR: actor.querySelector('.bone-foot-r'),
        uarmL: actor.querySelector('.bone-uarm-l'),
        farmL: actor.querySelector('.bone-farm-l'),
        padL: actor.querySelector('.bone-pad-l'),
        uarmR: actor.querySelector('.bone-uarm-r'),
        farmR: actor.querySelector('.bone-farm-r'),
        padR: actor.querySelector('.bone-pad-r'),
      };
    });

    function setPoseInstant(id, p) {
      const pt = rigParts[id];
      gsap.set(pt.hips, { x: 0, y: pt.hipBase + (p.hipDrop || 0) });
      gsap.set(pt.torso, { rotation: p.torso || 0, svgOrigin: '0 0' });
      gsap.set(pt.head, { rotation: p.head || 0, svgOrigin: '0 0' });
      gsap.set(pt.thighL, { rotation: p.thighL, svgOrigin: '0 0' });
      gsap.set(pt.shinL, { rotation: p.kneeL, svgOrigin: '0 0' });
      gsap.set(pt.footL, { rotation: p.ankleL || 0, svgOrigin: '0 0' });
      gsap.set(pt.thighR, { rotation: p.thighR, svgOrigin: '0 0' });
      gsap.set(pt.shinR, { rotation: p.kneeR, svgOrigin: '0 0' });
      gsap.set(pt.footR, { rotation: p.ankleR || 0, svgOrigin: '0 0' });
      gsap.set(pt.uarmL, { rotation: p.uarmL, svgOrigin: '0 0' });
      gsap.set(pt.farmL, { rotation: p.farmL, svgOrigin: '0 0' });
      gsap.set(pt.padL, { rotation: Math.max(-20, Math.min(26, (p.uarmL - 25) * 0.24)), svgOrigin: '0 0' });
      gsap.set(pt.uarmR, { rotation: p.uarmR, svgOrigin: '0 0' });
      gsap.set(pt.farmR, { rotation: p.farmR, svgOrigin: '0 0' });
      gsap.set(pt.padR, { rotation: Math.max(-26, Math.min(20, (p.uarmR + 25) * 0.24)), svgOrigin: '0 0' });
    }

    const cameraTarget = useGpuHeroLayers && cameraRigWrap ? cameraRigWrap : q('#camera-rig');
    const soloCutinChrome = q('#solo-cutin-chrome');
    const cutinBand = q('#cutin-band');
    const aerialFxLayer = q('#aerial-fx-layer');
    const aerialTrail = q('#aerial-trail');
    const landingRing = q('#landing-ring');
    const introOverlay = q('#intro-overlay');
    const henshinCrest = q('#henshin-crest');
    const henshinRing = q('#henshin-ring');
    const soloOverlay = q('#solo-overlay');
    const soloRoleText = q('#solo-role-text');
    const soloNameText = q('#solo-name-text');
    const soloNameCard = q('#solo-name-card');
    const fiveSplitTarget = useGpuFiveSplit && splitGpuRoot ? splitGpuRoot : q('#five-split-screen');
    const finaleNames = q('#finale-names');
    const finaleSubtitle = q('#finale-subtitle');
    const impactFlash = q('#impact-flash');
    const allSlotEls = Object.values(slots);

    function setHeroVisibilityMap(visibleIds) {
      HERO_PAINTER_ORDER.forEach((hid) => {
        heroVisibleState[hid] = visibleIds.includes(hid);
      });
    }

    function scheduleHumanAerialLanding(timeline, rCfg, destX, destY, destScale, fromX, fromY, fromRot, tStart, showTrail = false) {
      const id = rCfg.id;
      const pt = rigParts[id];
      const fp = rCfg.pose;

      const airPose = {
        hipDrop: -12,
        torso: fromRot * 0.35,
        head: -fromRot * 0.25,
        thighL: 40,
        kneeL: -64,
        ankleL: 20,
        thighR: -34,
        kneeR: 58,
        ankleR: -20,
        uarmL: 62,
        farmL: 56,
        uarmR: -62,
        farmR: -56,
      };
      const crouchPose = {
        hipDrop: rCfg.isFemale ? 22 : 24,
        torso: 6,
        head: 5,
        thighL: 38,
        kneeL: -56,
        ankleL: 18,
        thighR: -38,
        kneeR: 56,
        ankleR: -18,
        uarmL: 30,
        farmL: -104,
        uarmR: -30,
        farmR: 104,
      };

      const flyDur = 0.34;
      timeline.call(() => {
        heroVisibleState[id] = true;
      }, null, tStart);

      if (useGpuHeroLayers && is3DEnabled()) {
        const entryRotY = fromRot < 0 ? 48 : fromRot > 0 ? -48 : 0;
        const entryRotX = fromRot === 0 ? 30 : 18;
        timeline.fromTo(
          slots[id],
          {
            x: fromX,
            z: -620,
            rotation: fromRot,
            rotationY: entryRotY,
            rotationX: entryRotX,
            transformPerspective: 1100,
            autoAlpha: 0,
          },
          {
            x: destX,
            z: 0,
            rotation: 0,
            rotationY: 0,
            rotationX: 0,
            autoAlpha: 1,
            duration: flyDur,
            ease: 'power2.out',
            immediateRender: false,
          },
          tStart,
        );
        // 落地擺 Pose 時追加肉眼清晰可辨的 3D 前衝傾角張力並彈性回正
        const poseTwistY = fromRot < 0 ? -14 : fromRot > 0 ? 14 : 0;
        timeline
          .to(
            slots[id],
            { rotationX: -11, rotationY: poseTwistY, z: 68, duration: 0.16, ease: 'power2.out' },
            tStart + flyDur,
          )
          .to(
            slots[id],
            { rotationX: 0, rotationY: 0, z: 0, duration: 0.34, ease: 'back.out(1.5)' },
            tStart + flyDur + 0.16,
          );
      } else {
        timeline.fromTo(
          slots[id],
          { x: fromX, rotation: fromRot, autoAlpha: 0 },
          { x: destX, rotation: 0, autoAlpha: 1, duration: flyDur, ease: 'power1.out', immediateRender: false },
          tStart,
        );
      }
      timeline.fromTo(
        slots[id],
        { y: fromY },
        { y: destY, duration: flyDur, ease: 'power2.in', immediateRender: false },
        tStart,
      );
      if (useGpuHeroLayers) {
        timeline.fromTo(
          scales[id],
          { scale: destScale * 0.84 },
          { scale: destScale, duration: flyDur, ease: 'power1.out', immediateRender: false },
          tStart,
        );
      } else {
        timeline.fromTo(
          scales[id],
          { scale: destScale * 0.84, svgOrigin: '0 0' },
          { scale: destScale, svgOrigin: '0 0', duration: flyDur, ease: 'power1.out', immediateRender: false },
          tStart,
        );
      }

      const shRx = Number(pt.shadow.dataset.rx || 80);
      timeline.fromTo(
        pt.shadow,
        { attr: { rx: 18, ry: 3 }, opacity: 0 },
        { attr: { rx: shRx, ry: 14 }, opacity: 1, duration: flyDur, ease: 'power2.in', immediateRender: false },
        tStart,
      );

      if (showTrail) {
        const ctrlX = (fromX + destX) * 0.5;
        const ctrlY = Math.min(fromY, destY) - 120;
        const dPath = `M${fromX},${fromY - 120} Q${ctrlX},${ctrlY} ${destX},${destY - 120}`;
        timeline
          .set(aerialTrail, { attr: { d: dPath, stroke: rCfg.suitMain } }, tStart)
          .fromTo(
            aerialTrail,
            { opacity: 0.55 },
            { opacity: 0, duration: 0.44, ease: 'power2.out', immediateRender: false },
            tStart + 0.05,
          );
      }

      timeline
        .set(pt.hips, { y: pt.hipBase + airPose.hipDrop }, tStart)
        .set(pt.torso, { rotation: airPose.torso, svgOrigin: '0 0' }, tStart)
        .set(pt.head, { rotation: airPose.head, svgOrigin: '0 0' }, tStart)
        .set(pt.thighL, { rotation: airPose.thighL, svgOrigin: '0 0' }, tStart)
        .set(pt.shinL, { rotation: airPose.kneeL, svgOrigin: '0 0' }, tStart)
        .set(pt.footL, { rotation: airPose.ankleL, svgOrigin: '0 0' }, tStart)
        .set(pt.thighR, { rotation: airPose.thighR, svgOrigin: '0 0' }, tStart)
        .set(pt.shinR, { rotation: airPose.kneeR, svgOrigin: '0 0' }, tStart)
        .set(pt.footR, { rotation: airPose.ankleR, svgOrigin: '0 0' }, tStart)
        .set(pt.uarmL, { rotation: airPose.uarmL, svgOrigin: '0 0' }, tStart)
        .set(pt.farmL, { rotation: airPose.farmL, svgOrigin: '0 0' }, tStart)
        .set(pt.uarmR, { rotation: airPose.uarmR, svgOrigin: '0 0' }, tStart)
        .set(pt.farmR, { rotation: airPose.farmR, svgOrigin: '0 0' }, tStart)
        .set(pt.padL, { rotation: 10, svgOrigin: '0 0' }, tStart)
        .set(pt.padR, { rotation: -10, svgOrigin: '0 0' }, tStart);

      const tLand = tStart + flyDur - 0.02;
      timeline
        .to(pt.hips, { y: pt.hipBase + crouchPose.hipDrop, duration: 0.12, ease: 'power2.out' }, tLand)
        .to(pt.torso, { rotation: crouchPose.torso, duration: 0.12 }, tLand)
        .to(pt.head, { rotation: crouchPose.head, duration: 0.12 }, tLand)
        .to(pt.thighL, { rotation: crouchPose.thighL, duration: 0.12 }, tLand)
        .to(pt.shinL, { rotation: crouchPose.kneeL, duration: 0.12 }, tLand)
        .to(pt.footL, { rotation: crouchPose.ankleL, duration: 0.12 }, tLand)
        .to(pt.thighR, { rotation: crouchPose.thighR, duration: 0.12 }, tLand)
        .to(pt.shinR, { rotation: crouchPose.kneeR, duration: 0.12 }, tLand)
        .to(pt.footR, { rotation: crouchPose.ankleR, duration: 0.12 }, tLand)
        .to(pt.uarmL, { rotation: crouchPose.uarmL, duration: 0.12 }, tLand)
        .to(pt.farmL, { rotation: crouchPose.farmL, duration: 0.12 }, tLand)
        .to(pt.uarmR, { rotation: crouchPose.uarmR, duration: 0.12 }, tLand)
        .to(pt.farmR, { rotation: crouchPose.farmR, duration: 0.12 }, tLand);

      const tDrive = tLand + 0.12;
      const padLTarget = Math.max(-20, Math.min(26, (fp.uarmL - 25) * 0.24));
      const padRTarget = Math.max(-26, Math.min(20, (fp.uarmR + 25) * 0.24));

      timeline
        .to(pt.hips, { y: pt.hipBase + fp.hipDrop, duration: 0.25, ease: 'back.out(1.6)' }, tDrive)
        .to(pt.torso, { rotation: fp.torso, duration: 0.25, ease: 'back.out(1.5)' }, tDrive)
        .to(pt.head, { rotation: fp.head, duration: 0.25, ease: 'back.out(1.5)' }, tDrive + 0.03)
        .to(pt.thighL, { rotation: fp.thighL, duration: 0.24, ease: 'back.out(1.5)' }, tDrive)
        .to(pt.shinL, { rotation: fp.kneeL, duration: 0.24, ease: 'back.out(1.5)' }, tDrive)
        .to(pt.footL, { rotation: fp.ankleL || 0, duration: 0.24, ease: 'back.out(1.5)' }, tDrive)
        .to(pt.thighR, { rotation: fp.thighR, duration: 0.24, ease: 'back.out(1.5)' }, tDrive)
        .to(pt.shinR, { rotation: fp.kneeR, duration: 0.24, ease: 'back.out(1.5)' }, tDrive)
        .to(pt.footR, { rotation: fp.ankleR || 0, duration: 0.24, ease: 'back.out(1.5)' }, tDrive)
        .to(pt.uarmL, { rotation: fp.uarmL, duration: 0.27, ease: 'back.out(1.75)' }, tDrive + 0.02)
        .to(pt.uarmR, { rotation: fp.uarmR, duration: 0.27, ease: 'back.out(1.75)' }, tDrive + 0.02)
        .to(pt.padL, { rotation: padLTarget, duration: 0.28, ease: 'back.out(1.8)' }, tDrive + 0.04)
        .to(pt.padR, { rotation: padRTarget, duration: 0.28, ease: 'back.out(1.8)' }, tDrive + 0.04)
        .to(pt.farmL, { rotation: fp.farmL, duration: 0.27, ease: 'back.out(1.85)' }, tDrive + 0.08)
        .to(pt.farmR, { rotation: fp.farmR, duration: 0.27, ease: 'back.out(1.85)' }, tDrive + 0.08);
    }

    // =========================================================================
    // 單一主時間軸（0.0s 直接展開變身徽章 → 五人空中名乘 → 集結 → 五分割 → 火山爆破定格）
    // =========================================================================
    gsap.set(
      [
        ...allSlotEls,
        soloCutinChrome,
        aerialFxLayer,
        soloOverlay,
        fiveSplitTarget,
        finaleNames,
        finaleSubtitle,
        impactFlash,
      ],
      { autoAlpha: 0 },
    );
    gsap.set(introOverlay, { autoAlpha: 1 });
    gsap.set(henshinCrest, { autoAlpha: 0, scale: 0.45, svgOrigin: '0 0' });
    RANGERS.forEach((r) => setPoseInstant(r.id, r.pose));
    // 預熱五分割 GPU 圖層至 VRAM（維持 opacity: 0 但 visibility: visible，消除 9.87s 首幀上傳頓挫）
    function applySplitWarmupPose() {
      if (!useGpuFiveSplit || !splitGpuRoot) return;
      const use3D = is3DEnabled();
      gsap.set(splitGpuRoot, { opacity: 0, visibility: 'visible' });
      gpuSplitSlices.forEach((sl, idx) => {
        if (use3D) {
          gsap.set(sl, {
            transformOrigin: SPLIT_SLICE_ORIGINS[idx] || '50% 50%',
            y: idx % 2 === 0 ? -620 : 620,
            z: -360,
            rotationY: idx % 2 === 0 ? -68 : 68,
            rotationX: idx % 2 === 0 ? 16 : -16,
            opacity: 0,
          });
        } else {
          gsap.set(sl, {
            transformOrigin: '50% 50%',
            y: idx % 2 === 0 ? -2160 : 2160,
            z: 0,
            rotationY: 0,
            rotationX: 0,
            opacity: 0,
          });
        }
      });
    }
    applySplitWarmupPose();

    let tl = null;
    function isLiveTweening() {
      return Boolean(tl && container.classList.contains('is-active') && gsap.isTweening(tl));
    }

    function shock(n = 14) {
      if (!isLiveTweening()) return;
      if (useGpuHeroLayers && is3DEnabled()) {
        gsap.fromTo(
          cameraTarget,
          { x: -n, y: n * 0.65, rotationY: -n * 0.085, transformPerspective: 1800 },
          { x: 0, y: 0, rotationY: 0, duration: 0.38, ease: 'elastic.out(1.4,0.25)', overwrite: 'auto' },
        );
      } else {
        gsap.fromTo(
          cameraTarget,
          { x: -n, y: n * 0.65 },
          { x: 0, y: 0, duration: 0.36, ease: 'elastic.out(1.4,0.25)', overwrite: 'auto' },
        );
      }
    }

    function syncVfxWithTimeline(curTime) {
      if (curTime < 1.0) {
        const wasNonIntro = vfx.mode !== 'intro' || vfx.blastAge >= 0;
        vfx.mode = 'intro';
        vfx.blastAge = -1;
        if (wasNonIntro || plumeLayerVisible || plumeLockedFull || canvasWasDirty) {
          setHeroVisibilityMap([]);
          clearExplosionCanvases();
        }
      } else if (curTime < 8.4) {
        const wasFinale = vfx.mode === 'finale' || vfx.blastAge >= 0;
        const soloIdx = Math.min(
          SOLO_ORDER.length - 1,
          Math.max(0, Math.floor((curTime - 1.0) / 1.46)),
        );
        const soloRanger = RANGERS.find((x) => x.id === SOLO_ORDER[soloIdx]);
        vfx.mode = 'solo';
        if (soloRanger) vfx.color = soloRanger.suitMain;
        vfx.blastAge = -1;
        if (wasFinale || plumeLayerVisible || plumeLockedFull) {
          hidePlumeBaseLayer();
        }
      } else if (curTime < 10.73) {
        const wasNonAssemble = vfx.mode !== 'assemble' || vfx.blastAge >= 0;
        vfx.mode = 'assemble';
        vfx.blastAge = -1;
        if (wasNonAssemble || plumeLayerVisible || plumeLockedFull || canvasWasDirty) {
          clearExplosionCanvases();
        }
      } else if (vfx.mode !== 'finale' || vfx.blastAge < 0) {
        vfx.mode = 'finale';
        vfx.blastAge = Math.max(0.01, curTime - 10.73);
        plumeLockedFull = false;
        setHeroVisibilityMap(HERO_PAINTER_ORDER);
      }
    }

    tl = gsap.timeline({
      paused: true,
      onUpdate: () => {
        syncVfxWithTimeline(tl.time());
        if (container.classList.contains('is-active') || container.classList.contains('is-transitioning')) {
          startRenderLoop();
        }
      },
    });

    function populateSentaiTimeline() {
      const use3D = is3DEnabled();
      tl.clear();
      tl.addLabel('step-0', 0);

      // 0.00s - 0.98s：直接進正中央變身徽章「行銷 5.0 戰隊・變身！！」
      tl.call(
      () => {
        vfx.mode = 'intro';
        vfx.blastAge = -1;
        setHeroVisibilityMap([]);
        clearExplosionCanvases();
      },
      null,
      0,
    );
    tl.fromTo(
      henshinCrest,
      { autoAlpha: 0, scale: 0.45, svgOrigin: '0 0' },
      { autoAlpha: 1, scale: 1, duration: 0.34, ease: 'back.out(1.6)', svgOrigin: '0 0', immediateRender: false },
      0.04,
    ).fromTo(
      henshinRing,
      { rotation: 0, svgOrigin: '0 0' },
      { rotation: 220, duration: 0.94, svgOrigin: '0 0', immediateRender: false },
      0.04,
    );

    // 1.00s - 8.30s：五人多角度空中空降 Solo Roll-Calls
    SOLO_ORDER.forEach((id, idx) => {
      const r = RANGERS.find((x) => x.id === id);
      const t0 = 1.0 + idx * 1.46;
      const others = Object.entries(slots)
        .filter(([k]) => k !== r.id)
        .map(([, el]) => el);

      tl.call(
        () => {
          vfx.mode = 'solo';
          vfx.color = r.suitMain;
          vfx.blastAge = -1;
          setHeroVisibilityMap([r.id]);
          cutinBand.setAttribute('fill', r.suitMain);
          soloRoleText.textContent = r.role;
          soloNameText.textContent = r.name;
        },
        null,
        t0,
      );

      tl.set([...others, introOverlay], { autoAlpha: 0 }, t0).set(
        [soloCutinChrome, aerialFxLayer, soloOverlay],
        { autoAlpha: 1 },
        t0,
      );

      scheduleHumanAerialLanding(tl, r, 960, 828, 1.18, r.soloEntry.fx, r.soloEntry.fy, r.soloEntry.rot, t0, true);

      tl.call(() => shock(r.isLeader ? 18 : 10), null, t0 + 0.32);
      tl.fromTo(
        landingRing,
        { attr: { cx: 960, cy: 828, rx: 35, ry: 8 }, opacity: 0.75 },
        { attr: { rx: 240, ry: 38 }, opacity: 0, duration: 0.42, ease: 'power2.out', immediateRender: false },
        t0 + 0.32,
      );
      tl.fromTo(
        soloNameCard,
        { y: 976, opacity: 0 },
        { y: 926, opacity: 1, duration: 0.25, ease: 'back.out(1.5)', immediateRender: false },
        t0 + 0.26,
      );
    });

    // 8.40s - 9.80s：五人緊湊金字塔 V 字隊形空中集結
    tl.call(
      () => {
        vfx.mode = 'assemble';
        vfx.blastAge = -1;
        setHeroVisibilityMap([]);
      },
      null,
      8.4,
    );
    tl.set([...allSlotEls, soloCutinChrome, soloOverlay], { autoAlpha: 0 }, 8.4).set(aerialTrail, { opacity: 0 }, 8.4);

    SOLO_ORDER.forEach((id, idx) => {
      const r = RANGERS.find((x) => x.id === id);
      const f = FORMATION[id];
      const tAt = 8.43 + idx * 0.13;
      scheduleHumanAerialLanding(tl, r, f.x, f.y, f.scale, r.teamEntry.fx, r.teamEntry.fy, r.teamEntry.rot, tAt, false);
      if (id === 'prof') {
        tl.call(() => shock(16), null, tAt + 0.32);
        tl.fromTo(
          landingRing,
          { attr: { cx: 960, cy: 922, rx: 50, ry: 12 }, opacity: 0.85 },
          { attr: { rx: 360, ry: 52 }, opacity: 0, duration: 0.48, ease: 'power2.out', immediateRender: false },
          tAt + 0.32,
        );
      }
    });

    // 9.87s - 10.70s：五分割斜切特寫高潮（5 片獨立 GPU 合成層沿各自面板中心軸 3D 透視百葉翻入）
    tl.set(aerialFxLayer, { autoAlpha: 0 }, 9.87).set(
      fiveSplitTarget,
      useGpuFiveSplit ? { opacity: 1 } : { autoAlpha: 1 },
      9.87,
    );
    [0, 1, 2, 3, 4].forEach((i) => {
      const slice = useGpuFiveSplit && gpuSplitSlices[i] ? gpuSplitSlices[i] : q(`#split-slice-${i}`);
      if (useGpuFiveSplit && use3D) {
        tl.fromTo(
          slice,
          {
            y: i % 2 === 0 ? -620 : 620,
            z: -360,
            rotationY: i % 2 === 0 ? -68 : 68,
            rotationX: i % 2 === 0 ? 16 : -16,
            opacity: 0,
          },
          {
            y: 0,
            z: 0,
            rotationY: 0,
            rotationX: 0,
            opacity: 1,
            duration: 0.42,
            ease: 'back.out(1.15)',
            immediateRender: false,
          },
          9.87 + i * 0.075,
        );
      } else {
        tl.fromTo(
          slice,
          { y: i % 2 === 0 ? -2160 : 2160, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.22, ease: 'power4.out', immediateRender: false },
          9.87 + i * 0.07,
        );
      }
    });

    // 10.73s：雙層 FBM 火山火藥大爆破（0ms 預烘焙秒開，遠／中／近三層 2.5D 景深推進，純視覺無音效、無負片反色閃爍）
    tl.call(
      () => {
        vfx.mode = 'finale';
        vfx.blastAge = 0.01;
        plumeLockedFull = false;
        setHeroVisibilityMap(HERO_PAINTER_ORDER);
        if (isLiveTweening()) {
          shock(28);
        }
      },
      null,
      10.73,
    );

    tl.set(fiveSplitTarget, useGpuFiveSplit ? { opacity: 0 } : { autoAlpha: 0 }, 10.75)
      .fromTo(
        impactFlash,
        { autoAlpha: 0.95 },
        { autoAlpha: 0, duration: 0.42, ease: 'power2.out', immediateRender: false },
        10.75,
      )
      .fromTo(
        cameraTarget,
        useGpuHeroLayers && use3D
          ? { scale: 1.12, z: 165, rotationX: -8, transformPerspective: 1500 }
          : { scale: 1.07 },
        useGpuHeroLayers && use3D
          ? { scale: 1, z: 0, rotationX: 0, duration: 1.15, ease: 'power3.out', immediateRender: false }
          : { scale: 1, duration: 0.72, ease: 'power3.out', immediateRender: false },
        10.75,
      )
      .fromTo(
        finaleSubtitle,
        { y: 938, autoAlpha: 0 },
        { y: 892, autoAlpha: 1, duration: 0.45, ease: 'power3.out', immediateRender: false },
        11.08,
      )
      .fromTo(
        finaleNames,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.42, immediateRender: false },
        11.24,
      );

    if (useGpuHeroLayers && hudSvg && use3D) {
      // 近景 HUD 平面（姓名膠囊與 Q&A 橫幅）自前景 Z 軸柔順落位歸平，與中景戰隊拉開三層景深
      tl.fromTo(
        hudSvg,
        { z: 145, rotationX: 7, transformPerspective: 1500, transformOrigin: '50% 50%' },
        { z: 0, rotationX: 0, duration: 0.72, ease: 'power3.out', immediateRender: false },
        11.08,
      );
    }

      tl.to({}, { duration: FINALE_DURATION - 11.66 }, 11.66).addLabel('step-1', FINALE_DURATION);
    }

    populateSentaiTimeline();

    if (typeof window !== 'undefined') {
      window.addEventListener('deck-3d-change', () => {
        const wasAtFinale = tl.time() >= 10.73;
        gsap.killTweensOf(tl);
        reset3DCameraPlanes();
        applySplitWarmupPose();
        populateSentaiTimeline();
        if (wasAtFinale) {
          tl.seek('step-1', true);
          applyFinaleSnapshot(1.35);
        } else {
          tl.seek('step-0', true);
          vfx.mode = 'intro';
          vfx.blastAge = -1;
          setHeroVisibilityMap([]);
          clearExplosionCanvases();
        }
      });
    }

    function applyFinaleSnapshot(blastSnapAge = 1.35) {
      vfx.mode = 'finale';
      vfx.blastAge = blastSnapAge;
      plumeLockedFull = false;
      setHeroVisibilityMap(HERO_PAINTER_ORDER);
      gsap.set(
        [introOverlay, soloCutinChrome, aerialFxLayer, soloOverlay, impactFlash],
        { autoAlpha: 0 },
      );
      gsap.set(fiveSplitTarget, useGpuFiveSplit ? { opacity: 0 } : { autoAlpha: 0 });
      gsap.set(cameraTarget, { x: 0, y: 0, z: 0, scale: 1, rotationX: 0, rotationY: 0 });
      if (hudSvg) {
        gsap.set(hudSvg, { z: 0, rotationX: 0, rotationY: 0 });
      }
      RANGERS.forEach((r) => {
        const f = FORMATION[r.id];
        gsap.set(slots[r.id], { x: f.x, y: f.y, z: 0, rotation: 0, rotationX: 0, rotationY: 0, autoAlpha: 1 });
        if (useGpuHeroLayers) {
          gsap.set(scales[r.id], { scale: f.scale });
        } else {
          gsap.set(scales[r.id], { scale: f.scale, svgOrigin: '0 0' });
        }
        const shRx = Number(rigParts[r.id].shadow.dataset.rx || 80);
        gsap.set(rigParts[r.id].shadow, { attr: { rx: shRx, ry: 14 }, opacity: 1 });
        setPoseInstant(r.id, r.pose);
      });
      gsap.set(finaleNames, { autoAlpha: 1 });
      gsap.set(finaleSubtitle, { y: 892, autoAlpha: 1 });
      ensurePlumeFullyBaked();
      renderFrame(0.016);
    }

    // 點擊任一隊員觸發特攝台詞氣泡與微 3D 彈性回彈
    container.querySelectorAll('.hero-actor').forEach((actor) => {
      actor.addEventListener('click', (e) => {
        e.stopPropagation();
        if (tl.time() < 10.75) return;
        const id = actor.id.replace('hero-', '');
        const scEl = scales[id];
        const baseScale = FORMATION[id]?.scale || 1;
        if (scEl) {
          if (useGpuHeroLayers && is3DEnabled()) {
            const sideTilt = id === 'andy' || id === 'jenny' ? 11 : id === 'kt' || id === 'julien' ? -11 : 0;
            const pitchTilt = id === 'prof' ? -8 : -5;
            gsap.fromTo(
              scEl,
              {
                scale: baseScale * 1.08,
                z: 52,
                rotationY: sideTilt,
                rotationX: pitchTilt,
                transformPerspective: 1400,
              },
              {
                scale: baseScale,
                z: 0,
                rotationY: 0,
                rotationX: 0,
                duration: 0.46,
                ease: 'elastic.out(1.2,0.42)',
                overwrite: 'auto',
              },
            );
          } else {
            gsap.fromTo(
              scEl,
              useGpuHeroLayers ? { scale: baseScale * 1.07 } : { scale: baseScale * 1.07, svgOrigin: '0 0' },
              useGpuHeroLayers
                ? { scale: baseScale, duration: 0.4, ease: 'elastic.out(1.2,0.4)' }
                : { scale: baseScale, svgOrigin: '0 0', duration: 0.4, ease: 'elastic.out(1.2,0.4)' },
            );
          }
        }
        const rect = container.getBoundingClientRect();
        const sx = (e.clientX - rect.left) / ((rect.width || 1920) / 1920);
        const sy = (e.clientY - rect.top) / ((rect.height || 1080) / 1080);
        quoteBubble.textContent = `${actor.dataset.name}：「${actor.dataset.quote}」`;
        quoteBubble.style.left = `${Math.max(260, Math.min(1660, sx))}px`;
        quoteBubble.style.top = `${Math.max(140, sy - 42)}px`;
        gsap.killTweensOf(quoteBubble);
        gsap.fromTo(
          quoteBubble,
          { autoAlpha: 0, scale: 0.65, y: 12 },
          {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            duration: 0.28,
            ease: 'back.out(1.7)',
            onComplete: () => {
              gsap.to(quoteBubble, { autoAlpha: 0, y: -14, duration: 0.35, delay: 1.8 });
            },
          },
        );
      });
    });

    function reset3DCameraPlanes() {
      gsap.killTweensOf(cameraTarget);
      gsap.set(cameraTarget, { x: 0, y: 0, z: 0, scale: 1, rotationX: 0, rotationY: 0 });
      if (hudSvg) {
        gsap.killTweensOf(hudSvg);
        gsap.set(hudSvg, { z: 0, rotationX: 0, rotationY: 0 });
      }
    }

    function replayEntrance() {
      gsap.killTweensOf(tl);
      gsap.set(quoteBubble, { autoAlpha: 0 });
      reset3DCameraPlanes();
      vfx.mode = 'intro';
      vfx.blastAge = -1;
      slowFrameStreak = 0;
      setHeroVisibilityMap([]);
      clearExplosionCanvases();
      tl.seek('step-0', true);
      startRenderLoop();
      tl.tweenTo('step-1', {
        duration: FINALE_DURATION,
        ease: 'none',
      });
    }

    return {
      timeline: tl,
      labels: ['step-0', 'step-1'],
      onBeforeEnter(entryLabel, { instant } = {}) {
        if (!instant && entryLabel === 'step-0') {
          reset3DCameraPlanes();
          vfx.mode = 'intro';
          vfx.blastAge = -1;
          slowFrameStreak = 0;
          setHeroVisibilityMap([]);
          clearExplosionCanvases();
        }
      },
      onStepEnter(_label, { instant } = {}) {
        if (instant) {
          applyFinaleSnapshot(1.35);
          if (container.classList.contains('is-active')) {
            startRenderLoop();
          }
        } else {
          startRenderLoop();
        }
      },
      onSlideLeave() {
        stopRenderLoop();
        gsap.killTweensOf(quoteBubble);
        gsap.set(quoteBubble, { autoAlpha: 0 });
      },
      reset() {
        replayEntrance();
      },
    };
  },
};
