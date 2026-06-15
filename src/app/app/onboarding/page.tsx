import type { Metadata } from "next";
import { OnboardingWizard } from "@/components/app/onboarding-wizard";

export const metadata: Metadata = { title: "Welcome — set up your profile" };

export default function OnboardingPage() {
  return (
    <div className="mx-auto max-w-2xl py-2">
      <span className="inline-block border-[3px] border-ink bg-yellow px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink">
        Welcome aboard
      </span>
      <h1 className="mt-4 text-3xl font-black uppercase tracking-[-0.025em] text-foreground sm:text-4xl">
        Set up your profile
      </h1>
      <p className="mt-2 max-w-xl text-sm font-medium text-muted-foreground">
        Four quick steps so we can tailor jobs, mentors, and events to you.
      </p>
      <div className="mt-6 border-[3px] border-ink bg-paper p-6 shadow-[5px_5px_0_#0a0a0a] sm:p-8">
        <OnboardingWizard />
      </div>
    </div>
  );
}
