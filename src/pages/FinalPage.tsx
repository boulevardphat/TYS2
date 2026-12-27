import React from 'react';
import { ExternalLink } from 'lucide-react';
import { FINAL_NIGHT_CONTENT } from '../content/siteContent';
import { TeammateGrid } from '../components/ui/TeammateGrid';
import { useAppState } from '../context/AppStateContext';

export const FinalPage: React.FC = () => {
  const { config, user, team } = useAppState();
  const canViewTeammates = config.show_finalists || user.status === 'passed_r3';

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

      <div className="glass-plane grid grid-cols-1 border-x border-b border-[var(--border-hairline)] lg:grid-cols-12">
        <section className="flex flex-col justify-between border-b border-[var(--border-hairline)] p-5 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r">
          <div className="space-y-5">
            <h2 className="font-mono-tabular text-xs font-semibold tracking-[0.18em] text-[var(--text-muted)]">
              THÔNG TIN SỰ KIỆN
            </h2>

            <dl className="divide-y divide-[var(--border-hairline)] text-sm">
              <div className="py-3.5">
                <dt className="text-xs text-[var(--text-muted)]">Thời gian</dt>
                <dd className="mt-1 font-mono-tabular text-base font-semibold text-[var(--text-primary)]">
                  {FINAL_NIGHT_CONTENT.dateTime}
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs text-[var(--text-muted)]">Địa điểm</dt>
                <dd className="mt-1 text-[var(--text-primary)]">
                  {FINAL_NIGHT_CONTENT.venue}
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-xs text-[var(--text-muted)]">Dress code</dt>
                <dd className="mt-1 text-[var(--text-primary)]">
                  {FINAL_NIGHT_CONTENT.dressCode}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-7">
            <a
              href={FINAL_NIGHT_CONTENT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tys2-shine inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 border border-[var(--accent-mint)] bg-[var(--accent-mint)]/12 px-6 py-3 text-sm font-semibold text-[var(--accent-ice)] hover:bg-[var(--accent-mint)] hover:text-[#041026]"
            >
              <span>Mở Google Maps</span>
              <ExternalLink size={15} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="p-5 sm:p-10 lg:col-span-7">
          <h2 className="font-mono-tabular text-xs font-semibold tracking-[0.18em] text-[var(--text-muted)]">
            TIMELINE
          </h2>
          <ol className="mt-5 divide-y divide-[var(--border-hairline)]">
            {FINAL_NIGHT_CONTENT.timeline.map((item) => (
              <li
                key={item.time}
                className="grid grid-cols-[64px_1fr] items-baseline gap-4 py-4 sm:gap-6 sm:py-5"
              >
                <span className="font-mono-tabular text-base sm:text-lg font-semibold text-[var(--accent-mint)]">
                  {item.time}
                </span>
                <span className="text-sm sm:text-base text-[var(--text-secondary)]">
                  {item.event}
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {canViewTeammates && (
        <section className="mt-14">
          <h2 className="mb-5 font-display text-xl font-bold text-[var(--text-primary)]">
            Teammate · ({team.team_code})
          </h2>
          <TeammateGrid members={team.members} currentUserId={user.id} />
        </section>
      )}
    </div>
  );
};
