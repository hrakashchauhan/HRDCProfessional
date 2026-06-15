import { AppPageHeader } from "@/components/app/app-page-header";
import { ModerationClient } from "@/components/admin/moderation-client";
import { getModerationQueue } from "@/lib/data";

export default async function AdminModerationPage() {
  const items = getModerationQueue();
  return (
    <div className="mx-auto max-w-5xl">
      <AppPageHeader
        eyebrow="Admin · Trust & Safety"
        title="Moderation queue"
        description="Approve or reject reported content, flagged jobs, and verification requests."
      />
      <ModerationClient items={items} />
    </div>
  );
}
