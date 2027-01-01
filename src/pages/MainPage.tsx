import React from 'react';
import { ABOUT_CONTENT, FOOTER_CONTENT, ROUNDS_META } from '../content/siteContent';
import { useAppState } from '../context/AppStateContext';
import { formatVnDateShort } from '../lib/validation';
import { LogoLoop, type LogoItem } from '../components/ui/LogoLoop';
import { PartnerLogoSlot, WordmarkSlot } from '../components/layout/BrandSlot';

// Archived temporarily — set to true to restore the Hero Round 1 CTA button later
const SHOW_HERO_R1_CTA = false;

// Set to a direct .mp4/.webm URL (preferred for background autoplay) or embed URL when ready
const HERO_BG_VIDEO_URL = '';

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

const PARTNER_LOGOS: LogoItem[] = [
  {
    node: (
      <span className="font-display text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)]/80">
        1
      </span>
    ),
    title: 'Đối tác 1',
  },
  {
    node: (
      <span className="font-display text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)]/80">
        2
      </span>
    ),
    title: 'Đối tác 2',
  },
  {
    node: (
      <span className="font-display text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)]/80">
        3
      </span>
    ),
    title: 'Đối tác 3',
  },
  {
    node: (
      <span className="font-display text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)]/80">
        4
      </span>
    ),
    title: 'Đối tác 4',
  },
  {
    node: (
      <span className="font-display text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)]/80">
        5
      </span>
    ),
    title: 'Đối tác 5',
  },
];

export const MainPage: React.FC = () => {
  const { navigate, getPhaseForRoute } = useAppState();
  const isDirectVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(HERO_BG_VIDEO_URL);

  return (
    <div className="w-full overflow-x-clip">
      {/* Full-bleed Hero Zone with Background Video Frame behind logo & subtitle (and mobile video zone) */}
      <section className="relative flex min-h-[64svh] w-full flex-col items-center justify-center overflow-hidden border-b border-[var(--border-hairline)] px-4 py-14 text-center sm:min-h-[76svh] sm:px-6 sm:py-24 lg:px-10">
        {/* Background Video Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#041026]/55"
        >
          {HERO_BG_VIDEO_URL ? (
            isDirectVideo ? (
              <video
                src={HERO_BG_VIDEO_URL}
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover opacity-55"
              />
            ) : (
              <iframe
                src={HERO_BG_VIDEO_URL}
                title="Giới thiệu THE YNSIGHT #2"
                className="h-full w-full scale-125 border-0 opacity-50"
                allow="autoplay; encrypted-media; picture-in-picture"
              />
            )
          ) : (
            <div className="relative h-full w-full">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(26,102,164,0.28)_0%,rgba(4,16,38,0.68)_72%)]" />
              <span className="absolute bottom-4 right-4 sm:bottom-6 sm:right-8 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]/80">
                Giới thiệu THE YNSIGHT #2
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[#041026]/40 via-transparent to-[#041026]/58" />
        </div>

        {/* Hero Foreground */}
        <div className="relative z-10 flex w-full max-w-4xl flex-col items-center">
          <h1 className="sr-only">2nd The Ynsight</h1>
          <WordmarkSlot size="hero" />

          <p className="mt-5 sm:mt-7 max-w-2xl text-sm sm:text-base leading-[1.68] text-[var(--text-secondary)]">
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
        </div>
      </section>

      {/* Editorial Highlight Stack — CSSE -> YHR */}
      <section aria-label="Giới thiệu CSSE và YHR" className="py-12 sm:py-24">
        {/* True full-viewport-width flat banner — sharp corners, top & bottom borders only */}
        <div className="relative left-1/2 mb-12 flex min-h-[120px] w-screen -translate-x-1/2 items-center justify-center rounded-none border-y border-[var(--border-strong)] bg-[#041026]/40 px-4 text-center sm:mb-16 sm:min-h-[190px]">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
            CSSE &amp; YHR
          </h2>
        </div>

        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-16 md:grid-cols-2 md:gap-12 lg:gap-16">
            {/* CSSE — first */}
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

            {/* YHR — second */}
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

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Temporary Recap Zone — no filler text */}
        <section
          aria-label="Nhìn lại THE YNSIGHT #1"
          className="border-t border-[var(--border-hairline)] py-12 sm:py-20"
        >
          <div className="text-center">
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
              Nhìn lại THE YNSIGHT #1
            </h2>
          </div>
          <div className="mt-8 min-h-[200px] sm:min-h-[280px] w-full rounded-[var(--radius-panel)] border border-[var(--border-hairline)] bg-[#041026]/35" />
        </section>

        {/* Zigzag Vertical Process — synchronized alternating geometry on BOTH desktop & mobile */}
        <section
          aria-label="Lộ trình 4 vòng thi"
          className="border-t border-[var(--border-hairline)] py-12 sm:py-24"
        >
          <div className="mb-7 sm:mb-16 text-center">
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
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

      {/* Bare Organizer Logos (MainPage only — no banner box, no names) */}
      <section
        aria-label={FOOTER_CONTENT.organizerHeading}
        className="mx-auto w-full max-w-7xl px-4 py-12 text-center sm:px-6 sm:py-16 lg:px-10"
      >
        <h2 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
          {FOOTER_CONTENT.organizerHeading}
        </h2>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-10 sm:gap-16">
          <PartnerLogoSlot variant="csse" />
          <PartnerLogoSlot variant="club" />
        </div>
      </section>

      {/* Bare Partner Marquee using React Bits LogoLoop (MainPage only — no boxes, no banner strip) */}
      <section
        aria-label={FOOTER_CONTENT.partnersHeading}
        className="w-full pt-4 pb-16 sm:pb-24"
      >
        <h2 className="mb-8 px-4 text-center font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
          {FOOTER_CONTENT.partnersHeading}
        </h2>
        <LogoLoop
          logos={PARTNER_LOGOS}
          speed={64}
          direction="left"
          logoHeight={44}
          gap={72}
          hoverSpeed={0}
          scaleOnHover
          fadeOut
          fadeOutWidth={0.14}
          ariaLabel={FOOTER_CONTENT.partnersHeading}
        />
      </section>
    </div>
  );
};
