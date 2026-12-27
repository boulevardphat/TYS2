import React from 'react';
import { FOOTER_CONTENT } from '../../content/siteContent';
import { useAppState } from '../../context/AppStateContext';
import { PartnerLogoSlot, WordmarkSlot } from './BrandSlot';

export const Footer: React.FC = () => {
  const { navigate } = useAppState();

  return (
    <footer className="relative z-10 mt-auto border-t border-[var(--border-hairline)] bg-[#041026]/72 backdrop-blur-md">
      {/* Compact Mobile Footer (< md) */}
      <div className="flex flex-col gap-3.5 px-4 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:hidden">
        {/* Row 1: Program logo left + Partner logos right on one balanced line */}
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <button
            type="button"
            onClick={() => navigate('/main')}
            className="shrink-0 transition-opacity hover:opacity-90 cursor-pointer"
            aria-label="Về trang chính"
          >
            <WordmarkSlot size="compact" />
          </button>

          <div className="flex items-center gap-3.5 shrink-0">
            <img
              src="/brand/logo-yhr.webp"
              alt="Logo YHR"
              className="h-7 w-auto object-contain select-none"
            />
            <img
              src="/brand/logo-csse.webp"
              alt="Logo CSSE"
              className="h-8 w-auto object-contain select-none"
            />
          </div>
        </div>

        {/* Row 2: Compact contact list */}
        <div className="flex flex-col gap-1">
          <h3 className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            {FOOTER_CONTENT.contactHeading}
          </h3>
          <ul className="flex flex-col divide-y divide-[var(--border-hairline)]/45 text-[13px]">
            {FOOTER_CONTENT.contacts.map((contact) => (
              <li
                key={contact.label}
                className="flex min-h-[38px] items-center justify-between gap-3 py-1"
              >
                <span className="shrink-0 text-xs text-[var(--text-muted)]">{contact.label}</span>
                <a
                  href={contact.href}
                  target={contact.href.startsWith('http') ? '_blank' : undefined}
                  rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="truncate text-right font-medium text-[var(--text-primary)] hover:text-[var(--accent-mint)] transition-colors"
                >
                  {contact.value}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Row 3: Minimal copyright + organizer note cleared from bottom-right CONFIG button */}
        <div className="border-t border-[var(--border-hairline)] pt-3 pr-20">
          <p className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
            {FOOTER_CONTENT.copyright} · YHR &amp; CSSE
          </p>
        </div>
      </div>

      {/* Desktop 3-column Footer (md+) */}
      <div className="mx-auto hidden max-w-7xl grid-cols-3 divide-x divide-[var(--border-hairline)] md:grid">
        {/* Column 1: Logo */}
        <div className="flex flex-col items-start gap-2.5 px-6 py-10 lg:px-10">
          <button
            type="button"
            onClick={() => navigate('/main')}
            className="w-fit transition-opacity hover:opacity-90 cursor-pointer"
            aria-label="Về trang chính"
          >
            <WordmarkSlot size="footer" />
          </button>
          <p className="font-mono-tabular text-xs text-[var(--text-muted)]">
            {FOOTER_CONTENT.copyright}
          </p>
        </div>

        {/* Column 2: Organizer */}
        <div className="flex flex-col gap-3.5 px-6 py-10 lg:px-10">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            {FOOTER_CONTENT.organizerHeading}
          </h3>
          <div className="flex flex-wrap items-center gap-5">
            <PartnerLogoSlot variant="club" compact />
            <PartnerLogoSlot variant="csse" compact />
          </div>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            {FOOTER_CONTENT.organizerCaption}
          </p>
        </div>

        {/* Column 3: Contact channels */}
        <div className="flex flex-col gap-3.5 px-6 py-10 lg:px-10">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            {FOOTER_CONTENT.contactHeading}
          </h3>
          <ul className="flex flex-col gap-1.5 text-sm text-[var(--text-secondary)]">
            {FOOTER_CONTENT.contacts.map((contact) => (
              <li key={contact.label} className="grid grid-cols-[120px_1fr] items-center gap-2 min-h-[32px]">
                <span className="text-xs text-[var(--text-muted)]">{contact.label}</span>
                <a
                  href={contact.href}
                  target={contact.href.startsWith('http') ? '_blank' : undefined}
                  rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="truncate text-[var(--text-primary)] hover:text-[var(--accent-mint)] transition-colors"
                >
                  {contact.value}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};
