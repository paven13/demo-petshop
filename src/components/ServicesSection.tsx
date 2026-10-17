import React from 'react';
import { Utensils, Gamepad2, Sparkles, ShieldCheck, Check } from 'lucide-react';
import { SERVICE_OFFERINGS } from '../config/siteContent';

export const ServicesSection: React.FC = () => {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Utensils':
        return <Utensils size={24} />;
      case 'Gamepad2':
        return <Gamepad2 size={24} />;
      case 'Sparkles':
        return <Sparkles size={24} />;
      case 'ShieldCheck':
        return <ShieldCheck size={24} />;
      default:
        return <Sparkles size={24} />;
    }
  };

  return (
    <section id="services" className="section-wrapper services-section" aria-label="Services and Offerings">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-pill-tag">
            <Sparkles size={14} />
            <span>Store Offerings</span>
          </div>
          <h2 className="section-title">Carefully Curated For Every Companion</h2>
          <p className="section-description">
            Explore our specialized store departments stocked with reliable essentials designed for your
            pet&apos;s physical health and joyful play.
          </p>
        </div>

        {/* 4 Offering Cards */}
        <div className="services-grid">
          {SERVICE_OFFERINGS.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon-box">{getServiceIcon(service.iconName)}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>

              <ul className="service-features-list" aria-label={`${service.title} highlights`}>
                {service.features.map((item, idx) => (
                  <li key={idx} className="service-feature-item">
                    <Check size={14} />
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
