import Link from "next/link";
import { MapPin, BadgeCheck, IndianRupee, Bookmark } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Job } from "@/lib/data/types";

export function JobCard({ job }: { job: Job }) {
  return (
    <Card className="group relative gap-0 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="flex items-start gap-3">
        <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 font-display text-sm font-bold text-brand">
          {job.companyInitials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate font-display text-base font-semibold leading-tight text-foreground">
              <Link href={`/jobs/${job.slug}`} className="after:absolute after:inset-0">
                {job.title}
              </Link>
            </h3>
          </div>
          <p className="mt-0.5 truncate text-sm text-muted-foreground">{job.company}</p>
        </div>
        <Bookmark className="size-4 shrink-0 text-muted-foreground/60 transition-colors group-hover:text-brand" />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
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
          <Badge variant="teal">
            <BadgeCheck /> Verified
          </Badge>
        )}
        <Badge variant="outline">{job.type}</Badge>
        <Badge variant="outline">{job.level}</Badge>
      </div>
    </Card>
  );
}
