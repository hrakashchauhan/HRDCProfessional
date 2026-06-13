import type { Metadata } from "next";
import { JobsAppClient } from "@/components/app/jobs-app-client";
import { getAllJobs, getApplications } from "@/lib/data";
import { formatArticleDate } from "@/lib/format";

export const metadata: Metadata = { title: "Jobs" };

export default function AppJobsPage() {
  const jobs = getAllJobs();
  const initialApplications = getApplications().map((a) => ({
    slug: a.jobSlug,
    status: a.status,
    when: formatArticleDate(a.appliedOn),
  }));

  return <JobsAppClient jobs={jobs} initialApplications={initialApplications} />;
}
