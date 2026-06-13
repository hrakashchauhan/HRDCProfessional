import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = { title: "Join free" };

export default function SignupPage() {
  return (
    <>
      <div className="mb-7">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">Join HRDC — free</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Create your account and join 3,20,000+ HR professionals.
        </p>
      </div>
      <AuthForm mode="signup" />
      <p className="mt-7 text-center text-sm text-muted-foreground">
        Already a member?{" "}
        <Link href="/login" className="font-semibold text-red-deep hover:underline">
          Sign in
        </Link>
      </p>
    </>
  );
}
