import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { formatSlotDateDisplay, formatVnDateShort } from '../lib/validation';

export const ProfilePage: React.FC = () => {
  const {
    isAuthenticated,
    setAuthModalOpen,
    user,
    config,
    application,
    booking,
    interviewSlots,
    team,
    caseUnlock,
    navigate,
    pushToast,
  } = useAppState();

  const [copied, setCopied] = useState(false);

  const bookedSlot = interviewSlots.find((s) => s.id === booking?.slot_id) ?? null;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(user.candidate_code);
      setCopied(true);
      pushToast(`Đã sao chép mã thí sinh ${user.candidate_code}.`, 'success');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      pushToast('Không thể sao chép tự động.', 'warning');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20">
        <div className="glass-plane rounded-[var(--radius-panel)] border border-[var(--border-hairline)] p-6 text-center sm:p-10">
          <p className="font-mono-tabular text-xs font-semibold text-[var(--status-warning)]">
            YÊU CẦU ĐĂNG NHẬP
          </p>
          <h1 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)]">
            Hồ sơ &amp; Trạng thái
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Đăng nhập bằng tài khoản Google để xem mã thí sinh, tiến độ 4 vòng thi và thông báo từ Ban Tổ Chức.
          </p>
          <button
            type="button"
            onClick={() => setAuthModalOpen(true)}
            className="tys2-shine mt-6 min-h-[48px] w-full sm:w-auto rounded-[var(--radius-button)] bg-[#0b7a68] px-6 py-3 text-sm font-semibold text-white hover:bg-[#096456] cursor-pointer"
          >
            Đăng nhập bằng Google
          </button>
        </div>
      </div>
    );
  }

  const isEliminated =
    user.status === 'eliminated_r1' ||
    user.status === 'eliminated_r2' ||
    user.status === 'eliminated_r3';
  const isPassed =
    user.status === 'passed_r1' ||
    user.status === 'passed_r2' ||
    user.status === 'passed_r3';

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-16">
      <section className="glass-plane overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-hairline)]">
        <div className="flex flex-col gap-5 border-b border-[var(--border-hairline)] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="flex items-center gap-4 sm:gap-5 min-w-0">
            <span className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[#0b7a68]/25 bg-[#0b7a68]/10 font-display text-base sm:text-lg font-bold text-[#0b7a68]">
              {user.avatar_initials}
            </span>
            <div className="min-w-0">
              <h1 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] truncate">
                {user.full_name}
              </h1>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] truncate">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4 sm:flex-col sm:items-end sm:gap-1 sm:border-t-0 sm:pt-0">
            <span className="text-xs text-[var(--text-muted)]">Mã thí sinh</span>
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex min-h-[36px] items-center gap-2 font-mono-tabular text-sm font-semibold text-[var(--accent-mint)] transition-opacity hover:opacity-85 cursor-pointer"
              aria-label="Sao chép mã thí sinh"
              title={copied ? 'Đã sao chép mã' : 'Sao chép mã thí sinh'}
            >
              <span>{user.candidate_code}</span>
              {copied ? (
                <Check size={15} strokeWidth={2} aria-hidden="true" />
              ) : (
                <Copy size={15} strokeWidth={1.75} aria-hidden="true" className="opacity-80" />
              )}
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-10">
          <h2 className="font-display text-xs font-bold tracking-[0.18em] text-[var(--text-muted)]">
            TIẾN ĐỘ CUỘC THI
          </h2>

          <div className="mt-4 sm:mt-5 divide-y divide-[var(--border-hairline)] text-sm">
            <div className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:py-5">
              <span className="font-medium text-[var(--text-primary)]">
                V1 — CV Application &amp; Aptitude Test
              </span>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm">
                {application ? (
                  <>
                    <span className="text-[var(--accent-mint)]">Đã nộp CV</span>
                    <button
                      type="button"
                      onClick={() => navigate('/cv-apt')}
                      className="inline-flex min-h-[40px] sm:min-h-0 items-center border-b border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      Xem / Sửa ↗
                    </button>
                    <span className="text-[var(--text-muted)]" aria-hidden="true">·</span>
                    <span
                      className={
                        application.apt_self_confirmed
                          ? 'text-[var(--accent-mint)]'
                          : 'text-[var(--text-muted)]'
                      }
                    >
                      {application.apt_self_confirmed
                        ? 'Đã đánh dấu Apt'
                        : 'Chưa đánh dấu Apt'}
                    </span>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => navigate('/cv-apt')}
                    className="inline-flex min-h-[44px] sm:min-h-0 items-center text-[var(--status-warning)] hover:underline cursor-pointer"
                  >
                    Chưa nộp hồ sơ Vòng 1 →
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:py-5">
              <span className="font-medium text-[var(--text-primary)]">V2 — Individual Interview</span>
              <div className="text-xs sm:text-sm">
                {bookedSlot ? (
                  <button
                    type="button"
                    onClick={() => navigate('/interview')}
                    className="inline-flex min-h-[44px] sm:min-h-0 items-center text-left font-mono-tabular text-[var(--accent-mint)] hover:underline cursor-pointer"
                  >
                    {bookedSlot.start_time} {formatSlotDateDisplay(bookedSlot.slot_date)} ({bookedSlot.format})
                  </button>
                ) : config.phase_r2 === 'open' ? (
                  <button
                    type="button"
                    onClick={() => navigate('/interview')}
                    className="inline-flex min-h-[44px] sm:min-h-0 items-center text-[var(--status-warning)] hover:underline cursor-pointer"
                  >
                    Chưa chọn khung giờ →
                  </button>
                ) : (
                  <span className="font-mono-tabular text-[var(--text-muted)]">
                    Mở ngày {formatVnDateShort(config.open_date_r2)}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:py-5">
              <span className="font-medium text-[var(--text-primary)]">V3 — Assessment Center</span>
              <div className="text-xs sm:text-sm">
                {config.phase_r3 === 'open' ? (
                  <button
                    type="button"
                    onClick={() => navigate('/assessment')}
                    className="inline-flex min-h-[44px] sm:min-h-0 items-center text-left text-[var(--text-primary)] hover:text-[var(--accent-mint)] cursor-pointer"
                  >
                    Đội {team.team_code} · {caseUnlock ? 'Đã mở đề' : 'Chưa mở đề'}
                  </button>
                ) : (
                  <span className="font-mono-tabular text-[var(--text-muted)]">
                    Mở ngày {formatVnDateShort(config.open_date_r3)}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:py-5">
              <span className="font-medium text-[var(--text-primary)]">V4 — Final Night</span>
              <div className="text-xs sm:text-sm">
                {config.phase_r4 === 'open' ? (
                  <button
                    type="button"
                    onClick={() => navigate('/final')}
                    className="inline-flex min-h-[44px] sm:min-h-0 items-center text-[var(--accent-mint)] hover:underline cursor-pointer"
                  >
                    Xem thông tin Final Night →
                  </button>
                ) : (
                  <span className="font-mono-tabular text-[var(--text-muted)]">
                    Mở ngày {formatVnDateShort(config.open_date_r4)}
                  </span>
                )}
              </div>
            </div>
          </div>

          {config.show_result_banner && (isPassed || isEliminated) && (
            <div
              className={`mt-6 sm:mt-8 rounded-[var(--radius-card)] border p-5 sm:p-6 ${
                isPassed
                  ? 'border-[#0b7a68]/30 bg-[#e6f7f3]'
                  : 'border-[var(--border-hairline)] bg-white/85'
              }`}
            >
              <h3
                className={`font-display text-lg font-bold ${
                  isPassed ? 'text-[var(--accent-mint)]' : 'text-[var(--text-primary)]'
                }`}
              >
                {isPassed ? 'Chúc mừng' : 'Rất tiếc'}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {isPassed
                  ? 'Bạn đã đủ điều kiện bước tiếp vào vòng trong của THE YNSIGHT #2. Vui lòng theo dõi email và thực hiện bước tiếp theo đúng hạn.'
                  : 'Cảm ơn bạn đã đồng hành cùng THE YNSIGHT #2. Hẹn gặp lại bạn ở những chặng đường và mùa giải tiếp theo của YHR.'}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
