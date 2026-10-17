import React, { useState } from 'react';
import { Settings, X, Check } from 'lucide-react';
import { SHOP_CONFIG } from '../config/shop';

export const ConfigBanner: React.FC = () => {
  const [dismissed, setDismissed] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  if (dismissed || !SHOP_CONFIG.IS_SAMPLE_DATA) {
    return null;
  }

  return (
    <>
      <div className="config-hint-banner" role="status">
        <Settings size={16} />
        <span>
          <strong>Store Owner Note:</strong> Sample boutique details are active. Update your real
          WhatsApp number, address &amp; Google Map in <code>src/config/shop.ts</code>
        </span>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          style={{ cursor: 'pointer', padding: '2px 8px' }}
        >
          View Setup Guide
        </button>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss notice"
          style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center' }}
        >
          <X size={16} />
        </button>
      </div>

      {modalOpen && (
        <div
          className="handoff-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="config-modal-title"
        >
          <div className="handoff-modal-card" style={{ maxWidth: '640px', textAlign: 'left' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 id="config-modal-title" style={{ color: 'var(--color-forest-dark)', fontSize: '1.4rem' }}>
                Store Configuration Quick Guide
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close setup modal"
              >
                <X size={22} />
              </button>
            </div>

            <p style={{ fontSize: '0.94rem', color: 'var(--color-charcoal-muted)', marginBottom: '18px' }}>
              All store branding, contact channels, and Google Maps coordinates are centralized in{' '}
              <code>src/config/shop.ts</code>. You can customize them in under 2 minutes:
            </p>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
              <li style={{ display: 'flex', gap: '10px', fontSize: '0.9rem', color: 'var(--color-charcoal)' }}>
                <Check size={18} color="var(--color-forest)" />
                <span><strong>WHATSAPP_NUMBER:</strong> Enter digits with country code (e.g., <code>&apos;919876543210&apos;</code>). All product enquiry buttons sync instantly.</span>
              </li>
              <li style={{ display: 'flex', gap: '10px', fontSize: '0.9rem', color: 'var(--color-charcoal)' }}>
                <Check size={18} color="var(--color-forest)" />
                <span><strong>SHOP_ADDRESS:</strong> Enter your physical street, city, pin code and landmark.</span>
              </li>
              <li style={{ display: 'flex', gap: '10px', fontSize: '0.9rem', color: 'var(--color-charcoal)' }}>
                <Check size={18} color="var(--color-forest)" />
                <span><strong>GOOGLE_MAPS_EMBED_URL:</strong> Paste your store&apos;s embed link from Google Maps (Share &rarr; Embed a map).</span>
              </li>
              <li style={{ display: 'flex', gap: '10px', fontSize: '0.9rem', color: 'var(--color-charcoal)' }}>
                <Check size={18} color="var(--color-forest)" />
                <span><strong>FEATURED_PRODUCTS:</strong> In <code>src/config/products.ts</code>, adjust product names, prices in ₹ INR, and photos.</span>
              </li>
            </ul>

            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={() => setModalOpen(false)}
            >
              Got It, Close Guide
            </button>
          </div>
        </div>
      )}
    </>
  );
};
