import React, { useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import type { ContestantStatus, PhaseState } from '../../types/app';

const STATUS_OPTIONS: { value: ContestantStatus; label: string }[] = [
  { value: 'registered', label: 'registered' },
  { value: 'submitted_r1', label: 'submitted_r1' },
  { value: 'passed_r1', label: 'passed_r1' },
  { value: 'eliminated_r1', label: 'eliminated_r1' },
  { value: 'passed_r2', label: 'passed_r2' },
  { value: 'eliminated_r2', label: 'eliminated_r2' },
  { value: 'passed_r3', label: 'passed_r3' },
  { value: 'eliminated_r3', label: 'eliminated_r3' },
];

export const PreviewControlDrawer: React.FC = () => {
  const {
    config,
    updateConfig,
    user,
    updateUserStatus,
    isAuthenticated,
    signInWithGoogle,
    signOut,
    simulateInAppBrowser,
    setSimulateInAppBrowser,
    resetTeamCaseUnlock,
    resetAllDemoData,
    navigate,
    route,
  } = useAppState();

  const [open, setOpen] = useState(false);

  const cyclePhase = (current: PhaseState): PhaseState => {
    if (current === 'locked') return 'open';
    if (current === 'open') return 'closed';
    return 'locked';
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`fixed right-3 z-40 inline-flex min-h-[36px] items-center gap-1.5 border border-[var(--border-strong)] bg-[#041026]/92 px-2.5 py-1 font-mono-tabular text-[10px] font-semibold tracking-[0.08em] text-[var(--text-secondary)] backdrop-blur-md transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--text-primary)] sm:bottom-4 sm:right-4 sm:min-h-[40px] sm:px-3.5 sm:py-2 sm:text-[11px] cursor-pointer ${
          route === '/cv-apt'
            ? 'bottom-[max(4.25rem,calc(env(safe-area-inset-bottom)+3.75rem))]'
            : 'bottom-[max(0.75rem,env(safe-area-inset-bottom))]'
        }`}
        aria-label="Mở bảng điều khiển xem trước cấu hình BTC"
        title="Cấu hình xem trước"
      >
        <SlidersHorizontal size={14} strokeWidth={1.75} aria-hidden="true" />
        <span className="hidden sm:inline">CONFIG</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-[#020816]/75 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <aside
            aria-label="Bảng điều khiển cấu hình BTC"
            className="absolute inset-y-0 right-0 flex h-[100svh] w-full max-w-sm flex-col border-l border-[var(--border-strong)] bg-[#041026]/95 backdrop-blur-md"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-5 pb-4 pt-[max(1rem,env(safe-area-inset-top))]">
              <div>
                <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                  Cấu hình xem trước
                </h2>
                <p className="text-xs text-[var(--text-muted)]">app_config &amp; status</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-10 w-10 items-center justify-center bg-transparent text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-mint)] cursor-pointer"
                aria-label="Đóng bảng cấu hình"
                title="Đóng"
              >
                <X size={20} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-6 text-sm">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--border-hairline)]">
                <button
                  type="button"
                  onClick={() => {
                    navigate('/');
                    setOpen(false);
                  }}
                  className="flex-1 border border-[var(--border-hairline)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-mint)] cursor-pointer"
                >
                  Starting Zone (/)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (isAuthenticated) signOut();
                    else signInWithGoogle();
                  }}
                  className="flex-1 border border-[var(--border-hairline)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-mint)] cursor-pointer"
                >
                  {isAuthenticated ? 'Đăng xuất' : 'Đăng nhập demo'}
                </button>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xs font-semibold text-[var(--text-secondary)]">
                  Trạng thái các vòng (phase_r1 → r4)
                </h3>
                {(
                  [
                    ['phase_r1', 'V1 · CV Application & Aptitude Test'],
                    ['phase_r2', 'V2 · Individual Interview'],
                    ['phase_r3', 'V3 · Assessment Center'],
                    ['phase_r4', 'V4 · Final Night'],
                  ] as const
                ).map(([key, label]) => {
                  const val = config[key];
                  return (
                    <div
                      key={key}
                      className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)]/60 pb-2"
                    >
                      <span className="truncate text-xs text-[var(--text-primary)]">{label}</span>
                      <button
                        type="button"
                        onClick={() => updateConfig({ [key]: cyclePhase(val) })}
                        className={`shrink-0 border px-2.5 py-1 font-mono-tabular text-[11px] font-medium cursor-pointer ${
                          val === 'open'
                            ? 'border-[#6fe7c9]/50 bg-[#6fe7c9]/12 text-[var(--accent-mint)]'
                            : val === 'closed'
                            ? 'border-[#f27474]/45 bg-[#f27474]/10 text-[var(--status-danger)]'
                            : 'border-[var(--border-hairline)] text-[var(--text-muted)]'
                        }`}
                      >
                        {val}
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="preview-status-select"
                  className="block text-xs font-semibold text-[var(--text-secondary)]"
                >
                  profiles.status
                </label>
                <select
                  id="preview-status-select"
                  value={user.status}
                  onChange={(e) => updateUserStatus(e.target.value as ContestantStatus)}
                  className="w-full border border-[var(--border-hairline)] bg-[#06142e] px-3 py-2 font-mono-tabular text-xs text-[var(--text-primary)] focus:border-[var(--accent-mint)] focus:outline-none"
                >
                  {STATUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="preview-apt-url"
                  className="block text-xs font-semibold text-[var(--text-secondary)]"
                >
                  apt_test_url
                </label>
                <input
                  id="preview-apt-url"
                  type="url"
                  value={config.apt_test_url}
                  placeholder="Để trống để xem trạng thái chờ"
                  onChange={(e) => updateConfig({ apt_test_url: e.target.value })}
                  className="w-full border border-[var(--border-hairline)] bg-[#06142e] px-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-mint)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    updateConfig({
                      apt_test_url: config.apt_test_url
                        ? ''
                        : 'https://forms.gle/example-tys2-aptitude-test',
                    })
                  }
                  className="text-[11px] font-medium text-[var(--accent-mint)] hover:underline cursor-pointer"
                >
                  {config.apt_test_url ? 'Xoá link mẫu' : 'Gắn link mẫu'}
                </button>
              </div>

              <div className="space-y-2.5 border-t border-[var(--border-hairline)] pt-4">
                {(
                  [
                    ['show_tagline', 'show_tagline'],
                    ['show_result_banner', 'show_result_banner'],
                    ['show_finalists', 'show_finalists'],
                  ] as const
                ).map(([key, label]) => (
                  <label
                    key={key}
                    className="flex cursor-pointer items-center justify-between gap-3 font-mono-tabular text-xs text-[var(--text-primary)]"
                  >
                    <span>{label}</span>
                    <input
                      type="checkbox"
                      checked={config[key]}
                      onChange={(e) => updateConfig({ [key]: e.target.checked })}
                      className="h-4 w-4 accent-[#6fe7c9]"
                    />
                  </label>
                ))}

                <label className="flex cursor-pointer items-center justify-between gap-3 text-xs text-[var(--text-primary)]">
                  <span>Giả lập In-App Browser</span>
                  <input
                    type="checkbox"
                    checked={simulateInAppBrowser}
                    onChange={(e) => setSimulateInAppBrowser(e.target.checked)}
                    className="h-4 w-4 accent-[#f4b860]"
                  />
                </label>
              </div>

              <div className="flex flex-col gap-2 border-t border-[var(--border-hairline)] pt-4">
                <button
                  type="button"
                  onClick={() => {
                    resetTeamCaseUnlock();
                    setOpen(false);
                  }}
                  className="w-full border border-[var(--border-hairline)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  Đặt lại chưa mở đề V3
                </button>
                <button
                  type="button"
                  onClick={resetAllDemoData}
                  className="w-full border border-[#f27474]/40 px-3 py-2 text-xs font-medium text-[var(--status-danger)] hover:bg-[#f27474]/10 cursor-pointer"
                >
                  Khôi phục mặc định
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
