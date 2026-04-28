import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface CartItem {
  productId: string;       // ✅ UUID thật từ DB
  slug: string;
  name: string;
  image: string;
  price: number;           // giá lúc thêm vào (display only)
  quantity: number;
  stock: number;           // để check tồn kho khi tăng quantity
}

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, qty: number) => void;
  clearCart: () => void;
  migrateLegacyCart: () => void;
  // selectors
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item, qty = 1) => {
        const items = get().items;
        const existing = items.find((i) => i.productId === item.productId);

        if (existing) {
          // Đã có → tăng quantity (không vượt stock)
          const newQty = Math.min(existing.quantity + qty, item.stock);
          set({
            items: items.map((i) =>
              i.productId === item.productId ? { ...i, quantity: newQty } : i
            ),
          });
        } else {
          set({ items: [...items, { ...item, quantity: qty }] });
        }
      },

      removeItem: (productId) =>
        set({ items: get().items.filter((i) => i.productId !== productId) }),

      updateQuantity: (productId, qty) => {
        if (qty <= 0) {
          get().removeItem(productId);
          return;
        }
        set({
          items: get().items.map((i) =>
            i.productId === productId
              ? { ...i, quantity: Math.min(qty, i.stock) }
              : i
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      migrateLegacyCart: () => {
        if (typeof window === "undefined") return;

        const raw = window.localStorage.getItem("cart");
        if (!raw) return;

        try {
          const legacyItems = JSON.parse(raw) as Array<{
            id?: string;
            name?: string;
            img?: string;
            price?: number;
            quantity?: number;
          }>;

          if (!Array.isArray(legacyItems)) return;

          const converted = legacyItems
            .filter((item) => item.id && item.name && typeof item.price === "number")
            .map((item) => ({
              productId: item.id as string,
              slug: item.id as string,
              name: item.name as string,
              image: item.img || "",
              price: item.price as number,
              quantity: Math.max(1, item.quantity || 1),
              stock: 99,
            }));

          if (converted.length === 0) return;

          set({
            items: [
              ...get().items,
              ...converted.filter(
                (legacyItem) => !get().items.some((item) => item.productId === legacyItem.productId)
              ),
            ],
          });
          window.localStorage.removeItem("cart");
        } catch {
          window.localStorage.removeItem("cart");
        }
      },

      getTotalItems: () =>
        get().items.reduce((sum, i) => sum + i.quantity, 0),

      getTotalPrice: () =>
        get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    }),
    {
      name: "dacsan-cart-v1",                            // key trong localStorage
      storage: createJSONStorage(() => localStorage),
      version: 1,
    }
  )
);
