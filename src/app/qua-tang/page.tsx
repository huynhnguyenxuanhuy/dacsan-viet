import Link from "next/link";

const gifts = [
  { name: "Hộp Quà 3 Miền Basic", price: "250.000đ", desc: "Tổng hợp đặc sản 3 miền, 500g", img: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&q=80" },
  { name: "Hộp Quà 3 Miền Premium", price: "450.000đ", desc: "Đặc sản cao cấp, hộp gỗ sang trọng", img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&q=80" },
  { name: "Hộp Quà Tết Đặc Biệt", price: "650.000đ", desc: "Combo quà Tết đầy đủ, có thiệp", img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80" },
  { name: "Quà Tặng Sinh Nhật", price: "350.000đ", desc: "Set quà sinh nhật kèm thiệp viết tay", img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80" },
  { name: "Quà Tặng Doanh Nghiệp", price: "500.000đ", desc: "In logo công ty, đóng gói chuyên nghiệp", img: "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=400&q=80" },
  { name: "Set Quà Cưới", price: "800.000đ", desc: "Combo đặc sản sang trọng cho ngày cưới", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80" },
];

export default function QuaTang() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-red-700 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span>🇻🇳</span>
            <span className="font-bold">Đặc Sản Việt</span>
          </Link>
          <nav className="flex items-center gap-3 text-sm text-red-100">
            <Link href="/" className="hover:text-yellow-300">← Trang chủ</Link>
            <span>/</span>
            <span className="text-yellow-300">Quà Tặng</span>
          </nav>
        </div>
      </header>

      <div className="relative h-48 md:h-64 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=1200&q=80" alt="Quà Tặng" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 to-transparent flex items-center px-8">
          <div className="text-white">
            <div className="text-4xl mb-2">🎁</div>
            <h1 className="text-3xl font-bold">Quà Tặng Đặc Sản</h1>
            <p className="text-purple-200 mt-1">Hộp quà đặc sản 3 miền, phù hợp mọi dịp</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {gifts.map((g) => (
            <div key={g.name} className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transition group">
              <div className="aspect-video overflow-hidden">
                <img src={g.img} alt={g.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-800 mb-1">{g.name}</h3>
                <p className="text-gray-500 text-sm mb-3">{g.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-red-600 font-bold text-lg">{g.price}</span>
                  <button className="px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition">Đặt ngay</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
