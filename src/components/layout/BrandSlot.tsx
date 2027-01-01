import React from 'react';
import { BRAND_ASSETS } from '../../content/siteContent';

interface PartnerLogoSlotProps {
  variant: 'club' | 'csse';
  compact?: boolean;
}

/**
 * Clean dark-surface partner logos loaded from /brand/ (no white boxes).
 */
export const PartnerLogoSlot: React.FC<PartnerLogoSlotProps> = ({
  variant,
  compact = false,
}) => {
  const isClub = variant === 'club';
  const src = isClub ? BRAND_ASSETS.clubLogoSrc : BRAND_ASSETS.csseLogoSrc;
  const alt = isClub ? BRAND_ASSETS.clubLogoAlt : BRAND_ASSETS.csseLogoAlt;

  return (
    <img
      src={src}
      alt={alt}
      className={`w-auto object-contain select-none transition-opacity duration-200 hover:opacity-90 ${
        isClub
          ? compact
            ? 'h-8 sm:h-9'
            : 'h-10 sm:h-12'
          : compact
          ? 'h-9 sm:h-11'
          : 'h-12 sm:h-14'
      }`}
    />
  );
};

interface WordmarkSlotProps {
  size?: 'hero' | 'main' | 'compact' | 'footer';
}

export const WordmarkSlot: React.FC<WordmarkSlotProps> = ({
  size = 'hero',
}) => {
  if (size === 'compact') {
    return (
      <img
        src={BRAND_ASSETS.wordmarkSrc}
        alt={BRAND_ASSETS.wordmarkAlt}
        className="h-9 sm:h-10 w-auto object-contain shrink-0 select-none"
      />
    );
  }

  if (size === 'footer') {
    return (
      <img
        src={BRAND_ASSETS.wordmarkSrc}
        alt={BRAND_ASSETS.wordmarkAlt}
        className="h-14 w-auto object-contain shrink-0 select-none"
      />
    );
  }

  if (size === 'main') {
    return (
      <img
        src={BRAND_ASSETS.wordmarkSrc}
        alt={BRAND_ASSETS.wordmarkAlt}
        className="h-auto w-[min(78vw,460px)] max-h-[240px] object-contain select-none drop-shadow-[0_14px_40px_rgba(112,242,243,0.22)]"
      />
    );
  }

  return (
    <span className="tys2-logo-shine-wrap aspect-[2219/1675] w-[min(64vw,320px)] sm:w-[min(86vw,580px)] max-w-full">
      <img
        src={BRAND_ASSETS.wordmarkSrc}
        alt={BRAND_ASSETS.wordmarkAlt}
        className="block h-full w-full object-contain select-none"
      />
      <svg
        viewBox="0 0 2219 1675"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <mask
            id="tys2-wordmark-alpha-mask"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="2219"
            height="1675"
            style={{ maskType: 'alpha' }}
          >
            <image
              href={BRAND_ASSETS.wordmarkSrc}
              x="0"
              y="0"
              width="2219"
              height="1675"
              preserveAspectRatio="xMidYMid meet"
            />
          </mask>

          <linearGradient id="tys2-shine-primary" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#041026" stopOpacity="0" />
            <stop offset="14%" stopColor="#041026" stopOpacity="0.42" />
            <stop offset="30%" stopColor="#70f2f3" stopOpacity="0.82" />
            <stop offset="44%" stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="56%" stopColor="#d9f7e9" stopOpacity="0.96" />
            <stop offset="70%" stopColor="#6fe7c9" stopOpacity="0.78" />
            <stop offset="86%" stopColor="#041026" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#041026" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="tys2-shine-secondary" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#70f2f3" stopOpacity="0" />
            <stop offset="36%" stopColor="#a6ffff" stopOpacity="0.75" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="64%" stopColor="#d9f7e9" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#6fe7c9" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g mask="url(#tys2-wordmark-alpha-mask)">
          <g>
            <g transform="skewX(-24)">
              <rect x="-1100" y="-200" width="760" height="2100" fill="url(#tys2-shine-primary)" />
              <rect x="-1500" y="-200" width="240" height="2100" fill="url(#tys2-shine-secondary)" />
              <rect x="-240" y="-200" width="180" height="2100" fill="url(#tys2-shine-secondary)" />
            </g>
            <animateTransform
              attributeName="transform"
              type="translate"
              from="0 0"
              to="4600 0"
              dur="2.3s"
              repeatCount="indefinite"
              calcMode="spline"
              keyTimes="0;0.78;1"
              keySplines="0.28 0.08 0.36 1;0 0 1 1"
            />
          </g>
        </g>
      </svg>
    </span>
  );
};
