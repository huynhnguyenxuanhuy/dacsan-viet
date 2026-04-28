"use client";

import { useMemo, useState } from "react";
import {
  TrendingUp,
  ShoppingBag,
  Users,
  Package,
  DollarSign,
  Download,
  Calendar,
  ArrowUpRight,
  Truck,
  CreditCard,
  Sparkles,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const COLORS = {
  primary: "#dc2626",
  accent: "#f59e0b",
  success: "#10b981",
  info: "#3b82f6",
  purple: "#8b5cf6",
};
const STATUS_COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#dc2626", "#8b5cf6"];

const formatVND = (n: number) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(n);

export default function BaoCaoPage() {
  const [period, setPeriod] = useState<"7d" | "30d" | "90d" | "year">("30d");

  const kpis = useMemo(() => getKpis(period), [period]);
  const revenueData = useMemo(() => getRevenueChart(period), [period]);
  const orderStatusData = useMemo(() => getOrderStatusData(), []);
  const topProducts = useMemo(() => getTopProducts(), []);
  const regionData = useMemo(() => getRegionData(), []);
  const paymentData = useMemo(() => getPaymentMethodData(), []);

  return (
    <div className="space-y-6 p-6 bg-slate-50 min-h-screen">
      {/* HEADER */}
      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-red-600" />
            Báo cáo & Thống kê
          </h1>
          <p className="text-sm text-slate-500 mt-1">Tổng quan hoạt động kinh doanh — Đặc Sản Việt</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={period} onValueChange={(v) => setPeriod(v as typeof period)}>
            <SelectTrigger className="w-[160px] bg-white">
              <Calendar className="h-4 w-4 mr-2 text-slate-500" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">7 ngày qua</SelectItem>
              <SelectItem value="30d">30 ngày qua</SelectItem>
              <SelectItem value="90d">90 ngày qua</SelectItem>
              <SelectItem value="year">Năm nay</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="bg-white">
            <Download className="h-4 w-4 mr-2" />
            Excel
          </Button>
          <Button className="bg-red-600 hover:bg-red-700">
            <Download className="h-4 w-4 mr-2" />
            PDF
          </Button>
        </div>
      </header>

      {/* KPI CARDS */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Doanh thu" value={formatVND(kpis.revenue)} change={kpis.revenueChange} icon={<DollarSign className="h-5 w-5" />} gradient="from-red-500 to-orange-500" />
        <KpiCard title="Đơn hàng" value={kpis.orders.toLocaleString("vi-VN")} change={kpis.ordersChange} icon={<ShoppingBag className="h-5 w-5" />} gradient="from-blue-500 to-cyan-500" />
        <KpiCard title="Khách hàng mới" value={kpis.newCustomers.toLocaleString("vi-VN")} change={kpis.customersChange} icon={<Users className="h-5 w-5" />} gradient="from-emerald-500 to-teal-500" />
        <KpiCard title="AOV (đơn TB)" value={formatVND(kpis.aov)} change={kpis.aovChange} icon={<Package className="h-5 w-5" />} gradient="from-violet-500 to-purple-500" />
      </div>

      {/* ROW 1: Doanh thu + Trạng thái */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="text-base font-semibold">Doanh thu theo thời gian</CardTitle>
              <CardDescription>Theo dõi doanh thu mỗi ngày</CardDescription>
            </div>
            <Badge variant="outline" className="text-emerald-600 border-emerald-200 bg-emerald-50">
              <TrendingUp className="h-3 w-3 mr-1" />
              +12.5% kỳ trước
            </Badge>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}tr`} />
                <Tooltip contentStyle={{ background: "white", border: "1px solid #e2e8f0", borderRadius: "8px" }} formatter={(v) => [formatVND(Number(v || 0)), "Doanh thu"]} />
                <Area type="monotone" dataKey="revenue" stroke={COLORS.primary} strokeWidth={2.5} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Trạng thái đơn hàng</CardTitle>
            <CardDescription>Tỷ lệ theo trạng thái</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={orderStatusData} cx="50%" cy="50%" innerRadius={50} outerRadius={85} paddingAngle={3} dataKey="value">
                  {orderStatusData.map((_, i) => (<Cell key={i} fill={STATUS_COLORS[i % STATUS_COLORS.length]} />))}
                </Pie>
                <Tooltip contentStyle={{ background: "white", border: "1px solid #e2e8f0", borderRadius: "8px" }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {orderStatusData.map((s, i) => (
                <div key={s.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: STATUS_COLORS[i % STATUS_COLORS.length] }} />
                    <span className="text-slate-600">{s.name}</span>
                  </div>
                  <span className="font-medium text-slate-900">{s.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ROW 2: Tabs */}
      <Tabs defaultValue="top-products" className="w-full">
        <TabsList className="bg-white border border-slate-200">
          <TabsTrigger value="top-products"><Package className="h-4 w-4 mr-2" />Top sản phẩm</TabsTrigger>
          <TabsTrigger value="regions"><Truck className="h-4 w-4 mr-2" />Vùng miền</TabsTrigger>
          <TabsTrigger value="payments"><CreditCard className="h-4 w-4 mr-2" />Thanh toán</TabsTrigger>
        </TabsList>

        <TabsContent value="top-products" className="mt-4">
          <Card className="border-slate-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold">Top 10 sản phẩm bán chạy</CardTitle>
              <CardDescription>Xếp theo doanh thu trong kỳ</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topProducts.map((p, i) => (
                  <div key={p.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 transition">
                    <div className={`flex items-center justify-center h-9 w-9 rounded-full font-bold text-sm ${i === 0 ? "bg-yellow-100 text-yellow-700" : i === 1 ? "bg-slate-100 text-slate-700" : i === 2 ? "bg-orange-100 text-orange-700" : "bg-slate-50 text-slate-500"}`}>
                      {i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-slate-900 truncate">{p.name}</p>
                        <Badge variant="outline" className="text-xs">{p.region}</Badge>
                      </div>
                      <p className="text-xs text-slate-500">Đã bán {p.sold.toLocaleString("vi-VN")} • Còn {p.stock} kho</p>
                    </div>
                    <div className="hidden md:block flex-1 max-w-[200px]">
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-red-500 to-orange-500 rounded-full" style={{ width: `${(p.sold / topProducts[0].sold) * 100}%` }} />
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-slate-900">{formatVND(p.revenue)}</p>
                      <p className="text-xs text-emerald-600 flex items-center justify-end gap-0.5">
                        <ArrowUpRight className="h-3 w-3" />{p.growth}%
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="regions" className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-slate-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold">Doanh thu theo vùng miền</CardTitle>
                <CardDescription>So sánh 3 miền Bắc - Trung - Nam</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={regionData} layout="vertical" margin={{ left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                    <XAxis type="number" stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}tr`} />
                    <YAxis type="category" dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} width={100} />
                    <Tooltip contentStyle={{ background: "white", border: "1px solid #e2e8f0", borderRadius: "8px" }} formatter={(v) => formatVND(Number(v || 0))} />
                    <Bar dataKey="revenue" radius={[0, 8, 8, 0]}>
                      {regionData.map((_, i) => (<Cell key={i} fill={[COLORS.primary, COLORS.accent, COLORS.success][i]} />))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card className="border-slate-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold">Tỷ lệ đơn theo miền</CardTitle>
                <CardDescription>Phân bổ khách hàng</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 mt-2">
                  {regionData.map((r, i) => {
                    const total = regionData.reduce((s, x) => s + x.orders, 0);
                    const pct = ((r.orders / total) * 100).toFixed(1);
                    return (
                      <div key={r.name}>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-sm font-medium text-slate-700">{r.name}</span>
                          <span className="text-sm text-slate-500">{r.orders.toLocaleString("vi-VN")} đơn ({pct}%)</span>
                        </div>
                        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${pct}%`, background: [COLORS.primary, COLORS.accent, COLORS.success][i] }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="payments" className="mt-4">
          <div className="grid gap-4 md:grid-cols-3">
            {paymentData.map((p) => (
              <Card key={p.method} className="border-slate-200">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="h-10 w-10 rounded-lg flex items-center justify-center" style={{ background: `${p.color}15`, color: p.color }}>
                      <CreditCard className="h-5 w-5" />
                    </div>
                    <Badge variant="secondary">{p.percentage}%</Badge>
                  </div>
                  <h3 className="font-semibold text-slate-900">{p.method}</h3>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{p.transactions.toLocaleString("vi-VN")}</p>
                  <p className="text-xs text-slate-500 mt-1">giao dịch</p>
                  <div className="mt-3 pt-3 border-t border-slate-100">
                    <p className="text-xs text-slate-500">Tổng giá trị</p>
                    <p className="text-sm font-semibold text-slate-900">{formatVND(p.revenue)}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

/* ============= KPI CARD ============= */
function KpiCard({ title, value, change, icon, gradient }: {
  title: string; value: string; change: number; icon: React.ReactNode; gradient: string;
}) {
  const isPositive = change >= 0;
  return (
    <Card className="border-slate-200 overflow-hidden relative group hover:shadow-md transition">
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-5 transition`} />
      <CardContent className="pt-6">
        <div className="flex items-center justify-between mb-3">
          <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center text-white shadow-sm`}>
            {icon}
          </div>
          <Badge variant="outline" className={isPositive ? "text-emerald-600 border-emerald-200 bg-emerald-50" : "text-red-600 border-red-200 bg-red-50"}>
            <ArrowUpRight className={`h-3 w-3 mr-1 ${!isPositive && "rotate-180"}`} />
            {Math.abs(change)}%
          </Badge>
        </div>
        <p className="text-sm text-slate-500">{title}</p>
        <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
      </CardContent>
    </Card>
  );
}

/* ============= MOCK DATA — thay bằng fetch API thật sau ============= */
function getKpis(period: string) {
  const m = period === "7d" ? 0.25 : period === "30d" ? 1 : period === "90d" ? 2.8 : 12;
  return {
    revenue: Math.round(125_000_000 * m),
    revenueChange: 12.5,
    orders: Math.round(348 * m),
    ordersChange: 8.2,
    newCustomers: Math.round(127 * m),
    customersChange: 23.1,
    aov: 359_195,
    aovChange: 4.3,
  };
}

function getRevenueChart(period: string) {
  const days = period === "7d" ? 7 : period === "30d" ? 30 : period === "90d" ? 90 : 12;
  const isYear = period === "year";
  const labels = isYear
    ? ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9", "T10", "T11", "T12"]
    : Array.from({ length: days }, (_, i) => `${i + 1}/${new Date().getMonth() + 1}`);
  return labels.map((date, i) => ({
    date,
    revenue: Math.round(3_000_000 + Math.sin(i * 0.5) * 2_000_000 + Math.random() * 4_000_000),
  }));
}

function getOrderStatusData() {
  return [
    { name: "Đã giao", value: 145 },
    { name: "Đang giao", value: 67 },
    { name: "Đang xử lý", value: 38 },
    { name: "Đã hủy", value: 12 },
    { name: "Chờ thanh toán", value: 23 },
  ];
}

function getTopProducts() {
  return [
    { id: 1, name: "Mè xửng Huế Thiên Hương", region: "Trung", sold: 1247, stock: 230, revenue: 18_705_000, growth: 24 },
    { id: 2, name: "Kẹo dừa Bến Tre Thanh Long", region: "Nam", sold: 982, stock: 156, revenue: 14_730_000, growth: 18 },
    { id: 3, name: "Trà Thái Nguyên Tân Cương", region: "Bắc", sold: 856, stock: 89, revenue: 25_680_000, growth: 32 },
    { id: 4, name: "Bánh đậu xanh Hải Dương", region: "Bắc", sold: 743, stock: 412, revenue: 8_916_000, growth: 12 },
    { id: 5, name: "Nem chua Thanh Hóa", region: "Bắc", sold: 689, stock: 67, revenue: 13_780_000, growth: 28 },
    { id: 6, name: "Mắm tôm Phú Quốc", region: "Nam", sold: 567, stock: 234, revenue: 11_340_000, growth: 15 },
    { id: 7, name: "Bánh tét lá cẩm Cần Thơ", region: "Nam", sold: 489, stock: 123, revenue: 9_780_000, growth: 9 },
    { id: 8, name: "Cà phê Buôn Ma Thuột", region: "Trung", sold: 445, stock: 178, revenue: 22_250_000, growth: 41 },
    { id: 9, name: "Tôm khô Cà Mau loại 1", region: "Nam", sold: 378, stock: 56, revenue: 18_900_000, growth: 22 },
    { id: 10, name: "Chả mực Hạ Long", region: "Bắc", sold: 324, stock: 89, revenue: 16_200_000, growth: 17 },
  ];
}

function getRegionData() {
  return [
    { name: "Miền Bắc", revenue: 64_576_000, orders: 1612 },
    { name: "Miền Trung", revenue: 40_955_000, orders: 1108 },
    { name: "Miền Nam", revenue: 54_750_000, orders: 1280 },
  ];
}

function getPaymentMethodData() {
  return [
    { method: "VietQR", transactions: 2456, revenue: 87_300_000, percentage: 58, color: "#dc2626" },
    { method: "MoMo", transactions: 987, revenue: 38_500_000, percentage: 23, color: "#a50064" },
    { method: "COD", transactions: 802, revenue: 33_200_000, percentage: 19, color: "#f59e0b" },
  ];
}
