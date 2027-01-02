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

      {/* Soft-light atmospheric drift beams (hidden on mobile temporarily for review) */}
      <div
        className="tys2-softlight-beam hidden md:block absolute -left-[12%] -top-[10%] h-[82%] w-[68%]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(112, 242, 243, 0.72) 0%, rgba(111, 231, 201, 0.34) 38%, transparent 72%)',
        }}
      />
      <div
        className="tys2-softlight-beam-alt hidden md:block absolute -bottom-[14%] -right-[8%] h-[76%] w-[64%]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(72, 182, 230, 0.56) 0%, rgba(111, 231, 201, 0.24) 42%, transparent 72%)',
        }}
      />

      {/* Strong fast idle soft-light wash on both Starting Zone (hero) and MainPage (main) — desktop only temporarily */}
      {(isHero || isMain) && (
        <>
          <div
            className="tys2-idle-softlight hidden md:block absolute left-1/2 top-[10%] h-[74%] w-[min(96%,1080px)]"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(235, 252, 246, 0.68) 0%, rgba(112, 242, 243, 0.42) 34%, rgba(111, 231, 201, 0.16) 58%, transparent 78%)',
            }}
          />
          <div
            className="tys2-idle-softlight-sweep hidden md:block absolute inset-y-0 left-1/2 w-[58vw] min-w-[260px] -translate-x-1/2"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(217, 247, 233, 0.26) 36%, rgba(112, 242, 243, 0.58) 50%, rgba(111, 231, 201, 0.34) 64%, transparent 100%)',
            }}
          />
          <div
            className="tys2-idle-glow hidden md:block absolute left-1/2 top-[44%] h-[420px] w-[min(90vw,740px)] -translate-y-1/2"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(112, 242, 243, 0.36) 0%, rgba(111, 231, 201, 0.16) 44%, transparent 74%)',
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
              'radial-gradient(circle, rgba(112, 242, 243, 0.36) 0%, rgba(111, 231, 201, 0.16) 34%, transparent 70%)',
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
