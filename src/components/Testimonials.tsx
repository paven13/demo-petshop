import React from 'react';
import { Quote, Sparkles, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS } from '../config/siteContent';

export const Testimonials: React.FC = () => {
  if (TESTIMONIALS.length === 0) {
    return null;
  }

  return (
    <section className="section-wrapper testimonials-section" aria-label="Customer Testimonials">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-pill-tag">
            <Sparkles size={14} />
            <span>Community Love</span>
          </div>
          <h2 className="section-title">Happy Pets. Happier Humans.</h2>
          <p className="section-description">
            Hear from our neighbourhood pet parents who stop by for daily nutrition, playful toys,
            and gentle care essentials.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="testimonials-grid">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <Quote size={40} className="quote-icon-decor" aria-hidden="true" />

              <p className="testimonial-quote">&ldquo;{testimonial.quote}&rdquo;</p>

              <div className="testimonial-author-row">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.petParent}
                  className="author-avatar"
                  loading="lazy"
                  width="52"
                  height="52"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80';
                  }}
                />
                <div className="author-info">
                  <h4>{testimonial.petParent}</h4>
                  <span>
                    Parent to <strong>{testimonial.petName}</strong> ({testimonial.petBreed})
                  </span>
                  {testimonial.verifiedLocalCustomer && (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        color: 'var(--color-forest)',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        marginTop: '2px',
                      }}
                    >
                      <CheckCircle2 size={12} color="var(--color-forest)" />
                      Verified Local Pet Parent
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Honest Community Note */}
        <div className="testimonial-note-banner">
          🐾 <em>Celebrating local pet relationships. Want to share your pet&apos;s story? Drop us a WhatsApp message!</em>
        </div>
      </div>
    </section>
  );
};
