import { User, GraduationCap, Building2, ShieldCheck, ArrowRight } from "lucide-react";
import { signInAs } from "@/lib/auth/actions";

const options = [
  { id: "u_member", label: "HR Professional", icon: User },
  { id: "u_mentor", label: "Mentor / Leader", icon: GraduationCap },
  { id: "u_company", label: "Company / Recruiter", icon: Building2 },
  { id: "u_admin", label: "Admin / Moderator", icon: ShieldCheck },
];

/**
 * Demo access — instantly enter the authenticated app as any role.
 * Replaced by real Google/LinkedIn/email auth when the backend lands.
 */
export function DevSignIn() {
  return (
    <div className="mt-8 rounded-xl border border-dashed border-border bg-card/60 p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Explore the platform — demo access</p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {options.map((o) => (
          <form key={o.id} action={signInAs.bind(null, o.id)}>
            <button
              type="submit"
              className="group flex w-full items-center gap-2 rounded-lg border border-border bg-background px-3 py-2.5 text-left text-sm font-medium text-foreground transition-colors hover:border-red hover:bg-muted"
            >
              <o.icon className="size-4 text-red" />
              <span className="flex-1 truncate">{o.label}</span>
              <ArrowRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </button>
          </form>
        ))}
      </div>
    </div>
  );
}
