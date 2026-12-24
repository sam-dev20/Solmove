import React, { useState } from 'react';
import { Language, LocalizedContent, NavItem } from '../data/content';
import { solmovesConfig } from '../config/solmovesConfig';

interface FooterProps {
  language: Language;
  content: LocalizedContent['footer'];
  navItems: NavItem[];
}

export const Footer: React.FC<FooterProps> = ({
  language,
  content,
  navItems,
}) => {
  const [logoError, setLogoError] = useState(false);
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[#0B281E] text-[#F8F5EF]/85 pt-14 pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Lockup */}
          <div className="md:col-span-5 space-y-4">
            <div className="inline-block rounded-[12px] bg-[#FAF9F6] p-3.5">
              {!logoError ? (
                <img
                  src={solmovesConfig.assets.logo}
                  alt={`${solmovesConfig.brandName} — ${solmovesConfig.tagline}`}
                  loading="lazy"
                  onError={() => setLogoError(true)}
                  referrerPolicy="no-referrer"
                  className="h-24 w-auto object-contain"
                />
              ) : (
                <div className="px-4 py-3 text-center">
                  <p className="font-english-display text-xl font-bold text-[#123B2B]">
                    {solmovesConfig.brandName}
                  </p>
                  <p className="font-english text-[11px] tracking-[0.2em] text-[#202722]">
                    {content.tagline}
                  </p>
                </div>
              )}
            </div>
            <p className="text-sm text-[#F8F5EF]/75 leading-[1.7] max-w-sm">
              {content.aboutLine}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C8944B]">
              {content.navHeading}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-[#F8F5EF]/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact (never fabricated) */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C8944B]">
              {content.contactHeading}
            </h3>
            <dl className="space-y-2 text-sm">
              <div className="flex items-baseline gap-2">
                <dt className="text-[#F8F5EF]/60 min-w-[64px]">{content.phoneLabel}:</dt>
                <dd className="tabular-nums">
                  {solmovesConfig.contact.phone ? (
                    <a
                      href={`tel:${solmovesConfig.contact.phone}`}
                      className="text-white hover:underline"
                    >
                      {solmovesConfig.contact.phone}
                    </a>
                  ) : (
                    <span className="text-[#F8F5EF]/75">{content.pendingValue}</span>
                  )}
                </dd>
              </div>
              <div className="flex items-baseline gap-2">
                <dt className="text-[#F8F5EF]/60 min-w-[64px]">{content.emailLabel}:</dt>
                <dd>
                  {solmovesConfig.contact.email ? (
                    <a
                      href={`mailto:${solmovesConfig.contact.email}`}
                      className="text-white hover:underline"
                    >
                      {solmovesConfig.contact.email}
                    </a>
                  ) : (
                    <span className="text-[#F8F5EF]/75">{content.pendingValue}</span>
                  )}
                </dd>
              </div>
              <div className="flex items-baseline gap-2">
                <dt className="text-[#F8F5EF]/60 min-w-[64px]">{content.addressLabel}:</dt>
                <dd className="text-[#F8F5EF]/75">
                  {(language === 'bn'
                    ? solmovesConfig.contact.addressBn
                    : solmovesConfig.contact.addressEn) ?? content.pendingValue}
                </dd>
              </div>
            </dl>
            <p className="text-xs text-[#F8F5EF]/60 leading-relaxed pt-1">
              {content.contactPendingNote}
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#F8F5EF]/65">
          <p className="tabular-nums">
            © {currentYear} {content.copyrightSuffix}
          </p>
          <p>{content.demoNotice}</p>
        </div>
      </div>
    </footer>
  );
};
