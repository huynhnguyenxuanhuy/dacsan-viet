"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminSanPham() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/admin/products").then(r => r.json()).then(d => setProducts(d.products || []));
  }, []);

  const filtered = products.filter((p: any) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="🔍 Tìm sản phẩm..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:border-red-400 w-64"
          />
        </div>
        <Link href="/admin/san-pham/them" className="px-4 py-2 bg-red-600 text-white text-sm font-bold rounded-xl hover:bg-red-700 transition">
          + Thêm sản phẩm
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <div className="text-4xl mb-3">🏪</div>
            <div>Chưa có sản phẩm nào</div>
            <Link href="/admin/san-pham/them" className="mt-3 inline-block px-4 py-2 bg-red-600 text-white text-sm rounded-xl">+ Thêm ngay</Link>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left px-4 py-3 text-gray-600">Sản phẩm</th>
                <th className="text-left px-4 py-3 text-gray-600">Giá</th>
                <th className="text-left px-4 py-3 text-gray-600">Kho</th>
                <th className="text-left px-4 py-3 text-gray-600">Vùng</th>
                <th className="text-left px-4 py-3 text-gray-600">Trạng thái</th>
                <th className="text-left px-4 py-3 text-gray-600">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((p: any) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg overflow-hidden">
                        {p.images?.[0] ? <img src={p.images[0]} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center">🍱</div>}
                      </div>
                      <div>
                        <div className="font-medium text-gray-800">{p.name}</div>
                        <div className="text-xs text-gray-400">{p.slug}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-semibold text-red-600">{p.price?.toLocaleString("vi-VN")}đ</td>
                  <td className="px-4 py-3">
                    <span className={`font-bold ${p.stock < 10 ? "text-red-600" : "text-gray-800"}`}>{p.stock}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{p.region}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${p.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {p.isActive ? "Hiển thị" : "Ẩn"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button className="px-2 py-1 text-xs bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100">Sửa</button>
                      <button className="px-2 py-1 text-xs bg-red-50 text-red-600 rounded-lg hover:bg-red-100">Xóa</button>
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
}
