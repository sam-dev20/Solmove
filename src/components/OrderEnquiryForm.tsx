import React, { useEffect, useState } from 'react';
import { CheckCircle2, Info, Trash2 } from 'lucide-react';
import { BD_DISTRICTS, Language, LocalizedContent } from '../data/content';
import { Button } from './Button';

interface OrderEnquiryFormProps {
  language: Language;
  content: LocalizedContent['form'];
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

interface FormValues {
  name: string;
  phone: string;
  district: string;
  upazila: string;
  address: string;
  note: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  district?: string;
  upazila?: string;
  address?: string;
}

interface SavedDemoEnquiry {
  id: string;
  name: string;
  district: string;
  createdAt: string;
}

const STORAGE_KEY = 'solmoves_demo_enquiries_v1';

const BANGLA_DIGITS: Record<string, string> = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9',
};

function normalizeBdPhone(raw: string): string {
  const ascii = raw.replace(/[০-৯]/g, (d) => BANGLA_DIGITS[d] ?? d);
  const cleaned = ascii.replace(/[\s\-()]/g, '');
  if (cleaned.startsWith('+880')) {
    return '0' + cleaned.slice(4);
  }
  if (cleaned.startsWith('880')) {
    return '0' + cleaned.slice(3);
  }
  return cleaned;
}

function isValidBdPhone(raw: string): boolean {
  const normalized = normalizeBdPhone(raw);
  return /^01[3-9]\d{8}$/.test(normalized);
}

export const OrderEnquiryForm: React.FC<OrderEnquiryFormProps> = ({
  language,
  content,
  nameInputRef,
}) => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    district: 'dhaka',
    upazila: '',
    address: '',
    note: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [savedHistory, setSavedHistory] = useState<SavedDemoEnquiry[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSavedHistory(parsed.slice(0, 5));
        }
      }
    } catch {
      // Ignore storage access errors gracefully
    }
  }, []);

  const validate = (nextValues: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!nextValues.name.trim()) {
      nextErrors.name = content.errors.nameRequired;
    }
    if (!nextValues.phone.trim()) {
      nextErrors.phone = content.errors.phoneRequired;
    } else if (!isValidBdPhone(nextValues.phone)) {
      nextErrors.phone = content.errors.phoneInvalid;
    }
    if (!nextValues.district) {
      nextErrors.district = content.errors.districtRequired;
    }
    if (!nextValues.upazila.trim()) {
      nextErrors.upazila = content.errors.upazilaRequired;
    }
    if (!nextValues.address.trim()) {
      nextErrors.address = content.errors.addressRequired;
    }
    return nextErrors;
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field as keyof FormErrors];
        return copy;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);

    // Short micro-feedback settle without artificial delay
    window.setTimeout(() => {
      const refId = `SM-${Math.floor(1000 + Math.random() * 9000)}`;
      const districtObj = BD_DISTRICTS.find((d) => d.value === values.district);
      const districtLabel = districtObj
        ? language === 'bn'
          ? districtObj.bn
          : districtObj.en
        : values.district;

      const entry: SavedDemoEnquiry = {
        id: refId,
        name: values.name.trim(),
        district: districtLabel,
        createdAt: new Date().toLocaleTimeString(language === 'bn' ? 'bn-BD' : 'en-BD', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };

      const nextHistory = [entry, ...savedHistory].slice(0, 5);
      setSavedHistory(nextHistory);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextHistory));
      } catch {
        // Ignore storage write failure
      }

      setSubmitting(false);
      setSubmittedRef(refId);
    }, 180);
  };

  const handleResetForm = () => {
    setSubmittedRef(null);
    setValues({
      name: '',
      phone: '',
      district: 'dhaka',
      upazila: '',
      address: '',
      note: '',
    });
    setErrors({});
  };

  const handleClearHistory = () => {
    setSavedHistory([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  };

  const inputBaseClass =
    'w-full min-h-[44px] rounded-[10px] border bg-white px-3.5 py-2.5 text-[0.95rem] text-[#202722] placeholder:text-[#5C625B]/65 transition-colors duration-[160ms] focus:outline-none focus:ring-2 focus:ring-[#123B2B]/25';

  return (
    <section
      id="enquiry-form"
      className="bg-[#F8F5EF] py-16 sm:py-20 lg:py-24 border-b border-[#E2DCD1]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="max-w-2xl space-y-3">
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

        {/* Honest demo state notice */}
        <div className="rounded-[12px] bg-[#EDE7DC]/75 border border-[#D7CFC2] px-4 py-3.5 flex items-start gap-2.5 text-sm text-[#202722]/90 leading-relaxed">
          <Info className="w-4 h-4 shrink-0 text-[#805239] mt-1" />
          <span>{content.demoBanner}</span>
        </div>

        <div className="rounded-[16px] bg-white border border-[#E2DCD1] p-6 sm:p-8 shadow-xs">
          {submittedRef ? (
            <div className="py-4 space-y-5" role="status" aria-live="polite">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#123B2B] shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <h3 className="text-xl font-bold text-[#123B2B]">
                    {content.success.title}
                  </h3>
                  <p className="text-[0.95rem] text-[#202722]/85 leading-[1.7]">
                    {content.success.body}
                  </p>
                </div>
              </div>

              <div className="rounded-[12px] bg-[#F8F5EF] border border-[#E2DCD1] px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm text-[#5C625B]">{content.success.refLabel}</span>
                <span className="font-english-display font-bold text-[#123B2B] tabular-nums">
                  #{submittedRef}
                </span>
              </div>

              <p className="text-xs text-[#5C625B] leading-relaxed">
                {content.success.demoNote}
              </p>

              <Button type="button" variant="secondary" onClick={handleResetForm}>
                {content.success.newRequestButton}
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="solmoves-name"
                    className="block text-sm font-semibold text-[#123B2B]"
                  >
                    {content.fields.nameLabel} <span className="text-[#805239]">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="solmoves-name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    placeholder={content.fields.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'solmoves-name-error' : undefined}
                    className={`${inputBaseClass} ${
                      errors.name
                        ? 'border-[#A63A2B] focus:border-[#A63A2B]'
                        : 'border-[#D7CFC2] focus:border-[#123B2B]'
                    }`}
                  />
                  {errors.name && (
                    <p id="solmoves-name-error" className="text-xs font-medium text-[#A63A2B]">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Bangladesh Mobile Number */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="solmoves-phone"
                    className="block text-sm font-semibold text-[#123B2B]"
                  >
                    {content.fields.phoneLabel} <span className="text-[#805239]">*</span>
                  </label>
                  <input
                    id="solmoves-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    placeholder={content.fields.phonePlaceholder}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone ? 'solmoves-phone-error' : 'solmoves-phone-hint'
                    }
                    className={`${inputBaseClass} tabular-nums ${
                      errors.phone
                        ? 'border-[#A63A2B] focus:border-[#A63A2B]'
                        : 'border-[#D7CFC2] focus:border-[#123B2B]'
                    }`}
                  />
                  {errors.phone ? (
                    <p id="solmoves-phone-error" className="text-xs font-medium text-[#A63A2B]">
                      {errors.phone}
                    </p>
                  ) : (
                    <p id="solmoves-phone-hint" className="text-xs text-[#5C625B]">
                      {content.fields.phoneHint}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* District */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="solmoves-district"
                    className="block text-sm font-semibold text-[#123B2B]"
                  >
                    {content.fields.districtLabel} <span className="text-[#805239]">*</span>
                  </label>
                  <select
                    id="solmoves-district"
                    value={values.district}
                    onChange={(e) => handleFieldChange('district', e.target.value)}
                    aria-invalid={Boolean(errors.district)}
                    className={`${inputBaseClass} ${
                      errors.district
                        ? 'border-[#A63A2B] focus:border-[#A63A2B]'
                        : 'border-[#D7CFC2] focus:border-[#123B2B]'
                    }`}
                  >
                    <option value="">{content.fields.districtPlaceholder}</option>
                    {BD_DISTRICTS.map((d) => (
                      <option key={d.value} value={d.value}>
                        {language === 'bn' ? d.bn : d.en}
                      </option>
                    ))}
                  </select>
                  {errors.district && (
                    <p className="text-xs font-medium text-[#A63A2B]">{errors.district}</p>
                  )}
                </div>

                {/* Upazila / Thana */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="solmoves-upazila"
                    className="block text-sm font-semibold text-[#123B2B]"
                  >
                    {content.fields.upazilaLabel} <span className="text-[#805239]">*</span>
                  </label>
                  <input
                    id="solmoves-upazila"
                    type="text"
                    value={values.upazila}
                    onChange={(e) => handleFieldChange('upazila', e.target.value)}
                    placeholder={content.fields.upazilaPlaceholder}
                    aria-invalid={Boolean(errors.upazila)}
                    className={`${inputBaseClass} ${
                      errors.upazila
                        ? 'border-[#A63A2B] focus:border-[#A63A2B]'
                        : 'border-[#D7CFC2] focus:border-[#123B2B]'
                    }`}
                  />
                  {errors.upazila && (
                    <p className="text-xs font-medium text-[#A63A2B]">{errors.upazila}</p>
                  )}
                </div>
              </div>

              {/* Full Address */}
              <div className="space-y-1.5">
                <label
                  htmlFor="solmoves-address"
                  className="block text-sm font-semibold text-[#123B2B]"
                >
                  {content.fields.addressLabel} <span className="text-[#805239]">*</span>
                </label>
                <input
                  id="solmoves-address"
                  type="text"
                  autoComplete="street-address"
                  value={values.address}
                  onChange={(e) => handleFieldChange('address', e.target.value)}
                  placeholder={content.fields.addressPlaceholder}
                  aria-invalid={Boolean(errors.address)}
                  className={`${inputBaseClass} ${
                    errors.address
                      ? 'border-[#A63A2B] focus:border-[#A63A2B]'
                      : 'border-[#D7CFC2] focus:border-[#123B2B]'
                  }`}
                />
                {errors.address && (
                  <p className="text-xs font-medium text-[#A63A2B]">{errors.address}</p>
                )}
              </div>

              {/* Optional Question */}
              <div className="space-y-1.5">
                <label
                  htmlFor="solmoves-note"
                  className="block text-sm font-semibold text-[#123B2B]"
                >
                  {content.fields.noteLabel}
                </label>
                <textarea
                  id="solmoves-note"
                  rows={3}
                  value={values.note}
                  onChange={(e) => handleFieldChange('note', e.target.value)}
                  placeholder={content.fields.notePlaceholder}
                  className={`${inputBaseClass} min-h-[88px] resize-y border-[#D7CFC2] focus:border-[#123B2B]`}
                />
              </div>

              <div className="pt-1">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={submitting}
                  className="w-full sm:w-auto"
                >
                  {submitting ? content.submittingButton : content.submitButton}
                </Button>
              </div>
            </form>
          )}
        </div>

        {/* Local browser-only demo history (never exposes public user data) */}
        {savedHistory.length > 0 && (
          <div className="rounded-[12px] bg-white/80 border border-[#E2DCD1] p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#5C625B]">
                {content.savedHistoryTitle}
              </p>
              <button
                type="button"
                onClick={handleClearHistory}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#805239] hover:text-[#123B2B] transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{content.clearHistoryButton}</span>
              </button>
            </div>
            <ul className="divide-y divide-[#E2DCD1] text-sm">
              {savedHistory.map((item) => (
                <li
                  key={item.id}
                  className="py-2 flex flex-wrap items-center justify-between gap-2 text-[#202722]"
                >
                  <span>
                    <strong className="font-semibold text-[#123B2B] tabular-nums">
                      #{item.id}
                    </strong>{' '}
                    · {item.name} · {item.district}
                  </span>
                  <span className="text-xs text-[#5C625B] tabular-nums">
                    {item.createdAt}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};
