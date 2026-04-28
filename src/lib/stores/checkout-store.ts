import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface CheckoutDraft {
  // Thông tin nhận hàng
  fullName: string;
  phone: string;
  email: string;
  province: string;
  district: string;
  ward: string;
  addressDetail: string;
  note: string;
  // Voucher + payment
  voucherCode: string;
  paymentMethod: "vietqr" | "momo" | "cod" | "";
  // Metadata
  lastUpdatedAt: number;
}

const EMPTY_DRAFT: CheckoutDraft = {
  fullName: "",
  phone: "",
  email: "",
  province: "",
  district: "",
  ward: "",
  addressDetail: "",
  note: "",
  voucherCode: "",
  paymentMethod: "",
  lastUpdatedAt: 0,
};

interface CheckoutState {
  draft: CheckoutDraft;
  hasDraft: boolean;
  updateDraft: (patch: Partial<CheckoutDraft>) => void;
  clearDraft: () => void;
  // Helper: kiểm tra draft còn "tươi" không (vd dưới 7 ngày)
  isDraftFresh: () => boolean;
}

export const useCheckoutStore = create<CheckoutState>()(
  persist(
    (set, get) => ({
      draft: EMPTY_DRAFT,
      hasDraft: false,

      updateDraft: (patch) => {
        set({
          draft: { ...get().draft, ...patch, lastUpdatedAt: Date.now() },
          hasDraft: true,
        });
      },

      clearDraft: () => set({ draft: EMPTY_DRAFT, hasDraft: false }),

      isDraftFresh: () => {
        const last = get().draft.lastUpdatedAt;
        if (!last) return false;
        const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;
        return Date.now() - last < SEVEN_DAYS;
      },
    }),
    {
      name: "dacsan-checkout-draft-v1",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
