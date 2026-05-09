import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from './ProductCard';

const MAX = 6;
const KEY = 'recentlyViewed';

export function useRecentlyViewed(productId) {
  useEffect(() => {
    if (!productId) return;
    const existing = JSON.parse(localStorage.getItem(KEY) || '[]');
    const updated = [+productId, ...existing.filter(id => id !== +productId)].slice(0, MAX);
    localStorage.setItem(KEY, JSON.stringify(updated));
  }, [productId]);
}

export default function RecentlyViewed({ excludeId }) {
  const [ids, setIds] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem(KEY) || '[]');
    setIds(stored.filter(id => id !== +excludeId).slice(0, 4));
  }, [excludeId]);

  const recent = ids.map(id => products.find(p => p.id === id)).filter(Boolean);
  if (recent.length === 0) return null;

  return (
    <section style={{ marginBottom: 64 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32 }}>
        <div>
          <p style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--accent)', fontFamily: 'var(--font-mono)', marginBottom: 6 }}>Your History</p>
          <h2 className="section-title">Recently Viewed</h2>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
        {recent.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
      </div>
    </section>
  );
}
