import type { Metadata } from "next";
import Link from "next/link";
import { MailCheck } from "lucide-react";
import { VerifyEmailActions } from "@/components/auth/verify-email-actions";

export const metadata: Metadata = { title: "Verify your email" };

export default function VerifyEmailPage() {
  return (
    <div className="flex flex-col items-center gap-4 border-[3px] border-ink bg-cream p-7 text-center shadow-[5px_5px_0_#0a0a0a]">
      <span className="grid size-14 place-items-center border-[3px] border-ink bg-yellow text-ink shadow-[4px_4px_0_#0a0a0a]">
        <MailCheck className="size-7" strokeWidth={2.5} />
      </span>
      <h1 className="text-2xl font-black uppercase tracking-[-0.025em] text-foreground">Verify your email</h1>
      <p className="max-w-sm text-sm font-medium text-muted-foreground">
        We&apos;ve sent a verification link to your inbox. Click it to activate your HRDC account and unlock the full
        community.
      </p>
      <VerifyEmailActions />
      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
        Wrong address?{" "}
        <Link href="/signup" className="text-red underline-offset-4 hover:underline">
          Sign up again
        </Link>
      </p>
    </div>
  );
}
