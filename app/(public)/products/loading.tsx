import { ProductSkeleton } from "@/components/ProductCard";

export default function ProductsRouteLoading() {
  return (
    <div className="min-h-screen bg-[#fbfbfe]">
      {/* Page Header */}
      <div className="bg-[#040316] pt-28 pb-16">
        <div className="container-max animate-pulse">
          <div className="h-3 w-28 rounded bg-[#ED3E00]/40" />
          <div className="mt-4 h-11 w-64 rounded-lg bg-white/15" />
          <div className="mt-4 h-4 w-full max-w-xl rounded bg-white/10" />
          <div className="mt-2 h-4 w-2/3 max-w-md rounded bg-white/10" />
        </div>
      </div>

      {/* Filter bar skeleton */}
      <div className="border-b border-[#040316]/8 bg-[#fbfbfe]">
        <div className="container-max py-3 flex items-center gap-2 overflow-hidden animate-pulse">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-8 w-24 rounded-full bg-neutral-200 flex-shrink-0" />
          ))}
        </div>
      </div>

      {/* Grid Skeleton */}
      <div className="container-max py-12">
        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
