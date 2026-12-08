import gsap from 'gsap';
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
    soloEntry: { fx: -80, fy: 40, rot: -26 },
    teamEntry: { fx: -140, fy: -60, rot: -26 },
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
    soloEntry: { fx: 380, fy: -220, rot: -16 },
    teamEntry: { fx: 420, fy: -240, rot: -16 },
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
    soloEntry: { fx: 1540, fy: -220, rot: 16 },
    teamEntry: { fx: 1500, fy: -240, rot: 16 },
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
    soloEntry: { fx: 2000, fy: 40, rot: 26 },
    teamEntry: { fx: 2060, fy: -60, rot: 26 },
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
    soloEntry: { fx: 960, fy: -260, rot: 0 },
    teamEntry: { fx: 960, fy: -280, rot: 0 },
  },
];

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
    // 1. 背景特效 Canvas（透明底板，完美融入全域無限點狀白板）
    const bgCanvas = document.createElement('canvas');
    bgCanvas.className = 'sentai-canvas sentai-bg-canvas';
    bgCanvas.width = 1920;
    bgCanvas.height = 1080;
    container.appendChild(bgCanvas);
    const bgCtx = bgCanvas.getContext('2d');

    // 2. 主向量舞台 SVG（保留 .slide-svg 供 Tab 全頁預覽自動複製縮圖）
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'slide-svg sentai-svg');
    svg.setAttribute('viewBox', '0 0 1920 1080');
    svg.setAttribute('width', '1920');
    svg.setAttribute('height', '1080');
    svg.innerHTML = SENTAI_STAGE_INNER_SVG;
    container.appendChild(svg);

    // 3. 互動層（點擊隊員台詞氣泡 ＋ 定格後右下精簡重播/音效膠囊）
    const interactiveLayer = document.createElement('div');
    interactiveLayer.className = 'interactive-layer';

    const quoteBubble = document.createElement('div');
    quoteBubble.className = 'sentai-quote-bubble';
    interactiveLayer.appendChild(quoteBubble);

    const miniControls = document.createElement('div');
    miniControls.className = 'sentai-mini-controls';
    miniControls.dataset.interactive = 'true';
    miniControls.innerHTML = `
      <button type="button" class="sentai-ctrl-btn primary" data-action="replay" data-interactive="true">▶ 重播戰隊</button>
      <button type="button" class="sentai-ctrl-btn" data-action="sfx" data-interactive="true">🔊 音效開</button>
    `;
    interactiveLayer.appendChild(miniControls);
    container.appendChild(interactiveLayer);

    const q = (sel) => svg.querySelector(sel);

    // =========================================================================
    // 爆炸音效合成器（前段靜音，僅於實況播放至最終大爆破時觸發一次）
    // =========================================================================
    let sfxOn = true;
    let actx = null;
    function getAudioCtx() {
      if (!sfxOn) return null;
      if (!actx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) actx = new AC();
      }
      if (actx && actx.state === 'suspended') {
        actx.resume().catch(() => {});
      }
      return actx;
    }
    window.addEventListener('pointerdown', () => getAudioCtx(), { once: true });
    window.addEventListener('keydown', () => getAudioCtx(), { once: true });

    function playFinalPyrotechnicBoom() {
      const c = getAudioCtx();
      if (!c) return;
      const now = c.currentTime;

      const sub = c.createOscillator();
      const subG = c.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(120, now);
      sub.frequency.exponentialRampToValueAtTime(28, now + 0.7);
      subG.gain.setValueAtTime(0.58, now);
      subG.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
      sub.connect(subG).connect(c.destination);
      sub.start(now);
      sub.stop(now + 0.82);

      const len = Math.floor(c.sampleRate * 1.7);
      const buf = c.createBuffer(1, len, c.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i += 1) {
        d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (c.sampleRate * 0.45));
      }
      const noise = c.createBufferSource();
      noise.buffer = buf;
      const lp = c.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1250, now);
      lp.frequency.exponentialRampToValueAtTime(70, now + 1.55);
      const nG = c.createGain();
      nG.gain.setValueAtTime(0.45, now);
      nG.gain.exponentialRampToValueAtTime(0.001, now + 1.65);
      noise.connect(lp).connect(nG).connect(c.destination);
      noise.start(now);

      const cBuf = c.createBuffer(1, Math.floor(c.sampleRate * 1.35), c.sampleRate);
      const cd = cBuf.getChannelData(0);
      for (let i = 0; i < cd.length; i += 1) {
        cd[i] = (Math.random() > 0.962 ? Math.random() * 2 - 1 : 0) * Math.exp(-i / (c.sampleRate * 0.55));
      }
      const crackle = c.createBufferSource();
      crackle.buffer = cBuf;
      const hp = c.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 1750;
      const cG = c.createGain();
      cG.gain.setValueAtTime(0.24, now + 0.05);
      cG.gain.exponentialRampToValueAtTime(0.001, now + 1.35);
      crackle.connect(hp).connect(cG).connect(c.destination);
      crackle.start(now + 0.05);
    }

    // =========================================================================
    // 60FPS 圍巾飄動 ＋ 延遲烘焙 FBM 體積烈焰火藥大爆破引擎（非本頁 0% CPU 負載）
    // =========================================================================
    const scarvesBack = Array.from(svg.querySelectorAll('.sentai-scarf-back'));
    const scarvesFront = Array.from(svg.querySelectorAll('.sentai-scarf-front'));

    function updateScarves(t) {
      scarvesBack.forEach((el) => {
        const ph = Number(el.dataset.phase || 0);
        const w1 = Math.sin(t * 7.2 + ph) * 13;
        const w2 = Math.cos(t * 8.8 + ph) * 18;
        el.setAttribute(
          'd',
          `M8,-6 C58,${(-18 + w1).toFixed(1)} 114,${(2 - w1).toFixed(1)} 160,${(-20 + w2).toFixed(1)} C142,${(10 + w2 * 0.6).toFixed(1)} 94,${(18 - w1 * 0.5).toFixed(1)} 12,5 Z`,
        );
      });
      scarvesFront.forEach((el) => {
        const ph = Number(el.dataset.phase || 0);
        const w1 = Math.cos(t * 7.8 + ph) * 11;
        const w2 = Math.sin(t * 9.4 + ph) * 16;
        el.setAttribute(
          'd',
          `M5,-2 C52,${(6 + w1).toFixed(1)} 102,${(26 - w1).toFixed(1)} 144,${(12 + w2).toFixed(1)} C126,${(36 + w2 * 0.6).toFixed(1)} 80,${(34 - w1 * 0.5).toFixed(1)} 8,10 Z`,
        );
      });
    }

    let pyroReady = false;
    const sootPuffs = [];
    const powderPuffs = [];
    const firePuffs = [];
    const sparks = [];
    const embers = [];

    function ensurePyroSprites() {
      if (pyroReady) return;
      pyroReady = true;
      const SPRITE_SZ = 168;
      const sootSprites = [11, 29].map((seed) =>
        bakePyroSprite(SPRITE_SZ, seed, (_den, lit) => [24 + lit * 48, 20 + lit * 30, 22 + lit * 24, 238]),
      );
      const fireSprites = [47, 83, 131].map((seed) =>
        bakePyroSprite(SPRITE_SZ, seed, (den, lit) => {
          const heat = Math.min(1, den * 0.65 + lit * 0.55);
          if (heat > 0.78) return [255, 250, 220, 250];
          if (heat > 0.56) return [254, 215, 65, 242];
          if (heat > 0.34) return [249, 115, 22, 230];
          return [205, 32, 28, 210];
        }),
      );
      const powderSprites = MORTAR_PALETTES.map((m, idx) =>
        bakePyroSprite(SPRITE_SZ, 211 + idx * 37, (_den, lit) => {
          const t = Math.max(0, Math.min(1, lit * 1.1));
          const c1 = t > 0.55 ? m.rgbMid : m.rgbDark;
          const c2 = t > 0.55 ? m.rgbHi : m.rgbMid;
          const k = t > 0.55 ? (t - 0.55) / 0.45 : t / 0.55;
          return [c1[0] + (c2[0] - c1[0]) * k, c1[1] + (c2[1] - c1[1]) * k, c1[2] + (c2[2] - c1[2]) * k, 228];
        }),
      );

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
        firePuffs.push({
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
        });
      }

      for (let i = 0; i < 240; i += 1) {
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

      for (let i = 0; i < 65; i += 1) {
        embers.push({
          x: 240 + ((i * 97) % 1440),
          y: 300 + ((i * 61) % 620),
          vy: -55 - (i % 5) * 22,
          r: 2 + (i % 3) * 1.4,
          ph: i * 0.9,
          c: i % 2 === 0 ? '#FEF08A' : '#FB923C',
        });
      }
    }

    function stampPuffList(ctx, list, age, t, compositeMode = 'source-over', alphaMul = 1) {
      ctx.save();
      ctx.globalCompositeOperation = compositeMode;
      for (let i = 0; i < list.length; i += 1) {
        const p = list[i];
        const prog = Math.max(0, Math.min(1, (age - p.delay) / 0.36));
        if (prog <= 0) continue;
        const ep = 1 - Math.pow(1 - prog, 2.7);
        const wx = Math.sin(t * 2.1 + p.ph) * 10;
        const wy = Math.cos(t * 1.8 + p.ph) * 8;
        const x = p.ox + (p.tx - p.ox) * ep + wx;
        const y = p.oy + (p.ty - p.oy) * ep + wy;
        const sz = p.size * (0.35 + 0.65 * ep);

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(p.rot + p.vr * t);
        ctx.globalAlpha = Math.min(1, prog * 1.4) * alphaMul;
        ctx.drawImage(p.sprite, -sz / 2, -sz / 2, sz, sz);
        ctx.restore();
      }
      ctx.restore();
    }

    function drawVolcanicExplosion(bg, age, t) {
      ensurePyroSprites();
      const expand = Math.min(1, age / 0.36);
      const easeOut = 1 - Math.pow(1 - expand, 3);

      const glowR = 1040 * easeOut;
      const bgGlow = bg.createRadialGradient(960, 686, 40, 960, 626, Math.max(80, glowR));
      bgGlow.addColorStop(0, 'rgba(254, 240, 138, 0.95)');
      bgGlow.addColorStop(0.34, 'rgba(251, 146, 60, 0.52)');
      bgGlow.addColorStop(0.68, 'rgba(220, 38, 38, 0.18)');
      bgGlow.addColorStop(1, 'rgba(248, 247, 244, 0)');
      bg.fillStyle = bgGlow;
      bg.fillRect(0, 0, 1920, 1080);

      bg.save();
      for (let i = 0; i < 38; i += 1) {
        const a = -Math.PI * 0.98 + (i / 37) * Math.PI * 0.96;
        const rIn = 220 * easeOut;
        const rOut = (680 + ((i * 151) % 480)) * easeOut;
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

      stampPuffList(bg, sootPuffs, age, t, 'source-over', 0.94);
      stampPuffList(bg, powderPuffs, age, t, 'source-over', 0.92);
      stampPuffList(bg, firePuffs, age, t, 'source-over', 0.96);
      stampPuffList(
        bg,
        firePuffs.filter((p) => p.additive),
        age,
        t,
        'screen',
        0.82,
      );

      bg.save();
      bg.globalCompositeOperation = 'screen';
      MORTAR_PALETTES.forEach((m) => {
        const rx = (m.boss ? 290 : 195) * easeOut;
        const fg2 = bg.createRadialGradient(m.ox, m.oy - 25, 6, m.ox, m.oy - 25, Math.max(20, rx));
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
          if (sy > 1090 || sx < -40 || sx > 1960) return;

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
          const ey = (((em.y + em.vy * t) % 780) + 780) % 780 + 120;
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

    const vfx = { mode: 'intro', color: '#E53935', t: 0, blastAge: -1 };
    let rafId = null;
    let lastTs = performance.now();

    function renderFrame(dt) {
      vfx.t += dt;
      if (vfx.blastAge >= 0) vfx.blastAge += dt;

      updateScarves(vfx.t);
      bgCtx.clearRect(0, 0, 1920, 1080);

      if (vfx.mode === 'solo') {
        bgCtx.save();
        bgCtx.strokeStyle = vfx.color;
        bgCtx.globalAlpha = 0.22;
        for (let i = 0; i < 36; i += 1) {
          const a = ((i * 10 + 4) * Math.PI) / 180;
          bgCtx.lineWidth = i % 3 === 0 ? 3.5 : 1.6;
          bgCtx.beginPath();
          bgCtx.moveTo(960 + Math.cos(a) * 250, 540 + Math.sin(a) * 250);
          bgCtx.lineTo(960 + Math.cos(a) * 1300, 540 + Math.sin(a) * 1300);
          bgCtx.stroke();
        }
        bgCtx.restore();
      } else if (vfx.mode === 'finale' && vfx.blastAge >= 0) {
        drawVolcanicExplosion(bgCtx, vfx.blastAge, vfx.t);
      }
    }

    function tickLoop(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      renderFrame(dt);
      rafId = requestAnimationFrame(tickLoop);
    }

    function startRenderLoop() {
      if (rafId !== null) return;
      ensurePyroSprites();
      lastTs = performance.now();
      rafId = requestAnimationFrame(tickLoop);
    }

    function stopRenderLoop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    // 初始先更新一次圍巾路徑，確保縮圖幾何完整
    updateScarves(0);

    // =========================================================================
    // 正向運動學（FK）骨架綁定與空中落地關節控制器
    // =========================================================================
    const slots = {};
    const scales = {};
    const rigParts = {};
    RANGERS.forEach((r) => {
      const slot = q(`#slot-${r.id}`);
      const scaleEl = q(`#scale-${r.id}`);
      const actor = q(`#hero-${r.id}`);
      slots[r.id] = slot;
      scales[r.id] = scaleEl;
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

    const cameraRig = q('#camera-rig');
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
    const fiveSplitScreen = q('#five-split-screen');
    const finaleNames = q('#finale-names');
    const finaleSubtitle = q('#finale-subtitle');
    const impactFlash = q('#impact-flash');
    const allSlotEls = Object.values(slots);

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
      timeline.fromTo(
        slots[id],
        { x: fromX, rotation: fromRot, autoAlpha: 0 },
        { x: destX, rotation: 0, autoAlpha: 1, duration: flyDur, ease: 'power1.out', immediateRender: false },
        tStart,
      );
      timeline.fromTo(
        slots[id],
        { y: fromY },
        { y: destY, duration: flyDur, ease: 'power2.in', immediateRender: false },
        tStart,
      );
      timeline.fromTo(
        scales[id],
        { scale: destScale * 0.84, svgOrigin: '0 0' },
        { scale: destScale, svgOrigin: '0 0', duration: flyDur, ease: 'power1.out', immediateRender: false },
        tStart,
      );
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
        fiveSplitScreen,
        finaleNames,
        finaleSubtitle,
        impactFlash,
      ],
      { autoAlpha: 0 },
    );
    gsap.set(introOverlay, { autoAlpha: 1 });
    gsap.set(henshinCrest, { autoAlpha: 0, scale: 0.45, svgOrigin: '0 0' });
    gsap.set(miniControls, { autoAlpha: 0 });
    RANGERS.forEach((r) => setPoseInstant(r.id, r.pose));

    let tl = null;
    function isLiveTweening() {
      return Boolean(tl && container.classList.contains('is-active') && gsap.isTweening(tl));
    }

    function shock(n = 14) {
      if (!isLiveTweening()) return;
      gsap.fromTo(
        cameraRig,
        { x: -n, y: n * 0.65 },
        { x: 0, y: 0, duration: 0.36, ease: 'elastic.out(1.4,0.25)', overwrite: 'auto' },
      );
    }

    tl = gsap.timeline({
      paused: true,
      onUpdate: () => {
        if (container.classList.contains('is-active') || container.classList.contains('is-transitioning')) {
          startRenderLoop();
        }
      },
    });

    tl.addLabel('step-0', 0);

    // 0.00s - 0.98s：直接進正中央變身徽章「行銷 5.0 戰隊・變身！！」（無感謝聆聽假收尾）
    tl.call(
      () => {
        vfx.mode = 'intro';
        vfx.blastAge = -1;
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
    const SOLO_ORDER = ['andy', 'julien', 'jenny', 'kt', 'prof'];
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

    // 9.87s - 10.70s：五分割斜切特寫高潮
    tl.set(aerialFxLayer, { autoAlpha: 0 }, 9.87).set(fiveSplitScreen, { autoAlpha: 1 }, 9.87);
    [0, 1, 2, 3, 4].forEach((i) => {
      const slice = q(`#split-slice-${i}`);
      tl.fromTo(
        slice,
        { y: i % 2 === 0 ? -1080 : 1080, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.22, ease: 'power4.out', immediateRender: false },
        9.87 + i * 0.07,
      );
    });

    // 10.73s：作畫反白衝擊幀 ＋ FBM 體積火山火藥大爆破 ＋ 爆破重低音音效
    tl.call(
      () => {
        vfx.mode = 'finale';
        vfx.blastAge = 0.01;
        if (isLiveTweening()) {
          container.classList.add('sakuga-impact');
          setTimeout(() => container.classList.remove('sakuga-impact'), 52);
          playFinalPyrotechnicBoom();
          shock(28);
        }
      },
      null,
      10.73,
    );

    tl.set(fiveSplitScreen, { autoAlpha: 0 }, 10.75)
      .fromTo(
        impactFlash,
        { autoAlpha: 0.95 },
        { autoAlpha: 0, duration: 0.42, ease: 'power2.out', immediateRender: false },
        10.75,
      )
      .fromTo(
        cameraRig,
        { scale: 1.07 },
        { scale: 1, duration: 0.72, ease: 'power3.out', immediateRender: false },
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
      )
      .to({}, { duration: FINALE_DURATION - 11.66 }, 11.66)
      .addLabel('step-1', FINALE_DURATION);

    function applyFinaleSnapshot(blastSnapAge = 1.35) {
      vfx.mode = 'finale';
      vfx.blastAge = blastSnapAge;
      container.classList.remove('sakuga-impact');
      gsap.set(
        [introOverlay, soloCutinChrome, aerialFxLayer, soloOverlay, fiveSplitScreen, impactFlash],
        { autoAlpha: 0 },
      );
      gsap.set(cameraRig, { x: 0, y: 0, scale: 1 });
      RANGERS.forEach((r) => {
        const f = FORMATION[r.id];
        gsap.set(slots[r.id], { x: f.x, y: f.y, rotation: 0, autoAlpha: 1 });
        gsap.set(scales[r.id], { scale: f.scale, svgOrigin: '0 0' });
        const shRx = Number(rigParts[r.id].shadow.dataset.rx || 80);
        gsap.set(rigParts[r.id].shadow, { attr: { rx: shRx, ry: 14 }, opacity: 1 });
        setPoseInstant(r.id, r.pose);
      });
      gsap.set(finaleNames, { autoAlpha: 1 });
      gsap.set(finaleSubtitle, { y: 892, autoAlpha: 1 });
      ensurePyroSprites();
      renderFrame(0.016);
    }

    // 點擊任一隊員觸發特攝台詞氣泡
    svg.querySelectorAll('.hero-actor').forEach((actor) => {
      actor.addEventListener('click', (e) => {
        e.stopPropagation();
        if (tl.time() < 10.75) return;
        const id = actor.id.replace('hero-', '');
        const scEl = scales[id];
        const baseScale = FORMATION[id]?.scale || 1;
        if (scEl) {
          gsap.fromTo(
            scEl,
            { scale: baseScale * 1.07, svgOrigin: '0 0' },
            { scale: baseScale, svgOrigin: '0 0', duration: 0.4, ease: 'elastic.out(1.2,0.4)' },
          );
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

    function replayEntrance() {
      gsap.killTweensOf(tl);
      gsap.to(miniControls, { autoAlpha: 0, duration: 0.18 });
      gsap.set(quoteBubble, { autoAlpha: 0 });
      vfx.mode = 'intro';
      vfx.blastAge = -1;
      tl.seek('step-0', true);
      startRenderLoop();
      tl.tweenTo('step-1', {
        duration: FINALE_DURATION,
        ease: 'none',
        onComplete: () => {
          gsap.to(miniControls, { autoAlpha: 1, duration: 0.32 });
        },
      });
    }

    miniControls.addEventListener('click', (e) => {
      e.stopPropagation();
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      if (btn.dataset.action === 'replay') {
        replayEntrance();
      } else if (btn.dataset.action === 'sfx') {
        sfxOn = !sfxOn;
        btn.textContent = sfxOn ? '🔊 音效開' : '🔇 靜音';
      }
    });

    return {
      timeline: tl,
      labels: ['step-0', 'step-1'],
      onStepEnter(_label, { instant } = {}) {
        if (instant) {
          applyFinaleSnapshot(1.35);
          gsap.set(miniControls, { autoAlpha: 0 });
          if (container.classList.contains('is-active')) {
            startRenderLoop();
          }
        } else {
          startRenderLoop();
          gsap.to(miniControls, { autoAlpha: 1, duration: 0.35 });
        }
      },
      onSlideLeave() {
        stopRenderLoop();
        container.classList.remove('sakuga-impact');
        gsap.killTweensOf(quoteBubble);
        gsap.set(quoteBubble, { autoAlpha: 0 });
        gsap.set(miniControls, { autoAlpha: 0 });
      },
      reset() {
        replayEntrance();
      },
    };
  },
};
