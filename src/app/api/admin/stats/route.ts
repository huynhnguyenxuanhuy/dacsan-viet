import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyAccessToken } from "@/lib/jwt";

async function getAdmin(req: NextRequest) {
  const token = req.cookies.get("access_token")?.value;
  if (!token) return null;
  try {
    const payload = await verifyAccessToken(token);
    if (payload.role !== "ADMIN" && payload.role !== "SUPER_ADMIN") return null;
    return payload;
  } catch {
    return null;
  }
}

export async function GET(req: NextRequest) {
  const admin = await getAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [totalUsers, totalProducts, totalOrders, revenue, recentOrders, lowStockProducts, stalePendingOrders, pendingPayments] = await Promise.all([
    db.user.count(),
    db.product.count(),
    db.order.count(),
    db.order.aggregate({
      where: { paymentStatus: "PAID" },
      _sum: { total: true },
    }),
    db.order.findMany({
      take: 5,
      include: {
        user: { select: { name: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    db.product.count({ where: { stock: { lte: 10 }, isActive: true } }),
    db.order.count({
      where: {
        status: "PENDING",
        createdAt: { lte: new Date(Date.now() - 60 * 60 * 1000) },
      },
    }),
    db.payment.count({ where: { method: "VIETQR", status: "PENDING" } }),
  ]);

  return NextResponse.json({
    totalUsers,
    totalProducts,
    totalOrders,
    revenue: revenue._sum.total || 0,
    recentOrders,
    alerts: {
      lowStockProducts,
      stalePendingOrders,
      pendingPayments,
    },
  });
}
