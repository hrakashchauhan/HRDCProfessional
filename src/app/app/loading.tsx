import { Skeleton } from "@/components/ui/skeleton";

/** Brutalist loading state for the dashboard — mirrors the greeting + 3-column grid. */
export default function DashboardLoading() {
  return (
    <div className="mx-auto max-w-6xl animate-pulse" aria-busy="true" aria-label="Loading dashboard">
      {/* Greeting */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b-[3px] border-ink pb-6">
        <div className="space-y-3">
          <Skeleton className="h-5 w-28 border-[3px] border-ink bg-yellow" />
          <Skeleton className="h-9 w-72 max-w-full" />
          <Skeleton className="h-4 w-64 max-w-full" />
        </div>
        <Skeleton className="h-12 w-40 border-[3px] border-ink" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Main column */}
        <div className="flex flex-col gap-8 lg:col-span-2">
          {/* Quick actions */}
          <div className="grid gap-3 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-[72px] border-[3px] border-ink shadow-[5px_5px_0_#0a0a0a]" />
            ))}
          </div>

          {/* Recommended jobs */}
          <section className="space-y-4">
            <Skeleton className="h-7 w-56 border-b-[3px] border-ink" />
            <div className="grid gap-4 sm:grid-cols-2">
              {Array.from({ length: 2 }).map((_, i) => (
                <Skeleton key={i} className="h-44 border-[3px] border-ink shadow-[5px_5px_0_#0a0a0a]" />
              ))}
            </div>
          </section>

          {/* Feed highlights */}
          <section className="space-y-4">
            <Skeleton className="h-7 w-48 border-b-[3px] border-ink" />
            <div className="flex flex-col gap-4">
              {Array.from({ length: 2 }).map((_, i) => (
                <Skeleton key={i} className="h-32 border-[3px] border-ink shadow-[5px_5px_0_#0a0a0a]" />
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-48 border-[3px] border-ink shadow-[5px_5px_0_#0a0a0a]" />
          ))}
        </div>
      </div>
    </div>
  );
}
