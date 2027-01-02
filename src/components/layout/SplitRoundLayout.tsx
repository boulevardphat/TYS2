import React from 'react';

interface SplitRoundLayoutProps {
  /** Small tabular kicker above the display title (e.g. 'VÒNG 01') */
  kicker?: string;
  /** Primary display title rendered directly on the fluted cobalt canvas */
  title?: React.ReactNode;
  /** Concise unboxed metadata line separated with '·' (no pills, no fluff) */
  meta?: string;
  /** Optional compact control strip directly beneath the masthead (e.g. step tabs) */
  belowMasthead?: React.ReactNode;
  /** Left reference card content (.glass-plane) */
  infoColumn: React.ReactNode;
  /** Right primary action/workspace card content (.glass-plane) */
  children: React.ReactNode;
  /** Optional full-width section below the 2-column deck (e.g. TeammateGrid) */
  afterGrid?: React.ReactNode;
  /** Grid column span for the left card on lg+ (default 4; FinalPage uses 5) */
  asideSpan?: 4 | 5;
  /** Stretch left & right cards to equal height on lg+ */
  stretch?: boolean;
}

export const SplitRoundLayout: React.FC<SplitRoundLayoutProps> = ({
  kicker,
  title,
  meta,
  belowMasthead,
  infoColumn,
  children,
  afterGrid,
  asideSpan = 4,
  stretch = false,
}) => {
  const asideCols = asideSpan === 5 ? 'lg:col-span-5' : 'lg:col-span-4';
  const mainCols = asideSpan === 5 ? 'lg:col-span-7' : 'lg:col-span-8';

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
      {(kicker || title) && (
        <header className="border-b border-[var(--border-strong)] pb-6 sm:pb-9">
          {kicker && (
            <p className="mb-2 font-mono-tabular text-xs tracking-[0.2em] text-[var(--accent-mint)]">
              {kicker}
            </p>
          )}
          {title && (
            <h1
              className="font-display font-extrabold leading-[1.02] tracking-[-0.03em] text-[var(--text-primary)]"
              style={{ fontSize: 'clamp(2.1rem, 7vw, 4.75rem)', textWrap: 'balance' }}
            >
              {title}
            </h1>
          )}
          {meta && (
            <p className="mt-3 font-mono-tabular text-xs sm:text-sm text-[var(--text-secondary)]">
              {meta}
            </p>
          )}
        </header>
      )}

      {belowMasthead && <div className="mt-6 sm:mt-8">{belowMasthead}</div>}

      <div
        className={`mt-6 grid grid-cols-1 gap-6 sm:mt-8 sm:gap-8 lg:grid-cols-12 lg:gap-10 ${
          stretch ? 'lg:items-stretch' : 'lg:items-start'
        }`}
      >
        <aside
          className={`glass-plane rounded-[var(--radius-panel)] border border-[var(--border-hairline)] p-5 sm:p-8 ${asideCols} ${
            stretch ? 'flex h-full flex-col' : 'lg:sticky lg:top-20'
          }`}
        >
          {infoColumn}
        </aside>
        <section
          className={`glass-plane rounded-[var(--radius-panel)] border border-[var(--border-hairline)] p-5 sm:p-8 lg:p-10 ${mainCols} ${
            stretch ? 'flex h-full flex-col' : ''
          }`}
        >
          {children}
        </section>
      </div>

      {afterGrid && <div className="mt-10 sm:mt-14">{afterGrid}</div>}
    </div>
  );
};
