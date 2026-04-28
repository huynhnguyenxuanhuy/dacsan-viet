"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Star, ShoppingCart, Heart, Truck, Shield, RotateCcw,
  ChevronRight, Minus, Plus, MapPin, Award, Clock, Check,
} from "lucide-react";
import { useCartStore } from "@/lib/stores/cart-store";

interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  salePrice: number | null;
  images: string[];
  region: string;
  stock: number;
  sold: number;
  rating: number;
  category: { name: string; slug: string };
}

const REGION_LABEL: Record<string, string> = { BAC: "Bắc", TRUNG: "Trung", NAM: "Nam" };

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const { addItem } = useCartStore();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/products/${slug}`);
        if (!res.ok) {
          setNotFound(true);
          return;
        }
        const data = await res.json();
        setProduct(data.product);
      } catch (err) {
        console.error(err);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [slug]);

  const handleAddToCart = () => {
    if (!product) return;
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.salePrice || product.price,
      stock: product.stock,
    }, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    if (!product) return;
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.salePrice || product.price,
      stock: product.stock,
    }, quantity);
    router.push("/gio-hang");
  };

  if (loading) return <InlineSkeleton />;

  if (notFound || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="bg-white p-10 rounded-2xl shadow-sm text-center max-w-md">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Không tìm thấy sản phẩm</h2>
          <p className="text-slate-500 mb-6">Sản phẩm này có thể đã bị gỡ.</p>
          <Link href="/" className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-lg inline-block transition">
            Về trang chủ
          </Link>
        </div>
      </div>
    );
  }

  const discount = product.salePrice
    ? Math.round(((product.price - product.salePrice) / product.price) * 100)
    : 0;
  const finalPrice = product.salePrice || product.price;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <nav className="flex items-center gap-2 text-sm mb-6 text-slate-600 flex-wrap">
          <Link href="/" className="hover:text-red-600 transition">Trang chủ</Link>
          <ChevronRight className="h-4 w-4 text-slate-400" />
          <Link href={`/dac-san/${product.region.toLowerCase()}`} className="hover:text-red-600 transition">
            Đặc sản {REGION_LABEL[product.region]}
          </Link>
          <ChevronRight className="h-4 w-4 text-slate-400" />
          <span className="text-slate-900 font-medium truncate">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-8 bg-white rounded-2xl p-6 shadow-sm">
          {/* GALLERY */}
          <div className="space-y-4">
            <div className="aspect-square relative rounded-xl overflow-hidden bg-slate-100 group">
              <Image
                src={product.images[selectedImage] || "/placeholder.png"}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-105 transition duration-500"
                priority
                unoptimized
              />
              {discount > 0 && (
                <div className="absolute top-4 left-4 bg-gradient-to-r from-red-600 to-orange-500 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg">
                  -{discount}%
                </div>
              )}
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="absolute top-4 right-4 h-10 w-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center hover:scale-110 transition shadow-md"
              >
                <Heart className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : "text-slate-600"}`} />
              </button>
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`aspect-square relative rounded-lg overflow-hidden border-2 transition ${
                      selectedImage === i ? "border-red-500 shadow-md" : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image src={img} alt="" fill className="object-cover" unoptimized />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* INFO */}
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r from-red-50 to-orange-50 text-red-700 border border-red-200">
                Đặc sản {REGION_LABEL[product.region]}
              </span>
              {product.salePrice && (
                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-orange-100 text-orange-700">
                  🔥 SALE
                </span>
              )}
            </div>

            <h1 className="text-3xl font-bold text-slate-900 leading-tight">{product.name}</h1>

            <div className="flex flex-wrap items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={`h-4 w-4 ${s <= Math.round(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-slate-300"}`} />
                ))}
                <span className="ml-1 font-semibold text-slate-900">{product.rating.toFixed(1)}</span>
              </div>
              <span className="text-slate-300">|</span>
              <span className="text-slate-600">Đã bán {product.sold.toLocaleString("vi-VN")}</span>
              <span className="text-slate-300">|</span>
              <span className="flex items-center gap-1 text-slate-600">
                <MapPin className="h-3.5 w-3.5" /> {product.category.name}
              </span>
            </div>

            <div className="bg-gradient-to-r from-red-50 via-orange-50 to-yellow-50 p-5 rounded-xl border border-red-100">
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="text-4xl font-bold text-red-600">{formatVND(finalPrice)}</span>
                {product.salePrice && (
                  <>
                    <span className="text-lg text-slate-400 line-through">{formatVND(product.price)}</span>
                    <span className="px-2 py-0.5 text-xs font-bold bg-red-600 text-white rounded">
                      Tiết kiệm {formatVND(product.price - product.salePrice)}
                    </span>
                  </>
                )}
              </div>
              {product.salePrice && (
                <p className="text-sm text-red-600 mt-2 flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  Khuyến mãi có hạn — Còn {product.stock} sản phẩm
                </p>
              )}
            </div>

            <p className="text-slate-600 leading-relaxed">{product.description}</p>

            <div className="space-y-3">
              <label className="text-sm font-semibold text-slate-900">Số lượng</label>
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="h-12 w-12 flex items-center justify-center hover:bg-slate-50 transition"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Math.min(product.stock, +e.target.value || 1)))}
                    className="h-12 w-16 text-center font-semibold border-x border-slate-200 outline-none"
                  />
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                    className="h-12 w-12 flex items-center justify-center hover:bg-slate-50 transition"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <span className="text-sm text-slate-500">Còn {product.stock} sản phẩm</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={handleAddToCart}
                className={`h-12 px-4 rounded-lg border-2 font-semibold transition flex items-center justify-center gap-2 ${
                  addedToCart
                    ? "bg-green-50 border-green-500 text-green-700"
                    : "border-red-600 text-red-600 hover:bg-red-50"
                }`}
              >
                {addedToCart ? (
                  <>
                    <Check className="h-5 w-5" />
                    Đã thêm vào giỏ!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-5 w-5" />
                    Thêm vào giỏ
                  </>
                )}
              </button>
              <button
                onClick={handleBuyNow}
                className="h-12 px-4 rounded-lg bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white font-semibold transition shadow-md hover:shadow-lg"
              >
                Mua ngay
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100">
              <TrustBadge icon={<Truck className="h-5 w-5" />} title="Free ship" desc="đơn từ 300k" />
              <TrustBadge icon={<Shield className="h-5 w-5" />} title="Chính hãng" desc="100% authentic" />
              <TrustBadge icon={<RotateCcw className="h-5 w-5" />} title="Đổi trả" desc="trong 7 ngày" />
            </div>
          </div>
        </div>

        <div className="mt-6 bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Award className="h-5 w-5 text-red-600" />
            Mô tả chi tiết
          </h2>
          <p className="text-slate-600 leading-relaxed">{product.description}</p>
        </div>
      </div>
    </div>
  );
}

function formatVND(n: number) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(n);
}

function TrustBadge({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
      <div className="h-10 w-10 rounded-lg bg-white flex items-center justify-center text-red-600 shadow-sm">{icon}</div>
      <div>
        <p className="text-sm font-semibold text-slate-900">{title}</p>
        <p className="text-xs text-slate-500">{desc}</p>
      </div>
    </div>
  );
}

function InlineSkeleton() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-2 gap-8 bg-white rounded-2xl p-6 shadow-sm">
          <div className="aspect-square bg-slate-200 rounded-xl animate-pulse" />
          <div className="space-y-4">
            <div className="h-8 w-3/4 bg-slate-200 rounded animate-pulse" />
            <div className="h-12 w-1/2 bg-red-200 rounded animate-pulse" />
            <div className="h-4 w-full bg-slate-200 rounded animate-pulse" />
            <div className="h-4 w-2/3 bg-slate-200 rounded animate-pulse" />
            <div className="grid grid-cols-2 gap-3 pt-4">
              <div className="h-12 bg-slate-200 rounded-lg animate-pulse" />
              <div className="h-12 bg-red-200 rounded-lg animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
