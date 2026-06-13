"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GoogleIcon, LinkedinIcon } from "@/components/brand/social-icons";

type Mode = "login" | "signup" | "forgot" | "reset";

const successCopy: Record<Mode, { title: string; body: string }> = {
  signup: {
    title: "You're on the early list",
    body: "Accounts open soon — we'll email you the moment your HRDC profile is ready to set up.",
  },
  login: {
    title: "Almost there",
    body: "The member app is coming online shortly. We've noted your interest and will email you when sign-in is live.",
  },
  forgot: {
    title: "Check your inbox",
    body: "If that email is registered, you'll receive a secure reset link in a few minutes.",
  },
  reset: { title: "Password updated", body: "You can now sign in with your new password." },
};

export function AuthForm({ mode }: { mode: Mode }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");
  const [show, setShow] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    setStatus("submitting");
    setTimeout(() => setStatus("done"), 700);
  }

  if (status === "done") {
    const c = successCopy[mode];
    return (
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="grid size-12 place-items-center rounded-full bg-tag-teal text-tag-teal-foreground">
          <Check className="size-6" />
        </span>
        <h2 className="font-display text-2xl font-semibold text-foreground">{c.title}</h2>
        <p className="max-w-sm text-sm text-muted-foreground">{c.body}</p>
        <Button asChild variant="outline" size="lg" className="mt-2">
          <Link href="/">Back to home</Link>
        </Button>
      </div>
    );
  }

  const showSocial = mode === "login" || mode === "signup";

  return (
    <div className="flex flex-col gap-6">
      {showSocial && (
        <>
          <div className="grid gap-3">
            <Button variant="outline" size="lg" type="button" className="w-full justify-center gap-3">
              <GoogleIcon className="size-4" /> Continue with Google
            </Button>
            <Button variant="outline" size="lg" type="button" className="w-full justify-center gap-3">
              <LinkedinIcon className="size-4 text-[#0A66C2]" /> Continue with LinkedIn
            </Button>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" /> or with email <span className="h-px flex-1 bg-border" />
          </div>
        </>
      )}

      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        {mode === "signup" && (
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" name="name" required placeholder="Your name" autoComplete="name" />
          </div>
        )}

        {mode !== "reset" && (
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" required placeholder="you@company.com" autoComplete="email" />
          </div>
        )}

        {mode !== "forgot" && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">{mode === "reset" ? "New password" : "Password"}</Label>
              {mode === "login" && (
                <Link href="/forgot-password" className="text-xs font-medium text-red-deep hover:underline">
                  Forgot?
                </Link>
              )}
            </div>
            <div className="relative">
              <Input
                id="password"
                name="password"
                type={show ? "text" : "password"}
                required
                minLength={8}
                placeholder="At least 8 characters"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                aria-label={show ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>
        )}

        {mode === "reset" && (
          <div className="flex flex-col gap-2">
            <Label htmlFor="confirm">Confirm new password</Label>
            <Input id="confirm" name="confirm" type="password" required minLength={8} placeholder="Re-enter password" autoComplete="new-password" />
          </div>
        )}

        {mode === "signup" && (
          <label className="flex items-start gap-2.5 text-sm text-muted-foreground">
            <input type="checkbox" required className="mt-0.5 size-4 accent-[var(--red)]" />
            <span>
              I agree to the{" "}
              <Link href="/policies/terms" className="font-medium text-red-deep hover:underline">
                Terms
              </Link>{" "}
              and{" "}
              <Link href="/policies/privacy" className="font-medium text-red-deep hover:underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
        )}

        <Button type="submit" variant="accent" size="lg" className="mt-1 w-full" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 className="size-4 animate-spin" /> Please wait…
            </>
          ) : mode === "login" ? (
            "Sign in"
          ) : mode === "signup" ? (
            "Create my free account"
          ) : mode === "forgot" ? (
            "Send reset link"
          ) : (
            "Update password"
          )}
        </Button>
      </form>
    </div>
  );
}
