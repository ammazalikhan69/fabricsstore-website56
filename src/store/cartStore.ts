import { create } from 'zustand';

export interface CartItem {
  productId: string;
  variantId: string;
  title: string;
  colorName: string;
  colorHex: string;
  imageUrl: string;
  price: number;
  quantity: number;
}

export interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  getTotal: () => number;
  getCount: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  isOpen: false,
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  addItem: (item) => set((state) => {
    const existing = state.items.find(i => i.productId === item.productId && i.variantId === item.variantId);
    if (existing) {
      return {
        items: state.items.map(i => 
          i.productId === item.productId && i.variantId === item.variantId
            ? { ...i, quantity: i.quantity + 1 }
            : i
        ),
        isOpen: true
      };
    }
    return { items: [...state.items, { ...item, quantity: 1 }], isOpen: true };
  }),
  removeItem: (productId, variantId) => set((state) => ({
    items: state.items.filter(i => !(i.productId === productId && i.variantId === variantId))
  })),
  updateQuantity: (productId, variantId, quantity) => set((state) => {
    if (quantity <= 0) {
      return {
        items: state.items.filter(i => !(i.productId === productId && i.variantId === variantId))
      };
    }
    return {
      items: state.items.map(i => 
        i.productId === productId && i.variantId === variantId
          ? { ...i, quantity }
          : i
      )
    };
  }),
  getTotal: () => get().items.reduce((total, item) => total + (item.price * item.quantity), 0),
  getCount: () => get().items.reduce((count, item) => count + item.quantity, 0),
}));
