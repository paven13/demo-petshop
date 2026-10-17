import React from 'react';
import { MessageCircle, Phone, MapPin, Sparkles } from 'lucide-react';
import { SHOP_CONFIG } from '../config/shop';
import { getGeneralWhatsAppLink, getPhoneTelLink } from '../utils/contact';
import { ContactForm } from './ContactForm';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="section-wrapper contact-section" aria-label="Contact Section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-pill-tag">
            <Sparkles size={14} />
            <span>Get in Touch</span>
          </div>
          <h2 className="section-title">Let&apos;s Talk About Your Furry Friend</h2>
          <p className="section-description">
            Whether you have questions about food allergies, toy durability, or store hours, our
            compassionate team is always here to help.
          </p>
        </div>

        {/* 3 Contact Cards */}
        <div className="contact-cards-grid">
          {/* Card 1: WhatsApp */}
          <div className="contact-method-card">
            <div className="contact-method-icon whatsapp">
              <MessageCircle size={28} />
            </div>
            <h3 className="contact-method-title">Send Us a Message</h3>
            <p className="contact-method-desc">
              Have a question about product stock or pet sizing? Chat with us directly on WhatsApp.
            </p>
            <a
              href={getGeneralWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              style={{ width: '100%' }}
              aria-label="Chat with Pawfect on WhatsApp"
            >
              <MessageCircle size={18} />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Card 2: Phone */}
          <div className="contact-method-card">
            <div className="contact-method-icon phone">
              <Phone size={28} />
            </div>
            <h3 className="contact-method-title">Give Us a Call</h3>
            <p className="contact-method-desc">
              Prefer talking to a real human right away? Call our store floor during open hours.
            </p>
            <a
              href={getPhoneTelLink()}
              className="btn btn-secondary"
              style={{ width: '100%' }}
              aria-label={`Call Pawfect store at ${SHOP_CONFIG.PHONE_NUMBER}`}
            >
              <Phone size={18} />
              <span>Call Now</span>
            </a>
          </div>

          {/* Card 3: Location */}
          <div className="contact-method-card">
            <div className="contact-method-icon location">
              <MapPin size={28} />
            </div>
            <h3 className="contact-method-title">Visit Our Store</h3>
            <p className="contact-method-desc">
              Stop by with your furry friend and discover thoughtful boutique essentials in person.
            </p>
            <a
              href={SHOP_CONFIG.GOOGLE_MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ width: '100%' }}
              aria-label="Get Directions to Pawfect store"
            >
              <MapPin size={18} />
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        {/* Interactive Contact Form */}
        <ContactForm />
      </div>
    </section>
  );
};
