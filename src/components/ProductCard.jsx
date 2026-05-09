import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import './ProductCard.css';

function Stars({ rating }) {
  return (
    <div className="stars">
      {[1,2,3,4,5].map(i => (
        <span key={i} className={`star ${i <= Math.round(rating) ? 'filled' : 'empty'}`}>★</span>
      ))}
    </div>
  );
}

export default function ProductCard({ product, index = 0, onQuickView }) {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const [imgLoaded, setImgLoaded] = useState(false);
  const inWishlist = isInWishlist(product.id);
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <div className="product-card" style={{ animationDelay: `${index * 0.07}s` }}>
      <div className="product-image-wrap">
        {!imgLoaded && <div className="skeleton img-skeleton" />}
        <img
          src={product.image}
          alt={product.name}
          className={`product-img ${imgLoaded ? 'loaded' : ''}`}
          onLoad={() => setImgLoaded(true)}
          loading="lazy"
        />
        {product.badge && (
          <span className={`product-badge badge-${product.badge.replace(/\s/g,'-').toLowerCase()}`}>
            {product.badge}
          </span>
        )}
        {!product.inStock && (
          <div className="out-of-stock-overlay">
            <span>Out of Stock</span>
          </div>
        )}
        <div className="product-actions">
          <button
            className={`action-btn wishlist-btn ${inWishlist ? 'active' : ''}`}
            onClick={() => toggleWishlist(product)}
            title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill={inWishlist ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
          {onQuickView ? (
            <button className="action-btn view-btn" title="Quick View" onClick={() => onQuickView(product)}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            </button>
          ) : (
            <Link to={`/product/${product.id}`} className="action-btn view-btn" title="View Product">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            </Link>
          )}
        </div>
        <button
          className="quick-add-btn"
          disabled={!product.inStock}
          onClick={() => addToCart({ ...product })}
        >
          {product.inStock ? '+ Add to Cart' : 'Out of Stock'}
        </button>
      </div>

      <div className="product-info">
        <div className="product-meta">
          <span className="product-category">{product.category}</span>
          <div className="product-rating">
            <Stars rating={product.rating} />
            <span className="review-count">({product.reviews.toLocaleString()})</span>
          </div>
        </div>
        <Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
        <div className="product-pricing">
          <span className="product-price">${product.price}</span>
          {product.originalPrice && (
            <>
              <span className="price-original">${product.originalPrice}</span>
              <span className="discount-tag">-{discount}%</span>
            </>
          )}
        </div>
        {product.colors.length > 0 && (
          <div className="product-colors">
            {product.colors.map((c, i) => (
              <span key={i} className="color-dot" style={{ background: c }} title={c} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
