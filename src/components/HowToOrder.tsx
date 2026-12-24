import React from 'react';
import { Language, LocalizedContent } from '../data/content';
import { useReveal } from '../hooks/useReveal';

interface HowToOrderProps {
  language: Language;
  content: LocalizedContent['howToOrder'];
}

export const HowToOrder: React.FC<HowToOrderProps> = ({ language, content }) => {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="how-to-order"
      ref={ref}
      className="bg-white py-16 sm:py-20 border-b border-[#E2DCD1]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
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

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {content.steps.map((item, idx) => (
            <li
              key={item.step}
              className={`reveal ${isVisible ? 'is-visible' : ''} ${
                idx === 1 ? 'reveal-stagger-1' : idx === 2 ? 'reveal-stagger-2' : ''
              } rounded-[14px] bg-[#F8F5EF] border border-[#E2DCD1] p-6 space-y-3`}
            >
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.08em] text-[#805239] tabular-nums">
                {item.step}
              </span>
              <h3 className="text-lg font-semibold text-[#123B2B]">{item.title}</h3>
              <p className="text-[0.94rem] text-[#5C625B] leading-[1.68]">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
