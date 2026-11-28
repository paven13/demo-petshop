import React, { useState, useEffect } from 'react';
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
        <div className="section-header section-header-split">
          <div>
            <p className="section-eyebrow">02 / Selected Stock</p>
            <h2 className="section-title">Everyday staples we carry</h2>
          </div>
          <p className="section-description">
            Filter by category to view food, toys, brushes, and resting gear.
          </p>
        </div>

        {/* Filter Tabs */}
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
      </div>
    </section>
  );
};
