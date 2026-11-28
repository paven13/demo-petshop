import { MapPin, Phone, MessageCircle, Mail, Clock } from 'lucide-react';
import { SHOP_CONFIG } from '../config/shop';
import { CATEGORIES } from '../config/categories';
import { getGeneralWhatsAppLink, getPhoneTelLink, getEmailMailtoLink } from '../utils/contact';

interface FooterProps {
  onNavigateCategory: (slug: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateCategory }) => {
  const currentYear = new Date().getFullYear();
  const hasContactCol = Boolean(
    SHOP_CONFIG.SHOP_ADDRESS.fullFormatted ||
      SHOP_CONFIG.OPENING_HOURS.weekdays ||
      SHOP_CONFIG.PHONE_NUMBER ||
      SHOP_CONFIG.EMAIL_ADDRESS
  );

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      const headerOffset = 80;
      const elPosition = el.getBoundingClientRect().top;
      const offsetPos = elPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPos,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className={`footer-top-grid ${hasContactCol ? 'has-4-cols' : 'has-3-cols'}`}>
          {/* Brand Column */}
          <div className="footer-brand-col">
            <div className="brand-logo-link" style={{ cursor: 'pointer' }}>
              <div
                className="brand-logo-icon"
                style={{ backgroundColor: 'var(--color-orange)', color: 'var(--color-forest-dark)' }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="15" r="4.5" />
                  <circle cx="7" cy="10" r="2.2" />
                  <circle cx="17" cy="10" r="2.2" />
                  <circle cx="10" cy="6" r="2" />
                  <circle cx="14" cy="6" r="2" />
                </svg>
              </div>
              <span className="brand-name" style={{ color: '#FFFFFF' }}>
                {SHOP_CONFIG.SHOP_NAME}
                <span style={{ color: 'var(--color-orange)' }}>.</span>
              </span>
            </div>

            <p>
              Everyday pet food, toys, grooming supplies, and bedding for dogs and cats.
            </p>

            {/* Social links (if configured) */}
            <div className="footer-social-links" aria-label="Social Media Links">
              {SHOP_CONFIG.INSTAGRAM_URL && (
                <a
                  href={SHOP_CONFIG.INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-circle-link"
                  aria-label={`${SHOP_CONFIG.SHOP_NAME} on Instagram`}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
              )}
              {SHOP_CONFIG.FACEBOOK_URL && (
                <a
                  href={SHOP_CONFIG.FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-circle-link"
                  aria-label={`${SHOP_CONFIG.SHOP_NAME} on Facebook`}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
              )}
              {getGeneralWhatsAppLink() && (
                <a
                  href={getGeneralWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-circle-link"
                  aria-label={`Chat with ${SHOP_CONFIG.SHOP_NAME} on WhatsApp`}
                >
                  <MessageCircle size={18} />
                </a>
              )}
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h4 className="footer-col-title">Quick Explore</h4>
            <ul className="footer-links-list">
              <li>
                <a href="#hero" onClick={(e) => handleSmoothScroll(e, 'hero')}>
                  Home
                </a>
              </li>
              <li>
                <a href="#shop-products" onClick={(e) => handleSmoothScroll(e, 'shop-products')}>
                  Shop Catalog
                </a>
              </li>
              <li>
                <a href="#categories" onClick={(e) => handleSmoothScroll(e, 'categories')}>
                  All Categories
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleSmoothScroll(e, 'about')}>
                  Our Story
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleSmoothScroll(e, 'services')}>
                  Store Offerings
                </a>
              </li>
              <li>
                <a href="#store-location" onClick={(e) => handleSmoothScroll(e, 'store-location')}>
                  Location &amp; Directions
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleSmoothScroll(e, 'contact')}>
                  Contact Support
                </a>
              </li>
            </ul>
          </div>

          {/* Categories Links */}
          <div>
            <h4 className="footer-col-title">Boutique Shelves</h4>
            <ul className="footer-links-list">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#shop-products"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateCategory(cat.slug);
                      const el = document.getElementById('shop-products');
                      if (el) {
                        el.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Store Hours & Contact Info */}
          {(SHOP_CONFIG.SHOP_ADDRESS.fullFormatted ||
            SHOP_CONFIG.OPENING_HOURS.weekdays ||
            SHOP_CONFIG.PHONE_NUMBER ||
            SHOP_CONFIG.EMAIL_ADDRESS) && (
            <div>
              <h4 className="footer-col-title">Visit &amp; Contact</h4>
              <div className="footer-contact-details">
                {SHOP_CONFIG.SHOP_ADDRESS.fullFormatted && (
                  <div className="footer-contact-item">
                    <MapPin size={18} />
                    <span>{SHOP_CONFIG.SHOP_ADDRESS.fullFormatted}</span>
                  </div>
                )}
                {(SHOP_CONFIG.OPENING_HOURS.weekdays ||
                  SHOP_CONFIG.OPENING_HOURS.saturday ||
                  SHOP_CONFIG.OPENING_HOURS.sunday) && (
                  <div className="footer-contact-item">
                    <Clock size={18} />
                    <div>
                      {SHOP_CONFIG.OPENING_HOURS.weekdays && <p>{SHOP_CONFIG.OPENING_HOURS.weekdays}</p>}
                      {SHOP_CONFIG.OPENING_HOURS.saturday && <p>{SHOP_CONFIG.OPENING_HOURS.saturday}</p>}
                      {SHOP_CONFIG.OPENING_HOURS.sunday && <p>{SHOP_CONFIG.OPENING_HOURS.sunday}</p>}
                    </div>
                  </div>
                )}
                {SHOP_CONFIG.PHONE_NUMBER && (
                  <div className="footer-contact-item">
                    <Phone size={18} />
                    <a
                      href={getPhoneTelLink()}
                      style={{ color: '#C8D8CE' }}
                      aria-label={`Call ${SHOP_CONFIG.PHONE_NUMBER}`}
                    >
                      {SHOP_CONFIG.PHONE_NUMBER}
                    </a>
                  </div>
                )}
                {SHOP_CONFIG.EMAIL_ADDRESS && (
                  <div className="footer-contact-item">
                    <Mail size={18} />
                    <a
                      href={getEmailMailtoLink()}
                      style={{ color: '#C8D8CE' }}
                      aria-label={`Email ${SHOP_CONFIG.EMAIL_ADDRESS}`}
                    >
                      {SHOP_CONFIG.EMAIL_ADDRESS}
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom-bar">
          <p>
            &copy; {currentYear} <strong>{SHOP_CONFIG.SHOP_NAME}</strong>. All rights reserved.
          </p>

          <p style={{ fontSize: '0.82rem' }}>
            {SHOP_CONFIG.SHOP_TAGLINE}
          </p>
        </div>
      </div>
    </footer>
  );
};
