import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { orderId, transactionId, status } = body;

    const payment = await db.payment.findFirst({
      where: { orderId },
    });

    if (!payment) {
      return NextResponse.json({ error: "Payment not found" }, { status: 404 });
    }

    await db.payment.update({
      where: { id: payment.id },
      data: {
        status: status === "SUCCESS" ? "PAID" : "FAILED",
        transactionId,
        webhookData: body,
        paidAt: status === "SUCCESS" ? new Date() : null,
      },
    });

    if (status === "SUCCESS") {
      await db.order.update({
        where: { id: orderId },
        data: {
          paymentStatus: "PAID",
          status: "CONFIRMED",
        },
      });
    }

    return NextResponse.json({ message: "ok" });
  } catch {
    return NextResponse.json({ error: "Lỗi server" }, { status: 500 });
  }
}
