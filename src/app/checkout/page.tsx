"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShoppingBag, MapPin, CreditCard, Tag, AlertCircle, RotateCcw } from "lucide-react";
import { useCartStore } from "@/lib/stores/cart-store";
import { useCheckoutStore } from "@/lib/stores/checkout-store";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getTotalPrice, clearCart } = useCartStore();
  const { draft, hasDraft, updateDraft, clearDraft, isDraftFresh } = useCheckoutStore();

  const [restoreBannerDismissed, setRestoreBannerDismissed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const showRestoreBanner = hasDraft && isDraftFresh() && Boolean(draft.fullName) && !restoreBannerDismissed;

  const handleRestore = () => setRestoreBannerDismissed(true);
  const handleStartFresh = () => {
    clearDraft();
    setRestoreBannerDismissed(true);
  };

  const handleSubmit = async () => {
    if (!draft.fullName || !draft.phone || !draft.addressDetail) {
      alert("Vui lòng điền đầy đủ thông tin");
      return;
    }
    if (!draft.paymentMethod) {
      alert("Vui lòng chọn phương thức thanh toán");
      return;
    }
    setSubmitting(true);

    const subtotal = getTotalPrice();
    const shipping = subtotal >= 300000 ? 0 : 30000;
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          total: subtotal + shipping,
          paymentMethod: draft.paymentMethod,
          address: {
            fullName: draft.fullName,
            phone: draft.phone,
            province: draft.province,
            district: draft.district,
            ward: draft.ward,
            addressDetail: draft.addressDetail,
            note: draft.note,
          },
        }),
      });

      if (res.status === 401) {
        alert("Vui lòng đăng nhập trước khi đặt hàng");
        router.push("/dang-nhap");
        return;
      }

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Không thể tạo đơn hàng");
        return;
      }

      const order = data.order;
      const pendingOrder = {
        orderId: order.id,
        orderCode: `DSV${order.id.slice(-8).toUpperCase()}`,
        total: order.total,
        qrUrl: "https://img.vietqr.io/image/970422-0123456789-compact.png",
        paymentMethod: order.paymentMethod,
        expiresAt: Date.now() + 15 * 60 * 1000,
        createdAt: Date.now(),
      };

      const { usePendingOrderStore } = await import("@/lib/stores/pending-order-store");
      usePendingOrderStore.getState().setPendingOrder(pendingOrder);

      clearCart();
      clearDraft();
      router.push(`/checkout/payment?orderId=${pendingOrder.orderId}`);
    } catch {
      alert("Lỗi kết nối, vui lòng thử lại");
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="text-center bg-white p-12 rounded-2xl shadow-sm max-w-md w-full">
          <ShoppingBag className="h-16 w-16 text-slate-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-900 mb-2">Giỏ hàng trống</h2>
          <p className="text-slate-500 mb-6">Hãy thêm sản phẩm vào giỏ trước khi thanh toán nhé!</p>
          <button onClick={() => router.push("/")} className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-lg transition">Tiếp tục mua sắm</button>
        </div>
      </div>
    );
  }

  const subtotal = getTotalPrice();
  const shipping = subtotal >= 300000 ? 0 : 30000;

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Thanh toán</h1>

        {showRestoreBanner && (
          <div className="mb-6 bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3 animate-fade-in">
            <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
              <RotateCcw className="h-5 w-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-blue-900">Tìm thấy thông tin bạn đã điền dở</p>
              <p className="text-sm text-blue-700 mt-0.5">
                Bạn có muốn tiếp tục với <strong>{draft.fullName}</strong> — {draft.phone}?
              </p>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={handleRestore}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
                >
                  Tiếp tục với thông tin cũ
                </button>
                <button
                  onClick={handleStartFresh}
                  className="bg-white text-slate-600 text-sm font-medium px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 transition"
                >
                  Điền mới từ đầu
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <Section title="Thông tin nhận hàng" icon={<MapPin className="h-5 w-5" />}>
              <div className="grid grid-cols-2 gap-3">
                <Input label="Họ và tên *" value={draft.fullName} onChange={(v) => updateDraft({ fullName: v })} />
                <Input label="Số điện thoại *" value={draft.phone} onChange={(v) => updateDraft({ phone: v })} />
                <Input label="Email" value={draft.email} onChange={(v) => updateDraft({ email: v })} className="col-span-2" />
                <Input label="Tỉnh / Thành phố" value={draft.province} onChange={(v) => updateDraft({ province: v })} />
                <Input label="Quận / Huyện" value={draft.district} onChange={(v) => updateDraft({ district: v })} />
                <Input label="Phường / Xã" value={draft.ward} onChange={(v) => updateDraft({ ward: v })} className="col-span-2" />
                <Input label="Địa chỉ chi tiết *" value={draft.addressDetail} onChange={(v) => updateDraft({ addressDetail: v })} className="col-span-2" />
                <Input label="Ghi chú đơn hàng" value={draft.note} onChange={(v) => updateDraft({ note: v })} className="col-span-2" />
              </div>
              <p className="flex items-center gap-1.5 text-xs text-slate-500 mt-3">
                <AlertCircle className="h-3.5 w-3.5" />
                Thông tin bạn nhập sẽ được tự động lưu — không lo mất khi thoát app
              </p>
            </Section>

            <Section title="Mã giảm giá" icon={<Tag className="h-5 w-5" />}>
              <Input
                label=""
                placeholder="Nhập mã voucher"
                value={draft.voucherCode}
                onChange={(v) => updateDraft({ voucherCode: v })}
              />
            </Section>

            <Section title="Phương thức thanh toán" icon={<CreditCard className="h-5 w-5" />}>
              <div className="grid grid-cols-3 gap-3">
                {(["vietqr", "momo", "cod"] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => updateDraft({ paymentMethod: m })}
                    className={`p-4 rounded-lg border-2 font-medium text-sm transition ${
                      draft.paymentMethod === m
                        ? "border-red-500 bg-red-50 text-red-700"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    {m === "vietqr" ? "VietQR" : m === "momo" ? "MoMo" : "Tiền mặt (COD)"}
                  </button>
                ))}
              </div>
            </Section>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-5 shadow-sm sticky top-4">
              <h3 className="font-bold text-slate-900 mb-4">Đơn hàng ({items.length} sản phẩm)</h3>
              <div className="space-y-3 max-h-64 overflow-auto">
                {items.map((i) => (
                  <div key={i.productId} className="flex gap-3 text-sm">
                    <div className="h-12 w-12 rounded-lg bg-slate-100 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-slate-900 truncate">{i.name}</p>
                      <p className="text-slate-500 text-xs">SL: {i.quantity}</p>
                    </div>
                    <p className="font-semibold text-slate-900">{formatVND(i.price * i.quantity)}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-slate-100 mt-4 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Tạm tính</span>
                  <span>{formatVND(subtotal)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Phí vận chuyển</span>
                  <span>{shipping === 0 ? "Miễn phí" : formatVND(shipping)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg text-slate-900 pt-2 border-t border-slate-100">
                  <span>Tổng cộng</span>
                  <span className="text-red-600">{formatVND(subtotal + shipping)}</span>
                </div>
              </div>
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="w-full mt-5 bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold py-3 rounded-lg hover:opacity-90 transition disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Đang tạo đơn...
                  </>
                ) : (
                  "Đặt hàng ngay"
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fade-in { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
      `}</style>
    </div>
  );
}

function Section({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm">
      <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
        <span className="text-red-600">{icon}</span> {title}
      </h3>
      {children}
    </div>
  );
}

function Input({
  label, value, onChange, placeholder, className = "",
}: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; className?: string;
}) {
  return (
    <div className={className}>
      {label && <label className="text-sm font-medium text-slate-700 block mb-1.5">{label}</label>}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2.5 border border-slate-200 rounded-lg outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition text-sm"
      />
    </div>
  );
}

function formatVND(n: number) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(n);
}
