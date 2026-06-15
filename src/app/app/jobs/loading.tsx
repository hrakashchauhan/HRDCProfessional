import { Skeleton } from "@/components/ui/skeleton";

/** Brutalist loading state for the in-app jobs board — header, filter rail, job cards. */
export default function JobsLoading() {
  return (
    <div className="animate-pulse" aria-busy="true" aria-label="Loading jobs">
      {/* Page header (mirrors AppPageHeader) */}
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b-[3px] border-ink pb-5">
        <div className="space-y-3">
          <Skeleton className="h-5 w-24 border-[3px] border-ink bg-yellow" />
          <Skeleton className="h-9 w-60 max-w-full" />
          <Skeleton className="h-4 w-72 max-w-full" />
        </div>
        <Skeleton className="h-11 w-36 border-[3px] border-ink" />
      </div>

      {/* Filter chips */}
      <div className="mb-6 flex flex-wrap gap-2.5">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-9 w-24 border-2 border-ink" />
        ))}
      </div>

      {/* Job cards grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-52 border-[3px] border-ink shadow-[5px_5px_0_#0a0a0a]" />
        ))}
      </div>
    </div>
  );
}
