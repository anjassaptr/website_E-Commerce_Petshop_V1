import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';

const CartContext = createContext(null);

const STORAGE_KEY = 'sister_petshop_cart_v1';

const DEFAULT_CART = [
  { productId: 'whiskas-tuna-12kg', qty: 2, selected: true },
  { productId: 'pasir-kopi-10l', qty: 1, selected: true },
  { productId: 'kalung-mangkuk-set', qty: 1, selected: true },
];

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.cartItems)) return parsed.cartItems;
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_CART;
  });

  const [promoCode, setPromoCode] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.promoCode === 'string') return parsed.promoCode;
      }
    } catch {
      // ignore
    }
    return 'SISTER30';
  });

  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ cartItems, promoCode }));
    } catch {
      // ignore
    }
  }, [cartItems, promoCode]);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(window.__spToastTimer);
    window.__spToastTimer = window.setTimeout(() => setToast(null), 2600);
  };

  const addToCart = (productId, amount = 1) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setCartItems((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, qty: item.qty + amount, selected: true }
            : item
        );
      }
      return [...prev, { productId, qty: amount, selected: true }];
    });
    if (product) {
      showToast(`${product.name} ditambahkan ke keranjang`);
    }
  };

  const updateQty = (productId, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, qty: Math.max(0, item.qty + delta) }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const toggleSelect = (productId) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, selected: !item.selected } : item
      )
    );
  };

  const toggleSelectAll = () => {
    const allSelected = cartItems.length > 0 && cartItems.every((i) => i.selected);
    setCartItems((prev) => prev.map((item) => ({ ...item, selected: !allSelected })));
  };

  const removeSelected = () => {
    setCartItems((prev) => prev.filter((item) => !item.selected));
    showToast('Produk terpilih dihapus dari keranjang');
  };

  const applyPromo = (code) => {
    const normalized = code.trim().toUpperCase();
    if (!normalized) {
      setPromoCode('');
      return { ok: true, message: 'Kode promo dihapus' };
    }
    if (normalized === 'SISTER30') {
      setPromoCode('SISTER30');
      showToast('Kode promo SISTER30 berhasil diterapkan!');
      return { ok: true, message: 'Diskon Rp 20.000 aktif' };
    }
    return { ok: false, message: 'Kode promo tidak valid (coba: SISTER30)' };
  };

  const clearSelectedAfterCheckout = () => {
    setCartItems((prev) => prev.filter((item) => !item.selected));
  };

  const detailedItems = useMemo(() => {
    return cartItems
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          ...item,
          product,
          subtotal: product.price * item.qty,
        };
      })
      .filter(Boolean);
  }, [cartItems]);

  const totalBadgeCount = useMemo(
    () => detailedItems.length,
    [detailedItems]
  );

  const selectedItems = useMemo(
    () => detailedItems.filter((item) => item.selected),
    [detailedItems]
  );

  const selectedUnits = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.qty, 0),
    [selectedItems]
  );

  const subtotal = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.subtotal, 0),
    [selectedItems]
  );

  const discount = useMemo(() => {
    if (subtotal === 0) return 0;
    return promoCode === 'SISTER30' ? Math.min(20000, subtotal) : 0;
  }, [promoCode, subtotal]);

  const shippingCost = useMemo(() => {
    if (subtotal === 0) return 0;
    return subtotal >= 150000 ? 0 : 15000;
  }, [subtotal]);

  const totalPay = Math.max(0, subtotal - discount + shippingCost);

  const value = {
    detailedItems,
    totalBadgeCount,
    selectedItems,
    selectedUnits,
    subtotal,
    discount,
    shippingCost,
    totalPay,
    promoCode,
    toast,
    showToast,
    addToCart,
    updateQty,
    toggleSelect,
    toggleSelectAll,
    removeSelected,
    applyPromo,
    clearSelectedAfterCheckout,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
