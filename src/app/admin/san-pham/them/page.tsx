"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ThemSanPham() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    name: "", slug: "", description: "", price: "",
    salePrice: "", stock: "100", region: "BAC",
    imageUrl: "", isActive: true,
  });

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    if (name === "name") {
      const slug = value.toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      setForm(f => ({ ...f, name: value, slug }));
    } else {
      setForm(f => ({ ...f, [name]: type === "checkbox" ? checked : value }));
    }
  };

  const handleUpload = async (e: any) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (data.url) setForm(f => ({ ...f, imageUrl: data.url }));
      else alert("Upload thất bại: " + data.error);
    } catch {
      alert("Lỗi upload ảnh");
    }
    setUploading(false);
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          price: parseInt(form.price),
          salePrice: form.salePrice ? parseInt(form.salePrice) : null,
          stock: parseInt(form.stock),
          images: form.imageUrl ? [form.imageUrl] : [],
        }),
      });
      if (res.ok) {
        alert("✅ Thêm sản phẩm thành công!");
        router.push("/admin/san-pham");
      } else {
        const err = await res.json();
        alert("❌ Lỗi: " + (err.error || "Không thể thêm"));
      }
    } catch {
      alert("❌ Lỗi kết nối");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-2xl">
      <h2 className="text-lg font-bold text-gray-800 mb-6">➕ Thêm sản phẩm mới</h2>
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-6 space-y-4">

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Tên sản phẩm *</label>
          <input name="name" value={form.name} onChange={handleChange} required
            className="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:border-red-400"
            placeholder="VD: Bún chả Hà Nội" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Slug (tự động)</label>
          <input name="slug" value={form.slug} onChange={handleChange} required
            className="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:border-red-400 bg-gray-50" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Mô tả</label>
          <textarea name="description" value={form.description} onChange={handleChange} rows={3}
            className="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:border-red-400"
            placeholder="Mô tả sản phẩm..." />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Giá gốc (đ) *</label>
            <input name="price" value={form.price} onChange={handleChange} required type="number"
              className="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:border-red-400"
              placeholder="85000" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Giá khuyến mãi (đ)</label>
            <input name="salePrice" value={form.salePrice} onChange={handleChange} type="number"
              className="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:border-red-400"
              placeholder="70000" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Số lượng kho</label>
            <input name="stock" value={form.stock} onChange={handleChange} type="number"
              className="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:border-red-400" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Vùng miền</label>
            <select name="region" value={form.region} onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:border-red-400">
              <option value="BAC">Miền Bắc</option>
              <option value="TRUNG">Miền Trung</option>
              <option value="NAM">Miền Nam</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Hình ảnh sản phẩm</label>
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center hover:border-red-400 transition">
            <input type="file" accept="image/*" onChange={handleUpload} className="hidden" id="img-upload" />
            <label htmlFor="img-upload" className="cursor-pointer">
              {uploading ? (
                <div className="text-gray-500 text-sm">⏳ Đang upload...</div>
              ) : form.imageUrl ? (
                <div>
                  <img src={form.imageUrl} className="w-32 h-32 object-cover rounded-xl mx-auto mb-2" />
                  <div className="text-xs text-red-600">Bấm để đổi ảnh</div>
                </div>
              ) : (
                <div>
                  <div className="text-3xl mb-2">📸</div>
                  <div className="text-sm text-gray-500">Bấm để chọn ảnh</div>
                  <div className="text-xs text-gray-400 mt-1">JPG, PNG, WebP</div>
                </div>
              )}
            </label>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input type="checkbox" name="isActive" id="isActive" checked={form.isActive} onChange={handleChange} className="w-4 h-4" />
          <label htmlFor="isActive" className="text-sm text-gray-700">Hiển thị sản phẩm</label>
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={loading || uploading}
            className="flex-1 py-2.5 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition disabled:opacity-50">
            {loading ? "Đang thêm..." : "✅ Thêm sản phẩm"}
          </button>
          <button type="button" onClick={() => router.back()}
            className="px-6 py-2.5 border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition">
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
}
