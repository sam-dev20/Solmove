import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Language, LocalizedContent } from '../data/content';
import { solmovesConfig } from '../config/solmovesConfig';
import { Button } from './Button';

interface HeroSectionProps {
  language: Language;
  content: LocalizedContent['hero'];
}

export const HeroSection: React.FC<HeroSectionProps> = ({ language, content }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative bg-[#F8F5EF] pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24 border-b border-[#E2DCD1]/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="animate-hero-copy space-y-3">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#C8944B] animate-gold-line" aria-hidden="true" />
                <p className="font-english text-xs font-semibold tracking-[0.14em] uppercase text-[#805239]">
                  {content.eyebrow}
                </p>
              </div>

              <h1
                className={`text-balance font-bold text-[#123B2B] ${
                  language === 'bn'
                    ? 'text-[2.25rem] sm:text-[3rem] lg:text-[3.35rem] leading-[1.22]'
                    : 'font-english-display text-[2.25rem] sm:text-[3rem] lg:text-[3.4rem] leading-[1.12] tracking-tight'
                }`}
              >
                {content.headline}
              </h1>
            </div>

            <p
              className={`animate-hero-copy-delay text-[#202722]/85 max-w-xl ${
                language === 'bn'
                  ? 'text-[1.06rem] sm:text-[1.14rem] leading-[1.75]'
                  : 'text-base sm:text-[1.12rem] leading-[1.68]'
              }`}
            >
              {content.supporting}
            </p>

            <div className="animate-hero-cta flex flex-wrap items-center gap-3 pt-1">
              <Button href="#product" variant="primary" size="lg">
                <span>{content.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button href="#enquiry-form" variant="secondary" size="lg">
                {content.secondaryCta}
              </Button>
            </div>

            <p className="animate-hero-cta pt-2 text-[0.84rem] text-[#5C625B] leading-relaxed">
              {content.factsLine}
            </p>
          </div>

          {/* Product Visual Column */}
          <div className="lg:col-span-6">
            <div className="animate-hero-product relative rounded-[18px] overflow-hidden bg-[#DDD4C6] border border-[#E2DCD1] aspect-[4/4.6] sm:aspect-[4/4.2] lg:aspect-[4/4.4] max-w-[520px] mx-auto">
              {!imageError ? (
                <img
                  src={solmovesConfig.assets.treadmillPrimary}
                  alt={content.imageAlt}
                  onError={() => setImageError(true)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-[300ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:scale-[1.015]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EDE7DC] to-[#DFD5C5]">
                  <span className="font-english-display text-xl font-bold text-[#123B2B]">
                    {solmovesConfig.brandName}
                  </span>
                  <span className="mt-2 text-sm text-[#5C625B]">{content.imageAlt}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
