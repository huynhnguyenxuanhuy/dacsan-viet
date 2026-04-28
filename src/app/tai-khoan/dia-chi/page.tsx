"use client";
import { useAuth } from "@/components/AuthProvider";
import Header from "@/components/Header";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function DiaChi() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ fullName: "", phone: "", province: "", district: "", ward: "", street: "" });

  useEffect(() => {
    if (!loading && !user) router.push("/dang-nhap");
  }, [user, loading]);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Đang tải...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-6">
          <Link href="/tai-khoan" className="text-gray-500 hover:text-red-600">← Tài khoản</Link>
          <span>/</span>
          <h1 className="text-2xl font-bold text-gray-800">📍 Địa Chỉ Giao Hàng</h1>
        </div>

        {!showForm ? (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <div className="text-6xl mb-4">📍</div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">Chưa có địa chỉ nào</h3>
            <p className="text-gray-500 mb-6">Thêm địa chỉ để giao hàng nhanh hơn!</p>
            <button
              onClick={() => setShowForm(true)}
              className="px-6 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition"
            >
              + Thêm địa chỉ mới
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="font-bold text-gray-800 mb-4">Thêm địa chỉ mới</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Họ tên</label>
                <input type="text" placeholder="Nguyễn Văn A" value={form.fullName} onChange={e => setForm({...form, fullName: e.target.value})} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-red-400" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Số điện thoại</label>
                <input type="text" placeholder="0775486811" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-red-400" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tỉnh/Thành phố</label>
                <input type="text" placeholder="Đà Nẵng" value={form.province} onChange={e => setForm({...form, province: e.target.value})} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-red-400" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Quận/Huyện</label>
                <input type="text" placeholder="Hải Châu" value={form.district} onChange={e => setForm({...form, district: e.target.value})} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-red-400" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phường/Xã</label>
                <input type="text" placeholder="Hải Châu 1" value={form.ward} onChange={e => setForm({...form, ward: e.target.value})} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-red-400" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Địa chỉ cụ thể</label>
                <input type="text" placeholder="123 Nguyễn Văn Linh" value={form.street} onChange={e => setForm({...form, street: e.target.value})} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-red-400" />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button className="flex-1 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition">Lưu địa chỉ</button>
              <button onClick={() => setShowForm(false)} className="px-6 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition text-sm">Hủy</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
