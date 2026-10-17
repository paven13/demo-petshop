import React from 'react';
import { MapPin, Heart, Shield, Sparkles, Smile } from 'lucide-react';
import { SHOP_CONFIG } from '../config/shop';

interface AboutSectionProps {
  onSayHello: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onSayHello }) => {
  return (
    <section id="about" className="section-wrapper about-section" aria-label="About Us">
      <div className="container">
        <div className="about-grid">
          {/* Visual Column */}
          <div className="about-visual-container">
            <div className="about-image-card">
              <img
                src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=800&q=80"
                alt="Pet owner sharing a heartwarming smile with their playful dog in natural daylight"
                loading="lazy"
                width="800"
                height="760"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=800&q=80';
                }}
              />
            </div>

            {/* Floating Editorial Quote Pill */}
            <div className="about-quote-pill">
              <p>&ldquo;Every wag, purr, and sleepy snuggle inspires everything on our shelves.&rdquo;</p>
            </div>
          </div>

          {/* Editorial Text Column */}
          <div className="about-content">
            <div className="section-pill-tag">
              <Heart size={14} fill="currentColor" />
              <span>Our Heart &amp; Story</span>
            </div>

            <h2 className="about-headline">
              More Than a Pet Shop. <br />
              A Little Part of Their Happiness.
            </h2>

            <p className="about-paragraph">
              Every pet brings a little more love into our lives. We&apos;re here to help pet parents
              discover everyday essentials, playful surprises, and thoughtful products for the
              companions they adore.
            </p>

            <p className="about-paragraph" style={{ fontSize: '0.98rem' }}>
              At {SHOP_CONFIG.SHOP_NAME}, we thoughtfully curate wholesome pet foods, durable enrichment
              toys, and gentle grooming solutions that keep tail-wags high and purrs loud. Whether you
              need advice on switching diets or picking the right harness, our doors are always open.
            </p>

            {/* Core Values Grid */}
            <div className="about-core-values">
              <div className="value-pill">
                <Sparkles size={18} />
                <span>Pet-First Nutrition</span>
              </div>
              <div className="value-pill">
                <Shield size={18} />
                <span>Non-Toxic Gear</span>
              </div>
              <div className="value-pill">
                <Smile size={18} />
                <span>Neighbourhood Warmth</span>
              </div>
              <div className="value-pill">
                <Heart size={18} />
                <span>Paws Always Welcome</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onSayHello}
              className="btn btn-primary"
              aria-label="Come Say Hello at our store location"
            >
              <MapPin size={18} />
              <span>Come Say Hello</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
