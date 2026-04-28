import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface PendingOrder {
  orderId: string;          // UUID đơn đã tạo trong DB
  orderCode: string;        // VD: "DSV2026042800001"
  total: number;
  qrUrl: string;            // URL ảnh QR từ VietQR
  paymentMethod: string;
  expiresAt: number;        // timestamp millisecond — đơn hủy sau 15 phút
  createdAt: number;
}

interface PendingOrderState {
  pendingOrder: PendingOrder | null;
  setPendingOrder: (order: PendingOrder) => void;
  clearPendingOrder: () => void;
  isExpired: () => boolean;
  getTimeLeft: () => number; // giây còn lại
}

export const usePendingOrderStore = create<PendingOrderState>()(
  persist(
    (set, get) => ({
      pendingOrder: null,

      setPendingOrder: (order) => set({ pendingOrder: order }),

      clearPendingOrder: () => set({ pendingOrder: null }),

      isExpired: () => {
        const o = get().pendingOrder;
        if (!o) return false;
        return Date.now() > o.expiresAt;
      },

      getTimeLeft: () => {
        const o = get().pendingOrder;
        if (!o) return 0;
        return Math.max(0, Math.floor((o.expiresAt - Date.now()) / 1000));
      },
    }),
    {
      name: "dacsan-pending-order-v1",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
