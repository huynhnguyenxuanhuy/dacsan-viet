"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Clock, X, CreditCard } from "lucide-react";
import { usePendingOrderStore } from "@/lib/stores/pending-order-store";

export function PendingOrderBanner() {
  const router = useRouter();
  const { pendingOrder, clearPendingOrder, getTimeLeft, isExpired } = usePendingOrderStore();
  const [timeLeft, setTimeLeft] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!pendingOrder) return;

    const tick = () => {
      if (isExpired()) {
        clearPendingOrder();
        return;
      }
      setTimeLeft(getTimeLeft());
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [pendingOrder, clearPendingOrder, getTimeLeft, isExpired]);

  if (!pendingOrder || dismissed || timeLeft <= 0) return null;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm animate-slide-up">
      <div className="bg-gradient-to-r from-red-600 to-orange-500 text-white rounded-xl shadow-2xl p-4 border border-red-400">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center flex-shrink-0">
            <CreditCard className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm">Đơn hàng chờ thanh toán</p>
            <p className="text-xs text-white/80 mt-0.5">Mã: {pendingOrder.orderCode}</p>
            <div className="flex items-center gap-1 mt-1.5 text-xs bg-white/15 rounded-full px-2 py-1 w-fit">
              <Clock className="h-3 w-3" />
              <span className="font-mono font-bold">
                {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
              </span>
              <span>còn lại</span>
            </div>
            <button
              onClick={() => router.push(`/checkout/payment?orderId=${pendingOrder.orderId}`)}
              className="mt-2.5 w-full bg-white text-red-600 font-semibold text-sm py-2 rounded-lg hover:bg-white/90 transition"
            >
              Tiếp tục thanh toán →
            </button>
          </div>
          <button
            onClick={() => setDismissed(true)}
            className="text-white/70 hover:text-white transition"
            aria-label="Ẩn"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes slide-up {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up { animation: slide-up 0.3s ease-out; }
      `}</style>
    </div>
  );
}
