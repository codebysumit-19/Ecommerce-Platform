import React from 'react';
import { useShop } from '../context/ShopContext';

const icons = {
  success: '✓',
  error: '✕',
  info: '◈',
};

export default function Toast() {
  const { toasts } = useShop();
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.type}`}>
          <span style={{ color: t.type === 'success' ? 'var(--green)' : t.type === 'error' ? 'var(--red)' : 'var(--accent)' }}>
            {icons[t.type]}
          </span>
          {t.message}
        </div>
      ))}
    </div>
  );
}
