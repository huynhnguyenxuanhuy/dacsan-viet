"use client";
import { useEffect, useState } from "react";

export default function AdminKhachHang() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("/api/admin/users").then(r => r.json()).then(d => setUsers(d.users || []));
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      {users.length === 0 ? (
        <div className="p-12 text-center text-gray-500">
          <div className="text-4xl mb-3">👥</div>
          <div>Chưa có khách hàng nào</div>
        </div>
      ) : (
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left px-4 py-3 text-gray-600">Khách hàng</th>
              <th className="text-left px-4 py-3 text-gray-600">Email</th>
              <th className="text-left px-4 py-3 text-gray-600">Đơn hàng</th>
              <th className="text-left px-4 py-3 text-gray-600">Role</th>
              <th className="text-left px-4 py-3 text-gray-600">Ngày tạo</th>
              <th className="text-left px-4 py-3 text-gray-600">Hành động</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {users.map((u: any) => (
              <tr key={u.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center font-bold text-red-600 text-sm">
                      {u.name?.charAt(0)}
                    </div>
                    <span className="font-medium">{u.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-500">{u.email}</td>
                <td className="px-4 py-3 font-bold">{u._count?.orders || 0}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    u.role === "SUPER_ADMIN" ? "bg-red-100 text-red-700" :
                    u.role === "ADMIN" ? "bg-orange-100 text-orange-700" :
                    "bg-gray-100 text-gray-600"
                  }`}>{u.role}</span>
                </td>
                <td className="px-4 py-3 text-gray-400 text-xs">{new Date(u.createdAt).toLocaleDateString("vi-VN")}</td>
                <td className="px-4 py-3">
                  <button className="px-2 py-1 text-xs bg-red-50 text-red-600 rounded-lg hover:bg-red-100">Ban</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
