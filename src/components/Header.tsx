"use client";
import Link from "next/link";
import { useAuth } from "./AuthProvider";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/lib/stores/cart-store";

const navLinks = [
  { label: "Miền Bắc", href: "/dac-san/bac" },
  { label: "Miền Trung", href: "/dac-san/trung" },
  { label: "Miền Nam", href: "/dac-san/nam" },
  { label: "Quà Tặng", href: "/qua-tang" },
  { label: "Flash Sale 🔥", href: "/flash-sale" },
  { label: "Voucher", href: "/voucher" },
];

export default function Header() {
  const { user, loading, logout } = useAuth();
  const count = useCartStore((state) => state.getTotalItems());
  const migrateLegacyCart = useCartStore((state) => state.migrateLegacyCart);
  const router = useRouter();
  const [query, setQuery] = useState("");

  useEffect(() => {
    migrateLegacyCart();
  }, [migrateLegacyCart]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/san-pham?search=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <header className="bg-red-700 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🇻🇳</span>
            <div>
              <div className="text-xl font-bold leading-tight">Đặc Sản Việt</div>
              <div className="text-xs text-yellow-300 font-medium">HuyDeBug</div>
            </div>
          </Link>

          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-6">
            <div className="flex w-full bg-white rounded-full overflow-hidden shadow">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm đặc sản..."
                className="flex-1 px-4 py-2 text-gray-800 text-sm outline-none"
              />
              <button type="submit" className="px-4 bg-yellow-400 text-red-800 font-bold text-sm hover:bg-yellow-300">
                🔍
              </button>
            </div>
          </form>

          <div className="flex items-center gap-2">
            <Link href="/gio-hang" className="relative p-2 hover:bg-red-600 rounded-lg transition">
              <span className="text-xl">🛒</span>
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-yellow-400 text-red-800 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {count > 99 ? "99+" : count}
                </span>
              )}
            </Link>

            {loading ? (
              <div className="w-8 h-8 rounded-full bg-red-600 animate-pulse"></div>
            ) : user ? (
              <div className="flex items-center gap-2">
                <Link href="/tai-khoan" className="flex items-center gap-2 px-3 py-1.5 bg-red-600 rounded-lg hover:bg-red-500 transition">
                  <span className="text-sm">👤</span>
                  <span className="text-sm font-medium hidden md:block">{user.name.split(" ").pop()}</span>
                </Link>
                <button onClick={logout} className="px-3 py-1.5 text-sm border border-white/40 rounded-lg hover:bg-red-600 transition">
                  Đăng xuất
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/dang-nhap" className="hidden md:block px-4 py-2 text-sm border border-white/40 rounded-lg hover:bg-red-600 transition">Đăng nhập</Link>
                <Link href="/dang-ky" className="px-4 py-2 text-sm bg-yellow-400 text-red-800 font-bold rounded-lg hover:bg-yellow-300 transition">Đăng ký</Link>
              </div>
            )}
          </div>
        </div>

        <nav className="flex gap-6 text-sm mt-2 pb-1 overflow-x-auto">
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href} className="text-red-100 hover:text-yellow-300 transition whitespace-nowrap">{item.label}</Link>
          ))}
          {(user?.role === "ADMIN" || user?.role === "SUPER_ADMIN") && (
            <Link href="/admin" className="text-yellow-300 font-semibold hover:text-yellow-200 whitespace-nowrap">⚙️ Admin</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
