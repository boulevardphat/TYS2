import React from 'react';
import { FINAL_NIGHT_CONTENT } from '../content/siteContent';

export const FinalPage: React.FC = () => {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-20 lg:px-10">
      <div className="border-b border-[var(--border-strong)] pb-7 sm:pb-10">
        <p className="font-mono-tabular text-xs tracking-[0.2em] text-[var(--accent-mint)]">
          VÒNG 04
        </p>
        <h1
          className="mt-2 font-display font-extrabold tracking-[-0.03em] text-[var(--text-primary)] leading-[0.98]"
          style={{ fontSize: 'clamp(2.4rem, 11vw, 5.5rem)' }}
        >
          Final Night
        </h1>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
        <section className="glass-plane flex h-full flex-col rounded-[var(--radius-panel)] border border-[var(--border-hairline)] p-6 sm:p-8 lg:col-span-5">
          <div>
            <h2 className="font-display text-xs font-bold tracking-[0.18em] text-[var(--text-muted)]">
              THÔNG TIN SỰ KIỆN
            </h2>

            <dl className="mt-5 divide-y divide-[var(--border-hairline)] text-sm">
              <div className="py-4 first:pt-1">
                <dt className="text-xs text-[var(--text-muted)]">Thời gian</dt>
                <dd className="mt-1.5 tabular-nums text-base sm:text-lg font-semibold text-[var(--text-primary)]">
                  {FINAL_NIGHT_CONTENT.dateTime}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs text-[var(--text-muted)]">Địa điểm</dt>
                <dd className="mt-1.5 leading-relaxed text-[var(--text-primary)]">
                  {FINAL_NIGHT_CONTENT.venue}
                </dd>
              </div>
              <div className="py-4 last:pb-1">
                <dt className="text-xs text-[var(--text-muted)]">Dress code</dt>
                <dd className="mt-1.5 text-[var(--text-primary)]">
                  {FINAL_NIGHT_CONTENT.dressCode}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-5 min-h-[220px] flex-1 overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-hairline)] bg-[#e9f0f5]">
            <iframe
              src={FINAL_NIGHT_CONTENT.mapsEmbedUrl}
              title="Bản đồ Toà B5 (A1 cũ) Nhân Văn — USSH Student Hub"
              className="block h-full min-h-[220px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>

        <section
          aria-label="Lịch trình Final Night"
          className="flex h-full flex-col lg:col-span-7"
        >
          <ol className="relative flex flex-1 flex-col gap-3.5 sm:gap-4">
            {FINAL_NIGHT_CONTENT.timeline.map((item, idx) => {
              const isLast = idx === FINAL_NIGHT_CONTENT.timeline.length - 1;
              return (
                <li
                  key={item.time}
                  className="relative grid flex-1 grid-cols-[28px_1fr] gap-3 sm:grid-cols-[32px_1fr] sm:gap-4"
                >
                  <div className="relative flex justify-center">
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="tys2-timeline-rail pointer-events-none absolute top-3.5 -bottom-7 sm:top-4 sm:-bottom-8"
                      />
                    )}
                    <span
                      aria-hidden="true"
                      style={{ animationDelay: `${idx * 0.55}s` }}
                      className="tys2-timeline-node relative z-10 h-7 w-7 sm:h-8 sm:w-8 shrink-0"
                    />
                  </div>

                  <div className="flex min-w-0 flex-col">
                    <p className="flex min-h-[28px] sm:min-h-[32px] items-center font-display tabular-nums text-sm sm:text-base font-bold tracking-[-0.01em] text-[#f0faf8]">
                      {item.time}
                    </p>

                    <div className="tys2-timeline-card mt-1.5 flex flex-1 min-h-[58px] sm:min-h-[64px] flex-col items-center justify-center px-4 py-2.5 sm:px-6 sm:py-3 text-center">
                      <h3 className="font-display text-sm sm:text-base font-extrabold uppercase tracking-[0.02em] text-[#071936] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 font-sans text-xs sm:text-[13px] font-medium text-[#1b3a5c] leading-snug">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </div>
  );
};
