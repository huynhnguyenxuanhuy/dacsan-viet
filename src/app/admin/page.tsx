"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

interface AdminStats {
  totalUsers: number;
  totalProducts: number;
  totalOrders: number;
  revenue: number;
  recentOrders: RecentOrder[];
  alerts: {
    lowStockProducts: number;
    stalePendingOrders: number;
    pendingPayments: number;
  };
}

interface RecentOrder {
  id: string;
  total: number;
  status: string;
  paymentMethod: string;
  createdAt: string;
  user?: { name: string | null } | null;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    revenue: 0,
    recentOrders: [],
    alerts: { lowStockProducts: 0, stalePendingOrders: 0, pendingPayments: 0 },
  });

  useEffect(() => {
    fetch("/api/admin/stats").then(r => r.json()).then(d => setStats(d));
  }, []);

  const kpis = [
    { label: "Tổng người dùng", value: stats.totalUsers, icon: "👥", color: "bg-blue-500", change: "+12%" },
    { label: "Tổng sản phẩm", value: stats.totalProducts, icon: "🏪", color: "bg-green-500", change: "+5%" },
    { label: "Tổng đơn hàng", value: stats.totalOrders, icon: "📦", color: "bg-yellow-500", change: "+18%" },
    { label: "Doanh thu", value: (stats.revenue || 0).toLocaleString("vi-VN") + "đ", icon: "💰", color: "bg-red-500", change: "+24%" },
  ];

  const recentOrders = stats.recentOrders;

  const alerts = [
    { icon: "⚠️", msg: `${stats.alerts.lowStockProducts} sản phẩm sắp hết stock`, color: "bg-yellow-50 border-yellow-200 text-yellow-800" },
    { icon: "🔔", msg: `${stats.alerts.stalePendingOrders} đơn hàng chưa xác nhận quá 1 giờ`, color: "bg-red-50 border-red-200 text-red-800" },
    { icon: "💰", msg: `${stats.alerts.pendingPayments} thanh toán VietQR chờ xác nhận`, color: "bg-blue-50 border-blue-200 text-blue-800" },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <div key={k.label} className="bg-white rounded-2xl shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 ${k.color} rounded-xl flex items-center justify-center text-xl`}>{k.icon}</div>
              <span className="text-green-600 text-xs font-bold">{k.change}</span>
            </div>
            <div className="text-2xl font-bold text-gray-800">{k.value}</div>
            <div className="text-sm text-gray-500 mt-0.5">{k.label}</div>
          </div>
        ))}
      </div>

      {/* Alerts */}
      <div className="space-y-2">
        {alerts.map((a, i) => (
          <div key={i} className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-sm ${a.color}`}>
            <span>{a.icon}</span>
            <span>{a.msg}</span>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Đơn hàng gần đây */}
        <div className="md:col-span-2 bg-white rounded-2xl shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">📦 Đơn hàng gần đây</h3>
            <Link href="/admin/don-hang" className="text-red-600 text-sm hover:underline">Xem tất cả →</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gray-500 border-b">
                  <th className="text-left pb-2">Mã đơn</th>
                  <th className="text-left pb-2">Khách hàng</th>
                  <th className="text-left pb-2">Tổng tiền</th>
                  <th className="text-left pb-2">Thanh toán</th>
                  <th className="text-left pb-2">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-gray-50">
                    <td className="py-2.5 font-mono text-xs font-bold text-red-600">#{o.id.slice(-8).toUpperCase()}</td>
                    <td className="py-2.5">{o.user?.name || "Khách hàng"}</td>
                    <td className="py-2.5 font-semibold">{o.total.toLocaleString("vi-VN")}đ</td>
                    <td className="py-2.5 text-gray-500">{o.paymentMethod}</td>
                    <td className="py-2.5">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                        o.status === "DELIVERED" ? "bg-green-100 text-green-700" :
                        o.status === "SHIPPING" ? "bg-blue-100 text-blue-700" :
                        o.status === "CONFIRMED" ? "bg-yellow-100 text-yellow-700" :
                        o.status === "CANCELLED" ? "bg-red-100 text-red-700" :
                        "bg-gray-100 text-gray-700"
                      }`}>
                        {o.status === "PENDING" ? "Chờ xác nhận" :
                         o.status === "CONFIRMED" ? "Đã xác nhận" :
                         o.status === "SHIPPING" ? "Đang giao" :
                         o.status === "DELIVERED" ? "Đã giao" : "Đã hủy"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick actions */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <h3 className="font-bold text-gray-800 mb-4">⚡ Thao tác nhanh</h3>
            <div className="space-y-2">
              {[
                { label: "Thêm sản phẩm mới", href: "/admin/san-pham/them", icon: "➕" },
                { label: "Xem đơn chờ xử lý", href: "/admin/don-hang", icon: "📦" },
                { label: "Tạo voucher mới", href: "/admin/khuyen-mai", icon: "🎫" },
                { label: "Xem báo cáo", href: "/admin/bao-cao", icon: "📈" },
              ].map((a) => (
                <Link key={a.href} href={a.href} className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 transition text-sm text-gray-700">
                  <span>{a.icon}</span>
                  {a.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-2xl p-5 text-white">
            <div className="text-2xl mb-2">📞</div>
            <div className="font-bold mb-1">HuyDeBug</div>
            <div className="text-red-200 text-sm mb-3">0775 486 811</div>
            <a href="https://www.facebook.com/emm.huy.526/" target="_blank" className="text-xs bg-white/20 px-3 py-1.5 rounded-lg hover:bg-white/30 transition">
              📘 Facebook
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
