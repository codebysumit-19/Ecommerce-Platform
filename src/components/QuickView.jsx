import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import './QuickView.css';

export default function QuickView({ product, onClose }) {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const inWishlist = isInWishlist(product?.id);
  const sizes = ['XS', 'S', 'M', 'L', 'XL'];

  useEffect(() => {
    if (product) {
      document.body.style.overflow = 'hidden';
      setActiveImg(0); setSelectedColor(0); setSelectedSize(null); setQty(1);
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [product]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!product) return null;

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100) : null;

  return (
    <div className="qv-backdrop" onClick={onClose}>
      <div className="qv-modal" onClick={e => e.stopPropagation()}>
        <button className="qv-close" onClick={onClose}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <div className="qv-grid">
          <div className="qv-images">
            <img src={product.images[activeImg]} alt={product.name} key={activeImg} className="qv-main-img" />
            {product.images.length > 1 && (
              <div className="qv-thumbs">
                {product.images.map((img, i) => (
                  <button key={i} className={`qv-thumb ${activeImg === i ? 'active' : ''}`} onClick={() => setActiveImg(i)}>
                    <img src={img} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="qv-info">
            <div className="qv-category">{product.category}</div>
            {product.badge && <span className={`product-badge badge-${product.badge.replace(/\s/g,'-').toLowerCase()}`}>{product.badge}</span>}
            <h2 className="qv-title">{product.name}</h2>

            <div className="qv-rating">
              {[1,2,3,4,5].map(i => (
                <span key={i} className={`star ${i <= Math.round(product.rating) ? 'filled' : 'empty'}`}>★</span>
              ))}
              <span className="qv-review-count">{product.rating} ({product.reviews.toLocaleString()})</span>
            </div>

            <div className="qv-price-row">
              <span className="qv-price">${product.price}</span>
              {product.originalPrice && <>
                <span className="price-original">${product.originalPrice}</span>
                <span className="discount-tag">-{discount}%</span>
              </>}
            </div>

            <p className="qv-desc">{product.description}</p>

            {product.colors.length > 0 && (
              <div className="qv-option">
                <div className="pd-option-label">Color</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {product.colors.map((c, i) => (
                    <button key={i}
                      className={`color-swatch ${selectedColor === i ? 'selected' : ''}`}
                      style={{ background: c }}
                      onClick={() => setSelectedColor(i)}
                    />
                  ))}
                </div>
              </div>
            )}

            {(product.category === 'fashion' || product.category === 'sports') && (
              <div className="qv-option">
                <div className="pd-option-label">Size</div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {sizes.map(s => (
                    <button key={s} className={`size-btn ${selectedSize === s ? 'selected' : ''}`}
                      onClick={() => setSelectedSize(s)}>{s}</button>
                  ))}
                </div>
              </div>
            )}

            <div className="qv-option">
              <div className="pd-option-label">Quantity</div>
              <div className="qty-control">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(q => q + 1)}>+</button>
              </div>
            </div>

            <div className="qv-actions">
              <button
                className="btn btn-primary btn-lg"
                style={{ flex: 1 }}
                disabled={!product.inStock}
                onClick={() => { addToCart({ ...product, color: product.colors[selectedColor], size: selectedSize, qty }); onClose(); }}
              >
                {product.inStock ? '+ Add to Cart' : 'Out of Stock'}
              </button>
              <button
                className={`btn btn-icon wishlist-lg ${inWishlist ? 'active' : ''}`}
                onClick={() => toggleWishlist(product)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill={inWishlist ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>
            </div>

            <Link to={`/product/${product.id}`} className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }} onClick={onClose}>
              View Full Details →
            </Link>

            <div className="qv-features">
              {product.features.map((f, i) => (
                <span key={i} className="qv-feature-chip">✓ {f}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
