import React, { useState } from 'react';
import './OrderTracking.css';

const mockOrder = {
  id: 'SV-A8K2X1',
  date: 'May 5, 2026',
  estimatedDelivery: 'May 11, 2026',
  status: 2, // 0=placed,1=processing,2=shipped,3=out for delivery,4=delivered
  carrier: 'FedEx',
  tracking: '7489234712894',
  items: [
    { name: 'Obsidian Wireless Headphones', qty: 1, price: 249, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80' },
    { name: 'Marble Ceramic Diffuser', qty: 2, price: 89, image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=200&q=80' },
  ],
  timeline: [
    { label: 'Order Placed', date: 'May 5, 2026 · 9:14 AM', done: true, desc: 'Your order was confirmed.' },
    { label: 'Processing', date: 'May 5, 2026 · 2:30 PM', done: true, desc: 'Your order is being prepared.' },
    { label: 'Shipped', date: 'May 7, 2026 · 11:00 AM', done: true, desc: 'Picked up by FedEx — Tracking #7489234712894' },
    { label: 'Out for Delivery', date: 'May 11, 2026', done: false, desc: 'Driver is on the way to your address.' },
    { label: 'Delivered', date: 'Expected May 11, 2026', done: false, desc: 'Package delivered to your door.' },
  ],
};

export default function OrderTracking() {
  const [query, setQuery] = useState('');
  const [order, setOrder] = useState(null);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = () => {
    if (!query.trim()) return;
    if (query.toUpperCase() === mockOrder.id || query === mockOrder.tracking) {
      setOrder(mockOrder);
      setNotFound(false);
    } else {
      setOrder(null);
      setNotFound(true);
    }
  };

  return (
    <div className="tracking-page page-enter">
      <div className="container">
        <div className="tracking-header">
          <p className="section-eyebrow">Real-time Updates</p>
          <h1 className="section-title">Track Your Order</h1>
          <p className="section-subtitle">Enter your order ID or tracking number below</p>
        </div>

        <div className="tracking-search">
          <input
            className="input tracking-input"
            placeholder="e.g. SV-A8K2X1 or tracking number (try SV-A8K2X1)"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
          />
          <button className="btn btn-primary btn-lg" onClick={handleSearch}>Track Order</button>
        </div>

        {notFound && (
          <div className="tracking-notfound">
            <span>✕</span>
            <p>No order found for "<strong>{query}</strong>". Please check your order ID or tracking number.</p>
          </div>
        )}

        {order && (
          <div className="tracking-result fade-in">
            {/* Status Bar */}
            <div className="tracking-status-card">
              <div className="ts-header">
                <div>
                  <div className="ts-order-id">{order.id}</div>
                  <div className="ts-date">Ordered on {order.date}</div>
                </div>
                <div className="ts-eta">
                  <div className="ts-eta-label">Estimated Delivery</div>
                  <div className="ts-eta-date">{order.estimatedDelivery}</div>
                </div>
                <div className={`ts-status-badge status-${order.timeline[order.status].label.toLowerCase().replace(/\s/g, '-')}`}>
                  {order.timeline[order.status].label}
                </div>
              </div>

              {/* Progress Steps */}
              <div className="tracking-steps">
                {order.timeline.map((step, i) => (
                  <div key={i} className={`track-step ${step.done ? 'done' : ''} ${i === order.status ? 'current' : ''}`}>
                    <div className="track-step-left">
                      <div className="track-dot">
                        {step.done ? '✓' : i === order.status ? '●' : '○'}
                      </div>
                      {i < order.timeline.length - 1 && (
                        <div className={`track-line ${step.done ? 'done' : ''}`} />
                      )}
                    </div>
                    <div className="track-step-info">
                      <div className="track-step-label">{step.label}</div>
                      <div className="track-step-date">{step.date}</div>
                      <div className="track-step-desc">{step.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="tracking-carrier">
                <div>
                  <div className="tc-label">Carrier</div>
                  <div className="tc-val">{order.carrier}</div>
                </div>
                <div>
                  <div className="tc-label">Tracking #</div>
                  <div className="tc-val" style={{ fontFamily: 'var(--font-mono)' }}>{order.tracking}</div>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="tracking-items">
              <h3>Items in this order</h3>
              {order.items.map((item, i) => (
                <div key={i} className="tracking-item">
                  <img src={item.image} alt={item.name} />
                  <div>
                    <div className="ti-name">{item.name}</div>
                    <div className="ti-meta">Qty: {item.qty} · ${item.price} each</div>
                  </div>
                  <div className="ti-total">${(item.price * item.qty).toFixed(2)}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {!order && !notFound && (
          <div className="tracking-demo-hint">
            <div className="hint-icon">📦</div>
            <p>Don't have a tracking ID? Try <strong>SV-A8K2X1</strong> to see a demo.</p>
          </div>
        )}
      </div>
    </div>
  );
}
