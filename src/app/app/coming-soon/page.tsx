import { redirect } from "next/navigation";

/**
 * Every section that once lived behind "coming soon" is now built, so this
 * route simply forwards to the dashboard. Kept to avoid breaking old links.
 */
export default function ComingSoonPage() {
  redirect("/app");
}
