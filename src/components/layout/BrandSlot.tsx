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
    <span className="tys2-logo-shine-wrap">
      <img
        src={BRAND_ASSETS.wordmarkSrc}
        alt={BRAND_ASSETS.wordmarkAlt}
        className="relative z-[1] block h-auto w-[min(86vw,580px)] max-h-[320px] object-contain select-none drop-shadow-[0_16px_48px_rgba(112,242,243,0.3)]"
      />
      <span aria-hidden="true" className="tys2-logo-shine-overlay">
        <span className="tys2-logo-shine-beam" />
      </span>
    </span>
  );
};
