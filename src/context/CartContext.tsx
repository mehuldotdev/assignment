"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { CartItem, Product } from "@/types/product";

export const CART_STORAGE_KEY = "whatbytes_cart_v1";
const EMPTY_CART: CartItem[] = [];

type CartAction =
  | { type: "ADD_ITEM"; product: Product; quantity: number }
  | { type: "REMOVE_ITEM"; productId: string }
  | { type: "UPDATE_QUANTITY"; productId: string; quantity: number }
  | { type: "CLEAR_CART" };

export function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case "ADD_ITEM": {
      const qty = Math.max(1, Math.floor(action.quantity));
      const existing = state.find((item) => item.product.id === action.product.id);
      if (existing) {
        return state.map((item) =>
          item.product.id === action.product.id
            ? {
                product: action.product,
                quantity: Math.min(99, item.quantity + qty),
              }
            : item
        );
      }
      return [...state, { product: action.product, quantity: Math.min(99, qty) }];
    }

    case "REMOVE_ITEM":
      return state.filter((item) => item.product.id !== action.productId);

    case "UPDATE_QUANTITY": {
      const qty = Math.floor(action.quantity);
      if (qty <= 0) {
        return state.filter((item) => item.product.id !== action.productId);
      }
      return state.map((item) =>
        item.product.id === action.productId
          ? { ...item, quantity: Math.min(99, qty) }
          : item
      );
    }

    case "CLEAR_CART":
      return [];
  }
}

let cachedRaw: string | null = null;
let cachedItems: CartItem[] = EMPTY_CART;
const listeners = new Set<() => void>();

function parseStoredCart(raw: string | null): CartItem[] {
  if (!raw) return EMPTY_CART;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY_CART;
    const valid = parsed.filter(
      (entry): entry is CartItem =>
        Boolean(entry) &&
        typeof entry === "object" &&
        "product" in entry &&
        "quantity" in entry &&
        typeof entry.quantity === "number" &&
        entry.quantity > 0 &&
        Boolean(entry.product) &&
        typeof entry.product.id === "string" &&
        typeof entry.product.price === "number"
    );
    return valid.length > 0 ? valid : EMPTY_CART;
  } catch {
    return EMPTY_CART;
  }
}

function getCartSnapshot(): CartItem[] {
  if (typeof window === "undefined") return EMPTY_CART;
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedItems = parseStoredCart(raw);
    }
    return cachedItems;
  } catch {
    return cachedItems;
  }
}

function getServerCartSnapshot(): CartItem[] {
  return EMPTY_CART;
}

function subscribeToCart(listener: () => void): () => void {
  listeners.add(listener);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === CART_STORAGE_KEY || event.key === null) {
      cachedRaw = null;
      listener();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

function writeCartSnapshot(nextItems: CartItem[]): void {
  const serialized = JSON.stringify(nextItems);
  cachedRaw = serialized;
  cachedItems = nextItems;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, serialized);
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }
  listeners.forEach((listener) => listener());
}

export function resetCartStoreForTest(): void {
  cachedRaw = null;
  cachedItems = EMPTY_CART;
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(CART_STORAGE_KEY);
  }
  listeners.forEach((listener) => listener());
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  isDrawerOpen: boolean;
  lastAddedProduct: Product | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (product: Product, quantity?: number, options?: { openDrawer?: boolean }) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  dismissToast: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerCartSnapshot
  );

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [lastAddedProduct, setLastAddedProduct] = useState<Product | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const dismissToast = useCallback(() => setLastAddedProduct(null), []);

  const addToCart = useCallback(
    (product: Product, quantity = 1, options?: { openDrawer?: boolean }) => {
      const current = getCartSnapshot();
      const next = cartReducer(current, { type: "ADD_ITEM", product, quantity });
      writeCartSnapshot(next);

      if (options?.openDrawer) {
        setIsDrawerOpen(true);
      } else {
        setLastAddedProduct(product);
        if (toastTimerRef.current) {
          clearTimeout(toastTimerRef.current);
        }
        toastTimerRef.current = setTimeout(() => {
          setLastAddedProduct(null);
        }, 3200);
      }
    },
    []
  );

  const removeFromCart = useCallback((productId: string) => {
    const current = getCartSnapshot();
    const next = cartReducer(current, { type: "REMOVE_ITEM", productId });
    writeCartSnapshot(next);
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    const current = getCartSnapshot();
    const next = cartReducer(current, { type: "UPDATE_QUANTITY", productId, quantity });
    writeCartSnapshot(next);
  }, []);

  const clearCart = useCallback(() => {
    writeCartSnapshot(EMPTY_CART);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalItems,
      subtotal,
      isDrawerOpen,
      lastAddedProduct,
      openDrawer,
      closeDrawer,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      dismissToast,
    }),
    [
      items,
      totalItems,
      subtotal,
      isDrawerOpen,
      lastAddedProduct,
      openDrawer,
      closeDrawer,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      dismissToast,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
