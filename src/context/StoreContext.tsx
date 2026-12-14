import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_APP_DATA } from '../data/defaultData';
import { AppConfigState, BuilderOption, BusinessConfig, CartItem, MenuItem } from '../types/chechis';

const CONFIG_STORAGE_KEY = 'chechis_demo_config_v1';
const CART_STORAGE_KEY = 'chechis_cart_v1';

interface StoreContextValue {
  config: AppConfigState;
  cart: CartItem[];
  cartCount: number;
  cartSubtotalBase: number;
  cartExtrasTotal: number;
  cartGrandTotal: number;
  cartHasPendingPrice: boolean;

  // UI Drawer / Modal state
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setCheckoutOpen: (open: boolean) => void;
  isAdminOpen: boolean;
  setAdminOpen: (open: boolean) => void;
  activeProductModal: MenuItem | null;
  setActiveProductModal: (item: MenuItem | null) => void;
  toast: string | null;
  showToast: (msg: string) => void;

  // Cart mutations
  addToCart: (item: Omit<CartItem, 'id'>) => void;
  updateCartQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  updateCartItemObservations: (id: string, observations: string) => void;
  clearCart: () => void;

  // Admin / Config mutations
  updateBusiness: (patch: Partial<BusinessConfig>) => void;
  upsertMenuItem: (item: MenuItem) => void;
  deleteMenuItem: (id: string) => void;
  upsertBuilderOption: (opt: BuilderOption) => void;
  deleteBuilderOption: (id: string) => void;
  replaceFullConfig: (next: AppConfigState) => void;
  resetDemoConfig: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function loadStoredConfig(): AppConfigState {
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_APP_DATA;
    const parsed = JSON.parse(raw) as Partial<AppConfigState>;
    return {
      business: { ...DEFAULT_APP_DATA.business, ...(parsed.business || {}) },
      categories: parsed.categories?.length ? parsed.categories : DEFAULT_APP_DATA.categories,
      menuItems: parsed.menuItems?.length ? parsed.menuItems : DEFAULT_APP_DATA.menuItems,
      builderOptions: parsed.builderOptions?.length ? parsed.builderOptions : DEFAULT_APP_DATA.builderOptions,
      galleryItems: parsed.galleryItems?.length ? parsed.galleryItems : DEFAULT_APP_DATA.galleryItems,
    };
  } catch {
    return DEFAULT_APP_DATA;
  }
}

function loadStoredCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<AppConfigState>(() => loadStoredConfig());
  const [cart, setCart] = useState<CartItem[]>(() => loadStoredCart());

  const [isCartOpen, setCartOpen] = useState(false);
  const [isCheckoutOpen, setCheckoutOpen] = useState(false);
  const [isAdminOpen, setAdminOpen] = useState(false);
  const [activeProductModal, setActiveProductModal] = useState<MenuItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors silently
    }
  }, [config]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors silently
    }
  }, [cart]);

  const showToast = (msg: string) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const addToCart = (newItem: Omit<CartItem, 'id'>) => {
    const id = `${newItem.sourceType}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setCart((prev) => {
      // Merge only if identical menu item with exact same customization & observations
      const matchIdx = prev.findIndex(
        (existing) =>
          existing.sourceType === newItem.sourceType &&
          existing.menuItemId === newItem.menuItemId &&
          existing.name === newItem.name &&
          existing.observations === newItem.observations &&
          JSON.stringify(existing.selectedIngredients) === JSON.stringify(newItem.selectedIngredients) &&
          JSON.stringify(existing.removedIngredients) === JSON.stringify(newItem.removedIngredients) &&
          JSON.stringify(existing.selectedExtras) === JSON.stringify(newItem.selectedExtras)
      );

      if (matchIdx > -1) {
        const updated = [...prev];
        updated[matchIdx] = {
          ...updated[matchIdx],
          quantity: updated[matchIdx].quantity + newItem.quantity,
        };
        return updated;
      }
      return [...prev, { ...newItem, id }];
    });
    showToast(`Añadido al pedido: ${newItem.name}`);
  };

  const updateCartQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateCartItemObservations = (id: string, observations: string) => {
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, observations } : item)));
  };

  const clearCart = () => {
    setCart([]);
  };

  const updateBusiness = (patch: Partial<BusinessConfig>) => {
    setConfig((prev) => ({
      ...prev,
      business: { ...prev.business, ...patch },
    }));
  };

  const upsertMenuItem = (item: MenuItem) => {
    setConfig((prev) => {
      const exists = prev.menuItems.some((m) => m.id === item.id);
      return {
        ...prev,
        menuItems: exists
          ? prev.menuItems.map((m) => (m.id === item.id ? item : m))
          : [item, ...prev.menuItems],
      };
    });
  };

  const deleteMenuItem = (id: string) => {
    setConfig((prev) => ({
      ...prev,
      menuItems: prev.menuItems.filter((m) => m.id !== id),
    }));
  };

  const upsertBuilderOption = (opt: BuilderOption) => {
    setConfig((prev) => {
      const exists = prev.builderOptions.some((o) => o.id === opt.id);
      return {
        ...prev,
        builderOptions: exists
          ? prev.builderOptions.map((o) => (o.id === opt.id ? opt : o))
          : [...prev.builderOptions, opt],
      };
    });
  };

  const deleteBuilderOption = (id: string) => {
    setConfig((prev) => ({
      ...prev,
      builderOptions: prev.builderOptions.filter((o) => o.id !== id),
    }));
  };

  const replaceFullConfig = (next: AppConfigState) => {
    setConfig(next);
  };

  const resetDemoConfig = () => {
    setConfig(DEFAULT_APP_DATA);
    localStorage.removeItem(CONFIG_STORAGE_KEY);
    showToast('Configuración de demostración restaurada');
  };

  const totals = useMemo(() => {
    let count = 0;
    let base = 0;
    let extras = 0;
    let hasPending = false;

    for (const item of cart) {
      count += item.quantity;
      if (item.hasPendingPrice || item.unitBasePrice === null) {
        hasPending = true;
      } else {
        base += item.unitBasePrice * item.quantity;
      }
      extras += item.extrasPrice * item.quantity;
    }

    return {
      cartCount: count,
      cartSubtotalBase: base,
      cartExtrasTotal: extras,
      cartGrandTotal: base + extras,
      cartHasPendingPrice: hasPending,
    };
  }, [cart]);

  return (
    <StoreContext.Provider
      value={{
        config,
        cart,
        ...totals,
        isCartOpen,
        setCartOpen,
        isCheckoutOpen,
        setCheckoutOpen,
        isAdminOpen,
        setAdminOpen,
        activeProductModal,
        setActiveProductModal,
        toast,
        showToast,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        updateCartItemObservations,
        clearCart,
        updateBusiness,
        upsertMenuItem,
        deleteMenuItem,
        upsertBuilderOption,
        deleteBuilderOption,
        replaceFullConfig,
        resetDemoConfig,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
