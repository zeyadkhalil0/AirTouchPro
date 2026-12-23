export default function AdminDashboardLoading() {
  return (
    <div className="space-y-7 animate-pulse">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-2">
          <div className="h-7 w-40 rounded-lg bg-white/10" />
          <div className="h-4 w-64 rounded bg-white/5" />
        </div>
        <div className="h-10 w-32 rounded-lg bg-[#ffeb20]/25" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {Array.from({ length: 2 }).map((_, i) => (
          <div
            key={i}
            className="bg-[#1a1a1a] rounded-xl p-6 border border-white/[0.04] space-y-4"
          >
            <div className="w-10 h-10 rounded-lg bg-white/5" />
            <div className="h-9 w-16 rounded bg-white/10" />
            <div className="h-3 w-24 rounded bg-white/5" />
          </div>
        ))}
      </div>

      <div className="bg-[#1a1a1a] rounded-xl border border-white/[0.04] overflow-hidden">
        <div className="px-5 py-4 border-b border-white/[0.06]">
          <div className="h-4 w-32 rounded bg-white/10" />
        </div>
        <div className="divide-y divide-white/[0.04]">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="px-5 py-4 flex items-center justify-between">
              <div className="space-y-2">
                <div className="h-4 w-48 rounded bg-white/10" />
                <div className="h-3 w-24 rounded bg-white/5" />
              </div>
              <div className="h-4 w-10 rounded bg-white/10" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
