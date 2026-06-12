import { create } from 'zustand';

interface LocationState {
  latitude: number | null;
  longitude: number | null;
  accuracy: number | null;
  address: string | null;
  setLocation: (lat: number, lng: number, acc?: number, addr?: string) => void;
  clearLocation: () => void;
}

export const useLocationStore = create<LocationState>((set) => ({
  latitude: null,
  longitude: null,
  accuracy: null,
  address: null,
  setLocation: (lat, lng, acc = null, addr = null) => set({ latitude: lat, longitude: lng, accuracy: acc, address: addr }),
  clearLocation: () => set({ latitude: null, longitude: null, accuracy: null, address: null }),
}));

interface CartItem {
  productId: string;
  shopId: string;
  name: string;
  price: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  addItem: (item) =>
    set((state) => {
      const existing = state.items.find((i) => i.productId === item.productId);
      if (existing) {
         return { items: state.items.map((i) => i.productId === item.productId ? { ...i, quantity: i.quantity + 1 } : i) };
      }
      return { items: [...state.items, { ...item, quantity: 1 }] };
    }),
  removeItem: (productId) => set((state) => ({ items: state.items.filter((i) => i.productId !== productId) })),
  updateQuantity: (productId, quantity) => set((state) => ({ items: state.items.map((i) => i.productId === productId ? { ...i, quantity } : i) })),
  clearCart: () => set({ items: [] }),
}));
