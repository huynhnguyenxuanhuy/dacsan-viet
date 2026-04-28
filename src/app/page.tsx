import Link from "next/link";
import Header from "@/components/Header";

const categories = [
  { id: "bac", label: "Đặc Sản Bắc", emoji: "🏔️", desc: "Phở, bún chả, bánh cuốn", href: "/dac-san/bac", img: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=400&q=80" },
  { id: "trung", label: "Đặc Sản Trung", emoji: "🌾", desc: "Mè xửng, mì Quảng, nem lụi", href: "/dac-san/trung", img: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80" },
  { id: "nam", label: "Đặc Sản Nam", emoji: "🌴", desc: "Kẹo dừa, bánh tét, khô mực", href: "/dac-san/nam", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80" },
  { id: "qua-tang", label: "Quà Tặng", emoji: "🎁", desc: "Hộp quà đặc sản 3 miền", href: "/qua-tang", img: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&q=80" },
  { id: "flash-sale", label: "Flash Sale 🔥", emoji: "🔥", desc: "Giảm giá sốc hôm nay", href: "/flash-sale", img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&q=80" },
  { id: "voucher", label: "Voucher", emoji: "🎫", desc: "Mã giảm giá độc quyền", href: "/voucher", img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80" },
];

const featured = [
  { name: "Bánh Đậu Xanh Hải Dương", price: "85.000đ", oldPrice: "120.000đ", img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=300&q=80", tag: "HOT" },
  { name: "Mè Xửng Huế Hộp 500g", price: "95.000đ", oldPrice: "130.000đ", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=300&q=80", tag: "NEW" },
  { name: "Kẹo Dừa Bến Tre 1kg", price: "75.000đ", oldPrice: "100.000đ", img: "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=300&q=80", tag: "SALE" },
  { name: "Nem Chua Thanh Hoá", price: "45.000đ", oldPrice: "60.000đ", img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=300&q=80", tag: "HOT" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-red-800 via-red-600 to-yellow-500 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 py-16 relative">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="text-white">
              <div className="inline-block bg-yellow-400 text-red-800 text-xs font-bold px-3 py-1 rounded-full mb-4">
                🔥 FLASH SALE HÔM NAY — GIẢM ĐẾN 50%
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                Tinh Hoa<br/>
                <span className="text-yellow-300">Ẩm Thực</span><br/>
                Việt Nam
              </h1>
              <p className="text-red-100 text-lg mb-6">
                Đặc sản 3 miền Bắc – Trung – Nam<br/>
                Giao hàng toàn quốc · Thanh toán VietQR
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/dac-san/bac" className="px-6 py-3 bg-white text-red-700 font-bold rounded-full hover:bg-yellow-50 transition shadow-lg">Mua ngay →</Link>
                <Link href="/flash-sale" className="px-6 py-3 bg-yellow-400 text-red-800 font-bold rounded-full hover:bg-yellow-300 transition shadow-lg">🔥 Flash Sale</Link>
              </div>
            </div>
            <div className="hidden md:grid grid-cols-2 gap-3">
              {[
                "https://images.unsplash.com/photo-1555126634-323283e090fa?w=250&q=80",
                "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=250&q=80",
                "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=250&q=80",
                "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=250&q=80",
              ].map((img, i) => (
                <div key={i} className="rounded-2xl overflow-hidden shadow-lg">
                  <img src={img} alt="" className="w-full h-32 object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Grid 6 ô */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Khám Phá Theo Vùng Miền</h2>
          <p className="text-gray-500 mt-2">Bấm vào ô để xem đặc sản từng miền</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <Link key={cat.id} href={cat.href} className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="aspect-[4/3] relative">
                <img src={cat.img} alt={cat.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <div className="text-2xl mb-1">{cat.emoji}</div>
                <h3 className="font-bold text-lg leading-tight">{cat.label}</h3>
                <p className="text-xs text-white/80 mt-0.5">{cat.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Flash Sale Banner */}
      <section className="max-w-6xl mx-auto px-4 pb-8">
        <Link href="/flash-sale" className="flex items-center justify-between bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl p-6 text-white shadow-lg hover:opacity-95 transition">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl">🔥</span>
              <span className="font-bold text-xl">Flash Sale Hôm Nay</span>
            </div>
            <p className="text-orange-100">Giảm đến 50% — Chỉ còn hôm nay!</p>
          </div>
          <span className="px-6 py-3 bg-white text-orange-600 font-bold rounded-full shadow">Xem ngay →</span>
        </Link>
      </section>

      {/* Sản phẩm nổi bật */}
      <section className="max-w-6xl mx-auto px-4 pb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">🏆 Sản Phẩm Nổi Bật</h2>
          <Link href="/dac-san/bac" className="text-red-600 text-sm font-medium hover:underline">Xem tất cả →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {featured.map((p) => (
            <div key={p.name} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition group cursor-pointer">
              <div className="relative aspect-square overflow-hidden">
                <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <span className={`absolute top-2 left-2 text-xs font-bold px-2 py-1 rounded-full ${p.tag === "HOT" ? "bg-red-500 text-white" : p.tag === "NEW" ? "bg-green-500 text-white" : "bg-yellow-400 text-red-800"}`}>{p.tag}</span>
              </div>
              <div className="p-3">
                <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-2">{p.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-red-600 font-bold">{p.price}</span>
                  <span className="text-gray-400 text-xs line-through">{p.oldPrice}</span>
                </div>
                <button className="w-full mt-2 py-1.5 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition">Thêm giỏ 🛒</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-white border-t border-gray-100 py-8">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: "🚚", title: "Giao hàng toàn quốc", desc: "Nhanh 2–3 ngày" },
            { icon: "✅", title: "Hàng chính gốc", desc: "Cam kết 100% thật" },
            { icon: "💳", title: "VietQR & COD", desc: "Thanh toán dễ dàng" },
            { icon: "🔄", title: "Đổi trả 7 ngày", desc: "Không cần lý do" },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <div className="text-3xl">{item.icon}</div>
              <div>
                <div className="font-semibold text-sm text-gray-800">{item.title}</div>
                <div className="text-xs text-gray-500">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-red-900 text-red-100 py-10 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🇻🇳</span>
              <div>
                <div className="text-lg font-bold">Đặc Sản Việt</div>
                <div className="text-xs text-yellow-400">HuyDeBug</div>
              </div>
            </div>
            <p className="text-sm text-red-200 leading-relaxed">Tinh hoa ẩm thực 3 miền Bắc – Trung – Nam. Giao hàng toàn quốc, cam kết hàng thật.</p>
          </div>
          <div>
            <h4 className="font-bold mb-3 text-yellow-400">Danh Mục</h4>
            <div className="space-y-2 text-sm text-red-200">
              <Link href="/dac-san/bac" className="block hover:text-white">Đặc Sản Miền Bắc</Link>
              <Link href="/dac-san/trung" className="block hover:text-white">Đặc Sản Miền Trung</Link>
              <Link href="/dac-san/nam" className="block hover:text-white">Đặc Sản Miền Nam</Link>
              <Link href="/qua-tang" className="block hover:text-white">Quà Tặng</Link>
              <Link href="/flash-sale" className="block hover:text-white">Flash Sale 🔥</Link>
              <Link href="/voucher" className="block hover:text-white">Voucher</Link>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-3 text-yellow-400">Liên Hệ</h4>
            <div className="space-y-2 text-sm text-red-200">
              <div>📞 <a href="tel:0775486811" className="hover:text-white">0775 486 811</a></div>
              <div>👤 <a href="https://www.facebook.com/emm.huy.526/" target="_blank" rel="noopener noreferrer" className="hover:text-white">Facebook: HuyDeBug</a></div>
              <div className="pt-2">
                <a href="https://www.facebook.com/emm.huy.526/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition text-xs font-medium">📘 Facebook HuyDeBug</a>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-red-800 flex items-center justify-between text-xs text-red-300">
          <span>© 2026 Đặc Sản Việt — Made with ❤️ by HuyDeBug</span>
          <Link href="/admin" className="hover:text-white">Admin</Link>
        </div>
      </footer>
    </div>
  );
}
