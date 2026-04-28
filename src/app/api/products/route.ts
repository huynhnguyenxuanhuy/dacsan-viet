import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const region = searchParams.get("region")?.toUpperCase();
    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const limit = Math.min(Number(searchParams.get("limit") || 20), 100);
    const page = Math.max(Number(searchParams.get("page") || 1), 1);

    const where: any = { isActive: true };
    if (region && ["BAC", "TRUNG", "NAM"].includes(region)) where.region = region;
    if (category) where.category = { slug: category };
    if (search) where.name = { contains: search, mode: "insensitive" };

    const [products, total] = await Promise.all([
      db.product.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: "desc" },
        include: { category: { select: { name: true, slug: true } } },
      }),
      db.product.count({ where }),
    ]);

    return NextResponse.json({
      products,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (err) {
    console.error("GET /api/products error:", err);
    return NextResponse.json({ error: "Lỗi server" }, { status: 500 });
  }
}
