import { useEffect, useRef, useState } from 'react';
import { CONTENT, Language } from './data/content';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductOverview } from './components/ProductOverview';
import { LifestyleSection } from './components/LifestyleSection';
import { WhySolmoves } from './components/WhySolmoves';
import { HowToOrder } from './components/HowToOrder';
import { OrderEnquiryForm } from './components/OrderEnquiryForm';
import { FAQ } from './components/FAQ';
import { ContactCTA } from './components/ContactCTA';
import { Footer } from './components/Footer';

export default function App() {
  const [language, setLanguage] = useState<Language>('bn');
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const content = CONTENT[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = content.metaTitle;
  }, [language, content.metaTitle]);

  const handleRequestEnquiry = () => {
    const target = document.getElementById('enquiry-form');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 360);
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#F8F5EF] text-[#202722] ${
        language === 'bn' ? 'font-bangla' : 'font-english'
      }`}
    >
      <Header
        language={language}
        onLanguageChange={setLanguage}
        content={content}
      />

      <main className="flex-1">
        <HeroSection language={language} content={content.hero} />
        <ProductOverview
          language={language}
          content={content.product}
          onRequestEnquiry={handleRequestEnquiry}
        />
        <LifestyleSection language={language} content={content.lifestyle} />
        <WhySolmoves language={language} content={content.why} />
        <HowToOrder language={language} content={content.howToOrder} />
        <OrderEnquiryForm
          language={language}
          content={content.form}
          nameInputRef={nameInputRef}
        />
        <FAQ language={language} content={content.faq} />
        <ContactCTA
          language={language}
          content={content.finalCta}
          onRequestEnquiry={handleRequestEnquiry}
        />
      </main>

      <Footer
        language={language}
        content={content.footer}
        navItems={content.nav}
      />
    </div>
  );
}
