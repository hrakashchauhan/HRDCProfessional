"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { User, GraduationCap, Building2, Check, ArrowRight, ArrowLeft, PartyPopper } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { HR_DOMAINS } from "@/lib/data";

const roles = [
  { id: "member", label: "HR Professional", icon: User, blurb: "I work in HR and want to grow." },
  { id: "mentor", label: "Mentor / HR Leader", icon: GraduationCap, blurb: "I want to guide others, too." },
  { id: "company", label: "Company / Recruiter", icon: Building2, blurb: "I hire HR talent." },
];
const levels = ["Fresher", "1–3 years", "4–7 years", "8–12 years", "12+ years"];
const interests = ["Jobs", "Events", "Mentorship", "Publishing", "Networking", "Resources"];

const TOTAL = 4;

export function OnboardingWizard() {
  const router = useRouter();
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

  if (done) {
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center">
        <span className="grid size-16 place-items-center rounded-2xl bg-secondary text-red">
          <PartyPopper className="size-8" />
        </span>
        <h2 className="font-display text-2xl font-semibold text-foreground">You&apos;re all set!</h2>
        <p className="max-w-sm text-muted-foreground">Your community is ready. Let&apos;s get you to your dashboard.</p>
        <Button variant="accent" size="lg" onClick={() => router.push("/app")}>
          Go to dashboard <ArrowRight className="size-4" />
        </Button>
      </div>
    );
  }

  return (
    <div>
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-foreground">Set up your profile</span>
          <span className="text-muted-foreground">
            Step {step} of {TOTAL}
          </span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-red transition-all duration-300" style={{ width: `${(step / TOTAL) * 100}%` }} />
        </div>
      </div>

      {step === 1 && (
        <Step title="Which best describes you?" hint="This personalises your feed and recommendations.">
          <div className="grid gap-3">
            {roles.map((r) => (
              <button
                key={r.id}
                onClick={() => setRole(r.id)}
                className={cn(
                  "flex items-center gap-3 rounded-xl border p-4 text-left transition-colors",
                  role === r.id ? "border-red bg-secondary" : "border-border bg-card hover:bg-muted",
                )}
              >
                <span className="grid size-10 place-items-center rounded-lg bg-primary text-primary-foreground">
                  <r.icon className="size-5" />
                </span>
                <span className="flex-1">
                  <span className="block font-semibold text-foreground">{r.label}</span>
                  <span className="block text-sm text-muted-foreground">{r.blurb}</span>
                </span>
                {role === r.id && <Check className="size-5 text-red" />}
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
        </Step>
      )}

      {step === 3 && (
        <Step title="Tell us a bit more" hint="So we can connect you with the right people.">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <Label>Experience</Label>
              <div className="flex flex-wrap gap-2">
                {levels.map((l) => (
                  <Chip key={l} active={experience === l} onClick={() => setExperience(l)}>
                    {l}
                  </Chip>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="city">City</Label>
                <Input id="city" value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. Bengaluru" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="company">Company</Label>
                <Input id="company" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Where you work" />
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

      <div className="mt-8 flex items-center justify-between">
        <Button variant="ghost" onClick={() => setStep((s) => Math.max(1, s - 1))} disabled={step === 1}>
          <ArrowLeft className="size-4" /> Back
        </Button>
        {step < TOTAL ? (
          <Button variant="accent" onClick={() => canNext && setStep((s) => s + 1)} disabled={!canNext}>
            Continue <ArrowRight className="size-4" />
          </Button>
        ) : (
          <Button variant="accent" onClick={() => setDone(true)}>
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
      <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
      <p className="mt-1.5 text-sm text-muted-foreground">{hint}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
        active ? "border-red bg-ink text-ivory" : "border-ink/15 text-muted-foreground hover:bg-ink/[0.05]",
      )}
    >
      {children}
    </button>
  );
}
