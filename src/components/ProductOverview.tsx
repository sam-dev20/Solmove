import React, { useState } from 'react';
import { ArrowDownRight, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { Language, LocalizedContent } from '../data/content';
import { formatBdtPrice, solmovesConfig } from '../config/solmovesConfig';
import { useReveal } from '../hooks/useReveal';
import { Button } from './Button';

interface ProductOverviewProps {
  language: Language;
  content: LocalizedContent['product'];
  onRequestEnquiry: () => void;
}

type DetailTab = 'craft' | 'specs' | 'delivery';

export const ProductOverview: React.FC<ProductOverviewProps> = ({
  language,
  content,
  onRequestEnquiry,
}) => {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [activeViewIdx, setActiveViewIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<DetailTab>('craft');
  const [imageError, setImageError] = useState(false);

  const activeView = content.views[activeViewIdx] ?? content.views[0];
  const confirmedPrice = solmovesConfig.product.confirmedPriceBdt;

  const modelTitle =
    language === 'bn'
      ? solmovesConfig.product.modelNameBn
      : solmovesConfig.product.modelNameEn;

  const handleStepView = (delta: number) => {
    setActiveViewIdx((prev) => {
      const next = (prev + delta + content.views.length) % content.views.length;
      return next;
    });
  };

  const handleGalleryKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleStepView(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleStepView(-1);
    }
  };

  return (
    <section
      id="product"
      ref={ref}
      className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#E2DCD1]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div
          className={`reveal ${isVisible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start`}
        >
          {/* Left Column: Multi-angle crop inspection gallery of exact treadmill */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
            <div className="relative rounded-[16px] overflow-hidden bg-[#DDD4C6] border border-[#E2DCD1] aspect-[4/4.3]">
              {!imageError ? (
                <img
                  key={activeView.id}
                  src={solmovesConfig.assets.treadmillPrimary}
                  alt={activeView.alt}
                  loading="lazy"
                  onError={() => setImageError(true)}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover transition-all duration-[280ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${activeView.objectPositionClass} ${activeView.scaleClass}`}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#EDE7DC]">
                  <span className="font-english-display text-lg font-bold text-[#123B2B]">
                    {modelTitle}
                  </span>
                  <span className="mt-1 text-sm text-[#5C625B]">{activeView.caption}</span>
                </div>
              )}

              {/* Prev / Next Gallery Controls */}
              <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleStepView(-1)}
                  aria-label={language === 'bn' ? 'আগের ছবি' : 'Previous view'}
                  className="w-10 h-10 rounded-[10px] bg-white/90 hover:bg-white text-[#123B2B] border border-[#E2DCD1] flex items-center justify-center shadow-xs transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStepView(1)}
                  aria-label={language === 'bn' ? 'পরের ছবি' : 'Next view'}
                  className="w-10 h-10 rounded-[10px] bg-white/90 hover:bg-white text-[#123B2B] border border-[#E2DCD1] flex items-center justify-center shadow-xs transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Angle selector thumbnails */}
            <div
              role="group"
              aria-label={content.galleryLabel}
              onKeyDown={handleGalleryKeyDown}
              className="grid grid-cols-4 gap-2.5"
            >
              {content.views.map((view, idx) => {
                const isActive = idx === activeViewIdx;
                return (
                  <button
                    key={view.id}
                    type="button"
                    onClick={() => setActiveViewIdx(idx)}
                    aria-pressed={isActive}
                    className={`group text-left rounded-[10px] p-1.5 border transition-all duration-[180ms] cursor-pointer ${
                      isActive
                        ? 'border-[#123B2B] bg-[#F8F5EF]'
                        : 'border-[#E2DCD1] bg-white hover:border-[#805239]/60'
                    }`}
                  >
                    <div className="rounded-[6px] overflow-hidden aspect-[4/3] bg-[#DDD4C6] mb-1.5">
                      {!imageError && (
                        <img
                          src={solmovesConfig.assets.treadmillPrimary}
                          alt=""
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover ${view.objectPositionClass} ${view.scaleClass}`}
                        />
                      )}
                    </div>
                    <span
                      className={`block text-[0.76rem] font-medium truncate ${
                        isActive ? 'text-[#123B2B]' : 'text-[#5C625B] group-hover:text-[#202722]'
                      }`}
                    >
                      {view.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-[0.86rem] text-[#5C625B] leading-relaxed">
              {activeView.caption}
            </p>
          </div>

          {/* Right Column: Contiguous Product Purchase & Specification Module */}
          <div className="lg:col-span-6 space-y-6">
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
                className={`text-[#202722]/85 ${
                  language === 'bn' ? 'text-[1.03rem] leading-[1.75]' : 'text-base leading-[1.68]'
                }`}
              >
                {content.subheading}
              </p>
            </div>

            {/* Pricing & Availability Surface */}
            <div className="rounded-[14px] bg-[#F8F5EF] border border-[#E2DCD1] p-5 space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm font-medium text-[#5C625B]">{modelTitle}</span>
                <span className="text-xs text-[#5C625B]">{content.priceLabel}</span>
              </div>
              <p className="text-xl sm:text-2xl font-bold text-[#123B2B] tabular-nums">
                {confirmedPrice !== null
                  ? formatBdtPrice(confirmedPrice, language)
                  : content.pricePending}
              </p>
              <p className="text-sm text-[#5C625B] leading-relaxed">
                {content.pricePendingNote}
              </p>
            </div>

            {/* Primary Action */}
            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="button"
                variant="primary"
                size="lg"
                onClick={onRequestEnquiry}
                className="w-full sm:w-auto"
              >
                <span>{content.primaryCta}</span>
                <ArrowDownRight className="w-4 h-4" />
              </Button>
            </div>

            {/* Interactive Detail Tabs */}
            <div className="pt-2 space-y-5">
              <div
                role="tablist"
                aria-label={language === 'bn' ? 'পণ্যের তথ্য বিভাগ' : 'Product information tabs'}
                className="flex items-center gap-1 p-1 rounded-[12px] bg-[#F8F5EF] border border-[#E2DCD1] overflow-x-auto"
              >
                {(
                  [
                    { key: 'craft', label: content.tabs.craft },
                    { key: 'specs', label: content.tabs.specs },
                    { key: 'delivery', label: content.tabs.delivery },
                  ] as Array<{ key: DetailTab; label: string }>
                ).map((tab) => {
                  const selected = activeTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      onClick={() => setActiveTab(tab.key)}
                      className={`flex-1 min-h-[40px] px-3.5 py-2 rounded-[9px] text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-[180ms] cursor-pointer ${
                        selected
                          ? 'bg-white text-[#123B2B] shadow-xs border border-[#E2DCD1]/80'
                          : 'text-[#5C625B] hover:text-[#202722]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Tab Panel 1: Visible Craft & Features */}
              {activeTab === 'craft' && (
                <div role="tabpanel" className="divide-y divide-[#E2DCD1] border-t border-b border-[#E2DCD1]">
                  {content.craftPoints.map((point) => (
                    <div key={point.title} className="py-4 space-y-1">
                      <h3 className="text-base font-semibold text-[#123B2B]">
                        {point.title}
                      </h3>
                      <p className="text-[0.94rem] text-[#5C625B] leading-[1.68]">
                        {point.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab Panel 2: Stacked Specifications (Mobile-friendly) */}
              {activeTab === 'specs' && (
                <div role="tabpanel" className="space-y-4">
                  <dl className="divide-y divide-[#E2DCD1] border-t border-b border-[#E2DCD1]">
                    {content.specs.map((row) => (
                      <div
                        key={row.label}
                        className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4"
                      >
                        <dt className="text-sm font-medium text-[#5C625B]">{row.label}</dt>
                        <dd
                          className={`text-sm sm:text-right tabular-nums ${
                            row.isPending
                              ? 'text-[#805239] font-medium'
                              : 'text-[#202722] font-semibold'
                          }`}
                        >
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="flex items-start gap-2 text-xs text-[#5C625B] leading-relaxed">
                    <Info className="w-4 h-4 shrink-0 text-[#805239] mt-0.5" />
                    <span>{content.specsDisclaimer}</span>
                  </p>
                </div>
              )}

              {/* Tab Panel 3: Delivery & Payment Transparency */}
              {activeTab === 'delivery' && (
                <div role="tabpanel" className="divide-y divide-[#E2DCD1] border-t border-b border-[#E2DCD1]">
                  {content.deliveryNotes.map((item) => (
                    <div key={item.title} className="py-4 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base font-semibold text-[#123B2B]">
                          {item.title}
                        </h3>
                        {item.isPending && (
                          <span className="text-xs font-medium text-[#805239]">
                            {language === 'bn'
                              ? 'তথ্য নিশ্চিত হওয়া বাকি'
                              : 'Awaiting confirmation'}
                          </span>
                        )}
                      </div>
                      <p className="text-[0.94rem] text-[#5C625B] leading-[1.68]">
                        {item.body}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
