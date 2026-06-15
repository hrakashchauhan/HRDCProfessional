import { Skeleton } from "@/components/ui/skeleton";

/** Brutalist loading state for the community feed — composer + 2-column post stream. */
export default function FeedLoading() {
  return (
    <div className="mx-auto max-w-5xl animate-pulse" aria-busy="true" aria-label="Loading feed">
      {/* Page header */}
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b-[3px] border-ink pb-5">
        <div className="space-y-3">
          <Skeleton className="h-5 w-28 border-[3px] border-ink bg-yellow" />
          <Skeleton className="h-9 w-56 max-w-full" />
          <Skeleton className="h-4 w-72 max-w-full" />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Post stream */}
        <div className="flex flex-col gap-5 lg:col-span-2">
          {/* Composer */}
          <Skeleton className="h-36 border-[3px] border-ink shadow-[5px_5px_0_#0a0a0a]" />
          {/* Posts */}
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-44 border-[3px] border-ink shadow-[5px_5px_0_#0a0a0a]" />
          ))}
        </div>

        {/* Sidebar */}
        <div className="hidden flex-col gap-6 lg:flex">
          {Array.from({ length: 2 }).map((_, i) => (
            <Skeleton key={i} className="h-56 border-[3px] border-ink shadow-[5px_5px_0_#0a0a0a]" />
          ))}
        </div>
      </div>
    </div>
  );
}
