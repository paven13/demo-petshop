import React from 'react';
import { MapPin, Clock, Phone, MessageCircle, Navigation, ExternalLink, Sparkles } from 'lucide-react';
import { SHOP_CONFIG } from '../config/shop';
import { getGeneralWhatsAppLink, getPhoneTelLink } from '../utils/contact';

export const LocationSection: React.FC = () => {
  const hasAddress = Boolean(SHOP_CONFIG.SHOP_ADDRESS.fullFormatted);
  const hasHours = Boolean(
    SHOP_CONFIG.OPENING_HOURS.weekdays ||
      SHOP_CONFIG.OPENING_HOURS.saturday ||
      SHOP_CONFIG.OPENING_HOURS.sunday
  );
  const phoneLink = getPhoneTelLink();
  const whatsappLink = getGeneralWhatsAppLink();
  const hasMap = Boolean(SHOP_CONFIG.GOOGLE_MAPS_EMBED_URL);
  const hasDirections = Boolean(SHOP_CONFIG.GOOGLE_MAPS_DIRECTIONS_URL);

  if (!hasMap && !hasAddress && !hasHours && !phoneLink && !whatsappLink && !hasDirections) {
    return null;
  }

  return (
    <section id="store-location" className="section-wrapper location-section" aria-label="Store Location">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-pill-tag">
            <Sparkles size={14} />
            <span>Store Visit</span>
          </div>
          <h2 className="section-title">Come Visit Our Little Corner of Happiness</h2>
          <p className="section-description">
            We&apos;d love to welcome you and your furry companion. Find our store and plan your visit.
          </p>
        </div>

        {/* Side-by-Side Map & Store Info Grid */}
        <div className="location-grid">
          {/* Map Column */}
          <div className="map-wrapper">
            <iframe
              src={SHOP_CONFIG.GOOGLE_MAPS_EMBED_URL}
              title={`Interactive Google Maps location of ${SHOP_CONFIG.SHOP_NAME} Pet Shop`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Fallback accessible link */}
            <div
              style={{
                position: 'absolute',
                bottom: '12px',
                right: '12px',
                background: 'rgba(255, 255, 255, 0.95)',
                padding: '6px 12px',
                borderRadius: '8px',
                fontSize: '0.78rem',
                fontWeight: 600,
                boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
              }}
            >
              <a
                href={SHOP_CONFIG.GOOGLE_MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--color-forest)' }}
              >
                <span>Open in Google Maps</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {/* Store Details Card */}
          <div className="location-info-card">
            <div>
              <div className="store-detail-header">
                <span className="store-badge">📍 Pet-Friendly Store</span>
                <h3 className="store-name-title">{SHOP_CONFIG.SHOP_NAME} Pet Boutique</h3>
                <p style={{ color: 'var(--color-charcoal-muted)', fontSize: '0.92rem' }}>
                  {SHOP_CONFIG.SHOP_TAGLINE}
                </p>
              </div>

              <div className="store-details-list">
                {/* Address */}
                <div className="detail-item">
                  <div className="detail-icon-circle">
                    <MapPin size={20} />
                  </div>
                  <div className="detail-item-content">
                    <h5>Store Address</h5>
                    <p>{SHOP_CONFIG.SHOP_ADDRESS.fullFormatted}</p>
                    {SHOP_CONFIG.SHOP_ADDRESS.landmark && (
                      <p style={{ fontSize: '0.82rem', color: 'var(--color-orange-dark)', marginTop: '2px' }}>
                        Landmark: {SHOP_CONFIG.SHOP_ADDRESS.landmark}
                      </p>
                    )}
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="detail-item">
                  <div className="detail-icon-circle">
                    <Clock size={20} />
                  </div>
                  <div className="detail-item-content">
                    <h5>Opening Hours</h5>
                    <p>{SHOP_CONFIG.OPENING_HOURS.weekdays}</p>
                    <p>{SHOP_CONFIG.OPENING_HOURS.saturday}</p>
                    <p>{SHOP_CONFIG.OPENING_HOURS.sunday}</p>
                    {SHOP_CONFIG.OPENING_HOURS.notes && (
                      <p
                        style={{
                          fontSize: '0.82rem',
                          color: 'var(--color-forest)',
                          fontWeight: 600,
                          marginTop: '4px',
                        }}
                      >
                        🐾 {SHOP_CONFIG.OPENING_HOURS.notes}
                      </p>
                    )}
                  </div>
                </div>

                {/* Telephone */}
                <div className="detail-item">
                  <div className="detail-icon-circle">
                    <Phone size={20} />
                  </div>
                  <div className="detail-item-content">
                    <h5>Telephone Enquiry</h5>
                    <a href={getPhoneTelLink()} aria-label={`Call us at ${SHOP_CONFIG.PHONE_NUMBER}`}>
                      {SHOP_CONFIG.PHONE_NUMBER}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons Row */}
            <div className="location-actions-row">
              <a
                href={SHOP_CONFIG.GOOGLE_MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ flex: '1 1 180px' }}
                aria-label="Get Directions to Pawfect on Google Maps"
              >
                <Navigation size={18} />
                <span>Get Directions</span>
              </a>

              <a
                href={getGeneralWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                style={{ flex: '1 1 180px' }}
                aria-label="Contact store on WhatsApp"
              >
                <MessageCircle size={18} />
                <span>WhatsApp Store</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
