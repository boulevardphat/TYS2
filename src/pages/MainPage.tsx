import React from 'react';
import { ABOUT_CONTENT, ROUNDS_META } from '../content/siteContent';
import { useAppState } from '../context/AppStateContext';
import { formatVnDateShort } from '../lib/validation';
import { PartnerLogoSlot, WordmarkSlot } from '../components/layout/BrandSlot';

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

export const MainPage: React.FC = () => {
  const { navigate, getPhaseForRoute } = useAppState();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
      {/* Centered Hero Opening Band — large program logo matching Starting Zone */}
      <section className="flex flex-col items-center justify-center border-b border-[var(--border-hairline)] py-9 text-center sm:py-20 lg:py-24">
        <h1 className="sr-only">2nd The Ynsight</h1>
        <WordmarkSlot size="hero" />

        <p className="mt-5 sm:mt-7 max-w-xl text-sm sm:text-base leading-[1.68] text-[var(--text-secondary)]">
          {ABOUT_CONTENT.heroSubtitle}
        </p>

        <button
          type="button"
          onClick={() => navigate('/cv-apt')}
          className="tys2-shine mt-6 sm:mt-8 inline-flex min-h-[50px] sm:min-h-[52px] w-full max-w-xs sm:w-auto sm:max-w-none items-center justify-center gap-3 border border-[var(--accent-mint)] bg-[var(--accent-mint)] px-8 py-3 text-sm font-semibold text-[#041026] transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
        >
          <span>Tham gia Vòng 1 ngay</span>
          <span aria-hidden="true">→</span>
        </button>
      </section>

      {/* Editorial Asymmetric Spread — YHR & CSSE side-by-side on both desktop & mobile without top lines */}
      <section
        aria-label="Giới thiệu YHR và CSSE"
        className="border-b border-[var(--border-hairline)] py-8 sm:py-20"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              YHR &amp; CSSE
            </h2>
            <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm leading-relaxed text-[var(--accent-aqua)]">
              {ABOUT_CONTENT.sectionSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-8 lg:col-span-8 lg:gap-12">
            <article className="min-w-0">
              <div className="flex h-11 sm:h-14 items-center">
                <PartnerLogoSlot variant="club" />
              </div>
              <div className="mt-2.5 sm:mt-4 space-y-2.5 sm:space-y-3.5 text-xs sm:text-[15px] leading-[1.6] sm:leading-[1.72] text-[var(--text-secondary)]">
                {ABOUT_CONTENT.yhr.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </article>

            <article className="min-w-0">
              <div className="flex h-11 sm:h-14 items-center">
                <PartnerLogoSlot variant="csse" />
              </div>
              <div className="mt-2.5 sm:mt-4 space-y-2.5 sm:space-y-3.5 text-xs sm:text-[15px] leading-[1.6] sm:leading-[1.72] text-[var(--text-secondary)]">
                {ABOUT_CONTENT.csse.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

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
                    className={`group flex w-[56%] items-stretch border backdrop-blur-md transition-transform duration-200 cursor-pointer ${
                      BAND_TONES[index]
                    } ${
                      isLeft
                        ? 'flex-row text-right hover:-translate-x-1'
                        : 'flex-row-reverse text-left hover:translate-x-1'
                    }`}
                  >
                    <div className="flex flex-1 flex-col justify-center px-7 py-6 lg:px-9 lg:py-7">
                      <h3 className="font-display text-2xl lg:text-[26px] font-bold tracking-tight text-[var(--text-primary)]">
                        {round.navLabel}
                      </h3>
                      <p className="mt-2 text-xs lg:text-sm leading-relaxed text-[var(--text-secondary)]">
                        {round.summary}
                      </p>
                      <div
                        className={`mt-4 flex items-center gap-4 font-mono-tabular text-[11px] font-semibold tracking-[0.14em] ${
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
                        <span className="text-[var(--text-primary)] opacity-80 transition-transform duration-200 group-hover:translate-x-1">
                          →
                        </span>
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
                className={`flex min-h-[96px] w-full items-stretch border backdrop-blur-md transition-colors cursor-pointer ${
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
                    {round.navLabel}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {round.summary}
                  </p>
                  <div
                    className={`mt-2 flex items-center gap-2 font-mono-tabular text-[11px] font-semibold tracking-[0.1em] ${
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
                    <span aria-hidden="true" className="text-[var(--text-primary)]/80">
                      {numOnRight ? '←' : '→'}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
