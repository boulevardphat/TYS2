import React, { useEffect, useRef, useState } from 'react';
import { LogOut, Menu, User, X } from 'lucide-react';
import { ROUNDS_META } from '../../content/siteContent';
import { useAppState } from '../../context/AppStateContext';
import { formatVnDateShort } from '../../lib/validation';
import { WordmarkSlot } from './BrandSlot';

export const Header: React.FC = () => {
  const {
    route,
    navigate,
    isAuthenticated,
    user,
    signOut,
    setAuthModalOpen,
    getPhaseForRoute,
  } = useAppState();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (target: typeof route) => {
    setMobileMenuOpen(false);
    navigate(target);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[#041026]/68 backdrop-blur-md">
        <div className="mx-auto flex h-14 md:h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Logo — returns to main home page (/) */}
          <button
            type="button"
            onClick={() => handleNavClick('/')}
            className="flex items-center whitespace-nowrap shrink-0 py-1 transition-opacity hover:opacity-85 cursor-pointer"
            aria-label="Về trang chính"
          >
            <WordmarkSlot size="compact" />
          </button>

          {/* Right cluster: 4 round buttons aligned right + square avatar at far right (desktop only) */}
          <div className="flex items-center gap-2.5 md:gap-5 lg:gap-7 shrink-0">
            <nav
              aria-label="Điều hướng các vòng thi"
              className="hidden md:flex items-center gap-4 lg:gap-6 xl:gap-7"
            >
              {ROUNDS_META.map((round) => {
                const phase = getPhaseForRoute(round.route);
                const isLocked = phase?.state === 'locked';
                const isActive = route === round.route;
                const openDateLabel = formatVnDateShort(phase?.openDate ?? '');

                return (
                  <div key={round.id} className="group relative">
                    <button
                      type="button"
                      onClick={() => handleNavClick(round.route)}
                      aria-disabled={isLocked}
                      className={`relative py-2 text-xs lg:text-[13px] xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isLocked
                          ? 'opacity-45 text-[var(--text-secondary)] hover:opacity-75'
                          : isActive
                          ? 'text-[var(--accent-mint)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span>{round.navLabel}</span>
                    </button>

                    {isLocked && (
                      <div
                        role="tooltip"
                        className="pointer-events-none invisible absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[#041026]/95 px-3 py-1.5 text-xs font-mono-tabular text-[var(--text-primary)] opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 whitespace-nowrap"
                      >
                        Mở ngày {openDateLabel}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Square avatar only at far right on desktop (already inside mobile menu on < md) */}
            {isAuthenticated ? (
              <div className="relative hidden md:block" ref={accountRef}>
                <button
                  type="button"
                  onClick={() => setAccountMenuOpen((v) => !v)}
                  className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[#1a66a4]/35 font-display text-xs font-bold text-[var(--accent-ice)] transition-colors hover:border-[var(--accent-mint)] cursor-pointer"
                  aria-expanded={accountMenuOpen}
                  aria-haspopup="menu"
                  aria-label="Mở menu tài khoản"
                  title={user.email}
                >
                  {user.avatar_initials}
                </button>

                {accountMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-1.5 w-60 rounded-[var(--radius-card)] border border-[var(--border-strong)] bg-[#041026]/95 p-1.5 backdrop-blur-md"
                  >
                    <div className="border-b border-[var(--border-hairline)] px-3 py-2.5">
                      <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                        {user.full_name}
                      </p>
                      <p className="truncate text-xs text-[var(--text-secondary)]">
                        {user.email}
                      </p>
                      <p className="mt-1 font-mono-tabular text-[11px] text-[var(--accent-mint)]">
                        Mã: {user.candidate_code}
                      </p>
                    </div>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        navigate('/profile');
                      }}
                      className="mt-1 flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-sm text-[var(--text-primary)] transition-colors hover:bg-[#1a66a4]/30 cursor-pointer"
                    >
                      <User size={15} strokeWidth={1.75} aria-hidden="true" className="opacity-80" />
                      <span>Hồ sơ &amp; Trạng thái</span>
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setAccountMenuOpen(false);
                        signOut();
                      }}
                      className="flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-sm text-[var(--status-danger)] transition-colors hover:bg-[#f27474]/12 cursor-pointer"
                    >
                      <LogOut size={15} strokeWidth={1.75} aria-hidden="true" />
                      <span>Đăng xuất</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="h-10 rounded-[var(--radius-button)] border border-[var(--accent-mint)] bg-[var(--accent-mint)]/12 px-3.5 text-xs font-semibold text-[var(--accent-ice)] transition-colors hover:bg-[var(--accent-mint)] hover:text-[#041026] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Đăng nhập
              </button>
            )}

            {/* Frameless 3-bar mobile menu icon */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex md:hidden h-10 w-10 items-center justify-end bg-transparent p-0 text-[var(--text-primary)] transition-colors hover:text-[var(--accent-mint)] cursor-pointer"
              aria-label="Mở menu điều hướng"
            >
              <Menu size={24} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Thumb-friendly full-height Mobile Slide-in Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-[#020816]/82 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside
            aria-label="Menu di động"
            className="absolute inset-y-0 right-0 flex h-[100svh] w-[82vw] max-w-[320px] flex-col border-l border-[var(--border-strong)] bg-[#041026]/96 backdrop-blur-md"
          >
            <div className="flex h-14 items-center justify-between border-b border-[var(--border-hairline)] px-5">
              <button
                type="button"
                onClick={() => handleNavClick('/')}
                className="flex items-center py-1 transition-opacity hover:opacity-85 cursor-pointer"
                aria-label="Về trang chính"
              >
                <WordmarkSlot size="compact" />
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-end bg-transparent p-0 text-[var(--text-primary)] transition-colors hover:text-[var(--accent-mint)] cursor-pointer"
                aria-label="Đóng menu điều hướng"
                title="Đóng"
              >
                <X size={22} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-3">
              <div className="flex flex-col divide-y divide-[var(--border-hairline)]/65">
                <button
                  type="button"
                  onClick={() => handleNavClick('/')}
                  className={`flex min-h-[54px] items-center justify-between py-3 text-left text-base font-medium cursor-pointer ${
                    route === '/' || route === '/main'
                      ? 'text-[var(--accent-mint)]'
                      : 'text-[var(--text-primary)]'
                  }`}
                >
                  <span>Trang chính</span>
                  <span className="font-mono-tabular text-xs text-[var(--text-muted)]">
                    {route === '/' || route === '/main' ? '•' : '→'}
                  </span>
                </button>

                {ROUNDS_META.map((round, idx) => {
                  const phase = getPhaseForRoute(round.route);
                  const isLocked = phase?.state === 'locked';
                  const isActive = route === round.route;
                  const openDateLabel = formatVnDateShort(phase?.openDate ?? '');

                  return (
                    <button
                      key={round.id}
                      type="button"
                      onClick={() => handleNavClick(round.route)}
                      className={`flex min-h-[58px] items-center justify-between py-3 text-left cursor-pointer ${
                        isLocked
                          ? 'opacity-50 text-[var(--text-secondary)]'
                          : isActive
                          ? 'text-[var(--accent-mint)]'
                          : 'text-[var(--text-primary)]'
                      }`}
                    >
                      <span className="flex items-baseline gap-3.5">
                        <span className="font-display text-lg font-extrabold opacity-70">
                          0{idx + 1}
                        </span>
                        <span className="text-base font-semibold">{round.navLabel}</span>
                      </span>
                      <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                        {isLocked ? `Mở ${openDateLabel}` : isActive ? 'Đang xem' : '→'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </nav>

            {/* Bottom thumb-zone: single compact row combining avatar, profile info, and icon actions */}
            <div className="border-t border-[var(--border-hairline)] px-4 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))]">
              {isAuthenticated ? (
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex min-w-0 flex-1 items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[#1a66a4]/35 font-display text-xs font-bold text-[var(--accent-ice)]">
                      {user.avatar_initials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[var(--text-primary)] leading-tight">
                        {user.full_name}
                      </p>
                      <p className="truncate font-mono-tabular text-[11px] text-[var(--accent-mint)]">
                        {user.candidate_code}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleNavClick('/profile')}
                      className="flex h-9 w-9 items-center justify-center bg-transparent text-[var(--text-primary)] transition-colors hover:text-[var(--accent-mint)] cursor-pointer"
                      aria-label="Xem hồ sơ thí sinh"
                      title="Hồ sơ"
                    >
                      <User size={19} strokeWidth={1.75} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        signOut();
                      }}
                      className="flex h-9 w-9 items-center justify-center bg-transparent text-[var(--status-danger)] transition-opacity hover:opacity-80 cursor-pointer"
                      aria-label="Đăng xuất"
                      title="Đăng xuất"
                    >
                      <LogOut size={19} strokeWidth={1.75} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setAuthModalOpen(true);
                  }}
                  className="min-h-[48px] w-full rounded-[var(--radius-button)] border border-[var(--accent-mint)] bg-[var(--accent-mint)] px-4 text-sm font-semibold text-[#041026] cursor-pointer"
                >
                  Đăng nhập bằng Google
                </button>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
