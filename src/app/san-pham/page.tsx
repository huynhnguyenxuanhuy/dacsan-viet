"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";

interface Product {
  id: string;
  name: string;
  price: number;
  salePrice?: number;
  imageUrl?: string;
  region?: string;
  slug: string;
}

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("search") || "";
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!query) { setLoading(false); return; }
    setLoading(true);
    fetch(`/api/products?search=${encodeURIComponent(query)}`)
      .then(r => r.json())
      .then(d => { setProducts(d.products || d || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [query]);

  if (loading) return <div className="flex justify-center py-20"><div className="text-gray-500">Đang tìm kiếm...</div></div>;

  return (
    <div>
      <h1 className="text-xl font-bold text-gray-800 mb-6">
        {products.length > 0 ? `Tìm thấy ${products.length} kết quả cho "${query}"` : `Không tìm thấy kết quả cho "${query}"`}
      </h1>
      {products.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🔍</div>
          <p className="text-gray-500 mb-4">Không có sản phẩm nào phù hợp</p>
          <Link href="/" className="px-6 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition">Về trang chủ</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map((p) => (
            <Link key={p.id} href={`/san-pham/${p.slug}`} className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition">
              <div className="aspect-square bg-gray-100">
                {p.imageUrl ? <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-4xl">🍜</div>}
              </div>
              <div className="p-3">
                <div className="font-medium text-gray-800 text-sm line-clamp-2">{p.name}</div>
                <div className="mt-1">
                  {p.salePrice ? (
                    <div><span className="text-red-600 font-bold">{p.salePrice.toLocaleString("vi-VN")}đ</span><span className="text-gray-400 text-xs line-through ml-1">{p.price.toLocaleString("vi-VN")}đ</span></div>
                  ) : (
                    <span className="text-red-600 font-bold">{p.price.toLocaleString("vi-VN")}đ</span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SanPhamPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Suspense fallback={<div className="text-center py-20 text-gray-500">Đang tải...</div>}>
        <SearchResults />
      </Suspense>
    </div>
  );
}
