"use client";
import Header from "@/components/Header";
import { useState, useEffect } from "react";
import { useCartStore } from "@/lib/stores/cart-store";

interface RegionProduct {
  id: string;
  slug?: string;
  name: string;
  price: number;
  salePrice?: number | null;
  imageUrl?: string | null;
  images?: string[];
  stock?: number;
}

export default function DacSanTrung() {
  const addItem = useCartStore((state) => state.addItem);
  const [adding, setAdding] = useState<string | null>(null);
  const [products, setProducts] = useState<RegionProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products?region=TRUNG")
      .then(r => r.json())
      .then(d => { setProducts(d.products || []); setLoading(false); });
  }, []);

  function handleAdd(p: RegionProduct) {
    setAdding(p.id);
    addItem({
      productId: p.id,
      slug: p.slug || p.id,
      name: p.name,
      image: p.imageUrl || p.images?.[0] || "",
      price: p.salePrice || p.price,
      stock: p.stock || 99,
    });
    setTimeout(() => setAdding(null), 1000);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="relative h-48 md:h-64 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80" alt="Miền Trung" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/80 to-transparent flex items-center px-8">
          <div className="text-white">
            <div className="text-4xl mb-2">🌊</div>
            <h1 className="text-3xl font-bold">Đặc Sản Miền Trung</h1>
            <p className="text-red-200 mt-1">Mè xửng, bánh đậu xanh...</p>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-8">
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1,2,3,4].map(i => <div key={i} className="bg-white rounded-2xl h-64 animate-pulse"></div>)}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {products.map((p) => (
              <div key={p.id} className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transition group">
                <div className="aspect-square overflow-hidden">
                  <img src={p.imageUrl || p.images?.[0] || "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300"} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-3">
                  <h3 className="font-semibold text-sm text-gray-800 mb-1">{p.name}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-red-600 font-bold">{(p.salePrice || p.price).toLocaleString("vi-VN")}đ</span>
                    {p.salePrice && <span className="text-gray-400 text-xs line-through">{p.price.toLocaleString("vi-VN")}đ</span>}
                  </div>
                  <button onClick={() => handleAdd(p)}
                    className={`w-full py-1.5 text-white text-sm rounded-lg transition ${adding === p.id ? "bg-green-500" : "bg-red-600 hover:bg-red-700"}`}>
                    {adding === p.id ? "✓ Đã thêm!" : "🛒 Thêm giỏ"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
