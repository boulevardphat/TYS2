import { BRAND_ASSETS, YHR_ACTIVITIES } from '../content/siteContent';

let started = false;

const CRITICAL_ASSETS = [
  BRAND_ASSETS.backgroundSrc,
  BRAND_ASSETS.wordmarkSrc,
  BRAND_ASSETS.taglineSrc,
];

const SECONDARY_ASSETS = Array.from(
  new Set([
    BRAND_ASSETS.clubLogoSrc,
    BRAND_ASSETS.csseLogoSrc,
    BRAND_ASSETS.csseYhrBannerSrc,
    BRAND_ASSETS.tys1BannerSrc,
    BRAND_ASSETS.tys1LogoSrc,
    BRAND_ASSETS.tys1PosterSrc,
    BRAND_ASSETS.tys1ElementSrc,
    ...YHR_ACTIVITIES.items.map((item) => item.imageSrc),
  ])
);

function warmImageList(urls: string[]) {
  urls.forEach((src) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
  });
}

/**
 * Preload critical Hero assets immediately and warm secondary brand/activity images
 * during browser idle time so scrolling feels instant on both mobile and desktop.
 */
export function preloadBrandAssets(): void {
  if (typeof window === 'undefined' || started) return;
  started = true;

  warmImageList(CRITICAL_ASSETS);

  const w = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  };

  if (typeof w.requestIdleCallback === 'function') {
    w.requestIdleCallback(() => warmImageList(SECONDARY_ASSETS), { timeout: 1200 });
  } else {
    window.setTimeout(() => warmImageList(SECONDARY_ASSETS), 350);
  }
}
