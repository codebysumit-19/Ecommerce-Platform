import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';
import RecentlyViewed, { useRecentlyViewed } from '../components/RecentlyViewed';
import './ProductDetail.css';

function Stars({ rating, count }) {
  return (
    <div className="stars-row">
      <div className="stars">
        {[1,2,3,4,5].map(i => (
          <span key={i} className={`star ${i <= Math.round(rating) ? 'filled' : 'empty'}`}>★</span>
        ))}
      </div>
      <span className="rating-num">{rating}</span>
      <span className="review-count-link">({count?.toLocaleString()} reviews)</span>
    </div>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const product = products.find(p => p.id === +id);

  const [activeImg, setActiveImg] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('description');

  useRecentlyViewed(id);

  useEffect(() => {
    setActiveImg(0);
    setSelectedColor(0);
    setSelectedSize(null);
    setQty(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (!product) return (
    <div className="not-found container">
      <h2>Product not found</h2>
      <Link to="/shop" className="btn btn-primary">Back to Shop</Link>
    </div>
  );

  const sizes = ['XS', 'S', 'M', 'L', 'XL'];
  const inWishlist = isInWishlist(product.id);
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addToCart({
      ...product,
      color: product.colors[selectedColor],
      size: selectedSize,
      qty,
    });
  };

  return (
    <div className="product-detail page-enter">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          <Link to="/shop">Shop</Link>
          <span>›</span>
          <Link to={`/shop?cat=${product.category}`}>{product.category}</Link>
          <span>›</span>
          <span className="current">{product.name}</span>
        </div>

        <div className="pd-grid">
          {/* Images */}
          <div className="pd-images">
            <div className="pd-thumbnails">
              {product.images.map((img, i) => (
                <button key={i} className={`thumb ${activeImg === i ? 'active' : ''}`} onClick={() => setActiveImg(i)}>
                  <img src={img} alt={`View ${i+1}`} />
                </button>
              ))}
            </div>
            <div className="pd-main-img">
              <img src={product.images[activeImg]} alt={product.name} key={activeImg} />
              {product.badge && <span className={`product-badge badge-${product.badge.replace(/\s/g,'-').toLowerCase()}`}>{product.badge}</span>}
              {!product.inStock && (
                <div className="out-of-stock-overlay">
                  <span>Out of Stock</span>
                </div>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="pd-info">
            <div className="pd-category">{product.category}</div>
            <h1 className="pd-title">{product.name}</h1>
            <Stars rating={product.rating} count={product.reviews} />

            <div className="pd-price-row">
              <span className="pd-price">${product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="price-original">${product.originalPrice}</span>
                  <span className="discount-tag">-{discount}%</span>
                </>
              )}
            </div>

            <div className="divider" />

            {/* Colors */}
            {product.colors.length > 0 && (
              <div className="pd-option">
                <div className="pd-option-label">
                  Color <span style={{ color: 'var(--text)', fontWeight: 600 }}>{product.colors[selectedColor]}</span>
                </div>
                <div className="pd-colors">
                  {product.colors.map((c, i) => (
                    <button
                      key={i}
                      className={`color-swatch ${selectedColor === i ? 'selected' : ''}`}
                      style={{ background: c }}
                      onClick={() => setSelectedColor(i)}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Sizes (for fashion/sports) */}
            {(product.category === 'fashion' || product.category === 'sports') && (
              <div className="pd-option">
                <div className="pd-option-label">Size</div>
                <div className="pd-sizes">
                  {sizes.map(s => (
                    <button
                      key={s}
                      className={`size-btn ${selectedSize === s ? 'selected' : ''}`}
                      onClick={() => setSelectedSize(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="pd-option">
              <div className="pd-option-label">Quantity</div>
              <div className="qty-control">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(q => q + 1)}>+</button>
              </div>
            </div>

            {/* CTAs */}
            <div className="pd-ctas">
              <button
                className="btn btn-primary btn-lg"
                disabled={!product.inStock}
                onClick={handleAddToCart}
                style={{ flex: 1 }}
              >
                {product.inStock ? (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                    </svg>
                    Add to Cart
                  </>
                ) : 'Out of Stock'}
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

            <button className="btn btn-secondary btn-lg" style={{ width: '100%' }}
              onClick={() => { handleAddToCart(); navigate('/cart'); }}
              disabled={!product.inStock}
            >
              Buy Now
            </button>

            {/* Features */}
            <div className="pd-features">
              {product.features.map((f, i) => (
                <div key={i} className="pd-feature">
                  <span className="feature-check">✓</span>
                  {f}
                </div>
              ))}
            </div>

            {/* Trust badges */}
            <div className="trust-badges">
              <div className="trust-badge"><span>🚚</span> Free Shipping</div>
              <div className="trust-badge"><span>↩</span> 30-Day Returns</div>
              <div className="trust-badge"><span>🔒</span> Secure Pay</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="pd-tabs">
          <div className="tabs-nav">
            {['description', 'features', 'reviews'].map(t => (
              <button key={t} className={`tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
          <div className="tab-content">
            {tab === 'description' && (
              <p className="tab-text">{product.description}</p>
            )}
            {tab === 'features' && (
              <ul className="features-list">
                {product.features.map((f, i) => (
                  <li key={i}>
                    <span className="feature-check">✓</span> {f}
                  </li>
                ))}
              </ul>
            )}
            {tab === 'reviews' && (
              <div className="reviews-section">
                <div className="rating-overview">
                  <div className="big-rating">{product.rating}</div>
                  <div>
                    <div className="stars">
                      {[1,2,3,4,5].map(i => <span key={i} className={`star ${i <= Math.round(product.rating) ? 'filled' : 'empty'}`}>★</span>)}
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--text2)', marginTop: 4 }}>
                      Based on {product.reviews.toLocaleString()} reviews
                    </div>
                  </div>
                </div>
                {[5,4,3,2,1].map(star => (
                  <div key={star} className="rating-bar-row">
                    <span className="rbar-label">{star}★</span>
                    <div className="rating-bar">
                      <div className="rating-bar-fill" style={{ width: `${star === 5 ? 70 : star === 4 ? 20 : star === 3 ? 6 : 3}%` }} />
                    </div>
                    <span className="rbar-pct">{star === 5 ? '70' : star === 4 ? '20' : star === 3 ? '6' : '4'}%</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="related-section">
            <div className="section-header">
              <div>
                <p className="section-eyebrow">More Like This</p>
                <h2 className="section-title">Related Products</h2>
              </div>
            </div>
            <div className="products-grid related-grid">
              {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </div>
        )}

        <RecentlyViewed excludeId={id} />
      </div>
    </div>
  );
}
