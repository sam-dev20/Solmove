export type Language = 'bn' | 'en';

export interface NavItem {
  id: string;
  href: string;
  label: string;
}

export interface GalleryView {
  id: string;
  label: string;
  caption: string;
  alt: string;
  objectPositionClass: string;
  scaleClass: string;
}

export interface SpecRow {
  label: string;
  value: string;
  isPending?: boolean;
}

export interface FeaturePoint {
  title: string;
  description: string;
}

export interface PillarItem {
  number: string;
  title: string;
  description: string;
}

export interface OrderStepItem {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  isPlaceholder?: boolean;
}

export const BD_DISTRICTS: Array<{ value: string; bn: string; en: string }> = [
  { value: 'dhaka', bn: 'ঢাকা', en: 'Dhaka' },
  { value: 'gazipur', bn: 'গাজীপুর', en: 'Gazipur' },
  { value: 'narayanganj', bn: 'নারায়ণগঞ্জ', en: 'Narayanganj' },
  { value: 'chattogram', bn: 'চট্টগ্রাম', en: 'Chattogram' },
  { value: 'sylhet', bn: 'সিলেট', en: 'Sylhet' },
  { value: 'rajshahi', bn: 'রাজশাহী', en: 'Rajshahi' },
  { value: 'khulna', bn: 'খুলনা', en: 'Khulna' },
  { value: 'cumilla', bn: 'কুমিল্লা', en: 'Cumilla' },
  { value: 'mymensingh', bn: 'ময়মনসিংহ', en: 'Mymensingh' },
  { value: 'rangpur', bn: 'রংপুর', en: 'Rangpur' },
  { value: 'barishal', bn: 'বরিশাল', en: 'Barishal' },
  { value: 'bogura', bn: 'বগুড়া', en: 'Bogura' },
  { value: 'other', bn: 'অন্যান্য জেলা', en: 'Other District' },
];

export interface LocalizedContent {
  metaTitle: string;
  nav: NavItem[];
  headerCta: string;
  mobileMenuLabel: string;
  mobileMenuCloseLabel: string;
  hero: {
    eyebrow: string;
    headline: string;
    supporting: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    factsLine: string;
  };
  product: {
    eyebrow: string;
    heading: string;
    subheading: string;
    priceLabel: string;
    pricePending: string;
    pricePendingNote: string;
    primaryCta: string;
    secondaryLink: string;
    galleryLabel: string;
    views: GalleryView[];
    tabs: {
      craft: string;
      specs: string;
      delivery: string;
    };
    craftPoints: FeaturePoint[];
    specs: SpecRow[];
    specsDisclaimer: string;
    deliveryNotes: Array<{ title: string; body: string; isPending?: boolean }>;
  };
  lifestyle: {
    eyebrow: string;
    heading: string;
    intro: string;
    scenarios: FeaturePoint[];
    brandLockupCaption: string;
    logoAlt: string;
  };
  why: {
    eyebrow: string;
    heading: string;
    subheading: string;
    pillars: PillarItem[];
  };
  howToOrder: {
    eyebrow: string;
    heading: string;
    subheading: string;
    steps: OrderStepItem[];
  };
  form: {
    eyebrow: string;
    heading: string;
    subheading: string;
    demoBanner: string;
    fields: {
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      phoneHint: string;
      districtLabel: string;
      districtPlaceholder: string;
      upazilaLabel: string;
      upazilaPlaceholder: string;
      addressLabel: string;
      addressPlaceholder: string;
      noteLabel: string;
      notePlaceholder: string;
    };
    submitButton: string;
    submittingButton: string;
    errors: {
      nameRequired: string;
      phoneRequired: string;
      phoneInvalid: string;
      districtRequired: string;
      upazilaRequired: string;
      addressRequired: string;
    };
    success: {
      title: string;
      body: string;
      refLabel: string;
      demoNote: string;
      newRequestButton: string;
    };
    savedHistoryTitle: string;
    clearHistoryButton: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    subheading: string;
    pendingTag: string;
    items: FaqItem[];
  };
  finalCta: {
    heading: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
  };
  footer: {
    tagline: string;
    aboutLine: string;
    navHeading: string;
    contactHeading: string;
    contactPendingNote: string;
    phoneLabel: string;
    emailLabel: string;
    addressLabel: string;
    pendingValue: string;
    demoNotice: string;
    copyrightSuffix: string;
  };
}

export const CONTENT: Record<Language, LocalizedContent> = {
  bn: {
    metaTitle: 'SOLMOVES — প্রতিদিনের হাঁটা হোক আরও সহজ | Growth in Motion',
    nav: [
      { id: 'home', href: '#home', label: 'হোম' },
      { id: 'product', href: '#product', label: 'ট্রেডমিল' },
      { id: 'why', href: '#why-solmoves', label: 'কেন SOLMOVES' },
      { id: 'order', href: '#how-to-order', label: 'অর্ডার প্রক্রিয়া' },
      { id: 'faq', href: '#faq', label: 'জিজ্ঞাসা' },
    ],
    headerCta: 'অনুরোধ পাঠান',
    mobileMenuLabel: 'মেনু খুলুন',
    mobileMenuCloseLabel: 'মেনু বন্ধ করুন',
    hero: {
      eyebrow: 'SOLMOVES WALKING TREADMILL',
      headline: 'প্রতিদিনের হাঁটা হোক আরও সহজ',
      supporting:
        'ঘরে বা নিজের সুবিধামতো জায়গায় হাঁটার অভ্যাস গড়ে তুলতে SOLMOVES-এর ওয়ালনাট ফ্রেমের ওয়াকিং ট্রেডমিল।',
      primaryCta: 'ট্রেডমিল দেখুন',
      secondaryCta: 'অর্ডার / তথ্য জানতে চান',
      imageAlt:
        'SOLMOVES ওয়াকিং ট্রেডমিল — ওয়ালনাট কাঠের বাঁকানো ফ্রেম, হাতল এবং কালো স্ল্যাটেড হাঁটার সারফেস',
      factsLine: 'কার্ভড ম্যানুয়াল ডেক · ওয়ালনাট কাঠের ফ্রেম · ঘরের পরিবেশে মানানসই',
    },
    product: {
      eyebrow: 'পণ্যের বিস্তারিত',
      heading: 'আপনার দৈনন্দিন হাঁটার সঙ্গী',
      subheading:
        'প্রাকৃতিক ওয়ালনাট টোনের কাঠের ফ্রেম, মসৃণ কার্ভড হাতল এবং স্ল্যাটেড রানিং বেল্ট—যা ঘরের আসবাবের সাথেও সহজে মানিয়ে যায়।',
      priceLabel: 'মূল্য',
      pricePending: 'দাম জানতে যোগাযোগ করুন',
      pricePendingNote:
        'সঠিক বিক্রয়মূল্য (৳) এবং আপনার এলাকার ডেলিভারি তথ্য অনুরোধ পাঠালে সরাসরি জানানো হবে।',
      primaryCta: 'অর্ডার / দাম জানতে অনুরোধ করুন',
      secondaryLink: 'নিচের ফর্মে তথ্য দিন',
      galleryLabel: 'ট্রেডমিলের বিভিন্ন অংশ দেখুন',
      views: [
        {
          id: 'full',
          label: 'সম্পূর্ণ রূপ',
          caption: 'সম্পূর্ণ SOLMOVES ওয়াকিং ট্রেডমিল — বাঁকানো ফ্রেম ও হাতলসহ',
          alt: 'SOLMOVES ওয়াকিং ট্রেডমিলের সম্পূর্ণ পাশের ও সামনের দৃশ্য',
          objectPositionClass: 'object-center',
          scaleClass: 'scale-100',
        },
        {
          id: 'handrail',
          label: 'কাঠের হাতল',
          caption: 'মসৃণ কার্ভড ওয়ালনাট কাঠের হাতল, আরামদায়ক গ্রিপের জন্য',
          alt: 'SOLMOVES ট্রেডমিলের বাঁকানো ওয়ালনাট কাঠের হাতলের ক্লোজ-আপ',
          objectPositionClass: 'object-[38%_18%]',
          scaleClass: 'scale-[1.45]',
        },
        {
          id: 'deck',
          label: 'স্ল্যাটেড বেল্ট',
          caption: 'কালো সেগমেন্টেড স্ল্যাট হাঁটার সারফেস ও বাঁকানো ডেক',
          alt: 'SOLMOVES ট্রেডমিলের কালো স্ল্যাটেড হাঁটার সারফেসের ক্লোজ-আপ',
          objectPositionClass: 'object-[52%_68%]',
          scaleClass: 'scale-[1.45]',
        },
        {
          id: 'hardware',
          label: 'ফ্রেম ও হার্ডওয়্যার',
          caption: 'মজবুত কাঠের বডি, মেটাল কর্নার প্লেট এবং অ্যাডজাস্টেবল ফুট',
          alt: 'SOLMOVES ট্রেডমিলের নিচের অংশ ও মেটাল ফুটের ক্লোজ-আপ',
          objectPositionClass: 'object-[45%_88%]',
          scaleClass: 'scale-[1.5]',
        },
      ],
      tabs: {
        craft: 'দৃশ্যমান ডিজাইন',
        specs: 'প্রযুক্তিগত তথ্য',
        delivery: 'ডেলিভারি ও পেমেন্ট',
      },
      craftPoints: [
        {
          title: 'দৈনন্দিন হাঁটার জন্য কার্ভড ম্যানুয়াল ডেক',
          description:
            'নিজের স্বাভাবিক হাঁটার ছন্দে ব্যবহার করার উপযোগী বাঁকানো স্ল্যাটেড ডেক।',
        },
        {
          title: 'ওয়ালনাট টোনের কাঠের ফ্রেম ও হাতল',
          description:
            'ভারী ধাতব জিম মেশিনের বদলে ঘরের পরিবেশের সাথে মানানসই উষ্ণ কাঠের ফিনিশ।',
        },
        {
          title: 'সহজ ও পরিচ্ছন্ন গঠন',
          description:
            'কোনো অপ্রয়োজনীয় জটিল কনসোল ছাড়াই সরল ও দৃঢ় গঠন, যাতে হাঁটায় মনোযোগ থাকে।',
        },
        {
          title: 'মজবুত মেটাল সংযোগ ও ফুট সাপোর্ট',
          description:
            'চার কোণায় ধাতব প্লেট এবং নিচে লেভেলিং ফুট থাকায় ঘরের মেঝেতে স্থির থাকে।',
        },
      ],
      specs: [
        { label: 'ডেক ধরন', value: 'কার্ভড ম্যানুয়াল স্ল্যাটেড ওয়াকিং ডেক' },
        { label: 'ফ্রেম ও হাতল', value: 'ওয়ালনাট-ফিনিশ কাঠের ফ্রেম এবং কার্ভড হাতল' },
        { label: 'হাঁটার সারফেস', value: 'কালো সেগমেন্টেড স্ল্যাট বেল্ট' },
        { label: 'ফিটিংস', value: 'ব্রাশড মেটাল কর্নার প্লেট ও লেভেলিং ফুট' },
        {
          label: 'মাপ ও ওজন সীমা',
          value: 'কোম্পানির কাছ থেকে নিশ্চিত করতে হবে',
          isPending: true,
        },
        {
          label: 'ওয়ারেন্টি তথ্য',
          value: 'কোম্পানির কাছ থেকে নিশ্চিত করতে হবে',
          isPending: true,
        },
      ],
      specsDisclaimer:
        'দৃশ্যমান পণ্যের ছবি অনুযায়ী উপাদান উল্লেখ করা হয়েছে। যেসব মাপ বা ওয়ারেন্টি তথ্য এখনো নিশ্চিত নয়, তা অনুমান করে দেওয়া হয়নি।',
      deliveryNotes: [
        {
          title: 'ডেলিভারি এলাকা ও চার্জ',
          body: 'ঢাকা এবং ঢাকার বাইরের কোন কোন জেলায় ডেলিভারি ও সেটআপ পাওয়া যাবে—তা অর্ডার অনুরোধের পর সরাসরি নিশ্চিত করা হবে।',
          isPending: true,
        },
        {
          title: 'পেমেন্ট ও ক্যাশ অন ডেলিভারি',
          body: 'ক্যাশ অন ডেলিভারি, বিকাশ, নগদ বা ব্যাংক ট্রান্সফারের মধ্যে কোন মাধ্যম প্রযোজ্য—তা কোম্পানির পক্ষ থেকে নিশ্চিত করা হবে।',
          isPending: true,
        },
        {
          title: 'সরাসরি সহায়তা',
          body: 'পণ্য বা ডেলিভারি নিয়ে যেকোনো প্রশ্ন থাকলে নিচের ফর্মে আপনার মোবাইল নম্বর দিন; প্রতিনিধি আপনাকে বিস্তারিত জানাবেন।',
        },
      ],
    },
    lifestyle: {
      eyebrow: 'ঘরের পরিবেশে SOLMOVES',
      heading: 'নিজের সময়, নিজের গতিতে হাঁটুন',
      intro:
        'প্রতিদিন বাইরে যাওয়ার সময় না পেলেও ঘরের এক কোণে বা কাজের ফাঁকে নিয়মিত হাঁটার অভ্যাস চালু রাখা সহজ হয়।',
      scenarios: [
        {
          title: 'সকালে বা সন্ধ্যায় ঘরের ভেতর হাঁটা',
          description: 'বাইরের আবহাওয়া বা যানজট ছাড়াই বাসায় বসেই নিজের সময়মতো হাঁটুন।',
        },
        {
          title: 'লিভিং রুম বা ঘরের আসবাবের সাথে মানানসই',
          description:
            'প্রাকৃতিক কাঠের রঙ হওয়ায় এটি ঘরের সাধারণ আসবাবের পাশে দেখতে বেমানান লাগে না।',
        },
        {
          title: 'কাজের বিরতিতে অল্প সময় চলাফেরা',
          description:
            'দীর্ঘ সময় বসে কাজ করার মাঝে ১০-১৫ মিনিট হেঁটে নিয়ে শরীরকে সচল রাখতে পারেন।',
        },
      ],
      brandLockupCaption: 'প্রতিদিন একটু একটু করে এগিয়ে চলাই Growth in Motion।',
      logoAlt: 'SOLMOVES অফিসিয়াল লোগো এবং Growth in Motion ট্যাগলাইন',
    },
    why: {
      eyebrow: 'কেন SOLMOVES',
      heading: 'প্রতিদিন একটু হাঁটা, নিজের জন্য একটু সময়',
      subheading:
        'বড় কোনো প্রতিশ্রুতি নয়—বাস্তব জীবনে প্রতিদিন ব্যবহার করার মতো নির্ভরযোগ্য একটি পণ্য অভিজ্ঞতা।',
      pillars: [
        {
          number: '০১',
          title: 'দৈনন্দিন চলাফেরা',
          description: 'ব্যস্ত রুটিনের ভেতরেও প্রতিদিন নিয়মিত হাঁটার সুযোগ তৈরি করা।',
        },
        {
          number: '০২',
          title: 'ব্যবহারিক ও নান্দনিক ডিজাইন',
          description:
            'বাস্তব ঘরের পরিবেশ ও স্থায়িত্ব মাথায় রেখে ওয়ালনাট ফ্রেম ও স্ল্যাট ডেক।',
        },
        {
          number: '০৩',
          title: 'স্বচ্ছ ও সহজ তথ্য',
          description:
            'অতিরঞ্জিত দাবি নয়; পণ্যের সঠিক তথ্য জেনে সিদ্ধান্ত নেওয়ার সুযোগ।',
        },
        {
          number: '০৪',
          title: 'ধারাবাহিক অগ্রগতি',
          description:
            'ছোট ছোট দৈনন্দিন অভ্যাসের মাধ্যমে দীর্ঘমেয়াদি সুস্থতার পথে এগিয়ে চলা।',
        },
      ],
    },
    howToOrder: {
      eyebrow: 'সহজ প্রক্রিয়া',
      heading: 'যেভাবে অর্ডার বা যোগাযোগ করবেন',
      subheading:
        'তিনটি সহজ ধাপে আপনার প্রশ্ন, দাম ও ডেলিভারি নিশ্চিত করে অর্ডার করতে পারবেন।',
      steps: [
        {
          step: 'ধাপ ০১',
          title: 'ট্রেডমিল দেখুন',
          description:
            'উপরের গ্যালারি ও বিবরণ দেখে পণ্যটি আপনার প্রয়োজন ও ঘরের জায়গার সাথে মানায় কি না যাচাই করুন।',
        },
        {
          step: 'ধাপ ০২',
          title: 'আপনার তথ্য দিন',
          description:
            'নিচের ফর্মে নাম, মোবাইল নম্বর, জেলা ও ঠিকানা দিয়ে অনুরোধ পাঠান।',
        },
        {
          step: 'ধাপ ০৩',
          title: 'প্রতিনিধির মাধ্যমে নিশ্চিত করুন',
          description:
            'SOLMOVES-এর প্রতিনিধি আপনাকে কল করে দাম, ডেলিভারি চার্জ ও পেমেন্ট নিশ্চিত করবেন।',
        },
      ],
    },
    form: {
      eyebrow: 'অর্ডার / তথ্য অনুরোধ',
      heading: 'দাম জানতে বা অর্ডার অনুরোধ পাঠাতে ফর্মটি পূরণ করুন',
      subheading:
        'আপনার প্রাথমিক তথ্য ও ঠিকানা দিলে দাম এবং আপনার এলাকায় ডেলিভারি সুবিধা সম্পর্কে জানানো সহজ হবে।',
      demoBanner:
        'ডেমো তথ্য: এটি একটি প্রদর্শনী (ডেমো) ফর্ম। আপনার লেখা তথ্য কেবল এই ব্রাউজারে পরীক্ষামূলকভাবে সংরক্ষিত হবে—এখনই কোনো লাইভ অর্ডার বা পেমেন্ট সম্পন্ন হবে না।',
      fields: {
        nameLabel: 'আপনার নাম',
        namePlaceholder: 'যেমন: তানভীর আহমেদ',
        phoneLabel: 'মোবাইল নম্বর',
        phonePlaceholder: '01XXXXXXXXX',
        phoneHint: 'বাংলাদেশি ১১ সংখ্যার মোবাইল নম্বর (যেমন: 017XXXXXXXX)',
        districtLabel: 'জেলা',
        districtPlaceholder: 'জেলা নির্বাচন করুন',
        upazilaLabel: 'উপজেলা / থানা',
        upazilaPlaceholder: 'যেমন: ধানমন্ডি, উত্তরা, মিরপুর',
        addressLabel: 'সম্পূর্ণ ঠিকানা',
        addressPlaceholder: 'বাসা নং, রোড নং, এলাকা',
        noteLabel: 'অতিরিক্ত প্রশ্ন (ঐচ্ছিক)',
        notePlaceholder: 'যেমন: ডেলিভারি সময়, দাম বা পণ্যের মাপ সম্পর্কে কিছু জানতে চাইলে লিখুন',
      },
      submitButton: 'অর্ডার / অনুরোধ পাঠান',
      submittingButton: 'সংরক্ষণ করা হচ্ছে...',
      errors: {
        nameRequired: 'অনুগ্রহ করে আপনার নাম লিখুন।',
        phoneRequired: 'অনুগ্রহ করে আপনার মোবাইল নম্বর লিখুন।',
        phoneInvalid: 'সঠিক বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 01712345678 বা +8801712345678)।',
        districtRequired: 'অনুগ্রহ করে আপনার জেলা নির্বাচন করুন।',
        upazilaRequired: 'অনুগ্রহ করে আপনার উপজেলা বা থানা লিখুন।',
        addressRequired: 'অনুগ্রহ করে সম্পূর্ণ ঠিকানা লিখুন।',
      },
      success: {
        title: 'আপনার ডেমো অনুরোধ সংরক্ষিত হয়েছে',
        body: 'বাস্তব ওয়েবসাইটে এই তথ্য পাওয়ার পর SOLMOVES-এর প্রতিনিধি আপনার নম্বরে যোগাযোগ করে দাম, ডেলিভারি চার্জ ও অর্ডার নিশ্চিত করবেন।',
        refLabel: 'ডেমো রেফারেন্স নম্বর',
        demoNote:
          'দ্রষ্টব্য: যেহেতু এটি ডেমো সংস্করণ, আপনার তথ্য কেবল এই ডিভাইসে সংরক্ষিত রয়েছে এবং কোনো সার্ভারে পাঠানো হয়নি।',
        newRequestButton: 'আরেকটি অনুরোধ পাঠান',
      },
      savedHistoryTitle: 'এই ব্রাউজারে সংরক্ষিত ডেমো অনুরোধ',
      clearHistoryButton: 'তালিকা মুছুন',
    },
    faq: {
      eyebrow: 'সাধারণ জিজ্ঞাসা',
      heading: 'কেনার আগে সচরাচর জানতে চাওয়া প্রশ্ন',
      subheading:
        'যেসব তথ্যের উত্তর কোম্পানির পক্ষ থেকে চূড়ান্ত করা বাকি আছে, সেগুলো স্পষ্টভাবে উল্লেখ করা হয়েছে।',
      pendingTag: 'তথ্য নিশ্চিত হওয়া বাকি',
      items: [
        {
          id: 'price',
          question: 'ট্রেডমিলটির দাম কত?',
          answer:
            'দাম এখনো চূড়ান্তভাবে প্রকাশ করা হয়নি (কোম্পানির কাছ থেকে নিশ্চিত করতে হবে)। উপরের ফর্মে অনুরোধ পাঠালে বর্তমান মূল্য জানানো হবে।',
          isPlaceholder: true,
        },
        {
          id: 'how-order',
          question: 'কীভাবে অর্ডার করব?',
          answer:
            'এই পাতার অর্ডার ও অনুরোধ ফর্মে আপনার নাম, মোবাইল নম্বর এবং ঠিকানা দিন। চূড়ান্ত সংস্করণে SOLMOVES-এর প্রতিনিধি কল করে আপনার অর্ডার নিশ্চিত করবেন।',
        },
        {
          id: 'delivery-outside',
          question: 'ঢাকার বাইরে ডেলিভারি পাওয়া যাবে কি?',
          answer:
            'কোন কোন জেলায় ও কী শর্তে ডেলিভারি দেওয়া হবে, তা কোম্পানির কাছ থেকে নিশ্চিত করতে হবে। অনুগ্রহ করে আপনার জেলার নামসহ ফর্মে জানতে চান।',
          isPlaceholder: true,
        },
        {
          id: 'delivery-charge',
          question: 'ডেলিভারি চার্জ কত ও কত দিন সময় লাগে?',
          answer:
            'এলাকাভেদে ডেলিভারি চার্জ ও সময় কোম্পানির কাছ থেকে নিশ্চিত করতে হবে।',
          isPlaceholder: true,
        },
        {
          id: 'payment-cod',
          question: 'কী কী পেমেন্ট পদ্ধতি ও ক্যাশ অন ডেলিভারি আছে?',
          answer:
            'ক্যাশ অন ডেলিভারি, বিকাশ, নগদ বা ব্যাংক ট্রান্সফার সুবিধা কোনটি চালু থাকবে, তা কোম্পানির পক্ষ থেকে নিশ্চিত হওয়ার পর এখানে যুক্ত করা হবে।',
          isPlaceholder: true,
        },
        {
          id: 'warranty',
          question: 'পণ্যের ওয়ারেন্টি বা সার্ভিসিং সুবিধা আছে কি?',
          answer:
            'ওয়ারেন্টির সময়সীমা ও সার্ভিসিংয়ের শর্ত কোম্পানির কাছ থেকে নিশ্চিত করতে হবে।',
          isPlaceholder: true,
        },
      ],
    },
    finalCta: {
      heading: 'হাঁটা শুরু হোক আজ থেকেই',
      body: 'ট্রেডমিলের দাম, ঘরের জায়গার উপযোগিতা বা ডেলিভারি সম্পর্কে জানতে সরাসরি আপনার প্রশ্ন পাঠান।',
      primaryCta: 'অনুরোধ পাঠান',
      secondaryCta: 'ট্রেডমিল আবার দেখুন',
    },
    footer: {
      tagline: 'GROWTH IN MOTION',
      aboutLine:
        'বাংলাদেশের পরিবার ও কর্মব্যস্ত মানুষের প্রতিদিনের সহজ হাঁটার জন্য SOLMOVES ওয়াকিং ট্রেডমিল।',
      navHeading: 'গুরুত্বপূর্ণ লিংক',
      contactHeading: 'যোগাযোগের তথ্য',
      contactPendingNote:
        'কোম্পানির যাচাইকৃত ফোন নম্বর, ঠিকানা ও সোশ্যাল লিংক নিশ্চিত হলে এখানে যুক্ত হবে।',
      phoneLabel: 'ফোন',
      emailLabel: 'ইমেইল',
      addressLabel: 'ঠিকানা',
      pendingValue: 'শিগগিরই যুক্ত হবে',
      demoNotice: 'ডেমো ওয়েবসাইট — কোনো কাল্পনিক দাবি বা ভুয়া রিভিউ অন্তর্ভুক্ত নয়।',
      copyrightSuffix: 'SOLMOVES. সর্বস্বত্ব সংরক্ষিত।',
    },
  },
  en: {
    metaTitle: 'SOLMOVES — Make Everyday Walking Effortless | Growth in Motion',
    nav: [
      { id: 'home', href: '#home', label: 'Home' },
      { id: 'product', href: '#product', label: 'Treadmill' },
      { id: 'why', href: '#why-solmoves', label: 'Why SOLMOVES' },
      { id: 'order', href: '#how-to-order', label: 'How to Order' },
      { id: 'faq', href: '#faq', label: 'FAQ' },
    ],
    headerCta: 'Enquire Now',
    mobileMenuLabel: 'Open navigation menu',
    mobileMenuCloseLabel: 'Close navigation menu',
    hero: {
      eyebrow: 'SOLMOVES WALKING TREADMILL',
      headline: 'Make everyday walking effortless.',
      supporting:
        'A walnut-framed curved manual walking treadmill designed to bring steady daily movement into your home in Bangladesh.',
      primaryCta: 'Explore the Treadmill',
      secondaryCta: 'Request Price & Order Info',
      imageAlt:
        'SOLMOVES Walking Treadmill featuring a curved walnut-toned wooden frame, sculpted handrail, and black slatted walking deck',
      factsLine: 'Curved manual deck · Walnut-finish wood frame · Home-ready footprint',
    },
    product: {
      eyebrow: 'Product Details',
      heading: 'Designed for daily walking at home',
      subheading:
        'Crafted with a warm walnut-toned wooden frame, sculptural curved handrail, and black segmented walking slats that sit naturally inside a lived-in room.',
      priceLabel: 'Price',
      pricePending: 'Contact for BDT (৳) price',
      pricePendingNote:
        'Official BDT pricing and area-wise delivery charges will be confirmed directly once you send an enquiry.',
      primaryCta: 'Request Price or Order',
      secondaryLink: 'Jump to enquiry form',
      galleryLabel: 'Inspect treadmill angles',
      views: [
        {
          id: 'full',
          label: 'Full Profile',
          caption: 'Complete SOLMOVES Walking Treadmill showing curved frame and handrail',
          alt: 'Full view of the SOLMOVES curved wooden walking treadmill',
          objectPositionClass: 'object-center',
          scaleClass: 'scale-100',
        },
        {
          id: 'handrail',
          label: 'Wood Handrail',
          caption: 'Continuous curved walnut-toned handrail for natural walking balance',
          alt: 'Close-up crop of the SOLMOVES curved walnut wooden handrail',
          objectPositionClass: 'object-[38%_18%]',
          scaleClass: 'scale-[1.45]',
        },
        {
          id: 'deck',
          label: 'Slatted Deck',
          caption: 'Black segmented slatted walking surface along the curved profile',
          alt: 'Close-up crop of the black segmented walking slats on the SOLMOVES treadmill',
          objectPositionClass: 'object-[52%_68%]',
          scaleClass: 'scale-[1.45]',
        },
        {
          id: 'hardware',
          label: 'Frame & Feet',
          caption: 'Warm wood body with brushed metal corner plates and leveling feet',
          alt: 'Close-up crop of the walnut frame edge, metal plate, and adjustable foot',
          objectPositionClass: 'object-[45%_88%]',
          scaleClass: 'scale-[1.5]',
        },
      ],
      tabs: {
        craft: 'Visible Craft',
        specs: 'Specifications',
        delivery: 'Delivery & Payment',
      },
      craftPoints: [
        {
          title: 'Curved manual slatted deck',
          description:
            'Segmented black walking slats shaped along a gentle curve for natural pacing.',
        },
        {
          title: 'Walnut-toned wooden frame & handrail',
          description:
            'Warm wood cabinetry finish instead of bulky dark metal gym framing.',
        },
        {
          title: 'Clean, distraction-free form',
          description:
            'Built with calm simplicity so it fits living spaces without visual clutter.',
        },
        {
          title: 'Brushed metal hardware & leveling feet',
          description:
            'Corner brackets and adjustable floor feet help keep the unit steady indoors.',
        },
      ],
      specs: [
        { label: 'Deck Type', value: 'Curved manual slatted walking deck' },
        { label: 'Frame & Handrail', value: 'Walnut-toned wooden frame & curved handrail' },
        { label: 'Running Surface', value: 'Black segmented slatted belt' },
        { label: 'Hardware', value: 'Brushed metal corner plates & leveling feet' },
        {
          label: 'Dimensions & Weight Limit',
          value: 'To be confirmed by SOLMOVES',
          isPending: true,
        },
        {
          label: 'Warranty Terms',
          value: 'To be confirmed by SOLMOVES',
          isPending: true,
        },
      ],
      specsDisclaimer:
        'Material details reflect the supplied product photography. Unconfirmed measurements and warranty terms are never invented.',
      deliveryNotes: [
        {
          title: 'Bangladesh Delivery Coverage & Fees',
          body: 'Confirmed delivery coverage across Dhaka and outside districts, along with applicable delivery fees, will be verified directly upon enquiry.',
          isPending: true,
        },
        {
          title: 'Payment Methods & Cash on Delivery',
          body: 'Accepted payment methods (such as Cash on Delivery, bKash, Nagad, or bank transfer) are shared once confirmed by SOLMOVES.',
          isPending: true,
        },
        {
          title: 'Direct Support',
          body: 'Submit your phone number and district in the form below to receive direct clarification before confirming an order.',
        },
      ],
    },
    lifestyle: {
      eyebrow: 'Everyday Living',
      heading: 'Walk at your own pace, in your own space',
      intro:
        'When schedules are busy or outdoor weather gets in the way, having a quiet, welcoming treadmill at home makes a 15-minute walk realistic.',
      scenarios: [
        {
          title: 'Morning or evening home walks',
          description: 'Step onto the deck without commuting to a gym or waiting for clear weather.',
        },
        {
          title: 'Belongs in a lived-in apartment',
          description:
            'Its warm wood grain complements everyday home furniture rather than dominating the room.',
        },
        {
          title: 'Short movement breaks during work',
          description:
            'Ideal for breaking up long desk hours with steady, comfortable indoor walking.',
        },
      ],
      brandLockupCaption: 'Steady, realistic daily steps — Growth in Motion.',
      logoAlt: 'Official SOLMOVES logo and Growth in Motion tagline',
    },
    why: {
      eyebrow: 'Why SOLMOVES',
      heading: 'A little time each day for steady movement',
      subheading:
        'No exaggerated fitness hype—just honest product presentation and dependable local support.',
      pillars: [
        {
          number: '01',
          title: 'Everyday Movement',
          description: 'Helping make regular indoor walking part of a realistic daily routine.',
        },
        {
          number: '02',
          title: 'Thoughtful Materiality',
          description:
            'Warm walnut-toned wood and slatted deck construction designed for real homes.',
        },
        {
          number: '03',
          title: 'Clear, Honest Information',
          description:
            'Transparent product facts and direct human confirmation before you commit.',
        },
        {
          number: '04',
          title: 'Steady Progress',
          description: 'Built around consistency—small daily habits over unrealistic promises.',
        },
      ],
    },
    howToOrder: {
      eyebrow: 'Simple Process',
      heading: 'How ordering works',
      subheading:
        'Three straightforward steps to check availability, pricing, and delivery for your area.',
      steps: [
        {
          step: 'Step 01',
          title: 'Review the treadmill',
          description:
            'Explore the product views and visible material details above to see if it fits your space.',
        },
        {
          step: 'Step 02',
          title: 'Share your details',
          description:
            'Enter your name, Bangladesh mobile number, district, and delivery address below.',
        },
        {
          step: 'Step 03',
          title: 'Confirm with SOLMOVES',
          description:
            'A SOLMOVES representative verifies pricing, delivery fees, and payment options with you before dispatch.',
        },
      ],
    },
    form: {
      eyebrow: 'Order & Price Enquiry',
      heading: 'Request pricing or place an order enquiry',
      subheading:
        'Share your district and contact details so we can confirm exact availability and delivery options.',
      demoBanner:
        'Demo preview notice: This form saves your enquiry locally in your browser so you can test the flow. No live payment or company order is processed here.',
      fields: {
        nameLabel: 'Full Name',
        namePlaceholder: 'e.g., Tanvir Ahmed',
        phoneLabel: 'Mobile Number',
        phonePlaceholder: '01XXXXXXXXX',
        phoneHint: '11-digit Bangladesh mobile number (e.g., 017XXXXXXXX)',
        districtLabel: 'District',
        districtPlaceholder: 'Select your district',
        upazilaLabel: 'Upazila / Thana',
        upazilaPlaceholder: 'e.g., Dhanmondi, Uttara, Mirpur',
        addressLabel: 'Full Address',
        addressPlaceholder: 'House no., road, area',
        noteLabel: 'Additional Question (Optional)',
        notePlaceholder: 'Ask about BDT price, dimensions, or delivery timeline',
      },
      submitButton: 'Send Order / Enquiry Request',
      submittingButton: 'Saving request...',
      errors: {
        nameRequired: 'Please enter your name.',
        phoneRequired: 'Please enter your mobile number.',
        phoneInvalid: 'Please enter a valid Bangladesh mobile number (e.g., 01712345678).',
        districtRequired: 'Please select your district.',
        upazilaRequired: 'Please enter your upazila or thana.',
        addressRequired: 'Please enter your full delivery address.',
      },
      success: {
        title: 'Demo enquiry saved',
        body: 'In the live store, a SOLMOVES representative calls your number to confirm BDT pricing, delivery charges, and order details.',
        refLabel: 'Demo Reference',
        demoNote:
          'Note: Since this is a demonstration site, this entry is stored only in your browser and was not sent to an external server.',
        newRequestButton: 'Submit Another Enquiry',
      },
      savedHistoryTitle: 'Recent demo enquiries in this browser',
      clearHistoryButton: 'Clear list',
    },
    faq: {
      eyebrow: 'Common Questions',
      heading: 'Questions before you buy',
      subheading:
        'Items awaiting official company confirmation are clearly marked so nothing is guessed.',
      pendingTag: 'Awaiting confirmation',
      items: [
        {
          id: 'price',
          question: 'What is the price of the treadmill?',
          answer:
            'Official BDT pricing is to be confirmed by SOLMOVES. Submit the enquiry form above to receive the current price once confirmed.',
          isPlaceholder: true,
        },
        {
          id: 'how-order',
          question: 'How do I place an order?',
          answer:
            'Fill in your name, mobile number, district, and address in the enquiry form. In production, a SOLMOVES team member calls to verify everything before confirming the order.',
        },
        {
          id: 'delivery-outside',
          question: 'Is delivery available outside Dhaka?',
          answer:
            'Serviceable districts outside Dhaka are to be confirmed by SOLMOVES. Mention your district in the enquiry form so we can check.',
          isPlaceholder: true,
        },
        {
          id: 'delivery-charge',
          question: 'What are the delivery charges and timelines?',
          answer:
            'Exact delivery charges and estimated arrival times depend on location and are to be confirmed by SOLMOVES.',
          isPlaceholder: true,
        },
        {
          id: 'payment-cod',
          question: 'Which payment methods and Cash on Delivery options are accepted?',
          answer:
            'Accepted payment methods (Cash on Delivery, bKash, Nagad, or bank transfer) will be listed once officially confirmed by SOLMOVES.',
          isPlaceholder: true,
        },
        {
          id: 'warranty',
          question: 'Does the treadmill include a warranty?',
          answer:
            'Warranty duration and after-sales service terms are to be confirmed by SOLMOVES.',
          isPlaceholder: true,
        },
      ],
    },
    finalCta: {
      heading: 'Start your daily walking routine today',
      body: 'Have questions about pricing, home placement, or delivery in Bangladesh? Send a quick enquiry.',
      primaryCta: 'Send Enquiry',
      secondaryCta: 'Review Treadmill',
    },
    footer: {
      tagline: 'GROWTH IN MOTION',
      aboutLine:
        'SOLMOVES Walking Treadmill — thoughtfully crafted for comfortable everyday walking in Bangladeshi homes.',
      navHeading: 'Navigation',
      contactHeading: 'Verified Contact',
      contactPendingNote:
        'Verified phone number, showroom address, and official social links will appear here once provided by SOLMOVES.',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      addressLabel: 'Address',
      pendingValue: 'To be confirmed',
      demoNotice: 'Demo showcase — zero fabricated specs, pricing, or reviews.',
      copyrightSuffix: 'SOLMOVES. All rights reserved.',
    },
  },
};
