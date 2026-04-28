export default function ProductLoading() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb skeleton */}
        <div className="flex items-center gap-2 mb-6">
          <div className="h-4 w-16 bg-slate-200 rounded animate-pulse" />
          <span className="text-slate-300">/</span>
          <div className="h-4 w-24 bg-slate-200 rounded animate-pulse" />
          <span className="text-slate-300">/</span>
          <div className="h-4 w-40 bg-slate-200 rounded animate-pulse" />
        </div>

        <div className="grid lg:grid-cols-2 gap-8 bg-white rounded-2xl p-6 shadow-sm">
          {/* Image gallery skeleton */}
          <div className="space-y-4">
            <div className="aspect-square bg-gradient-to-br from-slate-200 to-slate-100 rounded-xl animate-pulse relative overflow-hidden">
              <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square bg-slate-200 rounded-lg animate-pulse" style={{ animationDelay: `${i * 100}ms` }} />
              ))}
            </div>
          </div>

          {/* Info skeleton */}
          <div className="space-y-5">
            {/* Tags */}
            <div className="flex gap-2">
              <div className="h-6 w-16 bg-red-100 rounded-full animate-pulse" />
              <div className="h-6 w-20 bg-orange-100 rounded-full animate-pulse" />
            </div>

            {/* Title */}
            <div className="space-y-2">
              <div className="h-8 w-3/4 bg-slate-200 rounded animate-pulse" />
              <div className="h-8 w-1/2 bg-slate-200 rounded animate-pulse" />
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="h-5 w-32 bg-slate-200 rounded animate-pulse" />
              <div className="h-4 w-24 bg-slate-200 rounded animate-pulse" />
            </div>

            {/* Price */}
            <div className="bg-gradient-to-r from-red-50 to-orange-50 p-5 rounded-xl">
              <div className="h-10 w-48 bg-red-200 rounded animate-pulse mb-2" />
              <div className="h-4 w-32 bg-red-100 rounded animate-pulse" />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <div className="h-4 w-full bg-slate-200 rounded animate-pulse" />
              <div className="h-4 w-full bg-slate-200 rounded animate-pulse" />
              <div className="h-4 w-2/3 bg-slate-200 rounded animate-pulse" />
            </div>

            {/* Quantity + Buttons */}
            <div className="space-y-3 pt-4">
              <div className="h-12 w-40 bg-slate-200 rounded-lg animate-pulse" />
              <div className="grid grid-cols-2 gap-3">
                <div className="h-12 bg-slate-200 rounded-lg animate-pulse" />
                <div className="h-12 bg-red-200 rounded-lg animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        {/* Loading indicator */}
        <div className="flex items-center justify-center gap-3 mt-8 text-slate-500">
          <div className="flex gap-1">
            <div className="h-2 w-2 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
            <div className="h-2 w-2 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
            <div className="h-2 w-2 bg-yellow-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
          <span className="text-sm font-medium">Đang tải sản phẩm...</span>
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}
