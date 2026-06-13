import type { Metadata } from "next";
import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/marketing/page-header";
import { JobsExplorer } from "@/components/marketing/jobs-explorer";
import { getAllJobs } from "@/lib/data";

export const metadata: Metadata = {
  title: "HR Jobs",
  description:
    "Browse verified, HR-exclusive roles across India — recruitment, payroll, L&D, HRBP, compliance and more. Save and apply free as a member.",
};

export default function JobsPage() {
  const jobs = getAllJobs();
  return (
    <>
      <PageHeader
        eyebrow="HR-Exclusive Job Hub"
        title={
          <>
            Verified HR roles. <span className="red-accent font-semibold">Zero noise.</span>
          </>
        }
        lede="Every role here is HR-specific and verified before it goes live. Browse as a guest — sign in free to save roles, apply, and track your applications."
      >
        <Button asChild variant="accent" size="lg">
          <Link href="/signup">Sign in to apply</Link>
        </Button>
      </PageHeader>

      <Section>
        <Container>
          <JobsExplorer jobs={jobs} />
        </Container>
      </Section>
    </>
  );
}
