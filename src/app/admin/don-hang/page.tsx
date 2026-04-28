"use client";
import { useEffect, useState } from "react";

export default function AdminDonHang() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/orders")
      .then(r => r.json())
      .then(d => { setOrders(d.orders || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const statuses = ["ALL", "PENDING", "CONFIRMED", "SHIPPING", "DELIVERED", "CANCELLED"];
  
  const filtered = filter === "ALL" ? orders : orders.filter((o: any) => o.status === filter);

  const statusLabel: any = {
    ALL: "Tất cả", PENDING: "Chờ xác nhận", CONFIRMED: "Đã xác nhận",
    SHIPPING: "Đang giao", DELIVERED: "Đã giao", CANCELLED: "Đã hủy"
  };

  const statusColor: any = {
    PENDING: "bg-gray-100 text-gray-700", CONFIRMED: "bg-yellow-100 text-yellow-700",
    SHIPPING: "bg-blue-100 text-blue-700", DELIVERED: "bg-green-100 text-green-700",
    CANCELLED: "bg-red-100 text-red-700"
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl shadow-sm p-4">
        <div className="flex gap-2 flex-wrap">
          {statuses.map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${filter === s ? "bg-red-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
              {statusLabel[s]}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-gray-500">Đang tải...</div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <div className="text-4xl mb-3">📦</div>
            <div>Chưa có đơn hàng nào</div>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left px-4 py-3 text-gray-600">Mã đơn</th>
                <th className="text-left px-4 py-3 text-gray-600">Khách hàng</th>
                <th className="text-left px-4 py-3 text-gray-600">Tổng tiền</th>
                <th className="text-left px-4 py-3 text-gray-600">Thanh toán</th>
                <th className="text-left px-4 py-3 text-gray-600">Trạng thái</th>
                <th className="text-left px-4 py-3 text-gray-600">Ngày</th>
                <th className="text-left px-4 py-3 text-gray-600">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((o: any) => (
                <tr key={o.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-xs font-bold text-red-600">#{o.id.slice(-8).toUpperCase()}</td>
                  <td className="px-4 py-3">{o.user?.name || "—"}</td>
                  <td className="px-4 py-3 font-semibold">{o.total?.toLocaleString("vi-VN")}đ</td>
                  <td className="px-4 py-3 text-gray-500">{o.paymentMethod}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${statusColor[o.status]}`}>
                      {statusLabel[o.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-400 text-xs">{new Date(o.createdAt).toLocaleDateString("vi-VN")}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      {o.status === "PENDING" && (
                        <button onClick={() => updateStatus(o.id, "CONFIRMED")}
                          className="px-2 py-1 text-xs bg-yellow-50 text-yellow-600 rounded-lg hover:bg-yellow-100">
                          Xác nhận
                        </button>
                      )}
                      {o.status === "CONFIRMED" && (
                        <button onClick={() => updateStatus(o.id, "SHIPPING")}
                          className="px-2 py-1 text-xs bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100">
                          Giao hàng
                        </button>
                      )}
                      {o.status === "SHIPPING" && (
                        <button onClick={() => updateStatus(o.id, "DELIVERED")}
                          className="px-2 py-1 text-xs bg-green-50 text-green-600 rounded-lg hover:bg-green-100">
                          Đã giao
                        </button>
                      )}
                      {(o.status === "PENDING" || o.status === "CONFIRMED") && (
                        <button onClick={() => updateStatus(o.id, "CANCELLED")}
                          className="px-2 py-1 text-xs bg-red-50 text-red-600 rounded-lg hover:bg-red-100">
                          Hủy
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );

  async function updateStatus(id: string, status: string) {
    await fetch(`/api/admin/orders/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setOrders((prev: any) => prev.map((o: any) => o.id === id ? { ...o, status } : o));
  }
}
