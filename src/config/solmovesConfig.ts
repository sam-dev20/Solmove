export interface SolmovesBusinessConfig {
  brandName: string;
  tagline: string;
  assets: {
    logo: string;
    treadmillPrimary: string;
  };
  /**
   * Owner-editable business facts. Keep null until confirmed by SOLMOVES
   * so the website never displays fabricated prices, phone numbers, or terms.
   */
  product: {
    modelNameBn: string;
    modelNameEn: string;
    confirmedPriceBdt: number | null;
    dimensionsConfirmed: string | null;
    maxUserWeightConfirmed: string | null;
    productWeightConfirmed: string | null;
    warrantyConfirmedBn: string | null;
    warrantyConfirmedEn: string | null;
  };
  contact: {
    phone: string | null;
    whatsapp: string | null;
    email: string | null;
    addressBn: string | null;
    addressEn: string | null;
    hoursBn: string | null;
    hoursEn: string | null;
  };
  delivery: {
    areasBn: string | null;
    areasEn: string | null;
    chargeBn: string | null;
    chargeEn: string | null;
    timelineBn: string | null;
    timelineEn: string | null;
    paymentMethodsConfirmed: boolean;
    codConfirmed: boolean;
  };
}

const baseUrl = import.meta.env.BASE_URL;

export const solmovesConfig: SolmovesBusinessConfig = {
  brandName: 'SOLMOVES',
  tagline: 'GROWTH IN MOTION',
  assets: {
    logo: `${baseUrl}assets/aistudio/Screenshot_2026-12-23-15-01-56-361_com.facebook.katana-edit_136e6524.jpg`,
    treadmillPrimary: `${baseUrl}assets/aistudio/terra-hale-treadmill_37198913.webp`,
  },
  product: {
    modelNameBn: 'SOLMOVES ওয়াকিং ট্রেডমিল',
    modelNameEn: 'SOLMOVES Walking Treadmill',
    confirmedPriceBdt: null,
    dimensionsConfirmed: null,
    maxUserWeightConfirmed: null,
    productWeightConfirmed: null,
    warrantyConfirmedBn: null,
    warrantyConfirmedEn: null,
  },
  contact: {
    phone: null,
    whatsapp: null,
    email: null,
    addressBn: null,
    addressEn: null,
    hoursBn: null,
    hoursEn: null,
  },
  delivery: {
    areasBn: null,
    areasEn: null,
    chargeBn: null,
    chargeEn: null,
    timelineBn: null,
    timelineEn: null,
    paymentMethodsConfirmed: false,
    codConfirmed: false,
  },
};

export function formatBdtPrice(amount: number, lang: 'bn' | 'en'): string {
  const formatted = new Intl.NumberFormat(lang === 'bn' ? 'bn-BD' : 'en-BD').format(amount);
  return `৳ ${formatted}`;
}
