import React, { useState } from 'react';
import { Language, LocalizedContent } from '../data/content';
import { solmovesConfig } from '../config/solmovesConfig';
import { useReveal } from '../hooks/useReveal';

interface LifestyleSectionProps {
  language: Language;
  content: LocalizedContent['lifestyle'];
}

export const LifestyleSection: React.FC<LifestyleSectionProps> = ({
  language,
  content,
}) => {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [logoError, setLogoError] = useState(false);

  return (
    <section
      ref={ref}
      className="bg-[#EDE7DC] py-16 sm:py-20 lg:py-24 border-b border-[#E2DCD1]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div
          className={`reveal ${isVisible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center`}
        >
          {/* Official Brand Identity Lockup Frame */}
          <div className="lg:col-span-5">
            <div className="rounded-[18px] bg-[#FAF9F6] border border-[#E2DCD1] p-8 sm:p-10 flex flex-col items-center text-center">
              {!logoError ? (
                <img
                  src={solmovesConfig.assets.logo}
                  alt={content.logoAlt}
                  loading="lazy"
                  onError={() => setLogoError(true)}
                  referrerPolicy="no-referrer"
                  className="w-52 sm:w-60 h-auto object-contain select-none"
                />
              ) : (
                <div className="py-10 space-y-2">
                  <p className="font-english-display text-3xl font-bold text-[#123B2B]">
                    {solmovesConfig.brandName}
                  </p>
                  <p className="font-english text-xs tracking-[0.2em] text-[#202722]">
                    {solmovesConfig.tagline}
                  </p>
                </div>
              )}
              <div className="w-12 h-[1.5px] bg-[#C8944B] my-5" aria-hidden="true" />
              <p className="text-sm text-[#5C625B] leading-relaxed max-w-xs">
                {content.brandLockupCaption}
              </p>
            </div>
          </div>

          {/* Everyday Home Scenarios */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#805239]">
                {content.eyebrow}
              </p>
              <h2
                className={`text-balance font-bold text-[#123B2B] ${
                  language === 'bn'
                    ? 'text-[1.85rem] sm:text-[2.3rem] leading-[1.28]'
                    : 'font-english-display text-[1.9rem] sm:text-[2.35rem] leading-[1.18] tracking-tight'
                }`}
              >
                {content.heading}
              </h2>
              <p
                className={`text-[#202722]/85 max-w-2xl ${
                  language === 'bn' ? 'text-[1.03rem] leading-[1.75]' : 'text-base leading-[1.68]'
                }`}
              >
                {content.intro}
              </p>
            </div>

            <div className="divide-y divide-[#D7CFC2] border-t border-b border-[#D7CFC2]">
              {content.scenarios.map((scenario) => (
                <div key={scenario.title} className="py-4 sm:py-5 space-y-1">
                  <h3 className="text-[1.05rem] font-semibold text-[#123B2B]">
                    {scenario.title}
                  </h3>
                  <p className="text-[0.95rem] text-[#202722]/80 leading-[1.68]">
                    {scenario.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
