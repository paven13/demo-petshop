import React from 'react';
import { WHY_CHOOSE_US } from '../config/siteContent';

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="section-wrapper why-us-section" aria-label="Why Choose Us">
      <div className="container">
        <div className="why-split-layout">
          {/* Sticky Left Editorial Header */}
          <div className="why-split-intro">
            <p className="section-eyebrow">03 / How We Stock</p>
            <h2 className="section-title">Straightforward standards for what goes on the shelf.</h2>
            <p className="section-description">
              Fewer gimmicks, clearer ingredient labels, and practical gear that holds up to daily use.
            </p>
          </div>

          {/* Right Numbered Editorial List */}
          <ol className="benefits-list">
            {WHY_CHOOSE_US.map((benefit, index) => (
              <li key={benefit.id} className="benefit-row">
                <span className="benefit-index">0{index + 1}</span>
                <div>
                  <h3 className="benefit-title">{benefit.title}</h3>
                  <p className="benefit-desc">{benefit.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
