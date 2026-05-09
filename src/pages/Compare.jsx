import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { useShop } from '../context/ShopContext';
import './Compare.css';

const attrs = [
  { key: 'price', label: 'Price', render: (v, orig) => (
    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 18, color: 'var(--text)' }}>
      ${v}
      {orig && <span className="price-original" style={{ marginLeft: 8 }}>${orig}</span>}
    </span>
  )},
  { key: 'rating', label: 'Rating', render: v => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <div className="stars">{[1,2,3,4,5].map(i => <span key={i} className={`star ${i <= Math.round(v) ? 'filled' : 'empty'}`}>★</span>)}</div>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>{v}</span>
    </div>
  )},
  { key: 'reviews', label: 'Reviews', render: v => <span style={{ fontFamily: 'var(--font-mono)' }}>{v?.toLocaleString()}</span> },
  { key: 'category', label: 'Category', render: v => <span style={{ textTransform: 'capitalize' }}>{v}</span> },
  { key: 'inStock', label: 'Availability', render: v => (
    <span style={{ color: v ? 'var(--green)' : 'var(--red)', fontWeight: 600 }}>
      {v ? '✓ In Stock' : '✕ Out of Stock'}
    </span>
  )},
  { key: 'features', label: 'Features', render: v => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {v?.map((f, i) => <span key={i} style={{ fontSize: 13, color: 'var(--text2)' }}>✓ {f}</span>)}
    </div>
  )},
  { key: 'colors', label: 'Colors', render: v => (
    <div style={{ display: 'flex', gap: 5 }}>
      {v?.length ? v.map((c, i) => (
        <span key={i} style={{ width: 18, height: 18, borderRadius: '50%', background: c, border: '2px solid var(--border2)', display: 'inline-block' }} />
      )) : <span style={{ color: 'var(--text3)', fontSize: 13 }}>N/A</span>}
    </div>
  )},
];

const SLOTS = 3;

export default function Compare() {
  const { addToCart } = useShop();
  const [selected, setSelected] = useState([null, null, null]);
  const [search, setSearch] = useState(['', '', '']);
  const [dropOpen, setDropOpen] = useState([false, false, false]);

  const setSlot = (idx, product) => {
    const next = [...selected]; next[idx] = product; setSelected(next);
    const nd = [...dropOpen]; nd[idx] = false; setDropOpen(nd);
    const ns = [...search]; ns[idx] = ''; setSearch(ns);
  };

  const clearSlot = (idx) => {
    const next = [...selected]; next[idx] = null; setSelected(next);
  };

  const filtered = (q) => {
    if (!q) return products.slice(0, 8);
    return products.filter(p => p.name.toLowerCase().includes(q.toLowerCase()) || p.category.includes(q.toLowerCase())).slice(0, 6);
  };

  const activeProducts = selected.filter(Boolean);

  return (
    <div className="compare-page page-enter">
      <div className="container">
        <div className="compare-header">
          <div>
            <p className="section-eyebrow">Side by Side</p>
            <h1 className="section-title">Compare Products</h1>
            <p className="section-subtitle">Select up to 3 products to compare</p>
          </div>
        </div>

        {/* Slot Selectors */}
        <div className="compare-slots">
          {[0,1,2].map(idx => (
            <div key={idx} className="compare-slot">
              {selected[idx] ? (
                <div className="slot-filled">
                  <button className="slot-remove" onClick={() => clearSlot(idx)}>×</button>
                  <img src={selected[idx].image} alt={selected[idx].name} />
                  <div className="slot-name">{selected[idx].name}</div>
                  <div className="slot-price">${selected[idx].price}</div>
                </div>
              ) : (
                <div className="slot-empty">
                  <div className="slot-search-wrap">
                    <input
                      className="input"
                      placeholder="Search product..."
                      value={search[idx]}
                      onChange={e => { const s=[...search]; s[idx]=e.target.value; setSearch(s); const d=[...dropOpen]; d[idx]=true; setDropOpen(d); }}
                      onFocus={() => { const d=[...dropOpen]; d[idx]=true; setDropOpen(d); }}
                    />
                    {dropOpen[idx] && (
                      <ul className="slot-dropdown">
                        {filtered(search[idx]).map(p => (
                          <li key={p.id}>
                            <button className="slot-option" onClick={() => setSlot(idx, p)}>
                              <img src={p.image} alt={p.name} />
                              <div>
                                <div style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</div>
                                <div style={{ fontSize: 12, color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>${p.price}</div>
                              </div>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div className="slot-placeholder">
                    <span>+</span>
                    <span>Add Product {idx + 1}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        {activeProducts.length >= 2 && (
          <div className="compare-table-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  <th className="attr-col">Attribute</th>
                  {selected.map((p, i) => p ? (
                    <th key={i}>
                      <div className="th-product">
                        <img src={p.image} alt={p.name} />
                        <div className="th-name">{p.name}</div>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => addToCart({ ...p })}
                          disabled={!p.inStock}
                        >
                          {p.inStock ? 'Add to Cart' : 'Out of Stock'}
                        </button>
                      </div>
                    </th>
                  ) : null)}
                </tr>
              </thead>
              <tbody>
                {attrs.map(attr => (
                  <tr key={attr.key}>
                    <td className="attr-label">{attr.label}</td>
                    {selected.map((p, i) => p ? (
                      <td key={i} className="attr-value">
                        {attr.key === 'price'
                          ? attr.render(p.price, p.originalPrice)
                          : attr.render(p[attr.key])}
                      </td>
                    ) : null)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeProducts.length < 2 && (
          <div className="compare-empty">
            <div style={{ fontSize: 48, color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>⊡</div>
            <h3>Select at least 2 products to compare</h3>
            <p style={{ color: 'var(--text2)' }}>Use the search boxes above to add products</p>
          </div>
        )}
      </div>
    </div>
  );
}
