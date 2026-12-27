import React from 'react';
import { Facebook, Mail, Phone } from 'lucide-react';
import { FOOTER_CONTENT } from '../../content/siteContent';
import { useAppState } from '../../context/AppStateContext';
import { PartnerLogoSlot, WordmarkSlot } from './BrandSlot';

const CONTACT_ICONS = {
  facebook: Facebook,
  email: Mail,
  phone: Phone,
} as const;

export const Footer: React.FC = () => {
  const { navigate } = useAppState();

  return (
    <footer className="relative z-10 mt-auto border-t border-[var(--border-hairline)] bg-[#041026]/72 backdrop-blur-md">
      {/* Compact Mobile Footer (< md) */}
      <div className="flex flex-col gap-3 px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:hidden">
        {/* Row 1: Program logo left + Partner logos right */}
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="shrink-0 transition-opacity hover:opacity-90 cursor-pointer"
            aria-label="Về giao diện bắt đầu"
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

        {/* Row 2: 3 frameless SVG icons beside compact detail info (cleared from bottom-right CONFIG icon) */}
        <ul className="flex flex-col gap-1 pr-12 text-xs">
          {FOOTER_CONTENT.contacts.map((contact) => {
            const Icon = CONTACT_ICONS[contact.id];
            return (
              <li key={contact.id}>
                <a
                  href={contact.href}
                  target={contact.href.startsWith('http') ? '_blank' : undefined}
                  rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={contact.label}
                  className="group flex min-h-[30px] items-center gap-2.5 text-[var(--text-primary)] transition-colors hover:text-[var(--accent-mint)]"
                >
                  <Icon
                    size={15}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="shrink-0 text-[var(--accent-mint)]/85 transition-colors group-hover:text-[var(--accent-mint)]"
                  />
                  <span className="truncate">{contact.value}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Desktop 3-column Footer (md+) */}
      <div className="mx-auto hidden max-w-7xl grid-cols-3 divide-x divide-[var(--border-hairline)] md:grid">
        {/* Column 1: Logo */}
        <div className="flex flex-col items-start justify-center px-6 py-9 lg:px-10">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="w-fit transition-opacity hover:opacity-90 cursor-pointer"
            aria-label="Về giao diện bắt đầu"
          >
            <WordmarkSlot size="footer" />
          </button>
        </div>

        {/* Column 2: Organizer */}
        <div className="flex flex-col gap-3 px-6 py-9 lg:px-10">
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

        {/* Column 3: Contact channels — 3 frameless SVG icons beside detail text */}
        <div className="flex flex-col gap-3 px-6 py-9 lg:px-10">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            {FOOTER_CONTENT.contactHeading}
          </h3>
          <ul className="flex flex-col gap-2 text-sm text-[var(--text-secondary)]">
            {FOOTER_CONTENT.contacts.map((contact) => {
              const Icon = CONTACT_ICONS[contact.id];
              return (
                <li key={contact.id}>
                  <a
                    href={contact.href}
                    target={contact.href.startsWith('http') ? '_blank' : undefined}
                    rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={contact.label}
                    className="group flex min-h-[30px] items-center gap-3 text-[var(--text-primary)] transition-colors hover:text-[var(--accent-mint)]"
                  >
                    <Icon
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent-mint)]"
                    />
                    <span className="truncate">{contact.value}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </footer>
  );
};
