import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = { title: "Join free" };

export default function SignupPage() {
  return (
    <>
      <div className="mb-7">
        <span className="inline-block border-[3px] border-ink bg-teal px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-[4px_4px_0_#0a0a0a]">
          Join free
        </span>
        <h1 className="mt-5 text-4xl font-black uppercase leading-[0.95] tracking-[-0.025em] text-foreground">
          Join HRDC
        </h1>
        <p className="mt-3 text-sm font-medium text-muted-foreground">
          Create your account and join 3,20,000+ HR professionals.
        </p>
      </div>
      <AuthForm mode="signup" />
      <p className="mt-7 text-center text-sm font-medium text-muted-foreground">
        Already a member?{" "}
        <Link href="/login" className="font-bold text-red underline-offset-4 hover:underline">
          Sign in
        </Link>
      </p>
    </>
  );
}
