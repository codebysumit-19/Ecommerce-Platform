import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { products, categories } from '../data/products';
import CartDrawer from './CartDrawer';
import './Navbar.css';

export default function Navbar() {
  const { cartCount, wishlist } = useShop();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQ, setSearchQ] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const searchRef = useRef();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setSearchQ('');
  }, [location]);

  useEffect(() => {
    if (searchQ.length > 1) {
      const q = searchQ.toLowerCase();
      setSearchResults(products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.includes(q) ||
        p.tags.some(t => t.includes(q))
      ).slice(0, 5));
    } else {
      setSearchResults([]);
    }
  }, [searchQ]);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/deals', label: '🔥 Deals' },
    { to: '/compare', label: 'Compare' },
    { to: '/about', label: 'About' },
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner container">
          <Link to="/" className="navbar-logo">
            <span className="logo-mark">◈</span>
            <span className="logo-text">ShopVerse</span>
          </Link>

          <ul className="navbar-links">
            {navLinks.map(l => (
              <li key={l.to}>
                <Link to={l.to} className={`nav-link ${location.pathname === l.to ? 'active' : ''}`}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="navbar-actions">
            <button className="btn-icon nav-btn" onClick={() => setSearchOpen(s => !s)} aria-label="Search">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </button>

            <Link to="/wishlist" className="btn-icon nav-btn" style={{ position: 'relative' }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              {wishlist.length > 0 && <span className="badge nav-badge">{wishlist.length}</span>}
            </Link>

            <button className="btn-icon nav-btn cart-btn" onClick={() => setDrawerOpen(true)} style={{ position: 'relative' }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
              {cartCount > 0 && <span className="badge nav-badge">{cartCount}</span>}
            </button>

            <Link to="/account" className="btn-icon nav-btn">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </Link>

            <button className="mobile-menu-btn" onClick={() => setMenuOpen(s => !s)}>
              <span className={`hamburger ${menuOpen ? 'open' : ''}`}>
                <span/><span/><span/>
              </span>
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className={`search-bar ${searchOpen ? 'open' : ''}`}>
          <div className="container">
            <div className="search-inner">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                ref={searchRef}
                className="search-input"
                type="text"
                placeholder="Search products, categories..."
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') { navigate(`/shop?q=${searchQ}`); setSearchOpen(false); }
                  if (e.key === 'Escape') setSearchOpen(false);
                }}
              />
              {searchQ && (
                <button className="search-clear" onClick={() => setSearchQ('')}>✕</button>
              )}
            </div>
            {searchResults.length > 0 && (
              <ul className="search-results">
                {searchResults.map(p => (
                  <li key={p.id}>
                    <Link to={`/product/${p.id}`} className="search-result-item" onClick={() => setSearchOpen(false)}>
                      <img src={p.image} alt={p.name} />
                      <div>
                        <div className="sr-name">{p.name}</div>
                        <div className="sr-price">${p.price}</div>
                      </div>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to={`/shop?q=${searchQ}`} className="search-see-all" onClick={() => setSearchOpen(false)}>
                    See all results for "{searchQ}" →
                  </Link>
                </li>
              </ul>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <ul>
          {navLinks.map(l => (
            <li key={l.to}>
              <Link to={l.to}>{l.label}</Link>
            </li>
          ))}
          <li><Link to="/cart">Cart {cartCount > 0 && `(${cartCount})`}</Link></li>
          <li><Link to="/wishlist">Wishlist</Link></li>
          <li><Link to="/account">Account</Link></li>
        </ul>
      </div>
      {menuOpen && <div className="overlay" onClick={() => setMenuOpen(false)} />}
      <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
