import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronRight, LogOut, Menu, User, X } from 'lucide-react';
import { MAIN_NAV_SECTIONS, type MainSectionId } from '../../content/siteContent';
import { useAppState } from '../../context/AppStateContext';
import { WordmarkSlot } from './BrandSlot';

type HeaderLogoMode = 'hidden' | 'badge' | 'compact';

export const Header: React.FC = () => {
  const {
    route,
    navigate,
    isAuthenticated,
    user,
    signOut,
    setAuthModalOpen,
  } = useAppState();

  const [menuMounted, setMenuMounted] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<MainSectionId>('gioi-thieu');
  const [logoMode, setLogoMode] = useState<HeaderLogoMode>(() =>
    route === '/' || route === '/main' ? 'hidden' : 'compact'
  );
  const [navPositions, setNavPositions] = useState<{ centerX: number; rightX: number } | null>(null);
  const [navReady, setNavReady] = useState(false);
  const pendingSectionRef = useRef<MainSectionId | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const headerInnerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const rightClusterRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const openMobileMenu = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMenuMounted(true);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setMenuVisible(true);
      });
    });
  };

  const closeMobileMenu = () => {
    setMenuVisible(false);
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setMenuMounted(false);
      closeTimerRef.current = null;
    }, 300);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  // Lock scroll while drawer is visible and unlock immediately when closing starts so anchor scrolling never stalls
  useEffect(() => {
    if (!menuVisible) return;
    const prev = document.body.style.overflow;
    const scrollEl = document.getElementById('app-scroll-container');
    const prevContainerOverflow = scrollEl?.style.overflowY ?? '';
    document.body.style.overflow = 'hidden';
    if (scrollEl) {
      scrollEl.style.overflowY = 'hidden';
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMobileMenu();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      if (scrollEl) {
        scrollEl.style.overflowY = prevContainerOverflow;
      }
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuVisible]);

  const isMainRoute = route === '/' || route === '/main';

  // Track Logo 2 (hero) and Logo 3 (footer) visibility to drive Header Logo 1 states:
  // - All non-main pages -> always compact small header logo
  // - Logo 2 visible -> hide Logo 1
  // - Logo 3 visible -> compact Logo 1 inside header bar
  // - Neither visible -> larger square badge protruding below header bar
  useEffect(() => {
    if (!isMainRoute) {
      setLogoMode('compact');
      return;
    }

    let rafId: number | null = null;

    const isElementInViewport = (el: Element, topBound: number, bottomBound: number) => {
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return false;
      return rect.bottom > topBound && rect.top < bottomBound;
    };

    const evaluateLogoMode = () => {
      rafId = null;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 64;

      const heroLogos = document.querySelectorAll('[data-brand-logo="hero"]');
      let heroVisible = false;
      heroLogos.forEach((el) => {
        if (isElementInViewport(el, headerHeight * 0.5, vh)) {
          heroVisible = true;
        }
      });

      if (heroVisible) {
        setLogoMode((prev) => (prev === 'hidden' ? prev : 'hidden'));
        return;
      }

      const footerLogos = document.querySelectorAll('[data-brand-logo="footer"]');
      let footerVisible = false;
      footerLogos.forEach((el) => {
        if (isElementInViewport(el, 0, vh)) {
          footerVisible = true;
        }
      });

      const nextMode: HeaderLogoMode = footerVisible ? 'compact' : 'badge';
      setLogoMode((prev) => (prev === nextMode ? prev : nextMode));
    };

    const scheduleEvaluate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(evaluateLogoMode);
    };

    evaluateLogoMode();
    const t = window.setTimeout(evaluateLogoMode, 120);
    const scrollEl = document.getElementById('app-scroll-container');
    window.addEventListener('scroll', scheduleEvaluate, { passive: true });
    scrollEl?.addEventListener('scroll', scheduleEvaluate, { passive: true });
    window.addEventListener('resize', scheduleEvaluate, { passive: true });

    return () => {
      window.clearTimeout(t);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleEvaluate);
      scrollEl?.removeEventListener('scroll', scheduleEvaluate);
      window.removeEventListener('resize', scheduleEvaluate);
    };
  }, [isMainRoute, route]);

  // Measure exact centerX and rightX pixel positions so desktop nav slides purely on transform: translate3d
  useEffect(() => {
    const updatePositions = () => {
      const inner = headerInnerRef.current;
      const nav = navRef.current;
      const right = rightClusterRef.current;
      if (!inner || !nav || !right) return;
      if (nav.offsetWidth === 0) return;

      const innerRect = inner.getBoundingClientRect();
      const rightRect = right.getBoundingClientRect();
      const navWidth = nav.getBoundingClientRect().width;
      const gap = window.innerWidth >= 1024 ? 28 : 20;

      const centerX = Math.round((innerRect.width - navWidth) / 2);
      const rightX = Math.round(rightRect.left - innerRect.left - gap - navWidth);

      setNavPositions((prev) =>
        prev && prev.centerX === centerX && prev.rightX === rightX
          ? prev
          : { centerX, rightX }
      );
    };

    updatePositions();
    const rafEnable = window.requestAnimationFrame(() => {
      updatePositions();
      setNavReady(true);
    });

    window.addEventListener('resize', updatePositions, { passive: true });
    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updatePositions) : null;
    if (observer) {
      if (headerInnerRef.current) observer.observe(headerInnerRef.current);
      if (navRef.current) observer.observe(navRef.current);
      if (rightClusterRef.current) observer.observe(rightClusterRef.current);
    }

    return () => {
      window.cancelAnimationFrame(rafEnable);
      window.removeEventListener('resize', updatePositions);
      observer?.disconnect();
    };
  }, [isAuthenticated, route]);

  const scrollToMainSection = useCallback((sectionId: MainSectionId) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 64;
    const scrollEl = document.getElementById('app-scroll-container');
    const isContainerScrollable =
      scrollEl && window.getComputedStyle(scrollEl).overflowY !== 'visible' &&
      scrollEl.scrollHeight > scrollEl.clientHeight + 2;

    if (isContainerScrollable && scrollEl) {
      const top =
        el.getBoundingClientRect().top -
        scrollEl.getBoundingClientRect().top +
        scrollEl.scrollTop -
        headerHeight;
      scrollEl.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
    setActiveSection(sectionId);
  }, []);

  // Fulfill pending section jump after navigating back to MainPage from another route
  useEffect(() => {
    if (!isMainRoute || !pendingSectionRef.current) return;
    const targetId = pendingSectionRef.current;
    pendingSectionRef.current = null;
    const t = window.setTimeout(() => {
      window.requestAnimationFrame(() => scrollToMainSection(targetId));
    }, 60);
    return () => window.clearTimeout(t);
  }, [isMainRoute, scrollToMainSection]);

  // Track active MainPage section while scrolling
  useEffect(() => {
    if (!isMainRoute) return;
    let rafId: number | null = null;

    const evaluateActiveSection = () => {
      rafId = null;
      const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 64;
      const scrollEl = document.getElementById('app-scroll-container');
      const isContainerScrollable =
        scrollEl && window.getComputedStyle(scrollEl).overflowY !== 'visible' &&
        scrollEl.scrollHeight > scrollEl.clientHeight + 2;

      const atBottom = isContainerScrollable && scrollEl
        ? scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 24
        : window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24;

      if (atBottom) {
        setActiveSection('lien-he');
        return;
      }

      const probeY = headerHeight + 80;
      let current: MainSectionId = 'gioi-thieu';
      for (const sec of MAIN_NAV_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= probeY) {
          current = sec.id;
        }
      }
      setActiveSection(current);
    };

    const schedule = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(evaluateActiveSection);
    };

    evaluateActiveSection();
    const scrollEl = document.getElementById('app-scroll-container');
    window.addEventListener('scroll', schedule, { passive: true });
    scrollEl?.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      scrollEl?.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [isMainRoute]);

  const handleNavClick = (target: typeof route) => {
    if (menuMounted) {
      closeMobileMenu();
    }
    navigate(target);
  };

  const handleSectionClick = (sectionId: MainSectionId) => {
    const wasMenuOpen = menuMounted;
    if (wasMenuOpen) {
      closeMobileMenu();
    }
    if (isMainRoute) {
      if (wasMenuOpen) {
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => scrollToMainSection(sectionId));
        });
      } else {
        scrollToMainSection(sectionId);
      }
    } else {
      pendingSectionRef.current = sectionId;
      navigate('/');
    }
  };

  const centerNav = isMainRoute && logoMode === 'hidden';

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[#041026]/68 backdrop-blur-md"
      >
        <div
          ref={headerInnerRef}
          className="relative mx-auto flex h-14 md:h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10"
        >
          {/* Logo 1 slot — fixed header height placeholder so protruding square badge never shifts layout */}
          <div className="relative h-14 w-[82px] shrink-0 md:h-16 md:w-[98px] lg:w-[106px]">
            <button
              type="button"
              onClick={() => handleNavClick('/')}
              aria-hidden={logoMode === 'hidden'}
              tabIndex={logoMode === 'hidden' ? -1 : 0}
              aria-label="Về trang chính"
              data-logo-mode={logoMode}
              className={`absolute left-0 top-0 z-40 flex cursor-pointer items-center justify-center rounded-none transition-[width,height,padding,opacity,transform,background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                logoMode === 'hidden'
                  ? 'pointer-events-none h-14 w-[50px] scale-90 border border-t-0 border-transparent bg-transparent p-0 opacity-0 md:h-16 md:w-[56px]'
                  : logoMode === 'badge'
                  ? 'h-[78px] w-[78px] translate-y-0 scale-100 border border-t-0 border-[#6fe7c9]/40 bg-[linear-gradient(180deg,#082a60_0%,#041432_100%)] p-2 opacity-100 shadow-[0_14px_30px_-8px_rgba(2,10,28,0.88),0_0_22px_-10px_rgba(112,242,243,0.45)] hover:border-[#6fe7c9]/70 md:h-[96px] md:w-[96px] md:p-2.5 lg:h-[104px] lg:w-[104px]'
                  : 'h-14 w-[50px] scale-100 border border-t-0 border-transparent bg-transparent p-0 opacity-100 hover:opacity-85 md:h-16 md:w-[56px]'
              }`}
            >
              <WordmarkSlot size={logoMode === 'badge' ? 'badge' : 'compact'} />
            </button>
          </div>

          {/* Desktop nav: centered at top of MainPage, slides monotonically right on a single GPU transform */}
          <nav
            ref={navRef}
            aria-label="Điều hướng các mục trên trang chính"
            style={
              navPositions
                ? {
                    transform: `translate3d(${
                      centerNav ? navPositions.centerX : navPositions.rightX
                    }px, -50%, 0)`,
                  }
                : {
                    left: '50%',
                    transform: 'translate3d(-50%, -50%, 0)',
                    visibility: 'hidden',
                  }
            }
            className={`absolute left-0 top-1/2 z-30 hidden md:flex items-center gap-4 lg:gap-6 xl:gap-7 will-change-transform ${
              navReady && navPositions
                ? 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
                : 'transition-none'
            }`}
          >
            {MAIN_NAV_SECTIONS.map((section) => {
              const isActive = isMainRoute && activeSection === section.id;

              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => handleSectionClick(section.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-2 text-xs lg:text-[13px] xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[var(--accent-mint)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{section.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right cluster: profile/login button + mobile menu trigger */}
          <div ref={rightClusterRef} className="flex items-center gap-2.5 md:gap-5 lg:gap-7 shrink-0">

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
              onClick={openMobileMenu}
              className="inline-flex md:hidden h-10 w-10 items-center justify-end bg-transparent p-0 text-[var(--text-primary)] transition-colors hover:text-[var(--accent-mint)] cursor-pointer"
              aria-label="Mở menu điều hướng"
              aria-expanded={menuVisible}
            >
              <Menu size={24} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Thumb-friendly full-height Mobile Slide-in Drawer with guaranteed two-phase open/close animation */}
      {menuMounted && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className={`tys2-drawer-backdrop absolute inset-0 bg-[#020816]/82 backdrop-blur-sm ${
              menuVisible ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={closeMobileMenu}
            aria-hidden="true"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Menu di động"
            className={`tys2-drawer-panel absolute inset-y-0 right-0 flex w-[88vw] max-w-[360px] flex-col overflow-hidden border-l border-[var(--border-strong)] bg-[#041026]/96 backdrop-blur-md ${
              menuVisible ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-[var(--border-hairline)] px-4">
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
                onClick={closeMobileMenu}
                className={`inline-flex h-10 w-10 items-center justify-end bg-transparent p-0 text-[var(--text-primary)] transition-all duration-200 hover:text-[var(--accent-mint)] cursor-pointer ${
                  menuVisible ? 'rotate-0 opacity-100' : 'rotate-90 opacity-0'
                }`}
                aria-label="Đóng menu điều hướng"
                title="Đóng"
              >
                <X size={22} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Các mục trên trang chính"
              className="flex flex-1 flex-col justify-start overflow-y-auto overflow-x-hidden px-5 pt-2 pb-6"
            >
              <ul className="divide-y divide-[var(--border-hairline)]">
                {MAIN_NAV_SECTIONS.map((section, idx) => {
                  const isActive = isMainRoute && activeSection === section.id;
                  return (
                    <li
                      key={section.id}
                      className={`tys2-drawer-item ${
                        menuVisible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                      }`}
                      style={{ transitionDelay: menuVisible ? `${80 + idx * 35}ms` : '0ms' }}
                    >
                      <button
                        type="button"
                        onClick={() => handleSectionClick(section.id)}
                        aria-current={isActive ? 'location' : undefined}
                        className={`group flex min-h-[58px] w-full items-center justify-between gap-3 py-3 text-left transition-colors cursor-pointer ${
                          isActive
                            ? 'text-[var(--accent-mint)]'
                            : 'text-[var(--text-primary)] hover:text-[var(--accent-mint)]'
                        }`}
                      >
                        <div className="flex items-baseline gap-3.5">
                          <span className="font-mono-tabular text-xs font-semibold tracking-[0.08em] text-[var(--text-muted)]">
                            {section.index}
                          </span>
                          <span className="font-display text-xl font-bold tracking-tight">
                            {section.label}
                          </span>
                        </div>
                        <ChevronRight
                          size={18}
                          strokeWidth={1.75}
                          aria-hidden="true"
                          className={`shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${
                            isActive ? 'text-[var(--accent-mint)]' : 'text-[var(--text-muted)]'
                          }`}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Bottom thumb-zone: single compact row combining avatar, profile info, and icon actions */}
            <div
              className={`tys2-drawer-item border-t border-[var(--border-hairline)] px-4 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] ${
                menuVisible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
              }`}
              style={{ transitionDelay: menuVisible ? '220ms' : '0ms' }}
            >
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
                        closeMobileMenu();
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
                    closeMobileMenu();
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
