import { ProductSkeleton } from "@/components/ProductCard";

export default function ProductDetailLoading() {
  return (
    <div className="min-h-screen bg-[#fbfbfe]">
      {/* Breadcrumb bar */}
      <div className="bg-[#040316] pt-24 pb-6">
        <div className="container-max">
          <div className="flex items-center gap-2">
            <div className="h-3 w-10 rounded bg-white/10 animate-pulse" />
            <span className="text-white/20 text-xs">/</span>
            <div className="h-3 w-14 rounded bg-white/10 animate-pulse" />
            <span className="text-white/20 text-xs">/</span>
            <div className="h-3 w-36 rounded bg-white/15 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Main Product Skeleton */}
      <div className="container-max py-12 animate-pulse">
        <div className="h-4 w-32 rounded bg-[#040316]/10 mb-8" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Image stage */}
          <div className="aspect-square bg-neutral-200/70 rounded-xl relative overflow-hidden">
            <div className="absolute top-4 left-4 h-7 w-20 rounded bg-neutral-300/80" />
          </div>

          {/* Details column */}
          <div className="lg:pt-4 space-y-6">
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded bg-[#ED3E00]/30" />
              <div className="h-4 w-28 rounded bg-[#ED3E00]/20" />
            </div>

            <div className="space-y-3">
              <div className="h-9 w-4/5 rounded-lg bg-[#040316]/12" />
              <div className="h-9 w-3/5 rounded-lg bg-[#040316]/10" />
            </div>

            <div className="space-y-2.5 pt-2">
              <div className="h-4 w-full rounded bg-[#040316]/8" />
              <div className="h-4 w-11/12 rounded bg-[#040316]/8" />
              <div className="h-4 w-3/4 rounded bg-[#040316]/8" />
            </div>

            {/* Info table */}
            <div className="p-6 border border-[#040316]/8 rounded-xl space-y-4">
              <div className="flex justify-between">
                <div className="h-4 w-20 rounded bg-[#040316]/8" />
                <div className="h-4 w-28 rounded bg-[#040316]/12" />
              </div>
              <div className="flex justify-between pt-3 border-t border-[#040316]/5">
                <div className="h-4 w-20 rounded bg-[#040316]/8" />
                <div className="h-4 w-14 rounded bg-[#040316]/12" />
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="h-11 w-44 rounded-[0.625rem] bg-[#ffeb20]/60" />
              <div className="h-11 w-36 rounded-[0.625rem] bg-[#040316]/10" />
            </div>
          </div>
        </div>

        {/* Related Products Skeleton */}
        <div className="mt-24">
          <div className="flex items-center justify-between mb-8">
            <div className="h-7 w-48 rounded-lg bg-[#040316]/12" />
            <div className="h-4 w-20 rounded bg-[#040316]/8" />
          </div>
          <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {Array.from({ length: 4 }).map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
