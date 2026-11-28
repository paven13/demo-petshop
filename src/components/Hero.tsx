import React from 'react';
import { ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import { SHOP_CONFIG } from '../config/shop';
import { getGeneralWhatsAppLink } from '../utils/contact';

interface HeroProps {
  onExploreProducts: () => void;
  onFindStore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreProducts, onFindStore }) => {
  const hasLocation = Boolean(
    SHOP_CONFIG.GOOGLE_MAPS_EMBED_URL || SHOP_CONFIG.SHOP_ADDRESS.fullFormatted
  );
  const whatsappLink = getGeneralWhatsAppLink();

  return (
    <section id="hero" className="hero-section" aria-label="Hero Section">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Text & CTAs */}
          <div className="hero-content">
            <p className="section-eyebrow">Neighbourhood Pet Provisions</p>

            <h1 className="hero-headline">
              Everyday food, toys, and care for dogs and cats.
            </h1>

            <p className="hero-subheading">
              Ingredient-checked kibble, wet meals, durable chews, and gentle grooming supplies
              stocked for daily life with your pet.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                onClick={onExploreProducts}
                className="btn btn-primary"
                aria-label="Browse pet products"
              >
                <span>Browse Stock</span>
                <ArrowRight size={17} />
              </button>

              {hasLocation && (
                <button
                  type="button"
                  onClick={onFindStore}
                  className="btn btn-secondary"
                  aria-label="Find Our Store"
                >
                  <MapPin size={17} />
                  <span>Visit Store</span>
                </button>
              )}

              {whatsappLink && (
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  aria-label="Quick WhatsApp Enquiry"
                >
                  <MessageCircle size={17} />
                  <span>WhatsApp</span>
                </a>
              )}
            </div>

            <dl className="hero-meta-row">
              <div className="hero-meta-item">
                <dt>Focus</dt>
                <dd>Dogs &amp; Cats</dd>
              </div>
              <div className="hero-meta-item">
                <dt>Departments</dt>
                <dd>Food, Toys, Grooming, Bedding</dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Hero Photograph */}
          <div className="hero-visual-wrapper">
            <div className="hero-image-frame">
              <img
                src="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1000&q=80"
                alt="Golden retriever sitting attentively outdoors in warm natural light"
                width="800"
                height="880"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
