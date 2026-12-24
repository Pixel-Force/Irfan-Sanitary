import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { buildWhatsAppUrl, type ArtVariant } from '../data/showroom';

export interface InquiryItem {
  id: string;
  name: string;
  category: string;
  image?: string;
  artVariant: ArtVariant;
  quantity: number;
}

interface InquiryContextValue {
  items: InquiryItem[];
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addItem: (item: Omit<InquiryItem, 'quantity'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearItems: () => void;
  hasItem: (id: string) => boolean;
  totalCount: number;
  buildListWhatsAppUrl: (note?: string) => string;
  lastAddedName: string | null;
}

const STORAGE_KEY = 'irfan_sanitary_inquiry_list_v1';

const InquiryContext = createContext<InquiryContextValue | null>(null);

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<InquiryItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [isOpen, setIsOpen] = useState(false);
  const [lastAddedName, setLastAddedName] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, [items]);

  useEffect(() => {
    if (!lastAddedName) return;
    const timer = window.setTimeout(() => setLastAddedName(null), 2400);
    return () => window.clearTimeout(timer);
  }, [lastAddedName]);

  const addItem = useCallback((incoming: Omit<InquiryItem, 'quantity'>) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === incoming.id);
      if (existing) {
        return prev.map((i) =>
          i.id === incoming.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [...prev, { ...incoming, quantity: 1 }];
    });
    setLastAddedName(incoming.name);
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0),
    );
  }, []);

  const clearItems = useCallback(() => {
    setItems([]);
  }, []);

  const hasItem = useCallback(
    (id: string) => items.some((i) => i.id === id),
    [items],
  );

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const buildListWhatsAppUrl = useCallback(
    (note?: string) => {
      if (items.length === 0) {
        return buildWhatsAppUrl(
          'Hello IRFAN Sanitary, I am interested in your products. Please share product details and wholesale pricing.',
        );
      }
      const lines = [
        'Hello IRFAN Sanitary, I would like details and wholesale pricing for the following inquiry list:',
        '',
        ...items.map(
          (item, idx) =>
            `${idx + 1}. ${item.name} (${item.category}) — Qty: ${item.quantity}`,
        ),
      ];
      if (note && note.trim()) {
        lines.push('', `Project Note: ${note.trim()}`);
      }
      lines.push('', 'Please share available designs, sizes, and pricing.');
      return buildWhatsAppUrl(lines.join('\n'));
    },
    [items],
  );

  const value = useMemo(
    () => ({
      items,
      isOpen,
      setIsOpen,
      addItem,
      removeItem,
      updateQuantity,
      clearItems,
      hasItem,
      totalCount,
      buildListWhatsAppUrl,
      lastAddedName,
    }),
    [
      items,
      isOpen,
      addItem,
      removeItem,
      updateQuantity,
      clearItems,
      hasItem,
      totalCount,
      buildListWhatsAppUrl,
      lastAddedName,
    ],
  );

  return (
    <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>
  );
}

export function useInquiry(): InquiryContextValue {
  const ctx = useContext(InquiryContext);
  if (!ctx) {
    throw new Error('useInquiry must be used within InquiryProvider');
  }
  return ctx;
}
