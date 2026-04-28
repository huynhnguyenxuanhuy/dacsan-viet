import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyAccessToken } from "@/lib/jwt";
import { PaymentMethod } from "@prisma/client";

type IncomingOrderItem = {
  productId?: string;
  id?: string;
  quantity: number;
  price: number;
};

const PAYMENT_METHOD_MAP: Record<string, PaymentMethod> = {
  vietqr: "VIETQR",
  momo: "MOMO",
  cod: "COD",
  VIETQR: "VIETQR",
  MOMO: "MOMO",
  COD: "COD",
};

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Lỗi server";
}

async function getUserId(req: NextRequest) {
  const token = req.cookies.get("access_token")?.value;
  if (!token) return null;

  const payload = await verifyAccessToken(token);
  return payload.userId as string;
}

export async function GET(req: NextRequest) {
  try {
    const userId = await getUserId(req);
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const orders = await db.order.findMany({
      where: { userId },
      include: {
        items: {
          include: {
            product: { select: { name: true, slug: true, images: true } },
          },
        },
        address: true,
        payment: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ orders });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const userId = await getUserId(req);
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { items, total, paymentMethod, address } = await req.json();

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Giỏ hàng trống" }, { status: 400 });
    }

    const normalizedPaymentMethod = PAYMENT_METHOD_MAP[paymentMethod];
    if (!normalizedPaymentMethod) {
      return NextResponse.json({ error: "Vui lòng chọn phương thức thanh toán" }, { status: 400 });
    }

    const orderItems = (items as IncomingOrderItem[]).map((item) => ({
      productId: item.productId || item.id || "",
      quantity: item.quantity,
      price: item.price,
    }));

    if (orderItems.some((item) => !item.productId || item.quantity <= 0)) {
      return NextResponse.json({ error: "Sản phẩm trong giỏ không hợp lệ" }, { status: 400 });
    }

    const order = await db.$transaction(async (tx) => {
      const addr = await tx.address.create({
        data: {
          userId,
          fullName: address.fullName,
          phone: address.phone,
          province: address.province || "",
          district: address.district || "",
          ward: address.ward || "",
          street: address.street || address.addressDetail,
        },
      });

      const created = await tx.order.create({
        data: {
          userId,
          addressId: addr.id,
          total,
          note: address.note || null,
          paymentMethod: normalizedPaymentMethod,
          status: "PENDING",
          paymentStatus: "PENDING",
          idempotencyKey: `order_${Date.now()}_${userId}`,
          items: { create: orderItems },
          payment: {
            create: {
              method: normalizedPaymentMethod,
              status: "PENDING",
              amount: total,
            },
          },
        },
        include: {
          items: {
            include: {
              product: { select: { name: true, slug: true, images: true } },
            },
          },
          address: true,
          payment: true,
        },
      });

      await Promise.all(
        orderItems.map((item) =>
          tx.product.update({
            where: { id: item.productId },
            data: {
              stock: { decrement: item.quantity },
              sold: { increment: item.quantity },
            },
          })
        )
      );

      return created;
    });

    return NextResponse.json({ order });
  } catch (error) {
    console.error("ORDER ERROR:", getErrorMessage(error));
    return NextResponse.json({ error: getErrorMessage(error) }, { status: 500 });
  }
}
