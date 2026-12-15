"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore } from "react";
import { products, type Product, type Variant } from "@/data/products";

type StoredLine = { productId: string; variantId?: string; quantity: number };

export type CartLine = {
  key: string;
  product: Product;
  variant?: Variant;
  quantity: number;
};

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotalCents: number;
  pulse: number;
  isOpen: boolean;
  add: (product: Product, variantId?: string) => void;
  setQuantity: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
};

const STORAGE_KEY = "token-mart-cart";
const EMPTY: StoredLine[] = [];

let stored: StoredLine[] | null = null;
const listeners = new Set<() => void>();

const lineKey = (productId: string, variantId?: string) => `${productId}:${variantId ?? ""}`;

function isValid(line: StoredLine) {
  const product = products.find((p) => p.id === line.productId);
  if (!product || !Number.isInteger(line.quantity) || line.quantity < 1) return false;
  if (!product.variants) return line.variantId === undefined;
  return product.variants.some((v) => v.id === line.variantId);
}

function readStorage(): StoredLine[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter(isValid) : [];
  } catch {
    return [];
  }
}

function getSnapshot() {
  stored ??= readStorage();
  return stored;
}

function getServerSnapshot() {
  return EMPTY;
}

function subscribe(listener: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY && e.key !== null) return;
    stored = readStorage();
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function commit(next: StoredLine[]) {
  stored = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [isOpen, setIsOpen] = useState(false);
  const [pulse, setPulse] = useState(0);

  const lines = useMemo(
    () =>
      snapshot.flatMap((s) => {
        const product = products.find((p) => p.id === s.productId);
        if (!product) return [];
        return [
          {
            key: lineKey(s.productId, s.variantId),
            product,
            variant: product.variants?.find((v) => v.id === s.variantId),
            quantity: s.quantity,
          },
        ];
      }),
    [snapshot],
  );

  const add = useCallback((product: Product, variantId?: string) => {
    const current = getSnapshot();
    const key = lineKey(product.id, variantId);
    const exists = current.some((l) => lineKey(l.productId, l.variantId) === key);
    commit(
      exists
        ? current.map((l) => (lineKey(l.productId, l.variantId) === key ? { ...l, quantity: l.quantity + 1 } : l))
        : [...current, { productId: product.id, variantId, quantity: 1 }],
    );
    setPulse((v) => v + 1);
  }, []);

  const setQuantity = useCallback((key: string, quantity: number) => {
    const current = getSnapshot();
    commit(
      quantity < 1
        ? current.filter((l) => lineKey(l.productId, l.variantId) !== key)
        : current.map((l) => (lineKey(l.productId, l.variantId) === key ? { ...l, quantity } : l)),
    );
  }, []);

  const remove = useCallback((key: string) => setQuantity(key, 0), [setQuantity]);
  const clear = useCallback(() => commit([]), []);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + l.quantity, 0),
      subtotalCents: lines.reduce((n, l) => n + l.quantity * l.product.priceCents, 0),
      pulse,
      isOpen,
      add,
      setQuantity,
      remove,
      clear,
      open,
      close,
    }),
    [lines, pulse, isOpen, add, setQuantity, remove, clear, open, close],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
