import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import './Checkout.css';

const steps = ['Shipping', 'Payment', 'Review'];

export default function Checkout() {
  const { cart, cartTotal, clearCart, showToast } = useShop();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', zip: '', country: 'US',
    cardName: '', cardNum: '', expiry: '', cvv: '',
    saveInfo: false,
  });

  const shipping = cartTotal >= 99 ? 0 : 9.99;
  const tax = cartTotal * 0.08;
  const total = cartTotal + shipping + tax;

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const handleNext = () => {
    if (step < 2) setStep(s => s + 1);
    else placeOrder();
  };

  const placeOrder = () => {
    clearCart();
    showToast('Order placed successfully! 🎉', 'success');
    navigate('/order-success');
  };

  return (
    <div className="checkout-page page-enter">
      <div className="container">
        <div className="checkout-header">
          <h1 className="section-title">Checkout</h1>
          <div className="steps">
            {steps.map((s, i) => (
              <React.Fragment key={s}>
                <div className={`step ${i <= step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
                  <div className="step-num">{i < step ? '✓' : i + 1}</div>
                  <span>{s}</span>
                </div>
                {i < steps.length - 1 && <div className={`step-line ${i < step ? 'done' : ''}`} />}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="checkout-grid">
          <div className="checkout-form">
            {step === 0 && (
              <div className="form-section fade-in">
                <h2 className="form-title">Shipping Information</h2>
                <div className="form-row">
                  <div className="input-group">
                    <label className="input-label">First Name</label>
                    <input className="input" placeholder="John" value={form.firstName} onChange={set('firstName')} />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Last Name</label>
                    <input className="input" placeholder="Doe" value={form.lastName} onChange={set('lastName')} />
                  </div>
                </div>
                <div className="input-group">
                  <label className="input-label">Email</label>
                  <input className="input" type="email" placeholder="john@example.com" value={form.email} onChange={set('email')} />
                </div>
                <div className="input-group">
                  <label className="input-label">Phone</label>
                  <input className="input" placeholder="+1 (555) 000-0000" value={form.phone} onChange={set('phone')} />
                </div>
                <div className="input-group">
                  <label className="input-label">Address</label>
                  <input className="input" placeholder="123 Main Street" value={form.address} onChange={set('address')} />
                </div>
                <div className="form-row">
                  <div className="input-group">
                    <label className="input-label">City</label>
                    <input className="input" placeholder="New York" value={form.city} onChange={set('city')} />
                  </div>
                  <div className="input-group">
                    <label className="input-label">State</label>
                    <input className="input" placeholder="NY" value={form.state} onChange={set('state')} />
                  </div>
                  <div className="input-group">
                    <label className="input-label">ZIP</label>
                    <input className="input" placeholder="10001" value={form.zip} onChange={set('zip')} />
                  </div>
                </div>
                <div className="input-group">
                  <label className="input-label">Country</label>
                  <select className="input" value={form.country} onChange={set('country')}>
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                    <option value="GB">United Kingdom</option>
                    <option value="AU">Australia</option>
                    <option value="IN">India</option>
                  </select>
                </div>
                <label className="checkbox-label">
                  <input type="checkbox" checked={form.saveInfo} onChange={set('saveInfo')} />
                  Save this information for next time
                </label>
              </div>
            )}

            {step === 1 && (
              <div className="form-section fade-in">
                <h2 className="form-title">Payment Details</h2>
                <div className="card-preview">
                  <div className="card-chip">◈</div>
                  <div className="card-number">{form.cardNum || '•••• •••• •••• ••••'}</div>
                  <div className="card-bottom">
                    <span>{form.cardName || 'CARDHOLDER NAME'}</span>
                    <span>{form.expiry || 'MM/YY'}</span>
                  </div>
                </div>
                <div className="input-group">
                  <label className="input-label">Name on Card</label>
                  <input className="input" placeholder="John Doe" value={form.cardName} onChange={set('cardName')} />
                </div>
                <div className="input-group">
                  <label className="input-label">Card Number</label>
                  <input className="input" placeholder="1234 5678 9012 3456" maxLength="19"
                    value={form.cardNum}
                    onChange={e => setForm(f => ({ ...f, cardNum: e.target.value.replace(/\D/g,'').replace(/(.{4})/g,'$1 ').trim() }))}
                  />
                </div>
                <div className="form-row">
                  <div className="input-group">
                    <label className="input-label">Expiry Date</label>
                    <input className="input" placeholder="MM/YY" maxLength="5"
                      value={form.expiry}
                      onChange={e => {
                        let v = e.target.value.replace(/\D/g,'');
                        if (v.length >= 2) v = v.slice(0,2) + '/' + v.slice(2);
                        setForm(f => ({ ...f, expiry: v }));
                      }}
                    />
                  </div>
                  <div className="input-group">
                    <label className="input-label">CVV</label>
                    <input className="input" placeholder="•••" maxLength="4" type="password" value={form.cvv} onChange={set('cvv')} />
                  </div>
                </div>
                <div className="secure-notice">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                  Your payment info is encrypted with 256-bit SSL
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="form-section fade-in">
                <h2 className="form-title">Review Your Order</h2>
                <div className="review-section">
                  <h3>Shipping To</h3>
                  <p>{form.firstName} {form.lastName}</p>
                  <p>{form.address}, {form.city}, {form.state} {form.zip}</p>
                  <p>{form.email}</p>
                </div>
                <div className="review-section">
                  <h3>Payment</h3>
                  <p>Card ending in {form.cardNum.slice(-4) || '••••'}</p>
                </div>
                <div className="review-items">
                  {cart.map(item => (
                    <div key={item.cartId} className="review-item">
                      <img src={item.image} alt={item.name} />
                      <div>
                        <div className="review-item-name">{item.name}</div>
                        <div className="review-item-qty">Qty: {item.qty}</div>
                      </div>
                      <div className="review-item-price">${(item.price * item.qty).toFixed(2)}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="form-nav">
              {step > 0 && (
                <button className="btn btn-secondary" onClick={() => setStep(s => s - 1)}>← Back</button>
              )}
              <button className="btn btn-primary btn-lg" onClick={handleNext} style={{ marginLeft: 'auto' }}>
                {step < 2 ? 'Continue →' : '🎉 Place Order'}
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="checkout-summary">
            <div className="summary-card">
              <h3 className="summary-title">Order Summary</h3>
              <div className="co-items">
                {cart.map(item => (
                  <div key={item.cartId} className="co-item">
                    <div className="co-item-img">
                      <img src={item.image} alt={item.name} />
                      <span className="co-qty">{item.qty}</span>
                    </div>
                    <div className="co-item-name">{item.name}</div>
                    <div className="co-item-price">${(item.price * item.qty).toFixed(2)}</div>
                  </div>
                ))}
              </div>
              <div className="divider" />
              <div className="summary-rows">
                <div className="summary-row"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
                <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? <span style={{ color: 'var(--green)' }}>Free</span> : `$${shipping.toFixed(2)}`}</span></div>
                <div className="summary-row"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
              </div>
              <div className="divider" />
              <div className="summary-total"><span>Total</span><span>${total.toFixed(2)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
