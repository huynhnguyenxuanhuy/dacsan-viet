import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const fifteenMinutesAgo = new Date(Date.now() - 15 * 60 * 1000);

    const expiredOrders = await db.order.findMany({
      where: {
        status: "PENDING",
        paymentStatus: "PENDING",
        paymentMethod: { not: "COD" },
        createdAt: { lt: fifteenMinutesAgo },
      },
    });

    await db.order.updateMany({
      where: {
        id: { in: expiredOrders.map((o) => o.id) },
      },
      data: {
        status: "CANCELLED",
        cancelledAt: new Date(),
      },
    });

    return NextResponse.json({
      cancelled: expiredOrders.length,
      message: `Đã hủy ${expiredOrders.length} đơn hàng hết hạn`,
    });
  } catch {
    return NextResponse.json({ error: "Lỗi server" }, { status: 500 });
  }
}
