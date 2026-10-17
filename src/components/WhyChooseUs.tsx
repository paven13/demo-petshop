import React from 'react';
import { Sparkles, HeartHandshake, Smile, Store, Award } from 'lucide-react';
import { WHY_CHOOSE_US } from '../config/siteContent';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles size={26} />;
      case 'HeartHandshake':
        return <HeartHandshake size={26} />;
      case 'Smile':
        return <Smile size={26} />;
      case 'Store':
        return <Store size={26} />;
      default:
        return <Award size={26} />;
    }
  };

  return (
    <section className="section-wrapper why-us-section" aria-label="Why Choose Us">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-pill-tag">
            <Sparkles size={14} />
            <span>Our Promise</span>
          </div>
          <h2 className="section-title">Because They Deserve the Best</h2>
          <p className="section-description">
            We believe our furry friends are true family members. Here is how we ensure your visit is
            always warm, reliable, and delightful.
          </p>
        </div>

        {/* 4 Benefits Grid */}
        <div className="benefits-grid">
          {WHY_CHOOSE_US.map((benefit) => (
            <div key={benefit.id} className="benefit-card">
              <div className="benefit-icon-box">{getIcon(benefit.icon)}</div>
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-desc">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
