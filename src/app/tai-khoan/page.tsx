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
}

export default function TaiKhoan() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<AccountOrder[]>([]);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/dang-nhap");
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (!user) return;
    fetch("/api/orders")
      .then((r) => r.json())
      .then((d) => setOrders(d.orders || []))
      .catch(() => setOrders([]));
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500">Đang tải...</div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">👤 Tài Khoản</h1>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Sidebar */}
          <div className="space-y-2">
            {[
              { label: "Thông tin cá nhân", href: "/tai-khoan", icon: "👤" },
              { label: "Đơn hàng của tôi", href: "/tai-khoan/don-hang", icon: "📦" },
              { label: "Địa chỉ giao hàng", href: "/tai-khoan/dia-chi", icon: "📍" },
              { label: "Voucher của tôi", href: "/voucher", icon: "🎫" },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="flex items-center gap-3 px-4 py-3 bg-white rounded-xl shadow-sm hover:shadow-md transition text-sm font-medium text-gray-700 hover:text-red-600">
                <span>{item.icon}</span>
                {item.label}
              </Link>
            ))}
            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-4 py-3 bg-white rounded-xl shadow-sm hover:shadow-md transition text-sm font-medium text-red-600 hover:bg-red-50"
            >
              <span>🚪</span>
              Đăng xuất
            </button>
          </div>

          {/* Main content */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-3xl">
                  👤
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
                  <p className="text-gray-500 text-sm">{user.email}</p>
                  <span className={`inline-block mt-1 text-xs px-2 py-0.5 rounded-full font-medium ${
                    user.role === "SUPER_ADMIN" ? "bg-red-100 text-red-700" :
                    user.role === "ADMIN" ? "bg-orange-100 text-orange-700" :
                    "bg-green-100 text-green-700"
                  }`}>
                    {user.role === "SUPER_ADMIN" ? "Super Admin" : user.role === "ADMIN" ? "Admin" : "Khách hàng"}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { label: "Đơn hàng", value: String(orders.length), icon: "📦" },
                  { label: "Đã mua", value: `${orders.reduce((sum, order) => sum + order.total, 0).toLocaleString("vi-VN")}đ`, icon: "💰" },
                  { label: "Voucher", value: "0", icon: "🎫" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-gray-50 rounded-xl p-4 text-center">
                    <div className="text-2xl mb-1">{stat.icon}</div>
                    <div className="font-bold text-gray-800">{stat.value}</div>
                    <div className="text-xs text-gray-500">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4">
                <h3 className="font-semibold text-gray-700 mb-3">Thông tin tài khoản</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between py-2 border-b border-gray-50">
                    <span className="text-gray-500">Họ tên</span>
                    <span className="font-medium">{user.name}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-50">
                    <span className="text-gray-500">Email</span>
                    <span className="font-medium">{user.email}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-500">Vai trò</span>
                    <span className="font-medium">{user.role}</span>
                  </div>
                </div>
              </div>

              {(user.role === "ADMIN" || user.role === "SUPER_ADMIN") && (
                <div className="mt-4 pt-4 border-t">
                  <Link href="/admin" className="flex items-center justify-center gap-2 w-full py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition">
                    ⚙️ Vào Admin Panel
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
