import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyAccessToken } from "@/lib/jwt";

async function getUser(req: NextRequest) {
  const token = req.cookies.get("access_token")?.value;
  if (!token) return null;
  try {
    return await verifyAccessToken(token);
  } catch {
    return null;
  }
}

export async function GET(req: NextRequest) {
  const user = await getUser(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const items = await db.cartItem.findMany({
    where: { userId: user.userId as string },
    include: { product: true },
  });

  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const user = await getUser(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { productId, quantity } = await req.json();

  const existing = await db.cartItem.findUnique({
    where: { userId_productId: { userId: user.userId as string, productId } },
  });

  if (existing) {
    const updated = await db.cartItem.update({
      where: { id: existing.id },
      data: { quantity: existing.quantity + quantity },
    });
    return NextResponse.json({ item: updated });
  }

  const item = await db.cartItem.create({
    data: { userId: user.userId as string, productId, quantity },
  });

  return NextResponse.json({ item }, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const user = await getUser(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { productId } = await req.json();

  await db.cartItem.deleteMany({
    where: { userId: user.userId as string, productId },
  });

  return NextResponse.json({ message: "Đã xóa" });
}
