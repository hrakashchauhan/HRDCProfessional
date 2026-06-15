import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";
import { DevSignIn } from "@/components/auth/dev-sign-in";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <>
      <div className="mb-7">
        <span className="inline-block border-[3px] border-ink bg-yellow px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink shadow-[4px_4px_0_#0a0a0a]">
          Welcome back
        </span>
        <h1 className="mt-5 text-4xl font-black uppercase leading-[0.95] tracking-[-0.025em] text-foreground">
          Sign in
        </h1>
        <p className="mt-3 text-sm font-medium text-muted-foreground">
          Sign in to your HRDC community account.
        </p>
      </div>
      <AuthForm mode="login" />
      <DevSignIn />
      <p className="mt-7 text-center text-sm font-medium text-muted-foreground">
        New to HRDC?{" "}
        <Link href="/signup" className="font-bold text-red underline-offset-4 hover:underline">
          Join free
        </Link>
      </p>
    </>
  );
}
