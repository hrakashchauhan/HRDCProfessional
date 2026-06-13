import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = { title: "Set a new password" };

export default function ResetPasswordPage() {
  return (
    <>
      <div className="mb-7">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">Set a new password</h1>
        <p className="mt-2 text-sm text-muted-foreground">Choose a strong password you don&apos;t use elsewhere.</p>
      </div>
      <AuthForm mode="reset" />
      <p className="mt-7 text-center text-sm text-muted-foreground">
        <Link href="/login" className="font-semibold text-red-deep hover:underline">
          Back to sign in
        </Link>
      </p>
    </>
  );
}
