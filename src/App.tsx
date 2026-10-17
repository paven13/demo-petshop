import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategoryGrid } from './components/CategoryGrid';
import { ProductGrid } from './components/ProductGrid';
import { WhyChooseUs } from './components/WhyChooseUs';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { Testimonials } from './components/Testimonials';
import { LocationSection } from './components/LocationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { ConfigBanner } from './components/ConfigBanner';

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const headerOffset = 80;
      const elPosition = el.getBoundingClientRect().top;
      const offsetPosition = elPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleSelectCategory = (categorySlug: string) => {
    setSelectedCategory(categorySlug);
    scrollToSection('shop-products');
  };

  return (
    <div className="app-root">
      {/* Skip to Content for Screen Readers & Keyboard Access */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Top Store Configuration Status Banner */}
      <ConfigBanner />

      {/* Sticky Navigation Header */}
      <Header onNavigate={scrollToSection} />

      {/* Main Content Area */}
      <main id="main-content">
        {/* 1. Hero Section */}
        <Hero
          onExploreProducts={() => scrollToSection('shop-products')}
          onFindStore={() => scrollToSection('store-location')}
        />

        {/* 2. Shop By Category */}
        <CategoryGrid onSelectCategory={handleSelectCategory} />

        {/* 3. Featured Products Showcase */}
        <ProductGrid
          selectedCategory={selectedCategory}
          onClearCategoryFilter={() => setSelectedCategory(null)}
        />

        {/* 4. Why Choose Us */}
        <WhyChooseUs />

        {/* 5. Editorial About Us */}
        <AboutSection onSayHello={() => scrollToSection('store-location')} />

        {/* 6. Services & Store Offerings */}
        <ServicesSection />

        {/* 7. Community Testimonials */}
        <Testimonials />

        {/* 8. Google Maps & Store Location */}
        <LocationSection />

        {/* 9. Contact Section & Interactive Form */}
        <ContactSection />
      </main>

      {/* 10. Footer */}
      <Footer onNavigateCategory={handleSelectCategory} />

      {/* 11. Floating WhatsApp Action Button */}
      <FloatingWhatsAppButton />
    </div>
  );
}

export default App;
