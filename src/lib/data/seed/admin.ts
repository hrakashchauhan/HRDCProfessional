import type { ModerationItem, AdminMetric } from "../types";

/** Mock moderation queue for the admin console. */
export const moderationQueue: ModerationItem[] = [
  { id: "mod1", kind: "job", title: "Senior HRBP — Stealth Startup", detail: "New job posting awaiting verification before it goes live.", reporter: "auto-flag: unverified company", ago: "20m", status: "Pending" },
  { id: "mod2", kind: "post", title: "Post by @anon-recruiter", detail: "Reported for promotional spam (3 reports).", reporter: "priya-nair", ago: "1h", status: "Pending" },
  { id: "mod3", kind: "company", title: "BrightHire Consulting", detail: "Company verification request — GST + domain submitted.", ago: "2h", status: "Pending" },
  { id: "mod4", kind: "comment", title: "Comment on “Strategic HR decks”", detail: "Reported for harassment (1 report).", reporter: "karthik-reddy", ago: "4h", status: "Pending" },
  { id: "mod5", kind: "event", title: "Payroll Year-End Masterclass", detail: "Premium event submitted by partner — needs review.", ago: "6h", status: "Pending" },
  { id: "mod6", kind: "post", title: "Post by @meera-joshi", detail: "Auto-flagged for external link.", ago: "1d", status: "Approved" },
  { id: "mod7", kind: "job", title: "HR Intern — Remote", detail: "Verified and published.", ago: "1d", status: "Approved" },
  { id: "mod8", kind: "company", title: "QuickHire (suspicious)", detail: "Failed domain verification.", ago: "2d", status: "Rejected" },
];

/** Mock funnel/health metrics for the admin dashboard. */
export const adminMetrics: AdminMetric[] = [
  { label: "Total members", value: "3,20,412", delta: "+1,204 / 7d", trend: "up" },
  { label: "New sign-ups (7d)", value: "1,204", delta: "+12%", trend: "up" },
  { label: "Activation rate", value: "68%", delta: "+3 pts", trend: "up" },
  { label: "Job applications (7d)", value: "2,847", delta: "+8%", trend: "up" },
  { label: "Event registrations (7d)", value: "1,392", delta: "-4%", trend: "down" },
  { label: "Pending moderation", value: "5", delta: "needs review", trend: "flat" },
];

/** Weekly sign-up bars (relative heights 0-100) for the dashboard mini-chart. */
export const signupTrend: { week: string; value: number }[] = [
  { week: "W1", value: 42 },
  { week: "W2", value: 55 },
  { week: "W3", value: 48 },
  { week: "W4", value: 67 },
  { week: "W5", value: 73 },
  { week: "W6", value: 61 },
  { week: "W7", value: 88 },
  { week: "W8", value: 100 },
];
