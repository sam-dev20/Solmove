import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Language, LocalizedContent } from '../data/content';
import { useReveal } from '../hooks/useReveal';

interface FAQProps {
  language: Language;
  content: LocalizedContent['faq'];
}

export const FAQ: React.FC<FAQProps> = ({ language, content }) => {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [openId, setOpenId] = useState<string | null>(content.items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      ref={ref}
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
        <div className={`reveal ${isVisible ? 'is-visible' : ''} max-w-2xl space-y-3`}>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#805239]">
            {content.eyebrow}
          </p>
          <h2
            className={`text-balance font-bold text-[#123B2B] ${
              language === 'bn'
                ? 'text-[1.85rem] sm:text-[2.25rem] leading-[1.28]'
                : 'font-english-display text-[1.9rem] sm:text-[2.3rem] leading-[1.18] tracking-tight'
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

        <div className="divide-y divide-[#E2DCD1] border-t border-b border-[#E2DCD1]">
          {content.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id} className="py-1">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="w-full min-h-[52px] py-4 flex items-center justify-between gap-4 text-left group cursor-pointer"
                >
                  <span className="text-[1.03rem] font-semibold text-[#123B2B] group-hover:text-[#0B281E] transition-colors">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-[#805239] transition-transform duration-[200ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
                      isOpen ? 'rotate-180' : 'rotate-0'
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="pb-5 pr-6 space-y-2"
                  >
                    <p className="text-[0.95rem] text-[#5C625B] leading-[1.72]">
                      {item.answer}
                    </p>
                    {item.isPlaceholder && (
                      <p className="text-xs font-medium text-[#805239]">
                        {content.pendingTag}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
