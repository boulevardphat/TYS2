import React from 'react';
import { FaEnvelope, FaFacebook, FaInstagram, FaLinkedin, FaTiktok } from 'react-icons/fa6';
import { FOOTER_CONTENT } from '../../content/siteContent';
import { useAppState } from '../../context/AppStateContext';
import { LogoLoop, type LogoItem } from '../ui/LogoLoop';
import { PartnerLogoSlot, WordmarkSlot } from './BrandSlot';

const CONTACT_ICONS = {
  facebook: FaFacebook,
  email: FaEnvelope,
  tiktok: FaTiktok,
  instagram: FaInstagram,
  linkedin: FaLinkedin,
} as const;

const PARTNER_LOGOS: LogoItem[] = [
  {
    node: (
      <span className="flex h-12 min-w-[132px] items-center justify-center rounded-[var(--radius-control)] border border-[var(--border-hairline)] bg-white/8 px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
        Logo 01
      </span>
    ),
    title: 'Đối tác 01',
  },
  {
    node: (
      <span className="flex h-12 min-w-[132px] items-center justify-center rounded-[var(--radius-control)] border border-[var(--border-hairline)] bg-white/8 px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
        Logo 02
      </span>
    ),
    title: 'Đối tác 02',
  },
  {
    node: (
      <span className="flex h-12 min-w-[132px] items-center justify-center rounded-[var(--radius-control)] border border-[var(--border-hairline)] bg-white/8 px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
        Logo 03
      </span>
    ),
    title: 'Đối tác 03',
  },
  {
    node: (
      <span className="flex h-12 min-w-[132px] items-center justify-center rounded-[var(--radius-control)] border border-[var(--border-hairline)] bg-white/8 px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
        Logo 04
      </span>
    ),
    title: 'Đối tác 04',
  },
  {
    node: (
      <span className="flex h-12 min-w-[132px] items-center justify-center rounded-[var(--radius-control)] border border-[var(--border-hairline)] bg-white/8 px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
        Logo 05
      </span>
    ),
    title: 'Đối tác 05',
  },
];

export const Footer: React.FC = () => {
  const { navigate } = useAppState();

  return (
    <div className="relative z-10 mt-auto">
      {/* Organizer logos (no names) above Partner LogoLoop */}
      <section
        aria-label={FOOTER_CONTENT.organizerHeading}
        className="border-t border-[var(--border-hairline)] bg-[#041026]/42 py-10 sm:py-12"
      >
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-10">
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
            {FOOTER_CONTENT.organizerHeading}
          </h2>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-8 sm:gap-14">
            <PartnerLogoSlot variant="csse" />
            <PartnerLogoSlot variant="club" />
          </div>
        </div>
      </section>

      {/* Partner marquee using React Bits LogoLoop right above footer */}
      <section
        aria-label={FOOTER_CONTENT.partnersHeading}
        className="border-t border-[var(--border-hairline)] bg-[#041026]/55 py-8 sm:py-10"
      >
        <h2 className="mb-6 text-center font-display text-xs font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
          {FOOTER_CONTENT.partnersHeading}
        </h2>
        <LogoLoop
          logos={PARTNER_LOGOS}
          speed={64}
          direction="left"
          logoHeight={48}
          gap={28}
          hoverSpeed={0}
          scaleOnHover
          fadeOut
          fadeOutWidth={0.12}
          ariaLabel={FOOTER_CONTENT.partnersHeading}
        />
      </section>

      {/* Simplified Footer: Program logo + Contact links only */}
      <footer className="border-t border-[var(--border-hairline)] bg-[#041026]/78 backdrop-blur-md">
        {/* Compact Mobile Footer (< md) */}
        <div className="flex flex-col gap-4 px-4 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:hidden">
          <div className="border-b border-[var(--border-hairline)] pb-3.5">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="shrink-0 transition-opacity hover:opacity-90 cursor-pointer"
              aria-label="Về giao diện bắt đầu"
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

        {/* Desktop 2-column Footer (md+): Program Logo + Contact Channels */}
        <div className="mx-auto hidden max-w-7xl grid-cols-2 divide-x divide-[var(--border-hairline)] md:grid">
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

          <div className="flex flex-col gap-3 px-6 py-9 lg:px-10">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
              {FOOTER_CONTENT.contactHeading}
            </h3>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm text-[var(--text-secondary)]">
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
