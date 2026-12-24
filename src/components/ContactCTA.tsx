import React from 'react';
import { Language, LocalizedContent } from '../data/content';
import { Button } from './Button';

interface ContactCTAProps {
  language: Language;
  content: LocalizedContent['finalCta'];
  onRequestEnquiry: () => void;
}

export const ContactCTA: React.FC<ContactCTAProps> = ({
  language,
  content,
  onRequestEnquiry,
}) => {
  return (
    <section className="bg-[#0B281E] text-[#F8F5EF] py-16 sm:py-20 border-b border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <div className="w-12 h-[2px] bg-[#C8944B] mx-auto" aria-hidden="true" />
        <h2
          className={`text-balance font-bold text-[#F8F5EF] ${
            language === 'bn'
              ? 'text-[1.95rem] sm:text-[2.5rem] leading-[1.28]'
              : 'font-english-display text-[2rem] sm:text-[2.55rem] leading-[1.16] tracking-tight'
          }`}
        >
          {content.heading}
        </h2>
        <p className="text-[#F8F5EF]/80 max-w-xl mx-auto text-[1.02rem] leading-[1.72]">
          {content.body}
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Button type="button" variant="light" size="lg" onClick={onRequestEnquiry}>
            {content.primaryCta}
          </Button>
          <a
            href="#product"
            className="min-h-[48px] px-6 py-3 inline-flex items-center justify-center rounded-[12px] border border-[#F8F5EF]/25 text-[#F8F5EF] font-semibold text-base hover:border-[#F8F5EF]/60 hover:bg-white/[0.04] transition-colors whitespace-nowrap shrink-0"
          >
            {content.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
};
