import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  const refreshToken = req.cookies.get("refresh_token")?.value;

  if (refreshToken) {
    await db.refreshToken.deleteMany({ where: { token: refreshToken } });
  }

  const res = NextResponse.json({ message: "Đăng xuất thành công" });
  res.cookies.delete("access_token");
  res.cookies.delete("refresh_token");
  return res;
}
