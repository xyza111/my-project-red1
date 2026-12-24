"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Product, ProductLine } from "@/types/product";

export interface InquiryBagItem {
  key: string;
  productId: string;
  variantId?: string;
  slug: string;
  name: string;
  line: ProductLine;
  size: string;
  quantity: number;
}

export interface AddToBagInput {
  product: Product;
  variantId?: string;
  size?: string;
  quantity?: number;
}

interface InquiryBagContextValue {
  items: InquiryBagItem[];
  isOpen: boolean;
  totalCount: number;
  addItem: (input: AddToBagInput, openDrawer?: boolean) => void;
  addMultiple: (inputs: AddToBagInput[], openDrawer?: boolean) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearBag: () => void;
  openBag: () => void;
  closeBag: () => void;
}

const STORAGE_KEY = "red1_inquiry_bag_v1";

const InquiryBagContext = createContext<InquiryBagContextValue | null>(null);

function makeItemKey(productId: string, variantId?: string, size?: string) {
  return `${productId}::${variantId ?? size ?? "default"}`;
}

export function InquiryBagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<InquiryBagItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage only on the client to prevent SSR mismatch warnings
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          // eslint-disable-next-line react-hooks/set-state-in-effect -- safe one-time client storage hydration
          setItems(parsed);
        }
      }
    } catch {
      // Ignore corrupt or unavailable storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, hydrated]);

  const mergeItems = useCallback(
    (current: InquiryBagItem[], inputs: AddToBagInput[]): InquiryBagItem[] => {
      const next = [...current];
      for (const { product, variantId, size, quantity = 1 } of inputs) {
        const resolvedSize = size ?? product.size;
        const key = makeItemKey(product.id, variantId, resolvedSize);
        const existingIndex = next.findIndex((item) => item.key === key);
        if (existingIndex >= 0) {
          next[existingIndex] = {
            ...next[existingIndex],
            quantity: Math.min(20, next[existingIndex].quantity + quantity),
          };
        } else {
          next.push({
            key,
            productId: product.id,
            variantId,
            slug: product.slug,
            name: product.name,
            line: product.line,
            size: resolvedSize,
            quantity: Math.max(1, Math.min(20, quantity)),
          });
        }
      }
      return next;
    },
    []
  );

  const addItem = useCallback(
    (input: AddToBagInput, openDrawer = true) => {
      setItems((prev) => mergeItems(prev, [input]));
      if (openDrawer) setIsOpen(true);
    },
    [mergeItems]
  );

  const addMultiple = useCallback(
    (inputs: AddToBagInput[], openDrawer = true) => {
      if (inputs.length === 0) return;
      setItems((prev) => mergeItems(prev, inputs));
      if (openDrawer) setIsOpen(true);
    },
    [mergeItems]
  );

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.key === key
          ? { ...item, quantity: Math.min(20, quantity) }
          : item
      )
    );
  }, []);

  const clearBag = useCallback(() => {
    setItems([]);
  }, []);

  const openBag = useCallback(() => setIsOpen(true), []);
  const closeBag = useCallback(() => setIsOpen(false), []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const value = useMemo<InquiryBagContextValue>(
    () => ({
      items,
      isOpen,
      totalCount,
      addItem,
      addMultiple,
      removeItem,
      updateQuantity,
      clearBag,
      openBag,
      closeBag,
    }),
    [
      items,
      isOpen,
      totalCount,
      addItem,
      addMultiple,
      removeItem,
      updateQuantity,
      clearBag,
      openBag,
      closeBag,
    ]
  );

  return (
    <InquiryBagContext.Provider value={value}>
      {children}
    </InquiryBagContext.Provider>
  );
}

export function useInquiryBag(): InquiryBagContextValue {
  const ctx = useContext(InquiryBagContext);
  if (!ctx) {
    throw new Error("useInquiryBag must be used within an InquiryBagProvider");
  }
  return ctx;
}

