import React, { useState } from 'react';
import { Send, MessageCircle, Mail, CheckCircle2, X, Info } from 'lucide-react';
import type { ContactFormData } from '../types';
import { SHOP_CONFIG } from '../config/shop';
import { getWhatsAppLink, getEmailMailtoLink } from '../utils/contact';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    contactInfo: '',
    enquiryType: 'Product enquiry',
    message: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [showHandoffModal, setShowHandoffModal] = useState<boolean>(false);

  const validate = (): boolean => {
    const errs: Partial<Record<keyof ContactFormData, string>> = {};

    if (!formData.fullName.trim()) {
      errs.fullName = 'Please enter your name so we know who to reply to.';
    }

    if (!formData.contactInfo.trim()) {
      errs.contactInfo = 'Please enter your phone number or email address.';
    } else if (
      formData.contactInfo.includes('@') &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactInfo.trim())
    ) {
      errs.contactInfo = 'Please provide a valid email address.';
    } else if (
      !formData.contactInfo.includes('@') &&
      formData.contactInfo.replace(/\D/g, '').length < 8
    ) {
      errs.contactInfo = 'Please provide a valid phone number (at least 8 digits).';
    }

    if (!formData.message.trim()) {
      errs.message = 'Please let us know your question or what your pet needs.';
    } else if (formData.message.trim().length < 5) {
      errs.message = 'Please provide a little more detail in your message.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Compose formatted text for transparent customer handoff
    const composed =
      `Hello ${SHOP_CONFIG.SHOP_NAME}! My name is ${formData.fullName.trim()}.\n` +
      `Contact Info: ${formData.contactInfo.trim()}\n` +
      `Enquiry Type: ${formData.enquiryType}\n\n` +
      `Message:\n${formData.message.trim()}`;

    setPreparedMessage(composed);
    setShowHandoffModal(true);
  };

  const handleSendViaWhatsApp = () => {
    if (!preparedMessage) return;
    const url = getWhatsAppLink(preparedMessage);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSendViaEmail = () => {
    if (!preparedMessage) return;
    const mailto = getEmailMailtoLink(
      `Website Enquiry: ${formData.enquiryType} from ${formData.fullName}`,
      preparedMessage
    );
    window.location.href = mailto;
  };

  return (
    <div className="form-card-container">
      <div className="form-header-box">
        <h3>Send Us an Online Note</h3>
        <p>
          Fill out your pet enquiry below. We will format your message so you can send it directly
          via WhatsApp or your preferred email app!
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid-2col">
          {/* Full Name */}
          <div className="form-field-group">
            <label htmlFor="contact-name" className="form-label">
              Your Full Name *
            </label>
            <input
              id="contact-name"
              type="text"
              className="form-input"
              placeholder="Your full name"
              value={formData.fullName}
              onChange={(e) => {
                setFormData({ ...formData, fullName: e.target.value });
                if (errors.fullName) setErrors({ ...errors, fullName: undefined });
              }}
              required
            />
            {errors.fullName && <span className="form-error-msg">{errors.fullName}</span>}
          </div>

          {/* Phone or Email */}
          <div className="form-field-group">
            <label htmlFor="contact-info" className="form-label">
              Phone Number or Email *
            </label>
            <input
              id="contact-info"
              type="text"
              className="form-input"
              placeholder="Phone number or email address"
              value={formData.contactInfo}
              onChange={(e) => {
                setFormData({ ...formData, contactInfo: e.target.value });
                if (errors.contactInfo) setErrors({ ...errors, contactInfo: undefined });
              }}
              required
            />
            {errors.contactInfo && <span className="form-error-msg">{errors.contactInfo}</span>}
          </div>
        </div>

        {/* Enquiry Type */}
        <div className="form-field-group">
          <label htmlFor="contact-enquiry-type" className="form-label">
            Enquiry Type
          </label>
          <select
            id="contact-enquiry-type"
            className="form-select"
            value={formData.enquiryType}
            onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
          >
            <option value="Product enquiry">Product enquiry (Pricing &amp; Sizes)</option>
            <option value="Pet food enquiry">Pet food enquiry (Nutrition &amp; Diets)</option>
            <option value="Store location">Store location &amp; Timing</option>
            <option value="General question">General question</option>
            <option value="Other">Other request</option>
          </select>
        </div>

        {/* Message */}
        <div className="form-field-group">
          <label htmlFor="contact-message" className="form-label">
            Your Message *
          </label>
          <textarea
            id="contact-message"
            className="form-textarea"
            placeholder="Tell us about your dog, cat, or specific product you're looking for..."
            value={formData.message}
            onChange={(e) => {
              setFormData({ ...formData, message: e.target.value });
              if (errors.message) setErrors({ ...errors, message: undefined });
            }}
            required
          />
          {errors.message && <span className="form-error-msg">{errors.message}</span>}
        </div>

        {/* Static Site Handoff Note */}
        <div className="static-site-handoff-note">
          <Info size={16} aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
          <span>
            <strong>Privacy note:</strong> No form data is stored on a server. Submitting prepares your
            message so you can send it directly via WhatsApp or your email app.
          </span>
        </div>

        <div className="form-submit-row">
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            <span>Review &amp; Choose Sending Method</span>
            <Send size={18} />
          </button>
        </div>
      </form>

      {/* Honest Handoff Modal */}
      {showHandoffModal && preparedMessage && (
        <div
          className="handoff-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="handoff-modal-title"
        >
          <div className="handoff-modal-card">
            <button
              type="button"
              onClick={() => setShowHandoffModal(false)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                color: 'var(--color-charcoal-muted)',
              }}
              aria-label="Close dialog"
            >
              <X size={22} />
            </button>

            <div className="handoff-icon-check">
              <CheckCircle2 size={36} />
            </div>

            <h4 id="handoff-modal-title">Your Message is Ready!</h4>
            <p>
              Choose how you would like to reach <strong>{SHOP_CONFIG.SHOP_NAME}</strong>. We will
              prefill your text so you don&apos;t have to retype anything:
            </p>

            <div className="prepared-message-preview">
              {preparedMessage}
            </div>

            <div className="handoff-actions-grid">
              {SHOP_CONFIG.WHATSAPP_NUMBER && (
                <button
                  type="button"
                  onClick={handleSendViaWhatsApp}
                  className="btn btn-whatsapp"
                  style={{ width: '100%' }}
                >
                  <MessageCircle size={18} />
                  <span>Continue on WhatsApp (Fastest)</span>
                </button>
              )}

              {SHOP_CONFIG.EMAIL_ADDRESS && (
                <button
                  type="button"
                  onClick={handleSendViaEmail}
                  className="btn btn-secondary"
                  style={{ width: '100%' }}
                >
                  <Mail size={18} />
                  <span>Open in Email App</span>
                </button>
              )}

              {!SHOP_CONFIG.WHATSAPP_NUMBER && !SHOP_CONFIG.EMAIL_ADDRESS && (
                <p style={{ fontSize: '0.9rem', color: 'var(--color-charcoal-muted)' }}>
                  Direct WhatsApp and email channels have not been configured yet.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
