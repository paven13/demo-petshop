import React from 'react';
import { ArrowRight, MapPin, Heart, ShieldCheck, Sparkles, MessageCircle } from 'lucide-react';
import { getGeneralWhatsAppLink } from '../utils/contact';

interface HeroProps {
  onExploreProducts: () => void;
  onFindStore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreProducts, onFindStore }) => {
  return (
    <section id="hero" className="hero-section" aria-label="Hero Section">
      {/* Decorative Paw SVGs in background */}
      <svg
        className="decorative-paw-bg"
        style={{ top: '8%', right: '4%', width: '140px', height: '140px' }}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <circle cx="12" cy="15" r="4.5" />
        <circle cx="7" cy="10" r="2.2" />
        <circle cx="17" cy="10" r="2.2" />
        <circle cx="10" cy="6" r="2" />
        <circle cx="14" cy="6" r="2" />
      </svg>

      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Text & CTAs */}
          <div className="hero-content">
            <div className="hero-pill">
              <Sparkles size={16} color="var(--color-orange-dark)" />
              <span>Your Trusted Local Pet Boutique</span>
            </div>

            <h1 className="hero-headline">
              Little Paws. <br />
              <span className="hero-headline-accent">Big Love.</span> <br />
              Everything They Need.
            </h1>

            <p className="hero-subheading">
              From nutritious meals to playful toys and cozy essentials, discover little things that
              make your pet&apos;s world a happier place.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                onClick={onExploreProducts}
                className="btn btn-primary"
                aria-label="Explore Our Collection of pet products"
              >
                <span>Explore Our Collection</span>
                <ArrowRight size={18} />
              </button>

              <button
                type="button"
                onClick={onFindStore}
                className="btn btn-secondary"
                aria-label="Find Our Store on Google Maps"
              >
                <MapPin size={18} />
                <span>Find Our Store</span>
              </button>

              <a
                href={getGeneralWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
                aria-label="Quick WhatsApp Enquiry"
              >
                <MessageCircle size={16} />
                <span>Quick WhatsApp</span>
              </a>
            </div>

            {/* Trust highlights */}
            <div className="hero-trust-badges">
              <div className="trust-item">
                <ShieldCheck size={20} />
                <span>100% Pet-Safe Recipes</span>
              </div>
              <div className="trust-item">
                <Heart size={20} />
                <span>Warm, Caring Guidance</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Photograph & Floating Badge */}
          <div className="hero-visual-wrapper">
            <div className="hero-image-frame">
              <img
                src="https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=1000&q=80"
                alt="Adorable golden retriever dog and cat cuddling peacefully in a warm sunny living room"
                width="800"
                height="880"
                loading="eager"
                onError={(e) => {
                  // Fallback in case of network restriction
                  (e.target as HTMLImageElement).src =
                    'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80';
                }}
              />
            </div>

            {/* Floating Badge */}
            <div className="hero-floating-badge" role="status">
              <div className="badge-icon-box">
                <Heart size={22} fill="currentColor" />
              </div>
              <div>
                <p className="badge-text-primary">Made with Love for Every Paw</p>
                <p className="badge-text-sub">Boutique quality you can feel</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
