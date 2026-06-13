import type { Metadata } from "next";
import Link from "next/link";
import { MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Verify your email" };

export default function VerifyEmailPage() {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <span className="grid size-14 place-items-center rounded-full bg-brand-50 text-brand">
        <MailCheck className="size-7" />
      </span>
      <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">Verify your email</h1>
      <p className="max-w-sm text-sm text-muted-foreground">
        We&apos;ve sent a verification link to your inbox. Click it to activate your HRDC account and unlock the full
        community.
      </p>
      <div className="mt-2 flex w-full flex-col gap-3">
        <Button variant="accent" size="lg" type="button">
          Resend verification email
        </Button>
        <Button asChild variant="ghost" size="lg">
          <Link href="/login">Back to sign in</Link>
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">
        Wrong address?{" "}
        <Link href="/signup" className="font-medium text-red-deep hover:underline">
          Sign up again
        </Link>
      </p>
    </div>
  );
}
