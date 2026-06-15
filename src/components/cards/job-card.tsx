import Link from "next/link";
import { MapPin, BadgeCheck, IndianRupee, Bookmark } from "lucide-react";
import type { Job } from "@/lib/data/types";

export function JobCard({ job }: { job: Job }) {
  return (
    <div className="group relative flex flex-col border-[3px] border-ink bg-paper p-5 shadow-[5px_5px_0_#0a0a0a] transition-all hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none">
      <div className="flex items-start gap-3">
        <div className="grid size-11 shrink-0 place-items-center border-2 border-ink bg-yellow font-black text-sm text-ink">
          {job.companyInitials}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-black leading-tight text-foreground">
            <Link href={`/jobs/${job.slug}`} className="after:absolute after:inset-0">
              {job.title}
            </Link>
          </h3>
          <p className="mt-0.5 truncate text-sm font-medium text-muted-foreground">{job.company}</p>
        </div>
        <Bookmark className="size-4 shrink-0 text-muted-foreground/50 transition-colors group-hover:text-red" />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <MapPin className="size-3.5" /> {job.location}
          {job.remote && " · Remote"}
        </span>
        {job.salaryRange && (
          <span className="inline-flex items-center gap-0.5">
            <IndianRupee className="size-3.5" /> {job.salaryRange.replace("₹", "")}
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {job.verified && (
          <span className="inline-flex items-center gap-1 border-2 border-ink bg-teal px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-white">
            <BadgeCheck className="size-3" /> Verified
          </span>
        )}
        <span className="border-2 border-ink bg-paper px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-ink">
          {job.type}
        </span>
        <span className="border-2 border-ink bg-paper px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-ink">
          {job.level}
        </span>
      </div>
    </div>
  );
}
