import React from 'react';
import { MapPin } from 'lucide-react';
import { SHOP_CONFIG } from '../config/shop';

interface AboutSectionProps {
  onSayHello: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onSayHello }) => {
  const hasLocation = Boolean(
    SHOP_CONFIG.GOOGLE_MAPS_EMBED_URL || SHOP_CONFIG.SHOP_ADDRESS.fullFormatted
  );

  return (
    <section id="about" className="section-wrapper about-section" aria-label="About Us">
      <div className="container">
        <div className="about-grid">
          {/* Editorial Text Column */}
          <div className="about-content">
            <p className="section-eyebrow">04 / About {SHOP_CONFIG.SHOP_NAME}</p>

            <h2 className="about-headline">
              A local shop built around daily pet care.
            </h2>

            <p className="about-paragraph">
              {SHOP_CONFIG.SHOP_NAME} stocks everyday food, treats, grooming supplies, and durable gear
              for dogs and cats without the clutter of a warehouse aisle.
            </p>

            <p className="about-paragraph">
              If you are switching diets, checking ingredient labels, or sizing a harness, we can help
              you compare options directly.
            </p>

            {/* Core Values Grid */}
            <dl className="about-core-values">
              <div className="value-cell">
                <dt>Nutrition</dt>
                <dd>Clear ingredient lists</dd>
              </div>
              <div className="value-cell">
                <dt>Materials</dt>
                <dd>Durable, pet-safe gear</dd>
              </div>
              <div className="value-cell">
                <dt>Sizing</dt>
                <dd>Fit help for breeds &amp; ages</dd>
              </div>
              <div className="value-cell">
                <dt>In-Store</dt>
                <dd>Leashed pets welcome</dd>
              </div>
            </dl>

            {hasLocation && (
              <button
                type="button"
                onClick={onSayHello}
                className="btn btn-primary"
                aria-label="View store location"
              >
                <MapPin size={17} />
                <span>Store Location</span>
              </button>
            )}
          </div>

          {/* Visual Column */}
          <div className="about-visual-container">
            <div className="about-image-card">
              <img
                src="https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=900&q=80"
                alt="Dog looking up attentively beside its owner on an outdoor walk"
                loading="lazy"
                width="800"
                height="760"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
