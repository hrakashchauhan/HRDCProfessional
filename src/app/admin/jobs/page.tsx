import { AppPageHeader } from "@/components/app/app-page-header";
import { JobsClient, type AdminJobRow, type AdminCompanyRow } from "@/components/admin/jobs-client";
import { getAllJobs, getModerationQueue } from "@/lib/data";

export default async function AdminJobsPage() {
  const jobs: AdminJobRow[] = getAllJobs().map((j) => ({
    id: j.slug,
    title: j.title,
    company: j.company,
    companyInitials: j.companyInitials,
    location: j.location,
    remote: j.remote,
    type: j.type,
    level: j.level,
    verified: j.verified,
  }));

  const companies: AdminCompanyRow[] = getModerationQueue()
    .filter((m) => m.kind === "company" && m.status === "Pending")
    .map((m) => ({ id: m.id, title: m.title, detail: m.detail, ago: m.ago }));

  return (
    <div className="mx-auto max-w-6xl">
      <AppPageHeader
        eyebrow="Admin · Marketplace"
        title="Jobs & companies"
        description="Verify employers and gate job listings before they reach the community."
      />
      <JobsClient jobs={jobs} companies={companies} />
    </div>
  );
}
