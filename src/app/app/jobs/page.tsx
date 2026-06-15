import type { Metadata } from "next";
import { JobsAppClient, type Applicant } from "@/components/app/jobs-app-client";
import { getAllJobs, getApplications, getUsers } from "@/lib/data";
import { getCurrentUser } from "@/lib/auth/session";
import { can } from "@/lib/auth/roles";
import { formatArticleDate } from "@/lib/format";

export const metadata: Metadata = { title: "Jobs" };

export default async function AppJobsPage() {
  const user = (await getCurrentUser())!;
  const isCompany = can(user.role, "postJob");

  const jobs = getAllJobs();
  const initialApplications = getApplications().map((a) => ({
    slug: a.jobSlug,
    status: a.status,
    when: formatArticleDate(a.appliedOn),
  }));

  // Mock applicant pipeline shown only to company/recruiter roles.
  const applicants: Applicant[] = isCompany
    ? getUsers()
        .filter((u) => u.role === "member" || u.role === "mentor")
        .slice(0, 5)
        .map((u, i) => ({
          name: u.name,
          initials: u.initials,
          headline: u.headline,
          location: u.location,
          jobTitle: jobs[i % jobs.length]?.title ?? "HR role",
          stage: (["New", "Reviewed", "Shortlisted", "Reviewed", "New"] as Applicant["stage"][])[i % 5],
          when: ["2h ago", "Yesterday", "2 days ago", "3 days ago", "Last week"][i % 5],
        }))
    : [];

  return (
    <JobsAppClient
      jobs={jobs}
      initialApplications={initialApplications}
      isCompany={isCompany}
      companyName={user.company ?? user.name}
      applicants={applicants}
    />
  );
}
