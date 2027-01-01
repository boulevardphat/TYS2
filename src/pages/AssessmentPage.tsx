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
        <div className="glass-plane rounded-[var(--radius-panel)] border border-[var(--border-hairline)] p-10 text-center">
          <p className="font-mono-tabular text-xs font-semibold text-[var(--status-warning)]">
            YÊU CẦU ĐĂNG NHẬP
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold text-[var(--text-primary)]">
            Assessment Center
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            18/4/2027 (dự kiến) · Top 30 chia thành 06 đội tham gia Group Discussion Case &amp; Individual Case.
          </p>
          <button
            type="button"
            onClick={() => setAuthModalOpen(true)}
            className="tys2-shine mt-8 rounded-[var(--radius-button)] bg-[#0b7a68] px-7 py-3 text-sm font-semibold text-white hover:bg-[#096456] cursor-pointer"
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

      <div className="mt-10 space-y-12">
        <article className="glass-plane rounded-[var(--radius-panel)] border border-[var(--border-hairline)] p-6 sm:p-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p
                className={`font-mono-tabular text-xs font-semibold tracking-[0.16em] ${
                  caseUnlock ? 'text-[var(--accent-mint)]' : 'text-[var(--text-muted)]'
                }`}
              >
                {caseUnlock ? caseStudy.code : 'CHƯA MỞ ĐỀ'}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                {caseUnlock ? caseStudy.title : 'Đề bài chưa được mở'}
              </h2>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center shrink-0">
              {!caseUnlock && (
                <button
                  type="button"
                  onClick={handleUnlock}
                  className="tys2-shine tys2-shine-idle inline-flex items-center justify-center rounded-[var(--radius-button)] border border-[#0b7a68] bg-[#0b7a68] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#096456] whitespace-nowrap cursor-pointer"
                >
                  Mở đề
                </button>
              )}

              <button
                type="button"
                onClick={handleDownloadBrief}
                disabled={!caseUnlock}
                aria-disabled={!caseUnlock}
                className={`inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] border px-5 py-3 text-xs font-semibold whitespace-nowrap ${
                  caseUnlock
                    ? 'tys2-shine border-[#0b7a68] bg-[#0b7a68] text-white hover:bg-[#096456] cursor-pointer'
                    : 'border-[var(--border-hairline)] bg-[#dce5ec] text-[#6d8299] opacity-80 cursor-not-allowed'
                }`}
              >
                <Download size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>Tải PDF đề bài (Signed)</span>
              </button>
            </div>
          </div>
        </article>

        <section aria-label="Thông tin 5 thành viên đội">
          <h2 className="mb-5 font-display text-xl font-bold text-[var(--text-primary)]">
            Teammate · Đội {team.team_code}
          </h2>
          <TeammateGrid members={team.members} currentUserId={user.id} />
        </section>
      </div>
    </div>
  );
};
