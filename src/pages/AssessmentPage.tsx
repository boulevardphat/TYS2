import React from 'react';
import { Download } from 'lucide-react';
import { SplitRoundLayout } from '../components/layout/SplitRoundLayout';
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
          ? 'Vui lòng đăng nhập để mở đề.'
          : 'Không thể mở đề lúc này.',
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
    pushToast('Đã tải đề bài.', 'success');
  };

  const roundInfo = (
    <div>
      <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
        {isAuthenticated ? 'THÔNG TIN ĐỘI' : 'THÔNG TIN VÒNG'}
      </h2>
      <dl className="mt-4 divide-y divide-[var(--border-hairline)] text-sm">
        {isAuthenticated ? (
          <>
            <div className="py-3.5 first:pt-1">
              <dt className="text-xs text-[var(--text-muted)]">Đội</dt>
              <dd className="mt-1 font-display text-base font-bold text-[var(--text-primary)]">
                {team.team_code} · {team.team_name}
              </dd>
            </div>
            <div className="py-3.5">
              <dt className="text-xs text-[var(--text-muted)]">Trạng thái đề</dt>
              <dd className="mt-1 font-semibold text-[var(--text-primary)]">
                {caseUnlock ? 'Đã mở' : 'Chưa mở'}
              </dd>
            </div>
            <div className="py-3.5">
              <dt className="text-xs text-[var(--text-muted)]">Cập nhật</dt>
              <dd className="mt-1 tabular-nums text-[var(--text-secondary)]">
                {caseUnlock
                  ? `${formatVnDateTime(caseUnlock.opened_at)} · ${caseUnlock.opened_by_name}`
                  : 'Mọi thành viên đều có quyền mở đề'}
              </dd>
            </div>
            <div className="py-3.5 last:pb-1">
              <dt className="text-xs text-[var(--text-muted)]">Thời gian</dt>
              <dd className="mt-1 tabular-nums font-semibold text-[var(--text-primary)]">
                18/4/2027 (dự kiến)
              </dd>
            </div>
          </>
        ) : (
          <>
            <div className="py-3.5 first:pt-1">
              <dt className="text-xs text-[var(--text-muted)]">Thời gian</dt>
              <dd className="mt-1 tabular-nums font-semibold text-[var(--text-primary)]">
                18/4/2027 (dự kiến)
              </dd>
            </div>
            <div className="py-3.5">
              <dt className="text-xs text-[var(--text-muted)]">Hình thức</dt>
              <dd className="mt-1 font-semibold text-[var(--text-primary)]">
                Group Discussion Case &amp; Individual Case
              </dd>
            </div>
            <div className="py-3.5 last:pb-1">
              <dt className="text-xs text-[var(--text-muted)]">Quy mô</dt>
              <dd className="mt-1 font-semibold text-[var(--text-primary)]">
                Top 30 · 6 đội × 5 thành viên
              </dd>
            </div>
          </>
        )}
      </dl>
    </div>
  );

  const teammateSection = isAuthenticated ? (
    <section aria-label="Thành viên đội">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
        <h2 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
          THÀNH VIÊN ĐỘI
        </h2>
        <span className="font-mono-tabular text-xs text-[var(--text-secondary)]">
          {team.members.length} thành viên · {team.team_code}
        </span>
      </div>
      <TeammateGrid members={team.members} currentUserId={user.id} />
    </section>
  ) : undefined;

  return (
    <SplitRoundLayout
      kicker="VÒNG 03"
      title="Assessment Center"
      meta="Vòng thi nhóm · 18/4/2027 · 6 đội × 5"
      asideSpan={5}
      stretch
      infoColumn={roundInfo}
      afterGrid={teammateSection}
    >
      {!isAuthenticated ? (
        <div className="my-auto py-6 sm:py-10">
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[var(--status-warning)]">
            YÊU CẦU ĐĂNG NHẬP
          </h2>
          <p className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Đăng nhập để xem đội và mở đề thi
          </p>
          <button
            type="button"
            onClick={() => setAuthModalOpen(true)}
            className="tys2-shine mt-6 min-h-[48px] rounded-[var(--radius-button)] bg-[#0b7a68] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#096456] cursor-pointer"
          >
            Đăng nhập bằng Google
          </button>
        </div>
      ) : (
        <div className="flex h-full flex-col justify-between gap-6">
          <div>
            <h2
              className={`font-display text-xs font-bold uppercase tracking-[0.18em] ${
                caseUnlock ? 'text-[var(--accent-mint)]' : 'text-[var(--text-muted)]'
              }`}
            >
              {caseUnlock ? `ĐỀ BÀI · ${caseStudy.code}` : 'ĐỀ BÀI'}
            </h2>

            <p className="mt-3 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
              {caseUnlock ? 'Group Discussion Case' : 'Đề bài chưa mở'}
            </p>

            {caseUnlock && (
              <dl className="mt-5 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] text-sm">
                <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <dt className="text-xs text-[var(--text-muted)]">Tệp đề bài</dt>
                  <dd className="font-mono-tabular font-semibold text-[var(--text-primary)]">
                    {caseStudy.pdf_file_name}
                  </dd>
                </div>
                <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <dt className="text-xs text-[var(--text-muted)]">Mở bởi</dt>
                  <dd className="font-semibold text-[var(--text-primary)]">
                    {caseUnlock.opened_by_name}
                  </dd>
                </div>
              </dl>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[var(--border-hairline)] pt-5">
            {!caseUnlock ? (
              <button
                type="button"
                onClick={handleUnlock}
                className="tys2-shine tys2-shine-idle min-h-[48px] w-full sm:w-auto rounded-[var(--radius-button)] bg-[#0b7a68] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#096456] cursor-pointer"
              >
                Mở đề
              </button>
            ) : (
              <button
                type="button"
                onClick={handleDownloadBrief}
                className="tys2-shine inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[var(--radius-button)] bg-[#0b7a68] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#096456] cursor-pointer"
              >
                <Download size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Tải đề bài PDF</span>
              </button>
            )}
          </div>
        </div>
      )}
    </SplitRoundLayout>
  );
};
