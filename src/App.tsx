import { useState } from 'react';
import { BookingPrefill, BookingSection } from './components/BookingSection';
import { FloatingContact } from './components/FloatingContact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PricingSection } from './components/PricingSection';
import { ServicesSection } from './components/ServicesSection';
import { SpotlightsSection } from './components/SpotlightsSection';

export default function App() {
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill>();

  const scrollToBooking = () => {
    const el = document.getElementById('dat-xe');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectService = (serviceValue: string, defaultDropoff?: string) => {
    setBookingPrefill({
      serviceType: serviceValue,
      dropoff: defaultDropoff,
      nonce: Date.now(),
    });
    scrollToBooking();
  };

  const handleSelectRoute = (routeText: string, serviceChoice: string) => {
    const parts = routeText.split('↔').map((p) => p.trim());
    setBookingPrefill({
      serviceType: serviceChoice,
      pickup: parts[0] || '',
      dropoff: parts[1] || '',
      nonce: Date.now(),
    });
    scrollToBooking();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header />

      <main className="flex-1">
        <HeroSection onBookClick={scrollToBooking} />
        <ServicesSection onSelectService={handleSelectService} />
        <SpotlightsSection onSelectService={handleSelectService} />
        <PricingSection onSelectRoute={handleSelectRoute} />
        <BookingSection prefill={bookingPrefill} />
      </main>

      <Footer />
      <FloatingContact />
    </div>
  );
}
