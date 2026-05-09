import React, { useState, useEffect } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import './Deals.css';

function useCountdown(targetHours = 23) {
  const [time, setTime] = useState({ h: targetHours, m: 59, s: 59 });
  useEffect(() => {
    const t = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev;
        if (s > 0) return { h, m, s: s - 1 };
        if (m > 0) return { h, m: m - 1, s: 59 };
        if (h > 0) return { h: h - 1, m: 59, s: 59 };
        return { h: 23, m: 59, s: 59 };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);
  return time;
}

const pad = n => String(n).padStart(2, '0');

export default function Deals() {
  const time = useCountdown(11);
  const saleProducts = products.filter(p => p.originalPrice);
  const flashDeal = saleProducts[0];

  return (
    <div className="deals-page page-enter">
      {/* Flash Sale Banner */}
      <div className="flash-banner">
        <div className="container flash-inner">
          <div className="flash-left">
            <div className="flash-eyebrow">⚡ Flash Sale</div>
            <h1 className="flash-title">Today's Best Deals</h1>
            <p className="flash-subtitle">Massive discounts on premium products — limited time only</p>
          </div>
          <div className="flash-countdown">
            <div className="countdown-label">Ends in</div>
            <div className="countdown-timer">
              {[['Hours', time.h], ['Mins', time.m], ['Secs', time.s]].map(([label, val], i) => (
                <React.Fragment key={label}>
                  <div className="countdown-block">
                    <div className="countdown-num" key={val}>{pad(val)}</div>
                    <div className="countdown-label-sm">{label}</div>
                  </div>
                  {i < 2 && <div className="countdown-sep">:</div>}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Featured Deal */}
        {flashDeal && (
          <div className="featured-deal">
            <div className="fd-image">
              <img src={flashDeal.image} alt={flashDeal.name} />
              <div className="fd-discount-badge">
                -{Math.round((1 - flashDeal.price / flashDeal.originalPrice) * 100)}% OFF
              </div>
            </div>
            <div className="fd-info">
              <div className="fd-tag">⚡ Deal of the Day</div>
              <h2 className="fd-title">{flashDeal.name}</h2>
              <p className="fd-desc">{flashDeal.description}</p>
              <div className="fd-features">
                {flashDeal.features.map((f, i) => (
                  <span key={i} className="fd-feature">✓ {f}</span>
                ))}
              </div>
              <div className="fd-price-row">
                <span className="fd-price">${flashDeal.price}</span>
                <span className="price-original" style={{ fontSize: 20 }}>${flashDeal.originalPrice}</span>
                <span className="discount-tag" style={{ fontSize: 14, padding: '4px 12px' }}>
                  SAVE ${flashDeal.originalPrice - flashDeal.price}
                </span>
              </div>
              <div className="fd-stock-bar">
                <div className="fd-stock-label">
                  <span>🔥 Selling fast</span>
                  <span>68% sold</span>
                </div>
                <div className="fd-bar">
                  <div className="fd-bar-fill" style={{ width: '68%' }} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <a href={`/product/${flashDeal.id}`} className="btn btn-primary btn-lg">
                  Grab This Deal →
                </a>
                <div className="fd-countdown-mini">
                  <span>⏱</span>
                  <span>{pad(time.h)}:{pad(time.m)}:{pad(time.s)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* All Sale Items */}
        <div className="section-header" style={{ marginBottom: 32 }}>
          <div>
            <p className="section-eyebrow">Limited Time</p>
            <h2 className="section-title">All Sale Items</h2>
            <p className="section-subtitle">{saleProducts.length} products on sale right now</p>
          </div>
        </div>
        <div className="products-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginBottom: 64 }}>
          {saleProducts.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>

        {/* Promo codes */}
        <div className="promo-codes">
          <h2 className="section-title" style={{ marginBottom: 24 }}>Promo Codes</h2>
          <div className="promo-grid">
            {[
              { code: 'SAVE20', desc: '20% off your entire order', min: '$0', expiry: 'Today only' },
              { code: 'FIRST10', desc: '10% off first purchase', min: '$50', expiry: '7 days' },
              { code: 'FREESHIP', desc: 'Free shipping on any order', min: '$0', expiry: '3 days' },
            ].map(promo => (
              <div key={promo.code} className="promo-card">
                <div className="promo-code-display">{promo.code}</div>
                <div className="promo-desc">{promo.desc}</div>
                <div className="promo-meta">
                  <span>Min: {promo.min}</span>
                  <span>Expires: {promo.expiry}</span>
                </div>
                <button className="btn btn-secondary btn-sm" onClick={() => navigator.clipboard?.writeText(promo.code)}>
                  Copy Code
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
