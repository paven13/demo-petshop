import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle, MapPin } from 'lucide-react';
import { SHOP_CONFIG } from '../config/shop';
import { getGeneralWhatsAppLink } from '../utils/contact';

interface HeaderProps {
  onNavigate?: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    if (onNavigate) {
      onNavigate(targetId);
    }

    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container header-container">
          {/* Logo & Brand Name */}
          <a
            href="#hero"
            className="brand-logo-link"
            onClick={(e) => handleNavClick(e, 'hero')}
            aria-label={`${SHOP_CONFIG.SHOP_NAME} - Home`}
          >
            <div className="brand-logo-icon">
              {/* Custom Paw Icon */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="15" r="4.5" />
                <circle cx="7" cy="10" r="2.2" />
                <circle cx="17" cy="10" r="2.2" />
                <circle cx="10" cy="6" r="2" />
                <circle cx="14" cy="6" r="2" />
              </svg>
            </div>
            <div>
              <span className="brand-name">
                {SHOP_CONFIG.SHOP_NAME}<span>.</span>
              </span>
              <span className="brand-subline">{SHOP_CONFIG.SHOP_TAGLINE}</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav aria-label="Main Navigation">
            <ul className="nav-links-desktop">
              <li>
                <a
                  href="#hero"
                  className="nav-link"
                  onClick={(e) => handleNavClick(e, 'hero')}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#shop-products"
                  className="nav-link"
                  onClick={(e) => handleNavClick(e, 'shop-products')}
                >
                  Shop
                </a>
              </li>
              <li>
                <a
                  href="#categories"
                  className="nav-link"
                  onClick={(e) => handleNavClick(e, 'categories')}
                >
                  Categories
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="nav-link"
                  onClick={(e) => handleNavClick(e, 'about')}
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="nav-link"
                  onClick={(e) => handleNavClick(e, 'services')}
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="nav-link"
                  onClick={(e) => handleNavClick(e, 'contact')}
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          {/* Header Action Buttons */}
          <div className="header-actions">
            {getGeneralWhatsAppLink() && (
              <a
                href={getGeneralWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm desktop-contact-btn"
                aria-label="Chat with us on WhatsApp"
              >
                <MessageCircle size={17} />
                <span>WhatsApp</span>
              </a>
            )}

            {/* Mobile Hamburger Button */}
            <button
              className="mobile-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={`mobile-nav-overlay ${mobileMenuOpen ? 'open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Navigation Drawer */}
      <aside
        className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}
        aria-label="Mobile Navigation"
      >
        <div className="mobile-drawer-header">
          <div className="brand-logo-link">
            <div className="brand-logo-icon" style={{ width: '38px', height: '38px' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="15" r="4.5" />
                <circle cx="7" cy="10" r="2.2" />
                <circle cx="17" cy="10" r="2.2" />
                <circle cx="10" cy="6" r="2" />
                <circle cx="14" cy="6" r="2" />
              </svg>
            </div>
            <span className="brand-name" style={{ fontSize: '1.4rem' }}>
              {SHOP_CONFIG.SHOP_NAME}
            </span>
          </div>
          <button
            className="mobile-close-btn"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={22} />
          </button>
        </div>

        <ul className="mobile-links-list">
          <li className="mobile-link-item">
            <a href="#hero" onClick={(e) => handleNavClick(e, 'hero')}>
              Home
            </a>
          </li>
          <li className="mobile-link-item">
            <a href="#shop-products" onClick={(e) => handleNavClick(e, 'shop-products')}>
              Shop Products
            </a>
          </li>
          <li className="mobile-link-item">
            <a href="#categories" onClick={(e) => handleNavClick(e, 'categories')}>
              Categories
            </a>
          </li>
          <li className="mobile-link-item">
            <a href="#about" onClick={(e) => handleNavClick(e, 'about')}>
              About Us
            </a>
          </li>
          <li className="mobile-link-item">
            <a href="#services" onClick={(e) => handleNavClick(e, 'services')}>
              Services & Offerings
            </a>
          </li>
          <li className="mobile-link-item">
            <a href="#store-location" onClick={(e) => handleNavClick(e, 'store-location')}>
              Store Location
            </a>
          </li>
          <li className="mobile-link-item">
            <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')}>
              Contact Us
            </a>
          </li>
        </ul>

        {/* Drawer Quick Actions */}
        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {getGeneralWhatsAppLink() && (
            <a
              href={getGeneralWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              style={{ width: '100%' }}
            >
              <MessageCircle size={18} />
              <span>Chat on WhatsApp</span>
            </a>
          )}
          {(SHOP_CONFIG.GOOGLE_MAPS_EMBED_URL || SHOP_CONFIG.SHOP_ADDRESS.fullFormatted) && (
            <a
              href="#store-location"
              onClick={(e) => handleNavClick(e, 'store-location')}
              className="btn btn-secondary"
              style={{ width: '100%' }}
            >
              <MapPin size={18} />
              <span>Find Our Store</span>
            </a>
          )}
        </div>
      </aside>
    </>
  );
};
