"use client";
import Header from "@/components/Header";
import { useState, useEffect } from "react";
import { useCartStore } from "@/lib/stores/cart-store";

interface SaleProduct {
  id: string;
  slug: string;
  name: string;
  price: number;
  salePrice?: number | null;
  images?: string[];
  stock: number;
}

export default function FlashSale() {
  const addItem = useCartStore((state) => state.addItem);
  const [adding, setAdding] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState({ h: 2, m: 45, s: 30 });
  const [products, setProducts] = useState<SaleProduct[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 0; m = 0; s = 0; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => setProducts((d.products || []).filter((p: SaleProduct) => p.salePrice)))
      .catch(() => setProducts([]));
  }, []);

  function handleAdd(p: SaleProduct) {
    const finalPrice = p.salePrice || p.price;
    setAdding(p.id);
    addItem({
      productId: p.id,
      slug: p.slug,
      name: p.name,
      image: p.images?.[0] || "",
      price: finalPrice,
      stock: p.stock,
    });
    setTimeout(() => setAdding(null), 1000);
  }

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-8 px-4 text-center">
        <h1 className="text-3xl font-bold mb-2">🔥 Flash Sale Hôm Nay</h1>
        <p className="text-orange-100 mb-4">Giảm đến 50% — Số lượng có hạn!</p>
        <div className="flex justify-center gap-4">
          {[
            { val: pad(timeLeft.h), label: "GIỜ" },
            { val: pad(timeLeft.m), label: "PHÚT" },
            { val: pad(timeLeft.s), label: "GIÂY" },
          ].map((t, i) => (
            <div key={i} className="bg-white/20 backdrop-blur rounded-xl px-5 py-3 min-w-[70px]">
              <div className="text-3xl font-bold tabular-nums">{t.val}</div>
              <div className="text-xs text-orange-100">{t.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map(p => {
            const finalPrice = p.salePrice || p.price;
            const sale = p.salePrice ? Math.round(((p.price - p.salePrice) / p.price) * 100) : 0;
            return (
            <div key={p.id} className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transition group">
              <div className="relative aspect-square overflow-hidden">
                <img src={p.images?.[0] || "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=300&q=80"} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">-{sale}%</span>
              </div>
              <div className="p-3">
                <h3 className="font-semibold text-sm text-gray-800 mb-1 line-clamp-2">{p.name}</h3>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-red-600 font-bold">{finalPrice.toLocaleString("vi-VN")}đ</span>
                  <span className="text-gray-400 text-xs line-through">{p.price.toLocaleString("vi-VN")}đ</span>
                </div>
                <button onClick={() => handleAdd(p)}
                  className={`w-full py-1.5 text-white text-sm rounded-lg transition ${adding === p.id ? "bg-green-500" : "bg-orange-500 hover:bg-orange-600"}`}>
                  {adding === p.id ? "✓ Đã thêm!" : "⚡ Mua ngay"}
                </button>
              </div>
            </div>
          )})}
        </div>
      </div>
    </div>
  );
}
