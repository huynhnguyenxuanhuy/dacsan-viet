import { NextResponse, type NextRequest } from "next/server";

// Proxy (tên mới của middleware trong Next.js 16)
// Tạm thời pass-through, Phase 2 sẽ thêm verify JWT vào đây
export default function proxy(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  // Áp dụng cho mọi route trừ static files
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
