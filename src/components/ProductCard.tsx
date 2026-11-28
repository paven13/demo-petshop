import React from 'react';
import { MessageCircle, Check } from 'lucide-react';
import type { Product } from '../types';
import { formatPriceINR, getProductWhatsAppLink } from '../utils/contact';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const whatsappUrl = getProductWhatsAppLink(product.name);

  return (
    <article className="product-card" aria-label={product.name}>
      {/* Product Image Frame */}
      <div className="product-image-container">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width="400"
          height="340"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=400&q=80';
          }}
        />

        {product.badge && <span className="product-badge">{product.badge}</span>}

        <span className="product-suitable-tag">{product.suitableFor}</span>
      </div>

      {/* Details */}
      <div className="product-details">
        <span className="product-category-name">{product.categoryName}</span>
        <h3 className="product-title">{product.name}</h3>
        <p className="product-description">{product.shortDescription}</p>

        {product.tags && product.tags.length > 0 && (
          <div className="product-tags-row">
            {product.tags.map((tag) => (
              <span key={tag} className="product-micro-tag">
                <Check size={11} style={{ display: 'inline', marginRight: '3px' }} />
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Pricing */}
        {product.price !== undefined && (
          <div className="product-footer-row">
            <div className="product-price-box">
              <span className="product-price">{formatPriceINR(product.price)}</span>
              {product.originalPrice !== undefined && (
                <span className="product-original-price">
                  {formatPriceINR(product.originalPrice)}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Action: Enquire on WhatsApp */}
        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
            style={{ width: '100%', padding: '12px 18px', fontSize: '0.92rem' }}
            aria-label={`Enquire on WhatsApp about ${product.name}`}
          >
            <MessageCircle size={18} />
            <span>Enquire on WhatsApp</span>
          </a>
        )}
      </div>
    </article>
  );
};
