export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-700 via-red-600 to-yellow-500 flex items-center justify-center">
      <div className="text-center">
        <div className="relative w-24 h-24 mx-auto mb-6">
          <div className="absolute inset-0 rounded-full border-4 border-white/20"></div>
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-white animate-spin"></div>
          <div className="absolute inset-3 rounded-full border-4 border-transparent border-t-yellow-300 animate-spin" style={{animationDuration: "0.6s"}}></div>
          <div className="absolute inset-0 flex items-center justify-center text-4xl">🇻🇳</div>
        </div>
        <div className="text-white text-xl font-bold mb-1">Đặc Sản Việt</div>
        <div className="text-yellow-300 text-sm">Đang tải tinh hoa ba miền...</div>
        <div className="flex justify-center gap-1 mt-4">
          {[0,1,2,3,4].map(i => (
            <div key={i} className="w-1.5 h-6 bg-white/40 rounded-full animate-pulse" style={{animationDelay: `${i * 0.15}s`}}></div>
          ))}
        </div>
      </div>
    </div>
  );
}
