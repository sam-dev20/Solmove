import React, { useEffect, useRef } from 'react';
import { X, Phone } from 'lucide-react';
import { Language, NavItem } from '../data/content';
import { solmovesConfig } from '../config/solmovesConfig';
import { Button } from './Button';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavItem[];
  ctaLabel: string;
  closeLabel: string;
  language: Language;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  navItems,
  ctaLabel,
  closeLabel,
  language,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label={language === 'bn' ? 'মোবাইল নেভিগেশন' : 'Mobile navigation'}
    >
      <div
        className="fixed inset-0 bg-[#0B281E]/35 backdrop-blur-[2px] transition-opacity duration-[200ms]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed top-0 right-0 bottom-0 w-full max-w-[320px] bg-[#F8F5EF] border-l border-[#E2DCD1] shadow-xl flex flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-[#E2DCD1]">
            <span className="font-english-display font-bold tracking-tight text-lg text-[#123B2B]">
              {solmovesConfig.brandName}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="inline-flex items-center justify-center w-11 h-11 rounded-[10px] text-[#202722] hover:bg-[#EDE7DC] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile menu">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={onClose}
                className="min-h-[44px] px-3 py-2.5 rounded-[10px] flex items-center text-base font-medium text-[#202722] hover:bg-[#EDE7DC]/70 hover:text-[#123B2B] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-[#E2DCD1] space-y-3">
          {solmovesConfig.contact.phone && (
            <a
              href={`tel:${solmovesConfig.contact.phone}`}
              className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-[12px] border border-[#E2DCD1] bg-white px-4 py-2.5 text-sm font-semibold text-[#123B2B] hover:border-[#123B2B]/40 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="tabular-nums">{solmovesConfig.contact.phone}</span>
            </a>
          )}
          <Button
            href="#enquiry-form"
            variant="primary"
            className="w-full"
            onClick={onClose}
          >
            {ctaLabel}
          </Button>
        </div>
      </div>
    </div>
  );
};
