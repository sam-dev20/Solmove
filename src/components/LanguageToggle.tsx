import React from 'react';
import { Language } from '../data/content';

interface LanguageToggleProps {
  language: Language;
  onChange: (lang: Language) => void;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({ language, onChange }) => {
  return (
    <div
      role="group"
      aria-label="Language selection"
      className="inline-flex items-center p-0.5 rounded-[10px] border border-[#E2DCD1] bg-white/85 shrink-0"
    >
      <button
        type="button"
        onClick={() => onChange('bn')}
        aria-pressed={language === 'bn'}
        className={`font-bangla px-2.5 py-1.5 min-h-[34px] text-xs font-semibold rounded-[8px] whitespace-nowrap shrink-0 transition-colors duration-[180ms] cursor-pointer ${
          language === 'bn'
            ? 'bg-[#123B2B] text-[#F8F5EF]'
            : 'text-[#5C625B] hover:text-[#202722]'
        }`}
      >
        বাংলা
      </button>
      <button
        type="button"
        onClick={() => onChange('en')}
        aria-pressed={language === 'en'}
        className={`font-english px-2.5 py-1.5 min-h-[34px] text-xs font-semibold rounded-[8px] whitespace-nowrap shrink-0 transition-colors duration-[180ms] cursor-pointer ${
          language === 'en'
            ? 'bg-[#123B2B] text-[#F8F5EF]'
            : 'text-[#5C625B] hover:text-[#202722]'
        }`}
      >
        EN
      </button>
    </div>
  );
};
