"use client";
import { useAuth } from "@/components/AuthProvider";
import Header from "@/components/Header";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface AccountOrder {
  id: string;
  total: number;
  status: string;
  createdAt: string;
  items?: Array<{ id: string }>;
}

export default function DonHang() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<AccountOrder[]>([]);

  useEffect(() => {
    if (!loading && !user) router.push("/dang-nhap");
    if (user) {
      fetch("/api/orders").then(r => r.json()).then(d => setOrders(d.orders || []));
    }
  }, [user, loading, router]);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Đang tải...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-6">
          <Link href="/tai-khoan" className="text-gray-500 hover:text-red-600">← Tài khoản</Link>
          <span>/</span>
          <h1 className="text-2xl font-bold text-gray-800">📦 Đơn Hàng Của Tôi</h1>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">Chưa có đơn hàng nào</h3>
            <p className="text-gray-500 mb-6">Hãy khám phá và đặt mua đặc sản 3 miền!</p>
            <Link href="/" className="px-6 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition">
              Mua sắm ngay →
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-2xl shadow-sm p-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="font-bold text-gray-800">#{order.id.slice(-8).toUpperCase()}</span>
                    <span className="text-gray-400 text-sm ml-2">{new Date(order.createdAt).toLocaleDateString("vi-VN")}</span>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    order.status === "DELIVERED" ? "bg-green-100 text-green-700" :
                    order.status === "SHIPPING" ? "bg-blue-100 text-blue-700" :
                    order.status === "CONFIRMED" ? "bg-yellow-100 text-yellow-700" :
                    order.status === "CANCELLED" ? "bg-red-100 text-red-700" :
                    "bg-gray-100 text-gray-700"
                  }`}>
                    {order.status === "PENDING" ? "Chờ xác nhận" :
                     order.status === "CONFIRMED" ? "Đã xác nhận" :
                     order.status === "SHIPPING" ? "Đang giao" :
                     order.status === "DELIVERED" ? "Đã giao" : "Đã hủy"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{order.items?.length || 0} sản phẩm</span>
                  <span className="font-bold text-red-600">{order.total?.toLocaleString("vi-VN")}đ</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
