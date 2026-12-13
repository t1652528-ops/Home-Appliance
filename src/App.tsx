import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { OfferingsSection } from './components/OfferingsSection';
import { ProofSection } from './components/ProofSection';
import { FaqFooterSection } from './components/FaqFooterSection';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('');

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const formEl = document.getElementById('contact-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#1E293B]">
      <Header />
      <main>
        <HeroSection preselectedService={selectedService} />
        <ServicesSection onSelectService={handleSelectService} />
        <OfferingsSection />
        <ProofSection />
      </main>
      <FaqFooterSection />
    </div>
  );
}
