import { createContext, useContext, useReducer, useEffect, useState } from 'react';

// ── Action Types ─────────────────────────────────────────────
const ADD_ITEM       = 'ADD_ITEM';
const REMOVE_ITEM    = 'REMOVE_ITEM';
const UPDATE_QTY     = 'UPDATE_QTY';
const CLEAR_CART     = 'CLEAR_CART';

// ── Reducer ──────────────────────────────────────────────────
function cartReducer(state, action) {
  switch (action.type) {
    case ADD_ITEM: {
      const existing = state.find(i => i.id === action.item.id);
      if (existing) {
        return state.map(i => i.id === action.item.id
          ? { ...i, qty: i.qty + 1 }
          : i
        );
      }
      return [...state, { ...action.item, qty: 1 }];
    }
    case REMOVE_ITEM:
      return state.filter(i => i.id !== action.id);
    case UPDATE_QTY:
      if (action.qty <= 0) return state.filter(i => i.id !== action.id);
      return state.map(i => i.id === action.id ? { ...i, qty: action.qty } : i);
    case CLEAR_CART:
      return [];
    default:
      return state;
  }
}

// ── Context ──────────────────────────────────────────────────
const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(
    cartReducer,
    [],
    () => {
      try {
        const saved = localStorage.getItem('amber-cart');
        return saved ? JSON.parse(saved) : [];
      } catch { return []; }
    }
  );

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState(null); // { message, type }

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('amber-cart', JSON.stringify(items));
  }, [items]);

  // Derived values
  const totalItems = items.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  // Actions
  const addItem = (item) => {
    dispatch({ type: ADD_ITEM, item });
    showToast(`${item.name} added to cart`, 'success');
    setDrawerOpen(true);
  };
  const removeItem = (id)          => dispatch({ type: REMOVE_ITEM, id });
  const updateQty  = (id, qty)     => dispatch({ type: UPDATE_QTY, id, qty });
  const clearCart  = ()            => dispatch({ type: CLEAR_CART });

  // Toast
  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <CartContext.Provider value={{
      items, totalItems, totalPrice,
      addItem, removeItem, updateQty, clearCart,
      drawerOpen, setDrawerOpen,
      toast, showToast,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
};
