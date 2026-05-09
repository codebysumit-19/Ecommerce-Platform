// Wishlist.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';

export function Wishlist() {
  const { wishlist } = useShop();
  return (
    <div style={{ paddingTop: 90, paddingBottom: 80, minHeight: '100vh' }} className="page-enter">
      <div className="container">
        <h1 className="section-title" style={{ marginBottom: 8 }}>Wishlist</h1>
        <p className="section-subtitle" style={{ marginBottom: 40 }}>{wishlist.length} saved items</p>
        {wishlist.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, padding: '80px 0', textAlign: 'center' }}>
            <div style={{ fontSize: 56, color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>♡</div>
            <h2 style={{ fontSize: 24, fontWeight: 700 }}>Your wishlist is empty</h2>
            <p style={{ color: 'var(--text2)' }}>Save items you love and find them here later</p>
            <Link to="/shop" className="btn btn-primary btn-lg">Explore Products →</Link>
          </div>
        ) : (
          <div className="products-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
            {wishlist.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        )}
      </div>
    </div>
  );
}

// OrderSuccess.jsx
export function OrderSuccess() {
  return (
    <div style={{ paddingTop: 90, paddingBottom: 80, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }} className="page-enter">
      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, maxWidth: 500, padding: '0 24px' }}>
        <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(93,232,154,0.15)', border: '2px solid var(--green)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, animation: 'bounceIn 0.6s ease' }}>
          ✓
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,4vw,44px)', fontWeight: 800, letterSpacing: '-0.03em' }}>Order Placed!</h1>
        <p style={{ color: 'var(--text2)', fontSize: 16, lineHeight: 1.7 }}>
          Thank you for your purchase! Your order is confirmed and will be shipped within 2-3 business days. Check your email for updates.
        </p>
        <div style={{ display: 'flex', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--r-lg)', padding: '20px 32px', gap: 32, margin: '8px 0' }}>
          {[['Order #', `SV-${Math.random().toString(36).substr(2,8).toUpperCase()}`], ['Status', 'Confirmed'], ['Est. Delivery', '3-5 days']].map(([label, value]) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 12, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--font-mono)', marginBottom: 4 }}>{label}</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>{value}</div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <Link to="/" className="btn btn-secondary">Back to Home</Link>
          <Link to="/shop" className="btn btn-primary">Continue Shopping →</Link>
        </div>
      </div>
    </div>
  );
}

// Account.jsx
export function Account() {
  const [tab, setTab] = React.useState('profile');
  const tabs = ['profile', 'orders', 'addresses', 'settings'];

  const mockOrders = [
    { id: 'SV-A8K2X1', date: 'Apr 28, 2026', status: 'Delivered', total: 434 },
    { id: 'SV-B3M7P9', date: 'Mar 15, 2026', status: 'Shipped', total: 89 },
    { id: 'SV-C5N2Q4', date: 'Feb 2, 2026', status: 'Delivered', total: 249 },
  ];

  return (
    <div style={{ paddingTop: 90, paddingBottom: 80, minHeight: '100vh' }} className="page-enter">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 32, alignItems: 'start' }}>
          <aside>
            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--r-xl)', padding: 24, marginBottom: 16 }}>
              <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent), var(--accent2))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 700, color: 'var(--bg)', fontFamily: 'var(--font-mono)', margin: '0 auto 12px' }}>JD</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontWeight: 700, fontSize: 16 }}>John Doe</div>
                <div style={{ fontSize: 13, color: 'var(--text3)' }}>john@example.com</div>
                <div style={{ fontSize: 11, color: 'var(--accent)', fontFamily: 'var(--font-mono)', marginTop: 6, fontWeight: 600 }}>PREMIUM MEMBER</div>
              </div>
            </div>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {tabs.map(t => (
                <button key={t} onClick={() => setTab(t)}
                  style={{ padding: '10px 16px', background: tab === t ? 'rgba(232,184,109,0.1)' : 'none', border: 'none', borderRadius: 'var(--r-sm)', color: tab === t ? 'var(--accent)' : 'var(--text2)', textAlign: 'left', cursor: 'pointer', textTransform: 'capitalize', fontSize: 14, fontWeight: 500, fontFamily: 'var(--font-body)', transition: 'all 0.2s' }}
                >
                  {t}
                </button>
              ))}
            </nav>
          </aside>
          <div>
            {tab === 'profile' && (
              <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--r-xl)', padding: 32 }}>
                <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Profile Information</h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                  {[['First Name', 'John'], ['Last Name', 'Doe'], ['Email', 'john@example.com'], ['Phone', '+1 (555) 123-4567']].map(([label, val]) => (
                    <div key={label} className="input-group">
                      <label className="input-label">{label}</label>
                      <input className="input" defaultValue={val} />
                    </div>
                  ))}
                </div>
                <button className="btn btn-primary">Save Changes</button>
              </div>
            )}
            {tab === 'orders' && (
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>My Orders</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {mockOrders.map(order => (
                    <div key={order.id} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--r-lg)', padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
                      <div>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{order.id}</div>
                        <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>{order.date}</div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                        <span style={{ padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600, background: order.status === 'Delivered' ? 'rgba(93,232,154,0.1)' : 'rgba(232,184,109,0.1)', color: order.status === 'Delivered' ? 'var(--green)' : 'var(--accent)', border: `1px solid ${order.status === 'Delivered' ? 'rgba(93,232,154,0.3)' : 'rgba(232,184,109,0.3)'}` }}>
                          {order.status}
                        </span>
                        <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>${order.total}</span>
                        <button className="btn btn-secondary btn-sm">Details</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {tab === 'addresses' && (
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Saved Addresses</h2>
                <div style={{ background: 'var(--surface)', border: '2px dashed var(--border2)', borderRadius: 'var(--r-xl)', padding: 40, textAlign: 'center', cursor: 'pointer', transition: 'all 0.2s' }}>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>+</div>
                  <div style={{ fontWeight: 600, color: 'var(--text2)' }}>Add New Address</div>
                </div>
              </div>
            )}
            {tab === 'settings' && (
              <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--r-xl)', padding: 32 }}>
                <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Account Settings</h2>
                {[['Email Notifications', 'Get order updates and promotions'], ['Newsletter', 'Weekly curated picks'], ['SMS Alerts', 'Track your deliveries']].map(([title, desc]) => (
                  <div key={title} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid var(--border)' }}>
                    <div>
                      <div style={{ fontWeight: 500 }}>{title}</div>
                      <div style={{ fontSize: 13, color: 'var(--text3)', marginTop: 2 }}>{desc}</div>
                    </div>
                    <div className="toggle on" style={{ cursor: 'pointer' }}><span className="toggle-thumb" /></div>
                  </div>
                ))}
                <div style={{ marginTop: 24 }}>
                  <button className="btn btn-danger btn-sm">Delete Account</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// About.jsx
export function About() {
  return (
    <div style={{ paddingTop: 90, paddingBottom: 80 }} className="page-enter">
      <div className="container">
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <p style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--accent)', fontFamily: 'var(--font-mono)', marginBottom: 12 }}>Our Story</p>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px,5vw,64px)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.1, marginBottom: 20 }}>
              Curated for Those<br />Who Demand the Best
            </h1>
            <p style={{ fontSize: 17, color: 'var(--text2)', lineHeight: 1.8, maxWidth: 560, margin: '0 auto' }}>
              ShopVerse was founded on a simple belief: that shopping for premium products should feel as exceptional as the products themselves.
            </p>
          </div>
          <div style={{ borderRadius: 'var(--r-xl)', overflow: 'hidden', marginBottom: 64, height: 400 }}>
            <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80" alt="Store" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32, marginBottom: 64 }}>
            {[['2019', 'Founded', 'Started in a small apartment with a big vision'], ['50K+', 'Customers', 'Across 40+ countries worldwide'], ['4.9★', 'Rating', 'Consistently top-rated shopping experience']].map(([num, title, desc]) => (
              <div key={title} style={{ textAlign: 'center', padding: 24, background: 'var(--surface)', borderRadius: 'var(--r-lg)', border: '1px solid var(--border)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 32, fontWeight: 700, color: 'var(--accent)', marginBottom: 4 }}>{num}</div>
                <div style={{ fontWeight: 600, marginBottom: 6 }}>{title}</div>
                <div style={{ fontSize: 13, color: 'var(--text3)', lineHeight: 1.5 }}>{desc}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {[['Our Mission', 'We believe that access to exceptional products should not be gatekept. ShopVerse curates the finest goods from around the world — from precision electronics to hand-crafted home goods — and brings them directly to you with the transparency and trust you deserve.'], ['Our Promise', 'Every product on ShopVerse is vetted by our expert team. We test, review, and stand behind everything we sell. If it\'s not good enough for our team, it doesn\'t make it to you. That\'s the ShopVerse guarantee.']].map(([title, text]) => (
              <div key={title} style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 'var(--r-lg)', padding: 32 }}>
                <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>{title}</h2>
                <p style={{ color: 'var(--text2)', lineHeight: 1.8, fontSize: 15 }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
