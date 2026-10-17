import React, { useState, useEffect } from 'react';
import { Sparkles, Info } from 'lucide-react';
import { FEATURED_PRODUCTS } from '../config/products';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  selectedCategory: string | null;
  onClearCategoryFilter: () => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  selectedCategory,
  onClearCategoryFilter,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  // Sync external category click with filter
  useEffect(() => {
    if (selectedCategory) {
      setActiveFilter(selectedCategory);
    }
  }, [selectedCategory]);

  const filterTabs = [
    { id: 'all', label: 'All Items' },
    { id: 'food-nutrition', label: 'Food & Nutrition' },
    { id: 'toys-playtime', label: 'Toys & Playtime' },
    { id: 'beds-accessories', label: 'Beds & Comfort' },
    { id: 'grooming-hygiene', label: 'Grooming & Hygiene' },
  ];

  const filteredProducts =
    activeFilter === 'all'
      ? FEATURED_PRODUCTS
      : FEATURED_PRODUCTS.filter((item) => item.categorySlug === activeFilter);

  const handleFilterClick = (tabId: string) => {
    setActiveFilter(tabId);
    if (tabId === 'all') {
      onClearCategoryFilter();
    }
  };

  return (
    <section id="shop-products" className="section-wrapper products-section" aria-label="Featured Products">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-pill-tag">
            <Sparkles size={14} />
            <span>Featured Boutique Picks</span>
          </div>
          <h2 className="section-title">Little Things They&apos;ll Absolutely Love</h2>
          <p className="section-description">
            Hand-picked delicacies, stimulating toys, and ultra-plush resting spots chosen with genuine
            love for every breed and life stage.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="category-filter-bar" role="tablist" aria-label="Filter products by category">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeFilter === tab.id}
              onClick={() => handleFilterClick(tab.id)}
              className={`filter-pill ${activeFilter === tab.id ? 'active' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Informative Sample Data Notice */}
        <div
          style={{
            marginTop: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            color: 'var(--color-charcoal-muted)',
            fontSize: '0.85rem',
            textAlign: 'center',
          }}
        >
          <Info size={16} color="var(--color-orange-dark)" />
          <span>
            Prices and items shown are sample boutique stock. Click <strong>Enquire on WhatsApp</strong> for instant stock confirmation &amp; sizes!
          </span>
        </div>
      </div>
    </section>
  );
};
