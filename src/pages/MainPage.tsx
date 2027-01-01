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

// Dominant colors sampled from /brand/TYS1/Logo TYS1.webp ("làm cho" yellow, starburst blue, "RA TIẾNG" coral-red)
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

      {/* Full-bleed self-contained THE YNSIGHT #1 recap banner zone */}
      <section
        aria-label={TYS1_RECAP_CONTENT.bannerHeading}
        className="relative w-full overflow-hidden rounded-none border-y border-[var(--border-strong)] bg-[#041026]"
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
            <img
              src={BRAND_ASSETS.tys1LogoSrc}
              alt={BRAND_ASSETS.tys1LogoAlt}
              width={3473}
              height={1500}
              loading="lazy"
              className="mt-2 sm:mt-2.5 aspect-[3473/1500] h-auto w-[min(78vw,290px)] sm:w-[340px] lg:w-[390px] max-w-full object-contain select-none drop-shadow-[0_10px_28px_rgba(4,16,38,0.68)]"
            />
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

              {/* Tilted stylized signpost aligned flush with poster bottom edge */}
              <img
                src={BRAND_ASSETS.tys1ElementSrc}
                alt={BRAND_ASSETS.tys1ElementAlt}
                width={1500}
                height={2045}
                loading="lazy"
                className="pointer-events-none relative z-20 -ml-[5%] mb-0 aspect-[1500/2045] h-auto w-[34%] shrink-0 origin-bottom rotate-[7deg] object-contain select-none drop-shadow-[0_18px_36px_rgba(2,10,28,0.8)] lg:absolute lg:left-[calc(100%-26px)] lg:bottom-0 lg:ml-0 lg:w-[185px] xl:left-[calc(100%-30px)] xl:w-[215px]"
              />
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
