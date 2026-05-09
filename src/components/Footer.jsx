import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-marquee">
        <div className="marquee-track">
          {['Free Shipping Over $99', '★', '30-Day Returns', '★', 'Authentic Products', '★', 'Secure Payments', '★', 'Award-Winning Service', '★', 'Free Shipping Over $99', '★', '30-Day Returns', '★', 'Authentic Products', '★', 'Secure Payments', '★', 'Award-Winning Service', '★'].map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>

      <div className="footer-main container">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="logo-mark">◈</span>
            <span>ShopVerse</span>
          </div>
          <p>Premium products for discerning tastes. Curated with care, delivered with precision.</p>
          <div className="footer-socials">
            {['Twitter', 'Instagram', 'YouTube', 'Pinterest'].map(s => (
              <a key={s} href="#" className="social-link">{s[0]}</a>
            ))}
          </div>
        </div>

        <div className="footer-links-grid">
          <div className="footer-col">
            <h4>Shop</h4>
            <ul>
              <li><Link to="/shop">All Products</Link></li>
              <li><Link to="/shop?cat=electronics">Electronics</Link></li>
              <li><Link to="/shop?cat=fashion">Fashion</Link></li>
              <li><Link to="/shop?cat=home">Home & Living</Link></li>
              <li><Link to="/shop?cat=beauty">Beauty</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Account</h4>
            <ul>
              <li><Link to="/account">My Account</Link></li>
              <li><Link to="/orders">Orders</Link></li>
              <li><Link to="/wishlist">Wishlist</Link></li>
              <li><Link to="/cart">Cart</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Info</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press</a></li>
              <li><a href="#">Sustainability</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Shipping Info</a></li>
              <li><a href="#">Returns</a></li>
              <li><Link to="/track">Track Order</Link></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom container">
        <p>© 2026 ShopVerse. All rights reserved.</p>
        <div className="footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookie Settings</a>
        </div>
        <div className="payment-methods">
          {['VISA', 'MC', 'AMEX', 'PayPal'].map(m => (
            <span key={m} className="payment-badge">{m}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
