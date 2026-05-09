import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import './Cart.css';

export default function Cart() {
  const { cart, removeFromCart, updateQty, clearCart, cartTotal, showToast } = useShop();
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const navigate = useNavigate();

  const shipping = cartTotal >= 99 ? 0 : 9.99;
  const tax = (cartTotal - discount) * 0.08;
  const total = cartTotal - discount + shipping + tax;

  const applyCoupon = () => {
    if (coupon.toUpperCase() === 'SAVE20') {
      setDiscount(cartTotal * 0.2);
      setCouponApplied(true);
      showToast('20% discount applied!', 'success');
    } else {
      showToast('Invalid coupon code', 'error');
    }
  };

  if (cart.length === 0) return (
    <div className="cart-page page-enter">
      <div className="container">
        <div className="cart-empty">
          <div className="empty-icon-lg">◎</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet. Explore our collection!</p>
          <Link to="/shop" className="btn btn-primary btn-lg">Start Shopping →</Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="cart-page page-enter">
      <div className="container">
        <div className="cart-header">
          <h1 className="section-title">Shopping Cart</h1>
          <button className="btn btn-ghost btn-sm" onClick={clearCart}>Clear All</button>
        </div>

        <div className="cart-grid">
          <div className="cart-items">
            {cart.map((item, i) => (
              <div key={item.cartId} className="cart-item" style={{ animationDelay: `${i * 0.06}s` }}>
                <Link to={`/product/${item.id}`} className="cart-item-img">
                  <img src={item.image} alt={item.name} />
                </Link>
                <div className="cart-item-details">
                  <div className="cart-item-top">
                    <div>
                      <span className="item-cat">{item.category}</span>
                      <Link to={`/product/${item.id}`} className="item-name">{item.name}</Link>
                      <div className="item-variants">
                        {item.color && <span>Color: <strong>{item.color}</strong></span>}
                        {item.size && <span>Size: <strong>{item.size}</strong></span>}
                      </div>
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(item.cartId)}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/>
                        <path d="M9 6V4h6v2"/>
                      </svg>
                    </button>
                  </div>
                  <div className="cart-item-bottom">
                    <div className="qty-control">
                      <button onClick={() => updateQty(item.cartId, item.qty - 1)}>−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item.cartId, item.qty + 1)}>+</button>
                    </div>
                    <div className="item-total">
                      <span className="item-price">${(item.price * item.qty).toFixed(2)}</span>
                      {item.qty > 1 && <span className="item-unit">${item.price} each</span>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-card">
              <h3 className="summary-title">Order Summary</h3>
              <div className="summary-rows">
                <div className="summary-row">
                  <span>Subtotal ({cart.reduce((s, i) => s + i.qty, 0)} items)</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="summary-row discount">
                    <span>Discount (SAVE20)</span>
                    <span>−${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="summary-row">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? <span style={{ color: 'var(--green)' }}>Free</span> : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="summary-row">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
              </div>
              {!cartTotal >= 99 && (
                <div className="shipping-threshold">
                  Add ${(99 - cartTotal).toFixed(2)} more for free shipping
                </div>
              )}
              <div className="divider" />
              <div className="summary-total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              {/* Coupon */}
              {!couponApplied && (
                <div className="coupon-row">
                  <input
                    className="input"
                    placeholder="Coupon code (try SAVE20)"
                    value={coupon}
                    onChange={e => setCoupon(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && applyCoupon()}
                  />
                  <button className="btn btn-secondary" onClick={applyCoupon}>Apply</button>
                </div>
              )}
              {couponApplied && (
                <div className="coupon-applied">
                  <span style={{ color: 'var(--green)' }}>✓</span> Coupon SAVE20 applied — 20% off!
                </div>
              )}

              <button className="btn btn-primary btn-lg checkout-btn"
                onClick={() => navigate('/checkout')}>
                Proceed to Checkout
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
              <Link to="/shop" className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center' }}>
                ← Continue Shopping
              </Link>

              <div className="trust-badges" style={{ marginTop: 0 }}>
                <div className="trust-badge"><span>🔒</span> 256-bit SSL</div>
                <div className="trust-badge"><span>↩</span> Free Returns</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
