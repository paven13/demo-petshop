import React from 'react';
import { ArrowUpRight } from 'lucide-react';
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
        <div className="section-header section-header-split">
          <div>
            <p className="section-eyebrow">01 / Departments</p>
            <h2 className="section-title">Shop by department</h2>
          </div>
          <p className="section-description">
            Select a shelf below to filter our stock by food, play, grooming, or bedding.
          </p>
        </div>

        {/* 2-Column Horizontal Shelf List */}
        <div className="category-shelf-grid">
          {CATEGORIES.map((cat: Category) => (
            <div
              key={cat.id}
              className="category-shelf-item"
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
              <div className="category-thumb-wrap">
                <img
                  src={cat.image}
                  alt={`${cat.name} supplies`}
                  loading="lazy"
                  width="240"
                  height="240"
                />
              </div>

              <div className="category-shelf-body">
                <div className="category-shelf-top">
                  <h3 className="category-title">{cat.name}</h3>
                  <ArrowUpRight size={18} className="category-arrow" aria-hidden="true" />
                </div>
                <p className="category-desc">{cat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
