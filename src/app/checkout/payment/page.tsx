"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Clock,
  CheckCircle2,
  XCircle,
  Copy,
  Smartphone,
  Building2,
  AlertTriangle,
  ArrowLeft,
  Sparkles,
  Phone,
} from "lucide-react";
import { usePendingOrderStore } from "@/lib/stores/pending-order-store";

// ============================================
// THÔNG TIN NGÂN HÀNG NHẬN TIỀN — chỉnh ở đây
// ============================================
const BANK_CONFIG = {
  bankCode: "970436",                              // Vietcombank — mã VietQR
  bankName: "Vietcombank (VCB)",
  accountNumber: "0775486811",
  accountHolder: "HUYNH NGUYEN XUAN HUY",
  hotline: "0775486811",
};

function PaymentPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  const { pendingOrder, clearPendingOrder, getTimeLeft, isExpired } = usePendingOrderStore();
  const [timeLeft, setTimeLeft] = useState(0);
  const [paymentStatus, setPaymentStatus] = useState<"pending" | "checking" | "success" | "expired">("pending");
  const [copied, setCopied] = useState<string | null>(null);

  // QR động VietQR — auto fill số tiền + nội dung CK = mã đơn
  const transferContent = pendingOrder?.orderCode || "DSV000000";
  const qrUrl = pendingOrder
    ? `https://img.vietqr.io/image/${BANK_CONFIG.bankCode}-${BANK_CONFIG.accountNumber}-compact2.png?amount=${pendingOrder.total}&addInfo=${encodeURIComponent(transferContent)}&accountName=${encodeURIComponent(BANK_CONFIG.accountHolder)}`
    : "";

  useEffect(() => {
    if (!pendingOrder || pendingOrder.orderId !== orderId) {
      const t = setTimeout(() => router.push("/"), 3000);
      return () => clearTimeout(t);
    }

    const tick = () => {
      if (isExpired()) {
        setPaymentStatus("expired");
        return;
      }
      setTimeLeft(getTimeLeft());
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [pendingOrder, orderId, isExpired, getTimeLeft, router]);

  useEffect(() => {
    if (paymentStatus !== "pending" || !pendingOrder) return;
    const poll = setInterval(() => {
      // TODO: gọi API thật fetch(`/api/orders/${orderId}/status`)
    }, 5000);
    return () => clearInterval(poll);
  }, [paymentStatus, pendingOrder, orderId]);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const simulateSuccess = async () => {
    setPaymentStatus("checking");
    await new Promise((r) => setTimeout(r, 1500));
    setPaymentStatus("success");
    setTimeout(() => {
      clearPendingOrder();
      router.push("/tai-khoan/don-hang");
    }, 2500);
  };

  if (!pendingOrder || pendingOrder.orderId !== orderId) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center max-w-md">
          <AlertTriangle className="h-12 w-12 text-orange-500 mx-auto mb-3" />
          <h2 className="text-xl font-bold text-slate-900 mb-2">Không tìm thấy đơn hàng</h2>
          <p className="text-slate-500 text-sm">Đơn hàng có thể đã hết hạn hoặc đã được thanh toán. Đang chuyển về trang chủ...</p>
        </div>
      </div>
    );
  }

  // ===== SUCCESS =====
  if (paymentStatus === "success") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center p-4">
        <div className="bg-white p-10 rounded-2xl shadow-lg text-center max-w-md w-full animate-scale-in">
          <div className="h-20 w-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-4 shadow-lg">
            <CheckCircle2 className="h-12 w-12 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Thanh toán thành công!</h2>
          <p className="text-slate-500 mb-6">Cảm ơn bạn đã mua sắm tại Đặc Sản Việt</p>
          <div className="bg-slate-50 rounded-xl p-4 text-left space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Mã đơn:</span>
              <span className="font-mono font-semibold">{pendingOrder.orderCode}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Tổng tiền:</span>
              <span className="font-bold text-green-600">{formatVND(pendingOrder.total)}</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-4">Đang chuyển đến trang đơn hàng...</p>
        </div>
        <style>{`
          @keyframes scale-in { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
          .animate-scale-in { animation: scale-in 0.4s ease-out; }
        `}</style>
      </div>
    );
  }

  // ===== EXPIRED =====
  if (paymentStatus === "expired") {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-10 rounded-2xl shadow-sm text-center max-w-md w-full">
          <div className="h-16 w-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
            <XCircle className="h-10 w-10 text-red-600" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Đơn hàng đã hết hạn</h2>
          <p className="text-slate-500 mb-6 text-sm">
            Đơn hàng <strong>{pendingOrder.orderCode}</strong> đã quá thời gian thanh toán 15 phút và đã bị huỷ tự động.
          </p>
          <button
            onClick={() => {
              clearPendingOrder();
              router.push("/");
            }}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-lg w-full transition"
          >
            Quay về trang chủ
          </button>
        </div>
      </div>
    );
  }

  // ===== PENDING (hiện QR) =====
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isUrgent = timeLeft < 180;

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-slate-600 hover:text-red-600 transition mb-4 text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay về trang chủ (đơn hàng vẫn được giữ)
        </button>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {/* Top banner */}
          <div className="bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 text-white p-6 text-center">
            <Sparkles className="h-8 w-8 mx-auto mb-2" />
            <h1 className="text-2xl font-bold">Quét mã QR để thanh toán</h1>
            <p className="text-white/90 text-sm mt-1">Mã đơn: <span className="font-mono font-bold">{pendingOrder.orderCode}</span></p>
          </div>

          {/* Countdown */}
          <div className={`px-6 py-4 border-b ${isUrgent ? "bg-red-50 border-red-200" : "bg-amber-50 border-amber-200"}`}>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <Clock className={`h-5 w-5 ${isUrgent ? "text-red-600 animate-pulse" : "text-amber-600"}`} />
              <span className={`font-semibold ${isUrgent ? "text-red-700" : "text-amber-700"}`}>
                Thanh toán trong:
              </span>
              <span className={`font-mono font-bold text-2xl ${isUrgent ? "text-red-600" : "text-amber-600"}`}>
                {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 p-6">
            {/* QR Code */}
            <div className="text-center">
              <div className="inline-block p-4 bg-gradient-to-br from-red-50 to-orange-50 border-4 border-red-200 rounded-2xl shadow-lg">
                <img
                  src={qrUrl}
                  alt="VietQR thanh toán"
                  className="w-72 h-72 object-contain bg-white rounded-lg"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(`${BANK_CONFIG.bankName}|${BANK_CONFIG.accountNumber}|${pendingOrder.total}|${transferContent}`)}`;
                  }}
                />
              </div>
              <div className="mt-4 space-y-1">
                <p className="text-sm text-slate-500 flex items-center justify-center gap-1">
                  <Smartphone className="h-4 w-4" />
                  Mở app ngân hàng → Quét QR → Thanh toán
                </p>
                <p className="text-xs text-slate-400">QR đã có sẵn số tiền và nội dung — không cần nhập tay</p>
              </div>
            </div>

            {/* Bank info */}
            <div className="space-y-3">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <Building2 className="h-5 w-5 text-red-600" />
                Hoặc chuyển khoản thủ công
              </h3>

              <CopyField
                label="Ngân hàng"
                value={BANK_CONFIG.bankName}
                copyKey="bank"
                copied={copied}
                onCopy={copyToClipboard}
              />
              <CopyField
                label="Số tài khoản"
                value={BANK_CONFIG.accountNumber}
                copyKey="acc"
                copied={copied}
                onCopy={copyToClipboard}
                highlight
              />
              <CopyField
                label="Chủ tài khoản"
                value={BANK_CONFIG.accountHolder}
                copyKey="holder"
                copied={copied}
                onCopy={copyToClipboard}
              />
              <CopyField
                label="Số tiền"
                value={formatVND(pendingOrder.total)}
                copyKey="amount"
                copied={copied}
                onCopy={() => copyToClipboard(String(pendingOrder.total), "amount")}
                highlight
              />
              <CopyField
                label="Nội dung CK *"
                value={transferContent}
                copyKey="memo"
                copied={copied}
                onCopy={copyToClipboard}
                highlight
              />

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800 flex gap-2">
                <AlertTriangle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                <p>
                  <strong>Quan trọng:</strong> Nội dung chuyển khoản phải là <span className="font-mono font-bold">{transferContent}</span> để hệ thống tự xác nhận đơn của bạn.
                </p>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="border-t border-slate-100 p-6 bg-slate-50 space-y-3">
            <button
              onClick={simulateSuccess}
              disabled={paymentStatus === "checking"}
              className="w-full bg-gradient-to-r from-green-600 to-emerald-500 text-white font-bold py-3 rounded-lg hover:opacity-90 transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {paymentStatus === "checking" ? (
                <>
                  <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Đang xác nhận thanh toán...
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-5 w-5" />
                  Tôi đã thanh toán
                </>
              )}
            </button>
            <p className="text-xs text-center text-slate-500">
              Hệ thống sẽ tự động xác nhận khi nhận được tiền (thường mất 1-2 phút)
            </p>
          </div>
        </div>

        {/* Help */}
        <div className="mt-6 bg-white rounded-xl p-5 shadow-sm">
          <h3 className="font-semibold text-slate-900 mb-3 text-sm">Cần hỗ trợ?</h3>
          <div className="grid sm:grid-cols-2 gap-3 text-sm">
            <a href={`tel:${BANK_CONFIG.hotline}`} className="flex items-center gap-2 text-slate-600 hover:text-red-600 transition">
              <Phone className="h-4 w-4" />
              Hotline: {BANK_CONFIG.hotline}
            </a>
            <a href={`https://zalo.me/${BANK_CONFIG.hotline}`} target="_blank" className="flex items-center gap-2 text-slate-600 hover:text-red-600 transition">
              💬 Zalo: {BANK_CONFIG.hotline}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function CopyField({
  label, value, copyKey, copied, onCopy, highlight = false,
}: {
  label: string; value: string; copyKey: string; copied: string | null;
  onCopy: (text: string, key: string) => void; highlight?: boolean;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3 flex items-center justify-between gap-3">
      <div className="min-w-0 flex-1">
        <p className="text-xs text-slate-500 mb-0.5">{label}</p>
        <p className={`font-semibold truncate ${highlight ? "text-red-600 text-lg" : "text-slate-900"}`}>
          {value}
        </p>
      </div>
      <button
        onClick={() => onCopy(value, copyKey)}
        className="flex-shrink-0 h-9 w-9 rounded-lg bg-slate-100 hover:bg-red-100 hover:text-red-600 flex items-center justify-center transition"
      >
        {copied === copyKey ? (
          <CheckCircle2 className="h-4 w-4 text-green-600" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
      </button>
    </div>
  );
}

function formatVND(n: number) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(n);
}

export default function PaymentPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="h-8 w-8 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <PaymentPageContent />
    </Suspense>
  );
}
