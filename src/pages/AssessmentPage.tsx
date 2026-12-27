import React from 'react';
import { Download } from 'lucide-react';
import { TeammateGrid } from '../components/ui/TeammateGrid';
import { useAppState } from '../context/AppStateContext';
import { formatVnDateTime, triggerTextDownload } from '../lib/validation';

export const AssessmentPage: React.FC = () => {
  const {
    isAuthenticated,
    setAuthModalOpen,
    user,
    team,
    caseStudy,
    caseUnlock,
    unlockTeamCase,
    pushToast,
  } = useAppState();

  const handleUnlock = () => {
    const res = unlockTeamCase();
    if (!res.ok) {
      pushToast(
        res.error === 'UNAUTHORIZED'
          ? 'Vui lòng đăng nhập để mở đề thi của đội.'
          : 'Không thể mở đề thi lúc này.',
        'danger'
      );
      return;
    }
    pushToast('Đã mở đề bài cho toàn đội.', 'success');
  };

  const handleDownloadBrief = () => {
    const textContent = [
      `Đội: ${team.team_code} — ${team.team_name}`,
      `Mã đề: ${caseStudy.code}`,
      `Tiêu đề: ${caseStudy.title}`,
      ``,
      caseStudy.summary,
      ``,
      ...caseStudy.sections.flatMap((sec) => [sec.heading, ...sec.body, '']),
      ...caseStudy.deliverables.map((d) => `- ${d}`),
    ].join('\n');

    triggerTextDownload(
      caseStudy.pdf_file_name.replace(/\.pdf$/i, '.txt'),
      textContent,
      'text/plain;charset=utf-8'
    );
    pushToast('Đã tải tệp đề bài.', 'success');
  };

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <div className="glass-plane border border-[var(--border-hairline)] p-10 text-center">
          <p className="font-mono-tabular text-xs text-[var(--status-warning)]">
            YÊU CẦU ĐĂNG NHẬP
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold text-[var(--text-primary)]">
            Assessment Center
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            18/04/2027 (dự kiến) · Top 30 chia thành 06 đội tham gia Group Discussion Case &amp; Individual Case.
          </p>
          <button
            type="button"
            onClick={() => setAuthModalOpen(true)}
            className="tys2-shine mt-8 border border-[var(--accent-mint)] bg-[var(--accent-mint)] px-7 py-3 text-sm font-semibold text-[#041026] cursor-pointer"
          >
            Đăng nhập bằng Google
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
      <div className="flex flex-col gap-3 border-b border-[var(--border-hairline)] pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono-tabular text-xs tracking-[0.16em] text-[var(--accent-mint)]">
            VÒNG 03
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Đội {team.team_code} — {team.team_name}
          </h1>
        </div>
        <p className="max-w-sm text-xs sm:text-sm text-[var(--text-secondary)] sm:text-right">
          {caseUnlock
            ? `Mở lúc ${formatVnDateTime(caseUnlock.opened_at)} bởi ${caseUnlock.opened_by_name}`
            : 'Ai trong đội cũng có quyền mở đề.'}
        </p>
      </div>

      {!caseUnlock ? (
        <div className="mt-10 lg:mt-12">
          {/* Mobile layout: featured center card full-width + 2x2 grid of other teammates (nothing hidden offscreen) */}
          <div className="flex flex-col gap-3 lg:hidden">
            {(() => {
              const center = team.members[2];
              const others = team.members.filter((_, idx) => idx !== 2);
              return (
                <>
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={handleUnlock}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleUnlock();
                      }
                    }}
                    className="tys2-shine tys2-shine-idle glass-plane-strong flex flex-col justify-between border border-[var(--accent-mint)] p-5 cursor-pointer"
                  >
                    <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-2.5">
                      <span className="font-mono-tabular text-xs font-semibold text-[var(--accent-mint)]">
                        0{center.member_order} · {team.team_code}
                      </span>
                      <span className="font-mono-tabular text-[11px] text-[var(--accent-aqua)]">
                        {center.user_id === user.id ? 'BẠN' : center.member_label}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-5">
                      <div>
                        <p className="font-display text-xl font-bold text-[var(--text-primary)]">
                          {center.full_name}
                        </p>
                        <p className="mt-1 text-xs text-[var(--text-secondary)]">
                          {center.university}
                        </p>
                      </div>
                      <span className="font-display text-4xl font-extrabold text-[var(--accent-mint)]">
                        {center.initials}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-[var(--accent-mint)]">
                      Bấm để mở đề →
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {others.map((member) => (
                      <div
                        key={member.user_id}
                        className="glass-plane flex flex-col justify-between border border-[var(--border-hairline)] p-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono-tabular text-xs text-[var(--text-muted)]">
                            0{member.member_order}
                          </span>
                          <span className="font-display text-lg font-extrabold text-[var(--text-muted)]/70">
                            {member.initials}
                          </span>
                        </div>
                        <div className="mt-4">
                          <p className="font-display text-sm font-bold text-[var(--text-primary)] leading-snug">
                            {member.full_name}
                          </p>
                          <p className="mt-1 text-[11px] text-[var(--text-muted)] line-clamp-2">
                            {member.university}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              );
            })()}
          </div>

          {/* Desktop 5-monolith stage */}
          <div className="hidden lg:grid lg:grid-cols-5 lg:items-end lg:gap-0">
            {team.members.map((member, index) => {
              const isCenter = index === 2;
              return (
                <div
                  key={member.user_id}
                  onClick={isCenter ? handleUnlock : undefined}
                  role={isCenter ? 'button' : undefined}
                  tabIndex={isCenter ? 0 : undefined}
                  onKeyDown={
                    isCenter
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleUnlock();
                          }
                        }
                      : undefined
                  }
                  className={`flex flex-col justify-between border p-6 transition-all duration-200 ${
                    isCenter
                      ? 'tys2-shine tys2-shine-idle glass-plane-strong h-96 border-[var(--accent-mint)] -mx-px z-10 cursor-pointer'
                      : 'glass-plane h-80 border-[var(--border-hairline)] -ml-px first:ml-0'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                    <span className="font-mono-tabular text-xs text-[var(--text-muted)]">
                      0{member.member_order}
                    </span>
                    <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                      {member.user_id === user.id ? 'BẠN' : member.member_label}
                    </span>
                  </div>

                  <div className="my-auto py-4">
                    <p
                      className={`font-display text-5xl font-extrabold leading-none ${
                        isCenter ? 'text-[var(--accent-mint)]' : 'text-[var(--text-muted)]/60'
                      }`}
                    >
                      {member.initials}
                    </p>
                    <p className="mt-5 font-display text-lg font-bold text-[var(--text-primary)]">
                      {member.full_name}
                    </p>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {member.university}
                    </p>
                  </div>

                  <div className="border-t border-[var(--border-hairline)] pt-3">
                    {isCenter ? (
                      <span className="text-xs font-semibold text-[var(--accent-mint)]">
                        Bấm để mở đề →
                      </span>
                    ) : (
                      <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                        {team.team_code}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 lg:mt-10 flex justify-center">
            <button
              type="button"
              onClick={handleUnlock}
              className="tys2-shine tys2-shine-idle min-h-[52px] w-full sm:w-auto border border-[var(--accent-mint)] bg-[var(--accent-mint)] px-12 py-4 text-sm font-semibold text-[#041026] cursor-pointer"
            >
              Xem đề
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-10 space-y-12">
          <article className="glass-plane border border-[var(--border-strong)] p-6 sm:p-10 lg:p-12">
            <div className="flex flex-col gap-5 border-b border-[var(--border-hairline)] pb-8 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-mono-tabular text-xs tracking-[0.16em] text-[var(--accent-mint)]">
                  {caseStudy.code}
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
                  {caseStudy.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleDownloadBrief}
                className="tys2-shine inline-flex items-center justify-center gap-2 border border-[var(--accent-mint)] bg-[var(--accent-mint)]/12 px-5 py-3 text-xs font-semibold text-[var(--accent-ice)] hover:bg-[var(--accent-mint)] hover:text-[#041026] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>Tải PDF đề bài (Signed)</span>
              </button>
            </div>

            <p className="mt-8 max-w-3xl text-sm sm:text-base leading-[1.8] text-[var(--text-secondary)]">
              {caseStudy.summary}
            </p>

            <div className="mt-10 divide-y divide-[var(--border-hairline)]">
              {caseStudy.sections.map((sec) => (
                <section key={sec.heading} className="grid grid-cols-1 gap-4 py-8 lg:grid-cols-12">
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)] lg:col-span-4">
                    {sec.heading}
                  </h3>
                  <div className="space-y-3 text-sm leading-[1.8] text-[var(--text-secondary)] lg:col-span-8">
                    {sec.body.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-4 border-t border-[var(--border-strong)] pt-8">
              <h3 className="font-mono-tabular text-xs font-semibold tracking-[0.16em] text-[var(--accent-aqua)]">
                DELIVERABLES
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
                {caseStudy.deliverables.map((item, idx) => (
                  <li key={idx}>— {item}</li>
                ))}
              </ul>
            </div>
          </article>

          <section aria-label="Thông tin 5 thành viên đội">
            <h2 className="mb-5 font-display text-xl font-bold text-[var(--text-primary)]">
              Teammate · Đội {team.team_code}
            </h2>
            <TeammateGrid members={team.members} currentUserId={user.id} />
          </section>
        </div>
      )}
    </div>
  );
};
