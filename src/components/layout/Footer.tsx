import React from 'react';
import { FaEnvelope, FaFacebook, FaInstagram, FaLinkedin, FaTiktok } from 'react-icons/fa6';
import { FOOTER_CONTENT } from '../../content/siteContent';
import { useAppState } from '../../context/AppStateContext';
import { PartnerLogoSlot, WordmarkSlot } from './BrandSlot';

const CONTACT_ICONS = {
  facebook: FaFacebook,
  email: FaEnvelope,
  tiktok: FaTiktok,
  instagram: FaInstagram,
  linkedin: FaLinkedin,
} as const;

const PARTNER_ITEMS = ['1', '2', '3', '4', '5'] as const;

export const Footer: React.FC = () => {
  const { navigate, route } = useAppState();
  const showPartnerBands =
    route !== '/cv-apt' &&
    route !== '/interview' &&
    route !== '/assessment' &&
    route !== '/final';

  return (
    <div className="relative z-10 mt-auto overflow-x-clip">
      {showPartnerBands && (
        <>
          {/* Organizer logos (bare, no banner frame, no names) */}
          <section
            aria-label={FOOTER_CONTENT.organizerHeading}
            className="py-10 sm:py-14"
          >
            <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-10">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
                {FOOTER_CONTENT.organizerHeading}
              </h2>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-10 sm:gap-16">
                <PartnerLogoSlot variant="csse" />
                <PartnerLogoSlot variant="club" />
              </div>
            </div>
          </section>

          {/* Partner logos (static centered row matching organizers) */}
          <section
            aria-label={FOOTER_CONTENT.partnersHeading}
            className="py-8 sm:py-12"
          >
            <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-10">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
                {FOOTER_CONTENT.partnersHeading}
              </h2>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-10 sm:gap-16">
                {PARTNER_ITEMS.map((item) => (
                  <span
                    key={item}
                    className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]/75 select-none"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* Simplified Footer: Program logo + Contact links only (no internal separator line) */}
      <footer id="lien-he" className="scroll-mt-14 md:scroll-mt-16 border-t border-[var(--border-hairline)] bg-[#041026]/78 backdrop-blur-md">
        {/* Compact Mobile Footer (< md) */}
        <div className="flex flex-col gap-4 px-4 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:hidden">
          <div className="pb-1">
            <button
              type="button"
              onClick={() => navigate('/')}
              data-brand-logo="footer"
              className="shrink-0 transition-opacity hover:opacity-90 cursor-pointer"
              aria-label="Về trang chính"
            >
              <WordmarkSlot size="compact" />
            </button>
          </div>

          <div className="flex flex-col gap-2 pr-12">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
              {FOOTER_CONTENT.contactHeading}
            </h3>
            <ul className="grid grid-cols-1 gap-1.5 text-xs">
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
        </div>

        {/* Desktop 2-column Footer (md+): Centered Logo + Contact Channels */}
        <div className="mx-auto hidden max-w-5xl items-center justify-center gap-16 px-6 py-10 md:flex lg:gap-28 lg:px-10">
          <div className="flex shrink-0 items-center justify-center">
            <button
              type="button"
              onClick={() => navigate('/')}
              data-brand-logo="footer"
              className="w-fit transition-opacity hover:opacity-90 cursor-pointer"
              aria-label="Về trang chính"
            >
              <WordmarkSlot size="footer" />
            </button>
          </div>

          <div className="flex flex-col justify-center gap-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
              {FOOTER_CONTENT.contactHeading}
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm text-[var(--text-secondary)]">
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
    </div>
  );
};
