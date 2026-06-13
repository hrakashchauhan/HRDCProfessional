import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { OnboardingWizard } from "@/components/app/onboarding-wizard";

export const metadata: Metadata = { title: "Welcome — set up your profile" };

export default function OnboardingPage() {
  return (
    <div className="mx-auto max-w-xl py-4">
      <Card className="p-6 sm:p-8">
        <OnboardingWizard />
      </Card>
    </div>
  );
}
