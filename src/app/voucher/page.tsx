"use client";
import Header from "@/components/Header";
import Link from "next/link";
import { useState } from "react";

const vouchers = [
  { code: "HUYDEBUG10", desc: "Giảm 10% cho đơn từ 200k", exp: "30/06/2026", left: 50, type: "%" },
  { code: "NEWUSER50K", desc: "Giảm 50k cho khách hàng mới", exp: "31/12/2026", left: 100, type: "đ" },
  { code: "FREESHIP", desc: "Miễn phí vận chuyển toàn quốc", exp: "30/06/2026", left: 200, type: "ship" },
  { code: "SALE20", desc: "Giảm 20% không giới hạn", exp: "31/05/2026", left: 30, type: "%" },
  { code: "DACSAN15", desc: "Giảm 15% cho đơn từ 300k", exp: "31/12/2026", left: 80, type: "%" },
  { code: "TET2026", desc: "Giảm 100k dịp Tết Nguyên Đán", exp: "15/02/2026", left: 20, type: "đ" },
];

export default function Voucher() {
  const [copied, setCopied] = useState("");

  function copyCode(code: string) {
    navigator.clipboard.writeText(code);
    setCopied(code);
    setTimeout(() => setCopied(""), 2000);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-6">
          <Link href="/" className="text-gray-500 hover:text-red-600">← Trang chủ</Link>
          <span>/</span>
          <h1 className="text-2xl font-bold text-gray-800">🎫 Kho Voucher</h1>
        </div>

        <div className="bg-gradient-to-r from-red-600 to-orange-500 rounded-2xl p-6 text-white mb-8 text-center">
          <div className="text-3xl mb-2">🎁</div>
          <h2 className="text-xl font-bold mb-1">Claim voucher miễn phí!</h2>
          <p className="text-red-100 text-sm">Đăng nhập để lưu và sử dụng voucher khi thanh toán</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {vouchers.map((v) => (
            <div key={v.code} className="bg-white rounded-2xl shadow-sm overflow-hidden border border-dashed border-red-200 hover:shadow-md transition">
              <div className="flex">
                <div className="bg-red-600 text-white p-4 flex items-center justify-center w-20 flex-shrink-0">
                  <div className="text-center">
                    <div className="text-2xl">{v.type === "%" ? "%" : v.type === "ship" ? "🚚" : "💰"}</div>
                    <div className="text-xs mt-1 font-bold">GIẢM</div>
                  </div>
                </div>
                <div className="p-4 flex-1">
                  <div className="font-bold text-red-600 text-base">{v.code}</div>
                  <div className="text-sm text-gray-600 mt-0.5">{v.desc}</div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-gray-400">HSD: {v.exp} · Còn {v.left} mã</span>
                    <button
                      onClick={() => copyCode(v.code)}
                      className={`px-3 py-1 text-xs font-bold rounded-lg transition ${
                        copied === v.code
                          ? "bg-green-500 text-white"
                          : "bg-red-600 text-white hover:bg-red-700"
                      }`}
                    >
                      {copied === v.code ? "✓ Đã copy!" : "Copy mã"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
