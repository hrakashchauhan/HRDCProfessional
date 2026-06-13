import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";
import { DevSignIn } from "@/components/auth/dev-sign-in";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <>
      <div className="mb-7">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">Welcome back</h1>
        <p className="mt-2 text-sm text-muted-foreground">Sign in to your HRDC community account.</p>
      </div>
      <AuthForm mode="login" />
      <DevSignIn />
      <p className="mt-7 text-center text-sm text-muted-foreground">
        New to HRDC?{" "}
        <Link href="/signup" className="font-semibold text-red-deep hover:underline">
          Join free
        </Link>
      </p>
    </>
  );
}
