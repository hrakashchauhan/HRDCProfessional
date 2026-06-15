import { AppPageHeader } from "@/components/app/app-page-header";
import { UsersClient, type AdminUserRow } from "@/components/admin/users-client";
import { getUsers } from "@/lib/data";

export default async function AdminUsersPage() {
  const rows: AdminUserRow[] = getUsers().map((u) => ({
    id: u.id,
    name: u.name,
    handle: u.handle,
    initials: u.initials,
    role: u.role,
    headline: u.headline,
    location: u.location,
    verified: Boolean(u.isVerified),
  }));

  return (
    <div className="mx-auto max-w-6xl">
      <AppPageHeader
        eyebrow="Admin · People"
        title="Users"
        description="Search the membership, verify trusted accounts, and suspend bad actors."
        action={
          <span className="inline-block border-[3px] border-ink bg-cobalt px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white">
            {rows.length} members
          </span>
        }
      />
      <UsersClient users={rows} />
    </div>
  );
}
