import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../config/categories';
import type { Category } from '../types';

interface CategoryGridProps {
  onSelectCategory: (categorySlug: string) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ onSelectCategory }) => {
  return (
    <section id="categories" className="section-wrapper categories-section" aria-label="Product Categories">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-pill-tag">
            <Sparkles size={14} />
            <span>Curated Collections</span>
          </div>
          <h2 className="section-title">Everything for Your Favourite Companion</h2>
          <p className="section-description">
            Find the little essentials that make every tail wag and every purr a little louder.
          </p>
        </div>

        {/* Responsive 6-Card Grid */}
        <div className="category-grid">
          {CATEGORIES.map((cat: Category) => (
            <div
              key={cat.id}
              className="category-card"
              role="button"
              tabIndex={0}
              onClick={() => onSelectCategory(cat.slug)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectCategory(cat.slug);
                }
              }}
              aria-label={`Browse ${cat.name}`}
            >
              <div className="category-image-wrap">
                <img
                  src={cat.image}
                  alt={`${cat.name} products`}
                  loading="lazy"
                  width="400"
                  height="250"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=400&q=80';
                  }}
                />
                <span className="category-card-badge">
                  {cat.popularPicksCount}+ Essentials
                </span>
              </div>

              <div className="category-content">
                <h3 className="category-title">
                  <span>{cat.name}</span>
                  <ArrowUpRight size={20} color="var(--color-orange-dark)" />
                </h3>
                <p className="category-desc">{cat.description}</p>
                <div className="category-action-link">
                  <span>Explore Items</span>
                  <ArrowUpRight size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
