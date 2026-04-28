import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  const search = req.nextUrl.searchParams.get("search") || "";

  try {
    const products = await db.product.findMany({
      where: {
        isActive: true,
        ...(search ? { name: { contains: search, mode: "insensitive" } } : {}),
      },
      select: {
        id: true,
        name: true,
        price: true,
        salePrice: true,
        images: true,
        slug: true,
        region: true,
        stock: true,
        isActive: true,
      },
      orderBy: { createdAt: "desc" },
      take: 20,
    });

    return NextResponse.json({ products });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ products: [] });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, slug, description, price, salePrice, stock, region, images, isActive, categoryId } = body;

    const product = await db.product.create({
      data: {
        name, slug, description,
        price: parseInt(price),
        salePrice: salePrice ? parseInt(salePrice) : null,
        stock: parseInt(stock) || 100,
        region: region || "BAC",
        images: images || [],
        isActive: isActive ?? true,
        categoryId: categoryId || null,
      },
    });

    return NextResponse.json({ product });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
