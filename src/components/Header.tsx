import React, { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { Language, LocalizedContent } from '../data/content';
import { solmovesConfig } from '../config/solmovesConfig';
import { Button } from './Button';
import { LanguageToggle } from './LanguageToggle';
import { MobileMenu } from './MobileMenu';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  content: LocalizedContent;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageChange,
  content,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-[200ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
          scrolled
            ? 'bg-[#F8F5EF]/95 backdrop-blur-md border-b border-[#E2DCD1]'
            : 'bg-[#F8F5EF] border-b border-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand mark (exact supplied logo preserved without distortion) */}
          <a
            href="#home"
            className="inline-flex items-center shrink-0 focus-visible:rounded-md"
            aria-label={solmovesConfig.brandName}
          >
            {!logoError ? (
              <img
                src={solmovesConfig.assets.logo}
                alt={solmovesConfig.brandName}
                onError={() => setLogoError(true)}
                referrerPolicy="no-referrer"
                className="h-12 w-auto object-contain mix-blend-multiply select-none"
              />
            ) : (
              <span className="font-english-display text-lg font-bold tracking-tight text-[#123B2B] whitespace-nowrap">
                {solmovesConfig.brandName}
              </span>
            )}
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label={language === 'bn' ? 'প্রধান নেভিগেশন' : 'Primary navigation'}
          >
            {content.nav.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="relative py-1 text-[0.94rem] font-medium text-[#202722]/85 hover:text-[#123B2B] whitespace-nowrap shrink-0 transition-colors duration-[180ms] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#C8944B] hover:after:w-full after:transition-all after:duration-[200ms]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language control + Single Primary CTA / Mobile toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <LanguageToggle language={language} onChange={onLanguageChange} />

            <Button
              href="#enquiry-form"
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
            >
              {content.headerCta}
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={content.mobileMenuLabel}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[10px] border border-[#E2DCD1] bg-white/80 text-[#123B2B] hover:bg-white transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navItems={content.nav}
        ctaLabel={content.headerCta}
        closeLabel={content.mobileMenuCloseLabel}
        language={language}
      />
    </>
  );
};
