import gsap from 'gsap';
import {
  THEME,
  createBrandDots,
  createPillTag,
  createStageSvg,
  createSvgEl,
} from '../components.js';

/**
 * 建立延伸參考資料（課後深度閱讀版）統一鎖定 1920x1080 畫布框架：
 * - 頂部維持與主簡報一致的 SVG 膠囊眉標（支援跨頁 Magic Move）、主標題、副標題與「← 延伸目錄」按鈕
 * - 中央 y: 254..912（1656x658）採用鎖定像素 SVG <foreignObject>，支援 Tab 全頁縮圖與多行長文閱讀排版
 * - 底部維持左下四色點（brand-dots）與右下出處註腳，100% 落在安全邊界 (x:132..1788, y:106..956)
 */
export function mountReadingSlide(
  container,
  {
    slideId,
    pillText,
    pillVariant = 'black',
    title,
    subtitle,
    sourceText,
    bodyHtml,
    showBackToToc = true,
    tocSlideIndex = 11,
    onBodyReady,
  },
) {
  const svg = createStageSvg(`svg-${slideId}`);
  container.appendChild(svg);

  // === 1. 頁首群組 (y: 106..240) ===
  const headerGroup = createSvgEl('g', { id: `${slideId}-header` });
  svg.appendChild(headerGroup);

  const sectionPill = createPillTag(headerGroup, {
    id: `${slideId}-section-pill`,
    x: 132,
    y: 124,
    text: pillText,
    variant: pillVariant,
    fontSize: 18.5,
    height: 40,
    paddingX: 32,
  });
  sectionPill.group.setAttribute('transform', `translate(${132 + sectionPill.width / 2}, 124)`);
  sectionPill.group.setAttribute('data-morph-id', 'section-pill');
  sectionPill.group.setAttribute('data-morph-type', 'shape');
  sectionPill.rect.setAttribute('data-morph-rect', 'true');

  if (showBackToToc) {
    const backPill = createPillTag(headerGroup, {
      id: `${slideId}-back-toc`,
      x: 1700,
      y: 124,
      text: '← 延伸目錄',
      variant: 'outline',
      fontSize: 17,
      height: 38,
      paddingX: 26,
    });
    backPill.group.setAttribute('transform', `translate(${1788 - backPill.width / 2}, 124)`);
    backPill.group.setAttribute('data-interactive', 'true');
    backPill.group.style.cursor = 'pointer';
    backPill.group.addEventListener('click', (e) => {
      e.stopPropagation();
      window.__DECK__?.goTo(tocSlideIndex, 0);
    });
  }

  const titleEl = createSvgEl('text', {
    x: 132,
    y: 194,
    fill: THEME.ink,
    'font-family': THEME.fontFamily,
    'font-size': 40,
    'font-weight': 800,
  });
  titleEl.textContent = title;
  headerGroup.appendChild(titleEl);

  if (subtitle) {
    const subEl = createSvgEl('text', {
      x: 132,
      y: 234,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 21.5,
      'font-weight': 600,
    });
    subEl.textContent = subtitle;
    headerGroup.appendChild(subEl);
  }

  // === 2. 閱讀內容主體群組 (x: 132..1788, y: 254..914 -> 1656 x 660) ===
  const bodyGroup = createSvgEl('g', { id: `${slideId}-body` });
  svg.appendChild(bodyGroup);

  const fo = createSvgEl('foreignObject', {
    x: 132,
    y: 254,
    width: 1656,
    height: 660,
  });
  const rootDiv = document.createElement('div');
  rootDiv.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml');
  rootDiv.className = 'rd-root';
  rootDiv.innerHTML = bodyHtml;
  fo.appendChild(rootDiv);
  bodyGroup.appendChild(fo);

  if (typeof onBodyReady === 'function') {
    onBodyReady(rootDiv);
  }

  // === 3. 頁尾群組 (y: 938..958) ===
  const brandDots = createBrandDots(svg, {
    id: `${slideId}-dots`,
    x: 142,
    y: 948,
    r: 7,
    gap: 22,
  });
  brandDots.setAttribute('data-morph-id', 'brand-dots');
  brandDots.setAttribute('data-morph-type', 'group');

  if (sourceText) {
    const footerGroup = createSvgEl('g', { id: `${slideId}-source` });
    const srcEl = createSvgEl('text', {
      x: 1788,
      y: 954,
      fill: THEME.gray,
      'font-family': THEME.fontFamily,
      'font-size': 17.5,
      'font-weight': 600,
      'text-anchor': 'end',
    });
    srcEl.textContent = sourceText;
    footerGroup.appendChild(srcEl);
    svg.appendChild(footerGroup);
  }

  // 進頁一次柔和呈現全頁閱讀內容（0 額外點擊）
  gsap.set(bodyGroup, { autoAlpha: 0, y: 14 });
  const tl = gsap.timeline({ paused: true });
  tl.addLabel('step-0', 0);
  tl.to(bodyGroup, { autoAlpha: 1, y: 0, duration: 0.42, ease: 'power2.out' }).addLabel('step-1');

  return {
    timeline: tl,
    labels: ['step-0', 'step-1'],
  };
}
