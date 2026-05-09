import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { products, bannerSlides, categories, testimonials } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useShop } from '../context/ShopContext';
import './Home.css';

function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const t = setInterval(() => goTo((current + 1) % bannerSlides.length), 5000);
    return () => clearInterval(t);
  }, [current]);

  const goTo = (idx) => {
    if (animating) return;
    setAnimating(true);
    setCurrent(idx);
    setTimeout(() => setAnimating(false), 600);
  };

  const slide = bannerSlides[current];

  return (
    <section className="hero" style={{ background: slide.bg }}>
      <div className="hero-bg-orbs">
        <div className="orb orb-1" style={{ background: slide.accent }} />
        <div className="orb orb-2" style={{ background: slide.accent }} />
      </div>
      <div className="container hero-inner">
        <div className={`hero-content ${animating ? 'animating' : ''}`}>
          <div className="hero-tag">
            <span className="tag-dot" style={{ background: slide.accent }} />
            Featured Collection
          </div>
          <h1 className="hero-title">
            {slide.title.split('\n').map((line, i) => (
              <span key={i}>{line}<br /></span>
            ))}
          </h1>
          <p className="hero-subtitle">{slide.subtitle}</p>
          <div className="hero-actions">
            <button className="btn btn-primary btn-lg" onClick={() => navigate(`/product/${slide.product.id}`)}>
              {slide.cta}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            <button className="btn btn-secondary btn-lg" onClick={() => navigate('/shop')}>Browse All</button>
          </div>
          <div className="hero-stats">
            <div className="stat"><span className="stat-num">50K+</span><span className="stat-label">Happy Customers</span></div>
            <div className="stat-divider" />
            <div className="stat"><span className="stat-num">4.9★</span><span className="stat-label">Average Rating</span></div>
            <div className="stat-divider" />
            <div className="stat"><span className="stat-num">Free</span><span className="stat-label">Shipping $99+</span></div>
          </div>
        </div>
        <div className={`hero-product ${animating ? 'animating' : ''}`}>
          <div className="product-float-card">
            <img src={slide.product.image} alt={slide.product.name} />
            <div className="float-info">
              <div className="float-badge" style={{ background: slide.accent, color: '#0a0a0a' }}>
                {slide.product.badge || 'Featured'}
              </div>
              <div className="float-price" style={{ color: slide.accent }}>${slide.product.price}</div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-dots">
        {bannerSlides.map((_, i) => (
          <button key={i} className={`dot ${i === current ? 'active' : ''}`} onClick={() => goTo(i)}
            style={{ '--accent': slide.accent }} />
        ))}
      </div>
    </section>
  );
}

function CategoryBar() {
  return (
    <section className="category-bar">
      <div className="container">
        <div className="cats-scroll">
          {categories.slice(1).map((cat, i) => (
            <Link to={`/shop?cat=${cat.id}`} key={cat.id} className="cat-chip" style={{ animationDelay: `${i * 0.05}s` }}>
              <span className="cat-icon">{cat.icon}</span>
              <span>{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedProducts() {
  const featured = products.slice(0, 8);
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">Hand-Picked</p>
            <h2 className="section-title">Featured Products</h2>
            <p className="section-subtitle">Our most loved items, selected for exceptional quality</p>
          </div>
          <Link to="/shop" className="btn btn-secondary">View All →</Link>
        </div>
        <div className="products-grid">
          {featured.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}

function PromoStrip() {
  const perks = [
    { icon: '🚚', title: 'Free Shipping', desc: 'On orders over $99' },
    { icon: '↩', title: '30-Day Returns', desc: 'No questions asked' },
    { icon: '🔒', title: 'Secure Checkout', desc: '256-bit SSL encryption' },
    { icon: '🌟', title: 'Premium Quality', desc: 'Every item curated' },
  ];
  return (
    <section className="promo-strip">
      <div className="container">
        <div className="perks-grid">
          {perks.map((p, i) => (
            <div key={i} className="perk-card">
              <div className="perk-icon">{p.icon}</div>
              <div>
                <div className="perk-title">{p.title}</div>
                <div className="perk-desc">{p.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BannerCTA() {
  return (
    <section className="banner-cta">
      <div className="container">
        <div className="cta-card">
          <div className="cta-content">
            <span className="cta-eyebrow">Limited Time</span>
            <h2>Up to 30% Off<br /><span>Electronics</span></h2>
            <p>Shop our biggest sale of the season. Premium gear at unbeatable prices.</p>
            <Link to="/shop?cat=electronics" className="btn btn-primary btn-lg">Shop Electronics →</Link>
          </div>
          <div className="cta-visual">
            <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80" alt="Electronics" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header centered">
          <p className="section-eyebrow">What People Say</p>
          <h2 className="section-title">Loved by Thousands</h2>
          <p className="section-subtitle">Real reviews from real customers</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div key={t.id} className="testimonial-card" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="stars">
                {[...Array(t.rating)].map((_, j) => <span key={j} className="star filled">★</span>)}
              </div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">{t.avatar}</div>
                <div>
                  <div className="author-name">{t.name}</div>
                  <div className="author-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useShop();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    showToast('Welcome! Check your inbox.', 'success');
  };

  return (
    <section className="newsletter-section">
      <div className="container">
        <div className="newsletter-card">
          <div className="nl-decoration">◈</div>
          <h2>Stay in the Loop</h2>
          <p>Get early access to new arrivals, exclusive deals, and curated picks — delivered to your inbox.</p>
          {!submitted ? (
            <form className="nl-form" onSubmit={handleSubmit}>
              <input
                className="input nl-input"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
              <button className="btn btn-primary" type="submit">Subscribe</button>
            </form>
          ) : (
            <div className="nl-success">
              <span>✓</span> You're on the list! Thank you.
            </div>
          )}
          <p className="nl-disclaimer">No spam. Unsubscribe anytime.</p>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="page-enter">
      <HeroBanner />
      <CategoryBar />
      <FeaturedProducts />
      <PromoStrip />
      <BannerCTA />
      <Testimonials />
      <NewsletterSection />
    </div>
  );
}
