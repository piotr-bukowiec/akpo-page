import { Skeleton } from "@/components/ui/skeleton";

/** Layout-matching placeholder shown while the page segment streams in. */
export default function Loading() {
  return (
    <div aria-busy="true">
      {/* Hero */}
      <div className="bg-muted/60">
        <div className="mx-auto max-w-7xl px-4 pt-20 pb-12 sm:px-6 sm:pt-28 lg:px-8 lg:pt-36 lg:pb-16">
          <Skeleton className="mb-5 h-4 w-56" />
          <Skeleton className="h-12 w-full max-w-2xl sm:h-14" />
          <Skeleton className="mt-3 h-12 w-3/4 max-w-xl sm:h-14" />
          <Skeleton className="mt-6 h-5 w-full max-w-2xl" />
          <Skeleton className="mt-2 h-5 w-2/3 max-w-xl" />
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Skeleton className="h-12 w-full sm:w-44" />
            <Skeleton className="h-12 w-full sm:w-40" />
          </div>
          <div className="mt-16 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:mt-24 lg:grid-cols-5">
            {Array.from({ length: 5 }, (_, i) => (
              <Skeleton key={i} className="h-5 w-40" />
            ))}
          </div>
        </div>
      </div>

      {/* About */}
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div className="space-y-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-10 w-4/5" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-20 w-full" />
        </div>
        <Skeleton className="aspect-[4/3] w-full rounded-2xl" />
      </div>

      {/* Offer cards */}
      <div className="bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="mt-3 mb-12 h-10 w-2/3 max-w-xl" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="overflow-hidden rounded-xl border bg-card">
                <Skeleton className="aspect-[2/1] w-full rounded-none" />
                <div className="space-y-3 p-6">
                  <Skeleton className="h-6 w-1/2" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
