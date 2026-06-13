import type { Role } from "@/lib/data/types";

export const SESSION_COOKIE = "hrdc_session";

export const roleMeta: Record<Exclude<Role, "guest">, { label: string; blurb: string; landing: string }> = {
  member: { label: "HR Professional", blurb: "Full community access", landing: "/app" },
  mentor: { label: "Mentor / HR Leader", blurb: "Mentor + member rights", landing: "/app" },
  company: { label: "Company / Recruiter", blurb: "Post jobs, view applicants", landing: "/app" },
  admin: { label: "Admin / Moderator", blurb: "Moderate, verify, manage", landing: "/admin" },
};

/** Minimal capability check — extended as the platform grows. */
export function can(role: Role, action: "post" | "applyJob" | "postJob" | "mentor" | "moderate"): boolean {
  switch (action) {
    case "post":
    case "applyJob":
      return role === "member" || role === "mentor" || role === "admin";
    case "postJob":
      return role === "company" || role === "admin";
    case "mentor":
      return role === "mentor" || role === "admin";
    case "moderate":
      return role === "admin";
    default:
      return false;
  }
}
