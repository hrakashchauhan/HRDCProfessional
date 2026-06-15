import { User, GraduationCap, Building2, ShieldCheck, ArrowRight } from "lucide-react";
import { signInAs } from "@/lib/auth/actions";

const options = [
  { id: "u_member", label: "HR Professional", icon: User, fill: "bg-yellow" },
  { id: "u_mentor", label: "Mentor / Leader", icon: GraduationCap, fill: "bg-teal" },
  { id: "u_company", label: "Company / Recruiter", icon: Building2, fill: "bg-cobalt" },
  { id: "u_admin", label: "Admin / Moderator", icon: ShieldCheck, fill: "bg-red" },
] as const;

/**
 * Demo access — instantly enter the authenticated app as any role.
 * Replaced by real Google/LinkedIn/email auth when the backend lands.
 */
export function DevSignIn() {
  return (
    <div className="mt-8 border-[3px] border-ink bg-cream p-4 shadow-[5px_5px_0_#0a0a0a]">
      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
        Explore the platform — demo access
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2.5">
        {options.map((o) => (
          <form key={o.id} action={signInAs.bind(null, o.id)}>
            <button
              type="submit"
              className="group flex w-full items-center gap-2 border-[3px] border-ink bg-paper px-3 py-2.5 text-left text-sm font-bold text-ink shadow-[3px_3px_0_#0a0a0a] transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <span className={`grid size-6 shrink-0 place-items-center border-2 border-ink ${o.fill} text-ink`}>
                <o.icon className="size-3.5" />
              </span>
              <span className="flex-1 truncate">{o.label}</span>
              <ArrowRight className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </button>
          </form>
        ))}
      </div>
    </div>
  );
}
