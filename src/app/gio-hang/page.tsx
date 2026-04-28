"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Plus, Minus, Trash2, ArrowRight, ArrowLeft } from "lucide-react";
import { useCartStore } from "@/lib/stores/cart-store";

export default function CartPage() {
  const router = useRouter();
  const { items, updateQuantity, removeItem, getTotalPrice, clearCart } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-12 rounded-2xl shadow-sm text-center max-w-md w-full">
          <ShoppingBag className="h-16 w-16 text-slate-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-900 mb-2">Giỏ hàng trống</h2>
          <p className="text-slate-500 mb-6">Hãy khám phá đặc sản 3 miền nhé!</p>
          <Link
            href="/"
            className="inline-block bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            Mua sắm ngay
          </Link>
        </div>
      </div>
    );
  }

  const total = getTotalPrice();
  const shipping = total >= 300000 ? 0 : 30000;

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-slate-600 hover:text-red-600 transition mb-4 text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          Tiếp tục mua sắm
        </button>

        <h1 className="text-2xl font-bold text-slate-900 mb-6">
          Giỏ hàng <span className="text-slate-500 font-normal">({items.length} sản phẩm)</span>
        </h1>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Items list */}
          <div className="lg:col-span-2 space-y-3">
            {items.map((item) => (
              <div key={item.productId} className="bg-white rounded-xl p-4 shadow-sm flex gap-4">
                <Link
                  href={`/san-pham/${item.slug}`}
                  className="h-24 w-24 sm:h-28 sm:w-28 relative rounded-lg overflow-hidden bg-slate-100 flex-shrink-0"
                >
                  <Image src={item.image} alt={item.name} fill className="object-cover" unoptimized />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <Link href={`/san-pham/${item.slug}`} className="font-semibold text-slate-900 hover:text-red-600 transition line-clamp-2">
                      {item.name}
                    </Link>
                    <p className="text-red-600 font-bold mt-1">{formatVND(item.price)}</p>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="h-9 w-9 flex items-center justify-center hover:bg-slate-50 transition"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-10 text-center font-semibold text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        disabled={item.quantity >= item.stock}
                        className="h-9 w-9 flex items-center justify-center hover:bg-slate-50 transition disabled:opacity-30"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <p className="font-bold text-slate-900">{formatVND(item.price * item.quantity)}</p>
                      <button
                        onClick={() => removeItem(item.productId)}
                        className="h-9 w-9 rounded-lg hover:bg-red-50 hover:text-red-600 text-slate-400 flex items-center justify-center transition"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {items.length > 0 && (
              <button
                onClick={() => confirm("Xoá hết sản phẩm trong giỏ?") && clearCart()}
                className="text-sm text-slate-500 hover:text-red-600 transition mt-2"
              >
                Xoá tất cả sản phẩm
              </button>
            )}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-5 shadow-sm sticky top-4">
              <h3 className="font-bold text-slate-900 mb-4">Tóm tắt đơn hàng</h3>
              <div className="space-y-2 text-sm border-b border-slate-100 pb-4">
                <div className="flex justify-between text-slate-600">
                  <span>Tạm tính</span>
                  <span>{formatVND(total)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Phí vận chuyển</span>
                  <span>
                    {shipping === 0 ? <span className="text-green-600 font-semibold">MIỄN PHÍ</span> : formatVND(shipping)}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-orange-600 mt-1">
                    💡 Mua thêm {formatVND(300000 - total)} để được freeship!
                  </p>
                )}
              </div>
              <div className="flex justify-between font-bold text-lg pt-4 mb-5">
                <span>Tổng cộng</span>
                <span className="text-red-600">{formatVND(total + shipping)}</span>
              </div>
              <button
                onClick={() => router.push("/checkout")}
                className="w-full bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2 shadow-md"
              >
                Tiến hành thanh toán
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function formatVND(n: number) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(n);
}
