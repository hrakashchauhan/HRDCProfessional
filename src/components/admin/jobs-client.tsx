"use client";

import { useState } from "react";
import { BadgeCheck, Briefcase, Building2, Check, X, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export type AdminJobRow = {
  id: string; // slug
  title: string;
  company: string;
  companyInitials: string;
  location: string;
  remote: boolean;
  type: string;
  level: string;
  verified: boolean;
};

export type AdminCompanyRow = {
  id: string;
  title: string;
  detail: string;
  ago: string;
};

type JobState = "Verified" | "Pending" | "Rejected";

function JobsTable({ jobs }: { jobs: AdminJobRow[] }) {
  const { toast } = useToast();
  const [state, setState] = useState<Record<string, JobState>>(
    () => Object.fromEntries(jobs.map((j) => [j.id, j.verified ? "Verified" : "Pending"])),
  );

  function setJob(id: string, next: JobState, title: string) {
    setState((prev) => ({ ...prev, [id]: next }));
    toast(next === "Verified" ? `Verified “${title}”` : `Rejected “${title}”`, next === "Verified" ? "success" : "error");
  }

  const fill: Record<JobState, string> = {
    Verified: "bg-teal text-white",
    Pending: "bg-yellow text-ink",
    Rejected: "bg-red text-white",
  };

  return (
    <div className="overflow-x-auto border-[3px] border-ink shadow-[5px_5px_0_#0a0a0a]">
      <table className="w-full min-w-[820px] border-collapse text-left">
        <thead>
          <tr className="border-b-[3px] border-ink bg-ink text-paper">
            <th scope="col" className="px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">Role</th>
            <th scope="col" className="px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">Company</th>
            <th scope="col" className="px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">Status</th>
            <th scope="col" className="px-4 py-3 text-right font-mono text-[11px] font-bold uppercase tracking-[0.12em]">Actions</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((j, i) => {
            const s = state[j.id];
            return (
              <tr key={j.id} className={`border-b-[2.5px] border-ink last:border-b-0 ${i % 2 ? "bg-paper" : "bg-card"}`}>
                <td className="px-4 py-3">
                  <div className="flex items-start gap-3">
                    <span className="grid size-9 shrink-0 place-items-center border-2 border-ink bg-cobalt text-white">
                      <Briefcase className="size-4" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <span className="block truncate text-sm font-black text-foreground">{j.title}</span>
                      <span className="mt-0.5 flex items-center gap-1 font-mono text-[10px] uppercase tracking-wide text-muted-foreground">
                        <MapPin className="size-3" aria-hidden /> {j.location}{j.remote ? " · Remote" : ""} · {j.type} · {j.level}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="grid size-7 shrink-0 place-items-center border-2 border-ink bg-yellow text-[10px] font-black text-ink">
                      {j.companyInitials}
                    </span>
                    <span className="truncate text-sm font-bold text-foreground">{j.company}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-block border-2 border-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide ${fill[s]}`}>
                    {s}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => setJob(j.id, "Verified", j.title)}
                      disabled={s === "Verified"}
                      aria-label={`Verify ${j.title}`}
                    >
                      <Check className="size-4" /> Verify
                    </Button>
                    <Button
                      size="sm"
                      variant="accent"
                      onClick={() => setJob(j.id, "Rejected", j.title)}
                      disabled={s === "Rejected"}
                      aria-label={`Reject ${j.title}`}
                    >
                      <X className="size-4" /> Reject
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function CompanyRequests({ companies }: { companies: AdminCompanyRow[] }) {
  const { toast } = useToast();
  const [state, setState] = useState<Record<string, "Pending" | "Verified" | "Rejected">>(
    () => Object.fromEntries(companies.map((c) => [c.id, "Pending" as const])),
  );

  function decide(id: string, next: "Verified" | "Rejected", title: string) {
    setState((prev) => ({ ...prev, [id]: next }));
    toast(next === "Verified" ? `Verified ${title}` : `Rejected ${title}`, next === "Verified" ? "success" : "error");
  }

  if (companies.length === 0) {
    return (
      <div className="border-[3px] border-dashed border-ink bg-paper px-6 py-10 text-center">
        <p className="text-sm font-bold text-muted-foreground">No company verification requests in the queue.</p>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {companies.map((c) => {
        const s = state[c.id];
        return (
          <li key={c.id} className="flex flex-col gap-3 border-[3px] border-ink bg-card p-4 shadow-[5px_5px_0_#0a0a0a]">
            <div className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center border-[3px] border-ink bg-teal text-white">
                <Building2 className="size-5" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <h3 className="truncate text-base font-black text-foreground">{c.title}</h3>
                  {s === "Verified" && <BadgeCheck className="size-4 shrink-0 text-cobalt" aria-label="Verified" />}
                </div>
                <p className="mt-0.5 text-sm font-medium text-muted-foreground">{c.detail}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wide text-muted-foreground">{c.ago} ago</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="secondary" className="flex-1" onClick={() => decide(c.id, "Verified", c.title)} disabled={s === "Verified"} aria-label={`Verify ${c.title}`}>
                <Check className="size-4" /> Verify
              </Button>
              <Button size="sm" variant="accent" className="flex-1" onClick={() => decide(c.id, "Rejected", c.title)} disabled={s === "Rejected"} aria-label={`Reject ${c.title}`}>
                <X className="size-4" /> Reject
              </Button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function JobsClient({ jobs, companies }: { jobs: AdminJobRow[]; companies: AdminCompanyRow[] }) {
  return (
    <div className="flex flex-col gap-10">
      <section aria-labelledby="company-requests-heading">
        <div className="mb-4 flex items-center gap-2 border-b-[3px] border-ink pb-2">
          <Building2 className="size-5 text-teal" aria-hidden />
          <h2 id="company-requests-heading" className="text-xl font-black uppercase tracking-[-0.01em]">
            Company verification
          </h2>
          <span className="ml-auto grid size-7 place-items-center border-[3px] border-ink bg-red text-xs font-black text-white">
            {companies.length}
          </span>
        </div>
        <CompanyRequests companies={companies} />
      </section>

      <section aria-labelledby="jobs-queue-heading">
        <div className="mb-4 flex items-center gap-2 border-b-[3px] border-ink pb-2">
          <Briefcase className="size-5 text-cobalt" aria-hidden />
          <h2 id="jobs-queue-heading" className="text-xl font-black uppercase tracking-[-0.01em]">
            Job postings
          </h2>
          <span className="ml-auto inline-block border-[3px] border-ink bg-cobalt px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white">
            {jobs.length} listings
          </span>
        </div>
        <JobsTable jobs={jobs} />
      </section>
    </div>
  );
}
