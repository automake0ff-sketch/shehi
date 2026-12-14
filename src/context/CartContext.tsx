import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CartItem, MenuItem } from '../types/menu';

const CART_STORAGE_KEY = 'chechis_cart_v2';

interface CartContextValue {
  items: CartItem[];
  orderNotes: string;
  isCartOpen: boolean;
  selectedProduct: MenuItem | null;
  toast: string | null;

  totalItems: number;
  hasUnverifiedPrices: boolean;
  verifiedSubtotal: number | null; // null si algún producto carece de precio verificado

  setCartOpen: (open: boolean) => void;
  setSelectedProduct: (item: MenuItem | null) => void;
  setOrderNotes: (notes: string) => void;
  addItem: (item: MenuItem, quantity: number, selectedOption?: string, notes?: string) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  removeItem: (cartItemId: string) => void;
  updateItemNotes: (cartItemId: string, notes: string) => void;
  clearCart: () => void;
  showToast: (message: string) => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => loadInitialCart());
  const [orderNotes, setOrderNotes] = useState('');
  const [isCartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignorar errores de almacenamiento local
    }
  }, [items]);

  const showToast = (message: string) => {
    setToast(message);
  };

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const addItem = (
    product: MenuItem,
    quantity: number,
    selectedOption?: string,
    notes = ''
  ) => {
    const cleanQty = Math.max(1, quantity);
    const cleanNotes = notes.trim();

    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (entry) =>
          entry.menuItemId === product.id &&
          (entry.selectedOption || '') === (selectedOption || '') &&
          entry.notes === cleanNotes
      );

      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + cleanQty,
        };
        return next;
      }

      const nextItem: CartItem = {
        id: `${product.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        menuItemId: product.id,
        name: product.name,
        image: product.image,
        isTemporaryVisual: product.isTemporaryVisual,
        unitPrice: product.price,
        priceConfirmed: product.priceConfirmed,
        quantity: cleanQty,
        selectedOption,
        notes: cleanNotes,
      };
      return [...prev, nextItem];
    });

    showToast(`Añadido al pedido: ${product.name}`);
  };

  const updateQuantity = (cartItemId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === cartItemId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (cartItemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const updateItemNotes = (cartItemId: string, notes: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, notes } : item))
    );
  };

  const clearCart = () => {
    setItems([]);
    setOrderNotes('');
  };

  const summary = useMemo(() => {
    let totalItems = 0;
    let hasUnverifiedPrices = false;
    let runningTotal = 0;

    for (const item of items) {
      totalItems += item.quantity;
      if (!item.priceConfirmed || item.unitPrice === null) {
        hasUnverifiedPrices = true;
      } else {
        runningTotal += item.unitPrice * item.quantity;
      }
    }

    return {
      totalItems,
      hasUnverifiedPrices,
      verifiedSubtotal: items.length > 0 && !hasUnverifiedPrices ? runningTotal : null,
    };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        orderNotes,
        isCartOpen,
        selectedProduct,
        toast,
        ...summary,
        setCartOpen,
        setSelectedProduct,
        setOrderNotes,
        addItem,
        updateQuantity,
        removeItem,
        updateItemNotes,
        clearCart,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart debe utilizarse dentro de CartProvider');
  }
  return ctx;
}
