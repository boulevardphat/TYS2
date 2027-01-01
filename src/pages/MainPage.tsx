import React from 'react';
import { Play } from 'lucide-react';
import {
  ABOUT_CONTENT,
  BRAND_ASSETS,
  ROUNDS_META,
  TYS1_RECAP_CONTENT,
} from '../content/siteContent';
import { useAppState } from '../context/AppStateContext';
import { formatVnDateShort } from '../lib/validation';
import { PartnerLogoSlot, WordmarkSlot } from '../components/layout/BrandSlot';

// Archived temporarily — set to true to restore the Hero Round 1 CTA button later
const SHOW_HERO_R1_CTA = false;

// Replace with direct MP4/WebM URL for the full-bleed hero background video when ready
const HERO_BG_VIDEO_SRC = '';

// Replace with YouTube/Vimeo embed URL when ready (e.g. 'https://www.youtube.com/embed/VIDEO_ID')
const HERO_VIDEO_EMBED_URL = 'https://www.youtube.com/embed/jNQXAC9IVRw';

const BAND_TONES = [
  'bg-[#1e6a9c]/52 border-[#70f2f3]/45',
  'bg-[#155482]/58 border-[#6fe7c9]/40',
  'bg-[#0f406b]/64 border-[#96d5cc]/35',
  'bg-[#0a2c54]/72 border-[#96d5cc]/30',
];

const NUMBER_TONES = [
  'bg-[#6fe7c9] text-[#041026]',
  'bg-[#70f2f3] text-[#041026]',
  'bg-[#b9f3e4] text-[#041026]',
  'bg-[#edf8f6] text-[#041026]',
];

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
  const { config, navigate, getPhaseForRoute } = useAppState();

  return (
    <div className="w-full">
      {/* Zone 1: Full-tab viewport opening zone with background video frame */}
      <section className="relative flex min-h-[calc(100svh-3.5rem)] w-full flex-col items-center justify-center overflow-hidden px-4 py-8 text-center sm:px-6 md:min-h-[calc(100svh-4rem)] lg:px-10">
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
          <WordmarkSlot size="hero" />

          {config.show_tagline && (
            <img
              src={BRAND_ASSETS.taglineSrc}
              alt={BRAND_ASSETS.taglineAlt}
              className="mt-1 sm:mt-0.5 h-auto w-[min(36vw,170px)] sm:w-[min(46vw,240px)] max-w-full object-contain select-none drop-shadow-[0_6px_20px_rgba(112,242,243,0.28)]"
            />
          )}

          <p className="mt-4 sm:mt-6 max-w-2xl text-sm sm:text-base leading-[1.68] text-[var(--text-secondary)]">
            {ABOUT_CONTENT.heroSubtitle}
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

      {/* Full-bleed edge-to-edge CSSE & YHR photo banner (sleek height slightly thicker than prior 120/180px) */}
      <section aria-label="Giới thiệu CSSE và YHR" className="w-full">
        <div className="relative flex h-[148px] w-full items-center justify-center overflow-hidden rounded-none border-y border-[var(--border-strong)] bg-[#041026] text-center sm:h-[210px] lg:h-[235px]">
          <img
            src={BRAND_ASSETS.csseYhrBannerSrc}
            alt={BRAND_ASSETS.csseYhrBannerAlt}
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover object-[50%_38%] select-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,16,38,0.42)_0%,rgba(4,16,38,0.52)_50%,rgba(4,16,38,0.46)_100%)]"
          />
          <h2 className="relative z-10 px-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white drop-shadow-[0_6px_28px_rgba(4,16,38,0.85)]">
            CSSE &amp; YHR
          </h2>
        </div>

        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-16 md:grid-cols-2 md:gap-12 lg:gap-16">
            {/* CSSE — left */}
            <article className="flex flex-col items-center text-center">
              <div className="flex h-14 sm:h-16 items-center justify-center">
                <PartnerLogoSlot variant="csse" />
              </div>
              <h3 className="mt-4 max-w-sm font-display text-xl sm:text-2xl font-extrabold uppercase leading-tight tracking-tight text-[var(--text-primary)]">
                {ABOUT_CONTENT.csse.title}
              </h3>
              <p className="mt-1.5 max-w-xs text-xs sm:text-sm text-[var(--text-secondary)]">
                {ABOUT_CONTENT.csse.subtitle}
              </p>

              <div className="mt-10 flex w-full flex-col items-center gap-10 sm:mt-12 sm:gap-12">
                {ABOUT_CONTENT.csse.pillars.map((item) => (
                  <div key={item.value} className="flex max-w-xs flex-col items-center">
                    <span className="font-display text-3xl sm:text-4xl font-extrabold uppercase leading-none tracking-[-0.02em] bg-gradient-to-b from-white via-[#d4f3f7] to-[#70f2f3] bg-clip-text text-transparent">
                      {item.value}
                    </span>
                    <span className="mt-2 font-display text-sm sm:text-base font-extrabold uppercase tracking-[0.04em] text-[var(--text-primary)]">
                      {item.label}
                    </span>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.caption}
                    </p>
                  </div>
                ))}
              </div>
            </article>

            {/* YHR — right */}
            <article className="flex flex-col items-center border-t border-[var(--border-hairline)] pt-14 text-center md:border-l md:border-t-0 md:pl-12 md:pt-0 lg:pl-16">
              <div className="flex h-14 sm:h-16 items-center justify-center">
                <PartnerLogoSlot variant="club" />
              </div>
              <h3 className="mt-4 max-w-sm font-display text-xl sm:text-2xl font-extrabold uppercase leading-tight tracking-tight text-[var(--text-primary)]">
                {ABOUT_CONTENT.yhr.title}
              </h3>
              <p className="mt-1.5 max-w-xs text-xs sm:text-sm text-[var(--text-secondary)]">
                {ABOUT_CONTENT.yhr.subtitle}
              </p>

              <div className="mt-10 flex w-full flex-col items-center gap-10 sm:mt-12 sm:gap-12">
                {ABOUT_CONTENT.yhr.stats.map((item) => (
                  <div key={item.label} className="flex max-w-xs flex-col items-center">
                    <span className="font-display tabular-nums text-5xl sm:text-6xl font-extrabold leading-none tracking-[-0.03em] bg-gradient-to-b from-white via-[#d9f7e9] to-[#6fe7c9] bg-clip-text text-transparent">
                      {item.value}
                    </span>
                    <span className="mt-2 font-display text-sm sm:text-base font-extrabold uppercase tracking-[0.04em] text-[var(--text-primary)]">
                      {item.label}
                    </span>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.caption}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Full-bleed edge-to-edge THE YNSIGHT #1 photo banner (matching CSSE & YHR banner, no SVG divider/gap) */}
      <section aria-label={TYS1_RECAP_CONTENT.bannerHeading} className="w-full">
        <div className="relative flex h-[148px] w-full items-center justify-center overflow-hidden rounded-none border-y border-[var(--border-strong)] bg-[#041026] text-center sm:h-[210px] lg:h-[235px]">
          <img
            src={BRAND_ASSETS.tys1BannerSrc}
            alt={BRAND_ASSETS.tys1BannerAlt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center select-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,16,38,0.48)_0%,rgba(4,16,38,0.58)_50%,rgba(4,16,38,0.52)_100%)]"
          />
          <h2 className="relative z-10 px-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white drop-shadow-[0_6px_28px_rgba(4,16,38,0.88)]">
            {TYS1_RECAP_CONTENT.bannerHeading}
          </h2>
        </div>

        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            {/* Editorial intro & Season 1 metrics */}
            <div className="lg:col-span-7">
              <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-mint)]">
                {TYS1_RECAP_CONTENT.eyebrow}
              </p>
              <h3 className="mt-2.5 font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold uppercase leading-[1.15] tracking-tight text-[var(--text-primary)]">
                {TYS1_RECAP_CONTENT.title}
              </h3>
              <p className="mt-4 max-w-2xl text-sm sm:text-base leading-[1.72] text-[var(--text-secondary)]">
                {TYS1_RECAP_CONTENT.intro}
              </p>

              <dl className="mt-8 grid grid-cols-2 border-t border-[var(--border-hairline)] sm:mt-10">
                {TYS1_RECAP_CONTENT.stats.map((stat, idx) => {
                  const isTop = idx < 2;
                  const isLeft = idx % 2 === 0;
                  return (
                    <div
                      key={stat.label}
                      className={`py-5 sm:py-6 ${isTop ? 'border-b border-[var(--border-hairline)]' : ''} ${
                        isLeft
                          ? 'border-r border-[var(--border-hairline)] pr-4 sm:pr-6'
                          : 'pl-4 sm:pl-6'
                      }`}
                    >
                      <dt className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                        {stat.label}
                      </dt>
                      <dd className="mt-2 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                        <span className="font-display tabular-nums text-xl min-[400px]:text-2xl sm:text-3xl lg:text-[34px] font-extrabold leading-none tracking-[-0.02em] bg-gradient-to-b from-white via-[#d9f7e9] to-[#6fe7c9] bg-clip-text text-transparent">
                          {stat.value}
                        </span>
                        {stat.unit && (
                          <span className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
                            {stat.unit}
                          </span>
                        )}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            {/* Thin-bordered 4:5 portrait photo frame */}
            <div className="lg:col-span-5">
              <div
                role="img"
                aria-label={BRAND_ASSETS.tys1RecapPhotoAlt}
                className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-strong)] bg-[#041026]/22 lg:max-w-none"
              >
                {BRAND_ASSETS.tys1RecapPhotoSrc && (
                  <img
                    src={BRAND_ASSETS.tys1RecapPhotoSrc}
                    alt={BRAND_ASSETS.tys1RecapPhotoAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">

        {/* Zigzag Vertical Process — synchronized alternating geometry on BOTH desktop & mobile */}
        <section aria-label="Lộ trình 4 vòng thi" className="py-10 sm:py-24">
          <div className="mb-7 sm:mb-16 text-center">
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Lộ trình 4 vòng
            </h2>
          </div>

          {/* Desktop Zigzag (md+) */}
          <div className="relative mx-auto hidden max-w-5xl flex-col md:flex">
            {ROUNDS_META.map((round, index) => {
              const isLeft = index % 2 === 0;
              const phase = getPhaseForRoute(round.route);
              const state = phase?.state ?? 'locked';
              const isOpen = state === 'open';
              const isClosed = state === 'closed';
              const openDateLabel = formatVnDateShort(phase?.openDate ?? '');
              const displayNumber = index + 1;

              return (
                <div key={round.id} className="relative">
                  {index < ROUNDS_META.length - 1 && (
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-[62%] z-0 h-28 w-14 border border-[#d9f7e9]/35 bg-[#70f2f3]/20 backdrop-blur-sm ${
                        isLeft
                          ? 'left-1/2 -translate-x-1/2 rotate-[42deg] origin-top'
                          : 'left-1/2 -translate-x-1/2 -rotate-[42deg] origin-top'
                      }`}
                    />
                  )}

                  <div
                    className={`relative z-10 flex w-full items-stretch ${
                      isLeft ? 'justify-start' : 'justify-end'
                    } ${index > 0 ? '-mt-2' : ''}`}
                  >
                    <button
                      type="button"
                      onClick={() => navigate(round.route)}
                      className={`group flex w-[56%] items-stretch overflow-hidden rounded-[var(--radius-card)] border backdrop-blur-md transition-transform duration-200 cursor-pointer ${
                        BAND_TONES[index]
                      } ${
                        isLeft
                          ? 'flex-row text-right hover:-translate-x-1'
                          : 'flex-row-reverse text-left hover:translate-x-1'
                      }`}
                    >
                      <div className="flex flex-1 flex-col justify-center px-7 py-6 lg:px-9 lg:py-7">
                        <h3 className="font-display text-2xl lg:text-[26px] font-bold tracking-tight text-[var(--text-primary)]">
                          {round.title}
                        </h3>
                        <p className="mt-2 text-xs lg:text-sm leading-relaxed text-[var(--text-secondary)]">
                          {round.summary}
                        </p>
                        <div
                          className={`mt-4 flex items-center font-mono-tabular text-[11px] font-semibold tracking-[0.14em] ${
                            isLeft ? 'justify-end' : 'justify-start'
                          }`}
                        >
                          {isOpen ? (
                            <span className="text-[var(--accent-mint)]">ĐANG MỞ</span>
                          ) : isClosed ? (
                            <span className="text-[var(--status-danger)]">ĐÃ ĐÓNG</span>
                          ) : (
                            <span className="text-[var(--text-muted)]">MỞ {openDateLabel}</span>
                          )}
                        </div>
                      </div>

                      <div
                        className={`flex w-28 lg:w-32 shrink-0 items-center justify-center font-display text-6xl lg:text-7xl font-extrabold leading-none tracking-tight ${
                          NUMBER_TONES[index]
                        }`}
                      >
                        {displayNumber}
                      </div>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Alternating Zigzag — compact, crisp spacing with zero stray lines */}
          <div className="flex flex-col gap-3 md:hidden">
            {ROUNDS_META.map((round, index) => {
              const numOnRight = index % 2 === 1;
              const phase = getPhaseForRoute(round.route);
              const state = phase?.state ?? 'locked';
              const isOpen = state === 'open';
              const isClosed = state === 'closed';
              const openDateLabel = formatVnDateShort(phase?.openDate ?? '');
              const displayNumber = index + 1;

              return (
                <button
                  key={round.id}
                  type="button"
                  onClick={() => navigate(round.route)}
                  className={`flex min-h-[96px] w-full items-stretch overflow-hidden rounded-[var(--radius-card)] border backdrop-blur-md transition-colors cursor-pointer ${
                    BAND_TONES[index]
                  } ${numOnRight ? 'flex-row-reverse text-right' : 'flex-row text-left'}`}
                >
                  <div
                    className={`flex w-[64px] shrink-0 items-center justify-center font-display text-4xl font-extrabold leading-none ${
                      NUMBER_TONES[index]
                    }`}
                  >
                    {displayNumber}
                  </div>
                  <div className="flex flex-1 flex-col justify-center px-4 py-3.5">
                    <h3 className="font-display text-[17px] font-bold leading-tight text-[var(--text-primary)]">
                      {round.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {round.summary}
                    </p>
                    <div
                      className={`mt-2 flex items-center font-mono-tabular text-[11px] font-semibold tracking-[0.1em] ${
                        numOnRight ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <span
                        className={
                          isOpen
                            ? 'text-[var(--accent-mint)]'
                            : isClosed
                            ? 'text-[var(--status-danger)]'
                            : 'text-[var(--text-muted)]'
                        }
                      >
                        {isOpen ? 'ĐANG MỞ' : isClosed ? 'ĐÃ ĐÓNG' : `MỞ ${openDateLabel}`}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
