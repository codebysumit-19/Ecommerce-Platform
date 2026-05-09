import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import './CartDrawer.css';

export default function CartDrawer({ open, onClose }) {
  const { cart, removeFromCart, updateQty, cartTotal, cartCount } = useShop();
  const navigate = useNavigate();
  const shipping = cartTotal >= 99 ? 0 : 99 - cartTotal;

  return (
    <>
      <div className={`drawer-overlay ${open ? 'open' : ''}`} onClick={onClose} />
      <div className={`cart-drawer ${open ? 'open' : ''}`}>
        <div className="drawer-header">
          <div className="drawer-title">
            <span>Cart</span>
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </div>
          <button className="drawer-close" onClick={onClose}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="drawer-empty">
            <div className="drawer-empty-icon">◎</div>
            <p>Your cart is empty</p>
            <button className="btn btn-primary" onClick={onClose}>Continue Shopping</button>
          </div>
        ) : (
          <>
            {shipping > 0 && (
              <div className="drawer-shipping-bar">
                <div className="shipping-track">
                  <div className="shipping-fill" style={{ width: `${Math.min(100, (cartTotal / 99) * 100)}%` }} />
                </div>
                <span>Add <strong>${shipping.toFixed(2)}</strong> more for free shipping 🚚</span>
              </div>
            )}
            {shipping === 0 && (
              <div className="shipping-achieved">🎉 You've got free shipping!</div>
            )}

            <div className="drawer-items">
              {cart.map(item => (
                <div key={item.cartId} className="drawer-item">
                  <Link to={`/product/${item.id}`} onClick={onClose} className="drawer-item-img">
                    <img src={item.image} alt={item.name} />
                  </Link>
                  <div className="drawer-item-info">
                    <Link to={`/product/${item.id}`} onClick={onClose} className="drawer-item-name">{item.name}</Link>
                    <div className="drawer-item-meta">
                      {item.color && <span>Color: {item.color}</span>}
                      {item.size && <span>Size: {item.size}</span>}
                    </div>
                    <div className="drawer-item-bottom">
                      <div className="qty-mini">
                        <button onClick={() => updateQty(item.cartId, item.qty - 1)}>−</button>
                        <span>{item.qty}</span>
                        <button onClick={() => updateQty(item.cartId, item.qty + 1)}>+</button>
                      </div>
                      <span className="drawer-item-price">${(item.price * item.qty).toFixed(2)}</span>
                    </div>
                  </div>
                  <button className="drawer-remove" onClick={() => removeFromCart(item.cartId)}>×</button>
                </div>
              ))}
            </div>

            <div className="drawer-footer">
              <div className="drawer-total">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <p className="drawer-tax-note">Taxes and shipping calculated at checkout</p>
              <button className="btn btn-primary btn-lg" style={{ width: '100%' }}
                onClick={() => { onClose(); navigate('/checkout'); }}>
                Checkout · ${cartTotal.toFixed(2)}
              </button>
              <Link to="/cart" className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}
                onClick={onClose}>
                View Full Cart
              </Link>
            </div>
          </>
        )}
      </div>
    </>
  );
}
