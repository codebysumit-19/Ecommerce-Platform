import React, { createContext, useContext, useReducer, useCallback, useState, useEffect } from 'react';

const ShopContext = createContext();

const initialState = {
  cart: JSON.parse(localStorage.getItem('cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('wishlist') || '[]'),
  toasts: [],
};

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existing = state.cart.find(
        i => i.id === action.item.id && i.color === action.item.color && i.size === action.item.size
      );
      if (existing) {
        return { ...state, cart: state.cart.map(i =>
          i === existing ? { ...i, qty: i.qty + (action.item.qty || 1) } : i
        )};
      }
      return { ...state, cart: [...state.cart, { ...action.item, qty: action.item.qty || 1 }] };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(i => i.cartId !== action.cartId) };
    case 'UPDATE_QTY':
      return { ...state, cart: state.cart.map(i =>
        i.cartId === action.cartId ? { ...i, qty: Math.max(1, action.qty) } : i
      )};
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'TOGGLE_WISHLIST': {
      const inList = state.wishlist.find(i => i.id === action.item.id);
      return { ...state, wishlist: inList
        ? state.wishlist.filter(i => i.id !== action.item.id)
        : [...state.wishlist, action.item]
      };
    }
    case 'ADD_TOAST':
      return { ...state, toasts: [...state.toasts, action.toast] };
    case 'REMOVE_TOAST':
      return { ...state, toasts: state.toasts.filter(t => t.id !== action.id) };
    default:
      return state;
  }
}

let toastId = 0;

export function ShopProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.cart));
  }, [state.cart]);
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(state.wishlist));
  }, [state.wishlist]);

  const addToCart = useCallback((item) => {
    const cartId = `${item.id}-${item.color || ''}-${item.size || ''}-${Date.now()}`;
    dispatch({ type: 'ADD_TO_CART', item: { ...item, cartId } });
    showToast(`Added to cart`, 'success');
  }, []);

  const removeFromCart = useCallback((cartId) => {
    dispatch({ type: 'REMOVE_FROM_CART', cartId });
  }, []);

  const updateQty = useCallback((cartId, qty) => {
    dispatch({ type: 'UPDATE_QTY', cartId, qty });
  }, []);

  const clearCart = useCallback(() => dispatch({ type: 'CLEAR_CART' }), []);

  const toggleWishlist = useCallback((item) => {
    const inList = state.wishlist.find(i => i.id === item.id);
    dispatch({ type: 'TOGGLE_WISHLIST', item });
    showToast(inList ? 'Removed from wishlist' : 'Added to wishlist', 'info');
  }, [state.wishlist]);

  const showToast = useCallback((message, type = 'info') => {
    const id = ++toastId;
    dispatch({ type: 'ADD_TOAST', toast: { id, message, type } });
    setTimeout(() => dispatch({ type: 'REMOVE_TOAST', id }), 3000);
  }, []);

  const cartCount = state.cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const isInWishlist = useCallback((id) => state.wishlist.some(i => i.id === id), [state.wishlist]);

  return (
    <ShopContext.Provider value={{
      cart: state.cart,
      wishlist: state.wishlist,
      toasts: state.toasts,
      cartCount,
      cartTotal,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      toggleWishlist,
      isInWishlist,
      showToast,
    }}>
      {children}
    </ShopContext.Provider>
  );
}

export const useShop = () => useContext(ShopContext);
