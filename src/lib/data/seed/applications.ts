import type { ApplicationStatus } from "../types";

/** Mock application tracker for the demo member (u_member). */
export interface ApplicationRecord {
  jobSlug: string;
  appliedOn: string; // ISO
  status: ApplicationStatus;
}

export const applications: ApplicationRecord[] = [
  { jobSlug: "talent-acquisition-lead-mumbai", appliedOn: "2026-06-08", status: "Under review" },
  { jobSlug: "head-of-people-d2c-bangalore", appliedOn: "2026-06-05", status: "Shortlisted" },
  { jobSlug: "hr-generalist-edtech-remote", appliedOn: "2026-05-28", status: "Applied" },
];
