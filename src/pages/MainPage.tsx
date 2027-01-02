import React, { useRef } from 'react';
import { Play } from 'lucide-react';
import {
  ABOUT_CONTENT,
  BRAND_ASSETS,
  TYS1_RECAP_CONTENT,
} from '../content/siteContent';
import { useAppState } from '../context/AppStateContext';
import { useSectionInView } from '../hooks/useSectionInView';
import { PartnerLogoSlot, Tys1LogoSlot, WordmarkSlot } from '../components/layout/BrandSlot';
import { RoadmapTimeline } from '../components/ui/RoadmapTimeline';
import { YhrActivitiesShowcase } from '../components/ui/YhrActivitiesShowcase';

// Archived temporarily — set to true to restore the Hero Round 1 CTA button later
const SHOW_HERO_R1_CTA = false;

// Replace with direct MP4/WebM URL for the full-bleed hero background video when ready
const HERO_BG_VIDEO_SRC = '';

// Replace with YouTube/Vimeo embed URL when ready (e.g. 'https://www.youtube.com/embed/VIDEO_ID')
const HERO_VIDEO_EMBED_URL = 'https://www.youtube.com/embed/m35jlEdM9x4';

// Dominant colors sampled from /brand/tys1/tys1-logo.webp ("làm cho" yellow, starburst blue, "RA TIẾNG" coral-red)
const TYS1_STAT_GRADIENTS = [
  'from-[#fff7b2] via-[#ffe055] to-[#f4b41a]',
  'from-[#e6f1ff] via-[#7eb6ff] to-[#3478f6]',
  'from-[#ffc9b0] via-[#ff704d] to-[#e64428]',
];

function splitStatValue(value: string): { main: string; suffix: string } {
  return value.endsWith('+')
    ? { main: value.slice(0, -1), suffix: '+' }
    : { main: value, suffix: '' };
}

const IntroVideoFrame: React.FC = () => (
  <div className="relative aspect-video w-full overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-strong)] bg-[#041026]/55 backdrop-blur-md">
    {HERO_VIDEO_EMBED_URL ? (
      <iframe
        src={HERO_VIDEO_EMBED_URL}
        title="Giới thiệu THE YNSIGHT #2"
        className="h-full w-full border-0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    ) : (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center">
        <span
          aria-hidden="true"
          className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[#1a66a4]/30 text-[var(--accent-mint)]"
        >
          <Play size={24} strokeWidth={1.75} className="ml-0.5" />
        </span>
        <p className="font-display text-base sm:text-xl font-bold tracking-tight text-[var(--text-primary)]">
          Giới thiệu THE YNSIGHT #2
        </p>
      </div>
    )}
  </div>
);

export const MainPage: React.FC = () => {
  const { config, navigate } = useAppState();
  const heroRef = useRef<HTMLElement>(null);
  const tys1Ref = useRef<HTMLElement>(null);
  const heroInView = useSectionInView(heroRef, { rootMargin: '80px 0px' });
  const tys1InView = useSectionInView(tys1Ref, { rootMargin: '120px 0px', initialInView: false });

  return (
    <div className="w-full overflow-x-clip">
      {/* Zone 1: Full-tab viewport opening zone with background video frame */}
      <section
        id="gioi-thieu"
        ref={heroRef}
        className="relative flex min-h-[calc(var(--locked-vh,100svh)-3.5rem)] w-full scroll-mt-14 md:scroll-mt-16 flex-col items-center justify-center overflow-hidden px-4 py-8 text-center sm:px-6 md:min-h-[calc(var(--locked-vh,100svh)-4rem)] lg:px-10"
      >
        {/* Background video frame (desktop behind logo; mobile behind logo + intro video) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#041026]/24"
        >
          {HERO_BG_VIDEO_SRC ? (
            <video
              src={HERO_BG_VIDEO_SRC}
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-[#041026]/16" />
          )}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(4,16,38,0.08)_0%,rgba(4,16,38,0.46)_100%)]" />
        </div>

        <div className="relative z-10 flex w-full max-w-4xl flex-col items-center">
          <h1 className="sr-only">2nd The Ynsight</h1>
          <div data-brand-logo="hero" className="inline-flex justify-center">
            <WordmarkSlot size="hero" active={heroInView} />
          </div>

          {config.show_tagline && (
            <img
              src={BRAND_ASSETS.taglineSrc}
              alt={BRAND_ASSETS.taglineAlt}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="mt-1 sm:mt-0.5 h-auto w-[min(36vw,170px)] sm:w-[min(46vw,240px)] max-w-full object-contain select-none drop-shadow-[0_6px_20px_rgba(112,242,243,0.28)]"
            />
          )}

          <p className="mt-4 sm:mt-6 max-w-4xl text-[13px] min-[390px]:text-sm sm:text-[15px] lg:text-base leading-[1.68] text-[var(--text-secondary)]">
            {ABOUT_CONTENT.heroSubtitleSegments[0]}
            <br className="sm:hidden" />{' '}
            {ABOUT_CONTENT.heroSubtitleSegments[1]}
            <br className="lg:hidden" />{' '}
            {ABOUT_CONTENT.heroSubtitleSegments[2]}
            <br className="hidden lg:inline" />{' '}
            {ABOUT_CONTENT.heroSubtitleSegments[3]}
            <br className="lg:hidden" />{' '}
            {ABOUT_CONTENT.heroSubtitleSegments[4]}
            <br className="sm:hidden" />{' '}
            {ABOUT_CONTENT.heroSubtitleSegments[5]}
          </p>

          {/* Archived Hero CTA button */}
          {SHOW_HERO_R1_CTA && (
            <button
              type="button"
              onClick={() => navigate('/cv-apt')}
              className="tys2-shine mt-6 sm:mt-8 inline-flex items-center justify-center rounded-[var(--radius-button)] border border-[var(--accent-mint)] bg-[var(--accent-mint)] px-6 py-2.5 text-sm font-semibold leading-none text-[#041026] transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              Tham gia Vòng 1 ngay
            </button>
          )}

          {/* Mobile: intro video sits inside the full-tab hero zone */}
          <div className="mt-6 w-full md:hidden">
            <IntroVideoFrame />
          </div>
        </div>
      </section>

      {/* Desktop: intro video appears cleanly after scrolling past the full-tab hero zone */}
      <section
        aria-label="Giới thiệu THE YNSIGHT #2"
        className="hidden md:block mx-auto w-full max-w-5xl px-6 py-12 lg:px-10"
      >
        <IntroVideoFrame />
      </section>

      {/* Full-bleed edge-to-edge CSSE & YHR photo banner (reusing TYS1 banner) */}
      <section
        id="don-vi-to-chuc"
        aria-label="Giới thiệu CSSE và YHR"
        className="w-full scroll-mt-14 md:scroll-mt-16"
      >
        <div className="relative flex h-[148px] w-full items-center justify-center overflow-hidden rounded-none border-y border-[var(--border-strong)] bg-[#041026] text-center sm:h-[210px] lg:h-[235px]">
          <img
            src={BRAND_ASSETS.tys1BannerSrc}
            alt={BRAND_ASSETS.csseYhrBannerAlt}
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover object-center select-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,16,38,0.52)_0%,rgba(4,16,38,0.62)_50%,rgba(4,16,38,0.56)_100%)]"
          />
          <h2 className="relative z-10 px-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white drop-shadow-[0_6px_28px_rgba(4,16,38,0.85)]">
            CSSE &amp; YHR
          </h2>
        </div>

        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
          {/* Vertical stack: CSSE (top) -> YHR (bottom); horizontal left-to-right zones on desktop */}
          <div className="flex flex-col">
            {/* Zone 1 (Top): CSSE — logo, name, subtitle and introduction paragraphs */}
            <article className="flex flex-col items-center pb-12 text-center md:grid md:grid-cols-[minmax(0,260px)_1fr] md:items-center md:gap-8 md:pb-14 md:text-left lg:grid-cols-[minmax(0,300px)_1fr] lg:gap-10 xl:grid-cols-[minmax(0,320px)_1fr] xl:gap-12">
              <div className="flex flex-col items-center md:items-start">
                <div className="flex h-14 sm:h-16 items-center justify-center md:justify-start">
                  <PartnerLogoSlot variant="csse" />
                </div>
                <h3 className="mt-4 font-display text-xl sm:text-2xl font-extrabold uppercase leading-tight tracking-tight text-[var(--text-primary)]">
                  {ABOUT_CONTENT.csse.titleLines.map((line, idx) => (
                    <React.Fragment key={idx}>
                      {idx > 0 && <br />}
                      {line}
                    </React.Fragment>
                  ))}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                  {ABOUT_CONTENT.csse.subtitleLines.map((line, idx) => (
                    <React.Fragment key={idx}>
                      {idx > 0 && <br />}
                      {line}
                    </React.Fragment>
                  ))}
                </p>
              </div>

              <div className="mt-6 max-w-2xl space-y-2.5 md:mt-0 md:border-l md:border-[var(--border-hairline)] md:pl-8 lg:pl-10 xl:pl-12">
                {ABOUT_CONTENT.csse.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-[15px] lg:text-base leading-[1.72] text-pretty text-[var(--text-secondary)]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>

            {/* Zone 2 (Bottom): YHR — logo & name left, horizontal 3-stat row right on desktop */}
            <article className="flex flex-col items-center border-t border-[var(--border-hairline)] pt-12 text-center md:pt-14 lg:grid lg:grid-cols-[minmax(0,300px)_1fr] lg:items-center lg:gap-10 lg:text-left xl:grid-cols-[minmax(0,320px)_1fr] xl:gap-12">
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex h-14 sm:h-16 items-center justify-center lg:justify-start">
                  <PartnerLogoSlot variant="club" />
                </div>
                <h3 className="mt-4 font-display text-xl sm:text-2xl lg:text-[21px] xl:text-2xl font-extrabold uppercase leading-tight tracking-tight whitespace-nowrap text-[var(--text-primary)]">
                  {ABOUT_CONTENT.yhr.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                  {ABOUT_CONTENT.yhr.subtitleLines.map((line, idx) => (
                    <React.Fragment key={idx}>
                      {idx > 0 && <br />}
                      {line}
                    </React.Fragment>
                  ))}
                </p>
              </div>

              <div className="mt-9 flex w-full flex-col items-center gap-9 md:mt-10 md:grid md:grid-cols-3 md:items-start md:gap-6 lg:mt-0 lg:border-l lg:border-[var(--border-hairline)] lg:pl-10 xl:gap-8 xl:pl-12">
                {ABOUT_CONTENT.yhr.stats.map((item) => (
                  <div
                    key={item.value}
                    className="flex max-w-xs flex-col items-center md:max-w-none lg:items-start"
                  >
                    <span className="font-display tabular-nums text-5xl md:text-[46px] lg:text-[44px] xl:text-[54px] font-extrabold leading-none tracking-[-0.03em] bg-gradient-to-b from-white via-[#d9f7e9] to-[#6fe7c9] bg-clip-text text-transparent">
                      {item.value}
                    </span>
                    <span className="mt-2.5 font-display text-sm lg:text-[13px] xl:text-sm font-extrabold uppercase leading-snug tracking-[0.04em] text-[var(--text-primary)]">
                      {item.labelLines.map((line, idx) => (
                        <React.Fragment key={idx}>
                          {idx > 0 && <br />}
                          {line}
                        </React.Fragment>
                      ))}
                    </span>
                    <p className="mt-1.5 text-xs sm:text-sm lg:text-xs xl:text-[13px] leading-relaxed text-pretty text-[var(--text-secondary)]">
                      {item.caption}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* YHR Activities showcase (mobile Swiper Coverflow, desktop infinite horizontal loop) */}
      <YhrActivitiesShowcase sectionId="hoat-dong" />

      {/* Full-bleed self-contained THE YNSIGHT #1 recap banner zone */}
      <section
        id="tys1"
        ref={tys1Ref}
        data-inview={tys1InView ? 'true' : 'false'}
        aria-label={TYS1_RECAP_CONTENT.bannerHeading}
        className="relative w-full scroll-mt-14 md:scroll-mt-16 overflow-hidden rounded-none border-y border-[var(--border-strong)] bg-[#041026]"
      >
        <img
          src={BRAND_ASSETS.tys1BannerSrc}
          alt={BRAND_ASSETS.tys1BannerAlt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,16,38,0.72)_0%,rgba(4,16,38,0.82)_52%,rgba(4,16,38,0.78)_100%)]"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
          {/* Centered header (desktop & mobile): eyebrow matching organizer heading style + TYS1 logo */}
          <div className="flex flex-col items-center text-center">
            <h2 className="font-display text-lg sm:text-xl lg:text-2xl font-extrabold uppercase leading-[1.3] tracking-tight text-[var(--text-primary)] drop-shadow-[0_4px_18px_rgba(4,16,38,0.8)]">
              {TYS1_RECAP_CONTENT.bannerEyebrow}
            </h2>
            <Tys1LogoSlot className="mt-2 sm:mt-2.5" active={tys1InView} />
          </div>

          {/* Mobile & Tablet (< lg): horizontal 3-column logo-colored metrics above poster */}
          <dl className="mt-8 grid grid-cols-[0.82fr_1.36fr_0.82fr] sm:mt-10 sm:grid-cols-3 lg:hidden">
            {TYS1_RECAP_CONTENT.stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`relative flex flex-col items-center justify-start px-1.5 py-2 text-center sm:px-5 ${
                  idx > 0 ? 'border-l border-white/22' : ''
                }`}
              >
                <dt className="order-2 mt-1 sm:mt-1.5 text-center">
                  <span className="block font-display text-[10px] min-[380px]:text-[11px] sm:text-sm font-extrabold uppercase leading-[1.28] tracking-[0.02em] text-white">
                    {stat.label}
                  </span>
                  {stat.note && (
                    <span className="mt-0.5 block text-[10px] sm:text-xs font-medium leading-[1.25] text-white/80">
                      {stat.note}
                    </span>
                  )}
                </dt>
                <dd
                  className={`order-1 flex min-h-[2.4rem] sm:min-h-[3.5rem] items-center justify-center whitespace-nowrap font-display tabular-nums font-extrabold leading-[0.95] tracking-[-0.03em] bg-gradient-to-b ${
                    TYS1_STAT_GRADIENTS[idx]
                  } bg-clip-text text-transparent drop-shadow-[0_6px_24px_rgba(4,16,38,0.55)] ${
                    stat.compact
                      ? 'text-[17px] min-[390px]:text-[19px] sm:text-[26px] md:text-[32px]'
                      : 'text-[30px] min-[390px]:text-[34px] sm:text-5xl'
                  }`}
                >
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Cinematic Stage: Poster dead-center on desktop with metrics anchored around it & tilted signpost tucked at bottom-right */}
          <div className="mt-10 flex justify-center sm:mt-12 lg:mt-14 lg:pb-6">
            {/* Mobile/Tablet flex layout; Desktop switches to dead-center relative poster anchor */}
            <div className="relative flex w-full max-w-[540px] items-end justify-center lg:block lg:w-[340px] lg:max-w-none xl:w-[390px]">
              {/* Desktop Left-Top: 60+ (label right-aligned with digits '60', hanging '+') */}
              {(() => {
                const s0 = splitStatValue(TYS1_RECAP_CONTENT.stats[0].value);
                return (
                  <dl className="hidden lg:flex lg:flex-col lg:items-end lg:text-right lg:absolute lg:right-[calc(100%+58px)] xl:right-[calc(100%+78px)] lg:top-[13%] z-20">
                    <dt className="order-2 mt-1 font-display text-sm xl:text-base font-extrabold uppercase leading-[1.25] tracking-[0.04em] text-white whitespace-nowrap">
                      {TYS1_RECAP_CONTENT.stats[0].label}
                    </dt>
                    <dd className="order-1 relative inline-flex whitespace-nowrap font-display tabular-nums text-[72px] xl:text-[94px] font-extrabold leading-[0.88] tracking-[-0.04em] drop-shadow-[0_10px_28px_rgba(4,16,38,0.68)]">
                      <span className={`bg-gradient-to-b ${TYS1_STAT_GRADIENTS[0]} bg-clip-text text-transparent`}>
                        {s0.main}
                      </span>
                      {s0.suffix && (
                        <span
                          className={`absolute left-full top-0 bg-gradient-to-b ${TYS1_STAT_GRADIENTS[0]} bg-clip-text text-transparent`}
                        >
                          {s0.suffix}
                        </span>
                      )}
                    </dd>
                  </dl>
                );
              })()}

              {/* Desktop Left-Bottom: 400+ (label right-aligned with digits '400', hanging '+') */}
              {(() => {
                const s2 = splitStatValue(TYS1_RECAP_CONTENT.stats[2].value);
                return (
                  <dl className="hidden lg:flex lg:flex-col lg:items-end lg:text-right lg:absolute lg:right-[calc(100%+58px)] xl:right-[calc(100%+78px)] lg:bottom-[10%] z-20">
                    <dt className="order-2 mt-1 font-display text-sm xl:text-base font-extrabold uppercase leading-[1.25] tracking-[0.04em] text-white whitespace-nowrap">
                      {TYS1_RECAP_CONTENT.stats[2].label}
                    </dt>
                    <dd className="order-1 relative inline-flex whitespace-nowrap font-display tabular-nums text-[72px] xl:text-[94px] font-extrabold leading-[0.88] tracking-[-0.04em] drop-shadow-[0_10px_28px_rgba(4,16,38,0.68)]">
                      <span className={`bg-gradient-to-b ${TYS1_STAT_GRADIENTS[2]} bg-clip-text text-transparent`}>
                        {s2.main}
                      </span>
                      {s2.suffix && (
                        <span
                          className={`absolute left-full top-0 bg-gradient-to-b ${TYS1_STAT_GRADIENTS[2]} bg-clip-text text-transparent`}
                        >
                          {s2.suffix}
                        </span>
                      )}
                    </dd>
                  </dl>
                );
              })()}

              {/* Desktop Right-Upper Pocket: 50.000.000+ in logo blue (2 bottom lines right-aligned with digits, hanging '+') */}
              {(() => {
                const s1 = splitStatValue(TYS1_RECAP_CONTENT.stats[1].value);
                return (
                  <dl className="hidden lg:flex lg:flex-col lg:items-end lg:text-right lg:absolute lg:left-[calc(100%+18px)] xl:left-[calc(100%+24px)] lg:top-[13%] xl:top-[14%] z-20">
                    <dt className="order-2 mt-1.5 text-right">
                      <span className="block font-display text-sm xl:text-base font-extrabold uppercase leading-[1.25] tracking-[0.04em] text-white whitespace-nowrap">
                        {TYS1_RECAP_CONTENT.stats[1].label}
                      </span>
                      {TYS1_RECAP_CONTENT.stats[1].note && (
                        <span className="mt-0.5 block text-xs xl:text-sm font-medium leading-[1.25] text-white/85 whitespace-nowrap">
                          {TYS1_RECAP_CONTENT.stats[1].note}
                        </span>
                      )}
                    </dt>
                    <dd className="order-1 relative inline-flex whitespace-nowrap font-display tabular-nums text-[36px] xl:text-[46px] font-extrabold leading-[0.92] tracking-[-0.03em] drop-shadow-[0_10px_28px_rgba(4,16,38,0.68)]">
                      <span className={`bg-gradient-to-b ${TYS1_STAT_GRADIENTS[1]} bg-clip-text text-transparent`}>
                        {s1.main}
                      </span>
                      {s1.suffix && (
                        <span
                          className={`absolute left-full top-0 bg-gradient-to-b ${TYS1_STAT_GRADIENTS[1]} bg-clip-text text-transparent`}
                        >
                          {s1.suffix}
                        </span>
                      )}
                    </dd>
                  </dl>
                );
              })()}

              {/* Dead-center Poster (borderless, rounded corners) */}
              <img
                src={BRAND_ASSETS.tys1PosterSrc}
                alt={BRAND_ASSETS.tys1PosterAlt}
                width={2600}
                height={3000}
                loading="lazy"
                className="relative z-10 block aspect-[2600/3000] h-auto w-[66%] shrink-0 rounded-[var(--radius-panel)] object-contain select-none drop-shadow-[0_24px_56px_rgba(2,10,28,0.88)] lg:w-full"
              />

              {/* Tilted stylized signpost aligned flush with poster bottom edge + real-world idle sway */}
              <img
                src={BRAND_ASSETS.tys1ElementSrc}
                alt={BRAND_ASSETS.tys1ElementAlt}
                width={1500}
                height={2045}
                loading="lazy"
                className="tys2-signpost-sway pointer-events-none relative z-20 -ml-[5%] mb-0 aspect-[1500/2045] h-auto w-[34%] shrink-0 object-contain select-none drop-shadow-[0_18px_36px_rgba(2,10,28,0.8)] lg:absolute lg:left-[calc(100%-26px)] lg:bottom-0 lg:ml-0 lg:w-[185px] xl:left-[calc(100%-30px)] xl:w-[215px]"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">

        {/* Diagonal Fishbone Luminous Timeline (scroll-triggered 1 -> 4 glow) */}
        <section
          id="lo-trinh"
          aria-label="Lộ trình THE YNSIGHT #2"
          className="scroll-mt-14 md:scroll-mt-16 py-10 sm:py-24"
        >
          <div className="mb-8 sm:mb-14 text-center">
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
              LỘ TRÌNH THE YNSIGHT #2
            </h2>
          </div>

          <RoadmapTimeline onSelectRound={navigate} />
        </section>
      </div>
    </div>
  );
};
