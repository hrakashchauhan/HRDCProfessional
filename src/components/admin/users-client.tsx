"use client";

import { useMemo, useState } from "react";
import { BadgeCheck, Ban, CheckCircle2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/app/empty-state";
import { useToast } from "@/components/ui/toast";
import type { Role } from "@/lib/data/types";

export type AdminUserRow = {
  id: string;
  name: string;
  handle: string;
  initials: string;
  role: Role;
  headline: string;
  location: string;
  verified: boolean;
};

const ROLE_FILL: Record<Role, string> = {
  guest: "bg-paper text-ink",
  member: "bg-cobalt text-white",
  mentor: "bg-teal text-white",
  company: "bg-yellow text-ink",
  admin: "bg-red text-white",
};

type Status = "Active" | "Suspended";

export function UsersClient({ users: initial }: { users: AdminUserRow[] }) {
  const { toast } = useToast();
  const [verified, setVerified] = useState<Record<string, boolean>>(
    () => Object.fromEntries(initial.map((u) => [u.id, u.verified])),
  );
  const [status, setStatus] = useState<Record<string, Status>>(
    () => Object.fromEntries(initial.map((u) => [u.id, "Active" as Status])),
  );
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return initial;
    return initial.filter(
      (u) => u.name.toLowerCase().includes(q) || u.handle.toLowerCase().includes(q) || u.role.includes(q),
    );
  }, [initial, query]);

  function toggleVerify(id: string, name: string) {
    setVerified((prev) => {
      const next = !prev[id];
      toast(next ? `Verified ${name}` : `Removed verification from ${name}`, next ? "success" : "info");
      return { ...prev, [id]: next };
    });
  }

  function toggleSuspend(id: string, name: string) {
    setStatus((prev) => {
      const next: Status = prev[id] === "Suspended" ? "Active" : "Suspended";
      toast(next === "Suspended" ? `Suspended ${name}` : `Reinstated ${name}`, next === "Suspended" ? "error" : "success");
      return { ...prev, [id]: next };
    });
  }

  return (
    <>
      <div className="mb-5 max-w-md">
        <label htmlFor="user-search" className="sr-only">
          Search members
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input
            id="user-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, handle, or role…"
            className="h-11 w-full border-[3px] border-ink bg-card pl-9 pr-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <EmptyState icon={Search} title="No members found" description="Try a different name, handle, or role." />
      ) : (
        <div className="overflow-x-auto border-[3px] border-ink shadow-[5px_5px_0_#0a0a0a]">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b-[3px] border-ink bg-ink text-paper">
                <th scope="col" className="px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">Member</th>
                <th scope="col" className="px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">Role</th>
                <th scope="col" className="px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em]">Status</th>
                <th scope="col" className="px-4 py-3 text-right font-mono text-[11px] font-bold uppercase tracking-[0.12em]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((u, i) => {
                const isVerified = verified[u.id];
                const userStatus = status[u.id];
                return (
                  <tr key={u.id} className={`border-b-[2.5px] border-ink last:border-b-0 ${i % 2 ? "bg-paper" : "bg-card"}`}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className="grid size-9 shrink-0 place-items-center border-2 border-ink bg-yellow text-xs font-black text-ink">
                          {u.initials}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate text-sm font-black text-foreground">{u.name}</span>
                            {isVerified && <BadgeCheck className="size-4 shrink-0 text-cobalt" aria-label="Verified" />}
                          </div>
                          <span className="block truncate font-mono text-[11px] text-muted-foreground">@{u.handle}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-block border-2 border-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide ${ROLE_FILL[u.role]}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block border-2 border-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide ${
                          userStatus === "Suspended" ? "bg-red text-white" : "bg-teal text-white"
                        }`}
                      >
                        {userStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          variant={isVerified ? "outline" : "secondary"}
                          onClick={() => toggleVerify(u.id, u.name)}
                          aria-label={isVerified ? `Remove verification from ${u.name}` : `Verify ${u.name}`}
                        >
                          <CheckCircle2 className="size-4" /> {isVerified ? "Unverify" : "Verify"}
                        </Button>
                        <Button
                          size="sm"
                          variant={userStatus === "Suspended" ? "default" : "accent"}
                          onClick={() => toggleSuspend(u.id, u.name)}
                          aria-label={userStatus === "Suspended" ? `Reinstate ${u.name}` : `Suspend ${u.name}`}
                        >
                          <Ban className="size-4" /> {userStatus === "Suspended" ? "Reinstate" : "Suspend"}
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
