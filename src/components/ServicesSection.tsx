import React from 'react';
import { Check } from 'lucide-react';
import { SERVICE_OFFERINGS } from '../config/siteContent';

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="section-wrapper services-section" aria-label="Services and Offerings">
      <div className="container">
        {/* Section Header */}
        <div className="section-header section-header-split">
          <div>
            <p className="section-eyebrow">05 / Store Offerings</p>
            <h2 className="section-title">What you&apos;ll find in store</h2>
          </div>
          <p className="section-description">
            Four core areas stocked for daily feeding, play, coat care, and home hygiene.
          </p>
        </div>

        {/* 2x2 Architectural Grid */}
        <div className="services-table-grid">
          {SERVICE_OFFERINGS.map((service, index) => (
            <div key={service.id} className="service-cell">
              <div className="service-cell-head">
                <span className="service-index">0{index + 1}</span>
                <h3 className="service-title">{service.title}</h3>
              </div>
              <p className="service-desc">{service.description}</p>

              <ul className="service-features-list" aria-label={`${service.title} highlights`}>
                {service.features.map((item, idx) => (
                  <li key={idx} className="service-feature-item">
                    <Check size={14} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
