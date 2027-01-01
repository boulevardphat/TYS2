import React from 'react';

interface SplitRoundLayoutProps {
  infoColumn: React.ReactNode;
  children: React.ReactNode;
}

export const SplitRoundLayout: React.FC<SplitRoundLayoutProps> = ({
  infoColumn,
  children,
}) => {
  return (
    <div className="mx-auto w-full max-w-7xl px-3 py-4 sm:px-6 sm:py-10 lg:px-10">
      <div className="glass-plane grid grid-cols-1 overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-hairline)] lg:grid-cols-12">
        <aside className="border-b border-[var(--border-hairline)] p-4 sm:p-8 lg:col-span-4 lg:border-b-0 lg:border-r lg:sticky lg:top-16 lg:self-start">
          {infoColumn}
        </aside>
        <section className="p-4 sm:p-8 lg:col-span-8 lg:p-10">
          {children}
        </section>
      </div>
    </div>
  );
};
