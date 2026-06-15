import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth/session";
import { SettingsClient, type SettingsUser } from "@/components/app/settings-client";

export const metadata: Metadata = { title: "Settings" };

export default async function AppSettingsPage() {
  const user = (await getCurrentUser())!;

  const settingsUser: SettingsUser = {
    name: user.name,
    email: `${user.handle.replace(/-/g, ".")}@example.com`,
    handle: user.handle,
    headline: user.headline,
    location: user.location,
    about: user.about,
    domains: user.domains,
    skills: user.skills,
  };

  return <SettingsClient user={settingsUser} />;
}
