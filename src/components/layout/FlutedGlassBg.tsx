import React from 'react';
import { BRAND_ASSETS } from '../../content/siteContent';

interface FlutedGlassBgProps {
  variant?: 'hero' | 'main' | 'subtle';
  pointerPos?: { x: number; y: number } | null;
}

/**
 * Fixed z-0 background rendering /brand/TYS2/background.webp continuously across all routes,
 * layered with subtle CSS soft-light drift beams, main idle soft-light, and Starting Zone responsive glow (no sparks, no SVG).
 */
export const FlutedGlassBg: React.FC<FlutedGlassBgProps> = ({
  variant = 'subtle',
  pointerPos = null,
}) => {
  const isHero = variant === 'hero';
  const isMain = variant === 'main';

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[100lvh] min-h-full overflow-hidden bg-[#041026]"
      aria-hidden="true"
    >
      <img
        src={BRAND_ASSETS.backgroundSrc}
        alt=""
        loading="eager"
        className="absolute inset-0 h-full w-full object-cover object-center select-none"
      />

      {/* Desktop soft-light atmospheric drift beams (never shown on mobile) */}
      <div
        className="tys2-softlight-beam hidden md:block absolute -left-[12%] -top-[10%] h-[82%] w-[68%]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(112, 242, 243, 0.54) 0%, rgba(111, 231, 201, 0.24) 36%, transparent 66%)',
        }}
      />
      <div
        className="tys2-softlight-beam-alt hidden md:block absolute -bottom-[14%] -right-[8%] h-[76%] w-[64%]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(72, 182, 230, 0.44) 0%, rgba(111, 231, 201, 0.18) 38%, transparent 66%)',
        }}
      />

      {/* Desktop: backlit eclipse disc rim glow ("đèn hắt sau cái đĩa") behind main focal zone */}
      {(isHero || isMain) && (
        <>
          <div
            className="hidden md:block absolute left-1/2 top-[44%] aspect-square w-[min(62vw,560px)] -translate-x-1/2 -translate-y-1/2"
          >
            <div className="tys2-eclipse-halo h-full w-full" />
          </div>

          <div
            className="tys2-idle-glow hidden md:block absolute left-1/2 top-[44%] aspect-square w-[min(78vw,680px)] -translate-y-1/2"
            style={{
              background:
                'radial-gradient(circle at center, rgba(112, 242, 243, 0.28) 0%, rgba(111, 231, 201, 0.13) 34%, rgba(26, 102, 164, 0.05) 52%, transparent 68%)',
            }}
          />

          {/* Mobile: NO idle softlight sweep — only a clean circular glow sized well inside screen width so edges never clip */}
          <div
            className="tys2-mobile-glow block md:hidden absolute left-1/2 top-[38%] aspect-square w-[min(86vw,340px)] -translate-x-1/2 -translate-y-1/2"
            style={{
              background:
                'radial-gradient(circle at center, rgba(112, 242, 243, 0.34) 0%, rgba(111, 231, 201, 0.16) 34%, rgba(26, 102, 164, 0.06) 52%, transparent 68%)',
            }}
          />
        </>
      )}

      {/* Pointer responsive soft glow on desktop MainPage */}
      {(isHero || isMain) && pointerPos && (
        <div
          className="hidden md:block absolute h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${pointerPos.x}px`,
            top: `${pointerPos.y}px`,
            mixBlendMode: 'screen',
            background:
              'radial-gradient(circle, rgba(112, 242, 243, 0.34) 0%, rgba(111, 231, 201, 0.14) 34%, transparent 68%)',
          }}
        />
      )}

      {/* Measured contrast scrim */}
      <div
        className="absolute inset-0"
        style={{
          background: isHero
            ? 'radial-gradient(920px 540px at 50% 44%, rgba(4, 16, 38, 0.06), rgba(4, 16, 38, 0.38) 82%), linear-gradient(180deg, rgba(4,16,38,0.16) 0%, transparent 32%, rgba(4,16,38,0.38) 100%)'
            : isMain
            ? 'radial-gradient(960px 520px at 50% 24%, rgba(4, 16, 38, 0.08), rgba(4, 16, 38, 0.42) 85%), linear-gradient(180deg, rgba(4, 16, 38, 0.24) 0%, rgba(4, 16, 38, 0.18) 44%, rgba(4, 16, 38, 0.5) 100%)'
            : 'linear-gradient(180deg, rgba(4, 16, 38, 0.44) 0%, rgba(4, 16, 38, 0.26) 44%, rgba(4, 16, 38, 0.56) 100%)',
        }}
      />
    </div>
  );
};
