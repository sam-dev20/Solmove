import React from 'react';
import { Language, LocalizedContent } from '../data/content';
import { useReveal } from '../hooks/useReveal';

interface WhySolmovesProps {
  language: Language;
  content: LocalizedContent['why'];
}

export const WhySolmoves: React.FC<WhySolmovesProps> = ({ language, content }) => {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="why-solmoves"
      ref={ref}
      className="bg-[#F8F5EF] py-16 sm:py-20 lg:py-24 border-b border-[#E2DCD1]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-12">
        <div className={`reveal ${isVisible ? 'is-visible' : ''} max-w-2xl space-y-3`}>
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
            className={`text-[#5C625B] ${
              language === 'bn' ? 'text-[1.03rem] leading-[1.75]' : 'text-base leading-[1.68]'
            }`}
          >
            {content.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {content.pillars.map((pillar, idx) => (
            <div
              key={pillar.number}
              className={`reveal ${isVisible ? 'is-visible' : ''} ${
                idx === 1
                  ? 'reveal-stagger-1'
                  : idx === 2
                    ? 'reveal-stagger-2'
                    : idx === 3
                      ? 'reveal-stagger-3'
                      : ''
              } rounded-[14px] bg-white border border-[#E2DCD1] p-6 flex flex-col justify-between gap-5`}
            >
              <div className="space-y-3">
                <span className="inline-block font-semibold text-sm text-[#C8944B] tabular-nums">
                  {pillar.number}
                </span>
                <h3 className="text-lg font-semibold text-[#123B2B] leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-[0.94rem] text-[#5C625B] leading-[1.68]">
                  {pillar.description}
                </p>
              </div>
              <div className="h-[1px] w-10 bg-[#E2DCD1]" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
