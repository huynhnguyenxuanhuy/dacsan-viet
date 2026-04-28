import { PrismaClient, Region } from "@prisma/client";
const db = new PrismaClient();

async function main() {
  console.log("🌱 Seeding...");

  // Tạo categories trước
  const catBac = await db.category.upsert({
    where: { slug: "dac-san-bac" },
    update: {},
    create: { name: "Đặc Sản Bắc", slug: "dac-san-bac" },
  });
  const catTrung = await db.category.upsert({
    where: { slug: "dac-san-trung" },
    update: {},
    create: { name: "Đặc Sản Trung", slug: "dac-san-trung" },
  });
  const catNam = await db.category.upsert({
    where: { slug: "dac-san-nam" },
    update: {},
    create: { name: "Đặc Sản Nam", slug: "dac-san-nam" },
  });

  const products = [
    {
      name: "Mè xửng Huế Thiên Hương",
      slug: "me-xung-hue-thien-huong",
      description: "Mè xửng Huế trứ danh, làm từ mè đen tuyển chọn và đường mạch nha. Vị ngọt thanh, dai mềm đặc trưng.",
      price: 85000, salePrice: 65000,
      images: ["https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=800"],
      region: Region.TRUNG, stock: 156, sold: 1247, rating: 4.8,
      categoryId: catTrung.id,
    },
    {
      name: "Kẹo dừa Bến Tre Thanh Long",
      slug: "keo-dua-ben-tre",
      description: "Kẹo dừa Bến Tre nguyên chất, ngọt thơm, mềm dẻo. Đặc sản miền Tây nổi tiếng.",
      price: 55000, salePrice: 45000,
      images: ["https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=800"],
      region: Region.NAM, stock: 230, sold: 982, rating: 4.7,
      categoryId: catNam.id,
    },
    {
      name: "Trà Thái Nguyên Tân Cương",
      slug: "tra-thai-nguyen-tan-cuong",
      description: "Trà Thái Nguyên loại 1, hương cốm thơm, vị chát ngọt hậu. Pha 1 ấm cho cả ngày.",
      price: 180000, salePrice: 150000,
      images: ["https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=800"],
      region: Region.BAC, stock: 89, sold: 856, rating: 4.9,
      categoryId: catBac.id,
    },
    {
      name: "Bánh đậu xanh Hải Dương",
      slug: "banh-dau-xanh-hai-duong",
      description: "Bánh đậu xanh Hải Dương — quà quê thơm bùi, mềm tan trong miệng.",
      price: 45000,
      images: ["https://images.unsplash.com/photo-1587244141931-a3d8e7c2e1d8?w=800"],
      region: Region.BAC, stock: 412, sold: 743, rating: 4.6,
      categoryId: catBac.id,
    },
    {
      name: "Cà phê Buôn Ma Thuột",
      slug: "ca-phe-buon-ma-thuot",
      description: "Cà phê Robusta nguyên chất từ Buôn Ma Thuột. Vị đậm đà, hậu ngọt sâu.",
      price: 250000, salePrice: 200000,
      images: ["https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800"],
      region: Region.TRUNG, stock: 178, sold: 445, rating: 4.9,
      categoryId: catTrung.id,
    },
    {
      name: "Tôm khô Cà Mau loại 1",
      slug: "tom-kho-ca-mau",
      description: "Tôm khô Cà Mau loại 1, thịt chắc ngọt, màu đỏ tự nhiên không phẩm màu.",
      price: 550000, salePrice: 480000,
      images: ["https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800"],
      region: Region.NAM, stock: 56, sold: 378, rating: 4.8,
      categoryId: catNam.id,
    },
  ];

  for (const p of products) {
    await db.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: p,
    });
    console.log(`✓ ${p.name}`);
  }

  console.log("✅ Done!");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => db.$disconnect());
