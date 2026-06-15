"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { User, GraduationCap, Building2, Check, ArrowRight, ArrowLeft, PartyPopper } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/toast";
import { HR_DOMAINS } from "@/lib/data";

const roles = [
  { id: "member", label: "HR Professional", icon: User, blurb: "I work in HR and want to grow." },
  { id: "mentor", label: "Mentor / HR Leader", icon: GraduationCap, blurb: "I want to guide others, too." },
  { id: "company", label: "Company / Recruiter", icon: Building2, blurb: "I hire HR talent." },
];
const levels = ["Fresher", "1–3 years", "4–7 years", "8–12 years", "12+ years"];
const interests = ["Jobs", "Events", "Mentorship", "Publishing", "Networking", "Resources"];

const STEPS = ["Role", "Domains", "About you", "Interests"];
const TOTAL = STEPS.length;

const stepFills = ["bg-yellow", "bg-teal", "bg-cobalt", "bg-red"];

export function OnboardingWizard() {
  const router = useRouter();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState("member");
  const [domains, setDomains] = useState<string[]>([]);
  const [experience, setExperience] = useState("4–7 years");
  const [city, setCity] = useState("");
  const [company, setCompany] = useState("");
  const [picks, setPicks] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  const toggle = (arr: string[], set: (v: string[]) => void, v: string) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const canNext = step === 2 ? domains.length > 0 : true;

  function finish() {
    setDone(true);
    toast("Profile set up — welcome to the community!", "success");
  }

  if (done) {
    return (
      <div className="flex flex-col items-center gap-5 py-10 text-center">
        <span
          className="grid size-20 place-items-center border-[3px] border-ink bg-yellow text-ink shadow-[5px_5px_0_#0a0a0a]"
          style={{ transform: "rotate(-3deg)" }}
        >
          <PartyPopper className="size-9" />
        </span>
        <h2 className="text-3xl font-black uppercase tracking-[-0.025em] text-foreground">You&apos;re all set!</h2>
        <p className="max-w-sm font-medium text-muted-foreground">
          Your community is ready. Let&apos;s get you to your dashboard.
        </p>
        <Button variant="accent" size="lg" onClick={() => router.push("/app")}>
          Go to dashboard <ArrowRight className="size-4" />
        </Button>
      </div>
    );
  }

  return (
    <div>
      {/* Brutalist stepper */}
      <div className="mb-8">
        <div className="flex items-center justify-between gap-1.5">
          {STEPS.map((label, i) => {
            const n = i + 1;
            const active = n === step;
            const complete = n < step;
            return (
              <div key={label} className="flex flex-1 items-center gap-1.5">
                <div
                  className={cn(
                    "flex flex-1 items-center gap-2 border-[3px] border-ink px-2.5 py-1.5 transition-all",
                    active
                      ? `${stepFills[i]} shadow-[3px_3px_0_#0a0a0a]`
                      : complete
                        ? "bg-ink text-paper"
                        : "bg-paper text-muted-foreground",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-5 shrink-0 place-items-center border-2 border-ink font-mono text-[11px] font-black",
                      active ? "bg-paper text-ink" : complete ? "bg-paper text-ink" : "bg-paper text-ink",
                    )}
                  >
                    {complete ? <Check className="size-3" /> : n}
                  </span>
                  <span
                    className={cn(
                      "hidden truncate font-mono text-[10px] font-bold uppercase tracking-[0.12em] sm:block",
                      active ? "text-ink" : complete ? "text-paper" : "text-muted-foreground",
                    )}
                  >
                    {label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
          Step {step} of {TOTAL}
        </p>
      </div>

      {step === 1 && (
        <Step title="Which best describes you?" hint="This personalises your feed and recommendations.">
          <div className="grid gap-3">
            {roles.map((r) => (
              <button
                key={r.id}
                onClick={() => setRole(r.id)}
                aria-pressed={role === r.id}
                className={cn(
                  "flex items-center gap-3 border-[3px] border-ink p-4 text-left transition-all",
                  role === r.id
                    ? "bg-yellow shadow-[5px_5px_0_#0a0a0a]"
                    : "bg-paper hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none shadow-[5px_5px_0_#0a0a0a]",
                )}
              >
                <span className="grid size-11 shrink-0 place-items-center border-2 border-ink bg-ink text-paper">
                  <r.icon className="size-5" />
                </span>
                <span className="flex-1">
                  <span className="block font-black text-foreground">{r.label}</span>
                  <span className="block text-sm font-medium text-muted-foreground">{r.blurb}</span>
                </span>
                {role === r.id && <Check className="size-5 shrink-0 text-ink" />}
              </button>
            ))}
          </div>
        </Step>
      )}

      {step === 2 && (
        <Step title="What's your HR domain?" hint="Pick all that apply.">
          <div className="flex flex-wrap gap-2">
            {HR_DOMAINS.map((d) => (
              <Chip key={d} active={domains.includes(d)} onClick={() => toggle(domains, setDomains, d)}>
                {d}
              </Chip>
            ))}
          </div>
          {domains.length === 0 && (
            <p className="mt-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-red">
              Select at least one to continue
            </p>
          )}
        </Step>
      )}

      {step === 3 && (
        <Step title="Tell us a bit more" hint="So we can connect you with the right people.">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2.5">
              <Label className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]">Experience</Label>
              <div className="flex flex-wrap gap-2">
                {levels.map((l) => (
                  <Chip key={l} active={experience === l} onClick={() => setExperience(l)}>
                    {l}
                  </Chip>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2.5">
                <Label htmlFor="city" className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]">
                  City
                </Label>
                <Input
                  id="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Bengaluru"
                  className="rounded-none border-[3px] border-ink shadow-none focus-visible:ring-0 focus-visible:border-ink"
                />
              </div>
              <div className="flex flex-col gap-2.5">
                <Label htmlFor="company" className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]">
                  Company
                </Label>
                <Input
                  id="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Where you work"
                  className="rounded-none border-[3px] border-ink shadow-none focus-visible:ring-0 focus-visible:border-ink"
                />
              </div>
            </div>
          </div>
        </Step>
      )}

      {step === 4 && (
        <Step title="What are you here for?" hint="We'll prioritise these for you.">
          <div className="flex flex-wrap gap-2">
            {interests.map((i) => (
              <Chip key={i} active={picks.includes(i)} onClick={() => toggle(picks, setPicks, i)}>
                {i}
              </Chip>
            ))}
          </div>
        </Step>
      )}

      <div className="mt-8 flex items-center justify-between border-t-[3px] border-ink pt-6">
        <Button variant="outline" onClick={() => setStep((s) => Math.max(1, s - 1))} disabled={step === 1}>
          <ArrowLeft className="size-4" /> Back
        </Button>
        {step < TOTAL ? (
          <Button variant="accent" onClick={() => canNext && setStep((s) => s + 1)} disabled={!canNext}>
            Continue <ArrowRight className="size-4" />
          </Button>
        ) : (
          <Button variant="accent" onClick={finish}>
            Finish <Check className="size-4" />
          </Button>
        )}
      </div>
    </div>
  );
}

function Step({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) {
  return (
    <div>
      <h1 className="text-2xl font-black uppercase tracking-[-0.025em] text-foreground sm:text-3xl">{title}</h1>
      <p className="mt-2 text-sm font-medium text-muted-foreground">{hint}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "border-[3px] border-ink px-4 py-2 text-sm font-bold uppercase tracking-wide transition-all",
        active
          ? "bg-ink text-paper shadow-[3px_3px_0_#0a0a0a]"
          : "bg-paper text-ink hover:bg-yellow hover:shadow-[3px_3px_0_#0a0a0a]",
      )}
    >
      {children}
    </button>
  );
}
