import React, { useState } from 'react';
import { BRAND_ASSETS } from '../content/siteContent';
import { useAppState } from '../context/AppStateContext';
import { FlutedGlassBg } from '../components/layout/FlutedGlassBg';
import { PartnerLogoSlot, WordmarkSlot } from '../components/layout/BrandSlot';

export const StartingZone: React.FC = () => {
  const { config, navigate } = useAppState();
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

      {/* Centered focal chrome logo + slogan artwork + single CTA button */}
      <main className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center justify-center px-5 py-8 text-center">
        <WordmarkSlot size="hero" />

        {config.show_tagline && (
          <img
            src={BRAND_ASSETS.taglineSrc}
            alt={BRAND_ASSETS.taglineAlt}
            className="mt-1 sm:mt-0.5 h-auto w-[min(46vw,250px)] max-w-full object-contain select-none drop-shadow-[0_6px_20px_rgba(112,242,243,0.28)]"
          />
        )}

        <div className="mt-7 sm:mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => navigate('/main')}
            className="tys2-shine tys2-shine-idle inline-flex items-center justify-center rounded-[var(--radius-button)] border border-[var(--accent-mint)] bg-[var(--accent-mint)] px-6 py-2.5 text-sm sm:text-base font-semibold leading-none text-[#041026] transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            Bắt đầu
          </button>
        </div>
      </main>

      <div
        className="relative z-10 h-[max(2rem,env(safe-area-inset-bottom))] sm:h-12"
        aria-hidden="true"
      />
    </div>
  );
};
