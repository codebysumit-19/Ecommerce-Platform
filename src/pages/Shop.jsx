import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import QuickView from '../components/QuickView';
import './Shop.css';

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest' },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sort, setSort] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 800]);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [view, setView] = useState('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const catParam = searchParams.get('cat') || 'all';
  const qParam = searchParams.get('q') || '';

  const setCategory = (cat) => {
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') next.delete('cat'); else next.set('cat', cat);
    setSearchParams(next);
  };

  const filtered = useMemo(() => {
    let list = [...products];
    if (catParam !== 'all') list = list.filter(p => p.category === catParam);
    if (qParam) {
      const q = qParam.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.tags.some(t => t.includes(q)) ||
        p.category.includes(q)
      );
    }
    list = list.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (onlyInStock) list = list.filter(p => p.inStock);
    switch (sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'rating': list.sort((a, b) => b.rating - a.rating); break;
      default: break;
    }
    return list;
  }, [catParam, qParam, sort, priceRange, onlyInStock]);

  return (
    <div className="shop-page page-enter">
      <div className="shop-header">
        <div className="container">
          <div className="shop-header-inner">
            <div>
              <h1 className="section-title">
                {qParam ? `Results for "${qParam}"` : categories.find(c => c.id === catParam)?.name || 'All Products'}
              </h1>
              <p className="section-subtitle">{filtered.length} products found</p>
            </div>
            <div className="shop-controls">
              <button className="btn btn-secondary btn-sm filter-toggle" onClick={() => setFiltersOpen(f => !f)}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/>
                  <line x1="11" y1="18" x2="13" y2="18"/>
                </svg>
                Filters
              </button>
              <select className="input sort-select" value={sort} onChange={e => setSort(e.target.value)}>
                {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <div className="view-toggle">
                <button className={`view-btn ${view === 'grid' ? 'active' : ''}`} onClick={() => setView('grid')}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
                    <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
                  </svg>
                </button>
                <button className={`view-btn ${view === 'list' ? 'active' : ''}`} onClick={() => setView('list')}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/>
                    <line x1="3" y1="18" x2="21" y2="18"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
          {/* Category Tabs */}
          <div className="shop-cats">
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`cat-tab ${catParam === cat.id ? 'active' : ''}`}
                onClick={() => setCategory(cat.id)}
              >
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container shop-body">
        {/* Sidebar Filters */}
        <aside className={`shop-sidebar ${filtersOpen ? 'open' : ''}`}>
          <div className="filter-section">
            <h3 className="filter-title">Price Range</h3>
            <div className="price-range-display">
              <span>${priceRange[0]}</span>
              <span>—</span>
              <span>${priceRange[1]}</span>
            </div>
            <input type="range" min="0" max="800" step="10"
              value={priceRange[1]}
              className="range-slider"
              onChange={e => setPriceRange([priceRange[0], +e.target.value])}
            />
          </div>
          <div className="filter-section">
            <h3 className="filter-title">Availability</h3>
            <label className="toggle-label">
              <span>In Stock Only</span>
              <div className={`toggle ${onlyInStock ? 'on' : ''}`} onClick={() => setOnlyInStock(s => !s)}>
                <span className="toggle-thumb" />
              </div>
            </label>
          </div>
          <div className="filter-section">
            <h3 className="filter-title">Category</h3>
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`sidebar-cat ${catParam === cat.id ? 'active' : ''}`}
                onClick={() => setCategory(cat.id)}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
                <span className="cat-count">{cat.id === 'all' ? products.length : products.filter(p => p.category === cat.id).length}</span>
              </button>
            ))}
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => { setPriceRange([0,800]); setOnlyInStock(false); setCategory('all'); }}>
            Reset Filters
          </button>
        </aside>

        {/* Products */}
        <div className="shop-content">
          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">◎</div>
              <h3>No products found</h3>
              <p>Try adjusting your filters or search query</p>
              <button className="btn btn-primary" onClick={() => { setCategory('all'); setPriceRange([0,800]); setOnlyInStock(false); }}>
                Clear Filters
              </button>
            </div>
          ) : (
            <div className={`products-grid ${view === 'list' ? 'list-view' : ''}`}>
              {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} onQuickView={setQuickViewProduct} />)}
            </div>
          )}
        </div>
      </div>
      <QuickView product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}
