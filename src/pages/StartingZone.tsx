import React, { useState } from 'react';
import { useAppState } from '../context/AppStateContext';
import { FlutedGlassBg } from '../components/layout/FlutedGlassBg';
import { PartnerLogoSlot, WordmarkSlot } from '../components/layout/BrandSlot';

export const StartingZone: React.FC = () => {
  const { config, navigate, isAuthenticated, setAuthModalOpen } = useAppState();
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setPointerPos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseLeave = () => {
    setPointerPos(null);
  };

  return (
    <div
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <FlutedGlassBg variant="hero" pointerPos={pointerPos} />

      {/* Top-right YHR & CSSE logos */}
      <div className="relative z-10 flex w-full items-center justify-end gap-4 px-5 pt-[max(1.25rem,env(safe-area-inset-top))] sm:gap-5 sm:px-14 sm:pt-8">
        <PartnerLogoSlot variant="club" compact />
        <PartnerLogoSlot variant="csse" compact />
      </div>

      {/* Centered focal chrome logo */}
      <main className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center justify-center px-5 py-8 text-center">
        <WordmarkSlot size="hero" />

        {config.show_tagline && (
          <p className="mt-5 sm:mt-6 font-display text-xs sm:text-base font-semibold tracking-[0.22em] sm:tracking-[0.28em] text-[var(--accent-aqua)]">
            BE THE STARTER
          </p>
        )}

        <div className="mt-10 sm:mt-12 flex w-full max-w-xs flex-col items-center gap-5 sm:max-w-none">
          <button
            type="button"
            onClick={() => navigate('/main')}
            className="tys2-shine tys2-shine-idle inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-3 border border-[var(--accent-mint)] bg-[var(--accent-mint)] px-9 py-4 text-sm sm:text-base font-semibold text-[#041026] transition-transform duration-200 hover:translate-x-0.5 cursor-pointer"
          >
            <span>Bước vào hành trình</span>
            <span aria-hidden="true">→</span>
          </button>

          {!isAuthenticated ? (
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="border-b border-[var(--border-strong)] pb-0.5 text-sm text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-ice)] cursor-pointer"
            >
              Đã có tài khoản? Đăng nhập
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate('/profile')}
              className="border-b border-[var(--border-strong)] pb-0.5 text-sm text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-ice)] cursor-pointer"
            >
              Xem hồ sơ thí sinh
            </button>
          )}
        </div>
      </main>

      <div
        className="relative z-10 h-[max(2rem,env(safe-area-inset-bottom))] sm:h-12"
        aria-hidden="true"
      />
    </div>
  );
};
