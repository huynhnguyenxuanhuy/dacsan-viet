import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const { status } = await req.json();
    const order = await db.order.update({
      where: { id },
      data: {
        status,
        ...(status === "DELIVERED" ? { paymentStatus: "PAID" as const } : {}),
        ...(status === "CANCELLED" ? { cancelledAt: new Date(), paymentStatus: "FAILED" as const } : {}),
        ...(status === "DELIVERED" || status === "CANCELLED"
          ? {
              payment: {
                update: {
                  status: status === "DELIVERED" ? "PAID" : "FAILED",
                  ...(status === "DELIVERED" ? { paidAt: new Date() } : {}),
                },
              },
            }
          : {}),
      },
    });
    return NextResponse.json({ order });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Không thể cập nhật trạng thái đơn hàng";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
