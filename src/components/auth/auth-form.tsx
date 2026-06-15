"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/toast";
import { GoogleIcon, LinkedinIcon } from "@/components/brand/social-icons";

type Mode = "login" | "signup" | "forgot" | "reset";

const successCopy: Record<Mode, { title: string; body: string; cta: string; href: string }> = {
  signup: {
    title: "Account created",
    body: "Let's set up your HRDC profile so the community knows who you are.",
    cta: "Continue to setup",
    href: "/app/onboarding",
  },
  login: {
    title: "Signed in",
    body: "Welcome back. Taking you to your community feed.",
    cta: "Open the app",
    href: "/app",
  },
  forgot: {
    title: "Check your inbox",
    body: "If that email is registered, you'll receive a secure reset link in a few minutes.",
    cta: "Back to sign in",
    href: "/login",
  },
  reset: {
    title: "Password updated",
    body: "You can now sign in with your new password.",
    cta: "Go to sign in",
    href: "/login",
  },
};

/** Brutalist bordered input — matches the design system (no rounded, hard border + offset). */
function FieldInput({
  invalid,
  className = "",
  ...props
}: React.ComponentProps<"input"> & { invalid?: boolean }) {
  return (
    <input
      {...props}
      aria-invalid={invalid || undefined}
      className={[
        "h-11 w-full border-[3px] border-ink bg-paper px-3.5 text-sm font-medium text-ink",
        "shadow-[3px_3px_0_#0a0a0a] outline-none transition-all",
        "placeholder:text-muted-foreground placeholder:font-normal",
        "focus:translate-x-[3px] focus:translate-y-[3px] focus:shadow-none focus:bg-cream",
        "disabled:cursor-not-allowed disabled:opacity-50",
        invalid ? "border-red bg-red/5 shadow-[3px_3px_0_#e40303]" : "",
        className,
      ].join(" ")}
    />
  );
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const { toast } = useToast();
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(form: HTMLFormElement): Record<string, string> {
    const data = new FormData(form);
    const next: Record<string, string> = {};

    if (mode === "signup") {
      const name = String(data.get("name") ?? "").trim();
      if (name.length < 2) next.name = "Tell us your full name.";
    }

    if (mode !== "reset") {
      const email = String(data.get("email") ?? "").trim();
      if (!email) next.email = "Email is required.";
      else if (!EMAIL_RE.test(email)) next.email = "Enter a valid email address.";
    }

    if (mode !== "forgot") {
      const pw = String(data.get("password") ?? "");
      if (!pw) next.password = "Password is required.";
      else if (pw.length < 8) next.password = "Use at least 8 characters.";

      if (mode === "reset") {
        const confirm = String(data.get("confirm") ?? "");
        if (confirm !== pw) next.confirm = "Passwords don't match.";
      }
    }

    if (mode === "signup" && !data.get("terms")) {
      next.terms = "Please accept the Terms to continue.";
    }

    return next;
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const found = validate(form);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      toast(Object.values(found)[0], "error");
      const firstKey = Object.keys(found)[0];
      form.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    setTimeout(() => {
      setStatus("done");
      const verb =
        mode === "signup"
          ? "Account created"
          : mode === "login"
            ? "Signed in"
            : mode === "forgot"
              ? "Reset link sent"
              : "Password updated";
      toast(verb, "success");
    }, 700);
  }

  function clearError(key: string) {
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  if (status === "done") {
    const c = successCopy[mode];
    return (
      <div className="flex flex-col items-center gap-4 border-[3px] border-ink bg-cream p-7 text-center shadow-[5px_5px_0_#0a0a0a]">
        <span className="grid size-14 place-items-center border-[3px] border-ink bg-teal text-white shadow-[4px_4px_0_#0a0a0a]">
          <Check className="size-7" strokeWidth={3} />
        </span>
        <h2 className="text-2xl font-black uppercase tracking-[-0.025em] text-ink">{c.title}</h2>
        <p className="max-w-sm text-sm font-medium text-muted-foreground">{c.body}</p>
        <Button
          variant={mode === "signup" || mode === "login" ? "accent" : "outline"}
          size="lg"
          className="mt-1 w-full"
          onClick={() => router.push(c.href)}
        >
          {c.cta}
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
            <Button
              variant="outline"
              size="lg"
              type="button"
              className="w-full justify-center gap-3"
              onClick={() => toast("Social sign-in arrives with the backend.", "info")}
            >
              <GoogleIcon className="size-4" /> Continue with Google
            </Button>
            <Button
              variant="outline"
              size="lg"
              type="button"
              className="w-full justify-center gap-3"
              onClick={() => toast("Social sign-in arrives with the backend.", "info")}
            >
              <LinkedinIcon className="size-4 text-[#0A66C2]" /> Continue with LinkedIn
            </Button>
          </div>
          <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
            <span className="h-[3px] flex-1 bg-ink" /> or with email <span className="h-[3px] flex-1 bg-ink" />
          </div>
        </>
      )}

      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        {mode === "signup" && (
          <div className="flex flex-col gap-2">
            <Label htmlFor="name" className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]">
              Full name
            </Label>
            <FieldInput
              id="name"
              name="name"
              placeholder="Your name"
              autoComplete="name"
              invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
              onChange={() => clearError("name")}
            />
            {errors.name && (
              <p id="name-error" className="font-mono text-[11px] font-bold text-red">
                {errors.name}
              </p>
            )}
          </div>
        )}

        {mode !== "reset" && (
          <div className="flex flex-col gap-2">
            <Label htmlFor="email" className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]">
              Email
            </Label>
            <FieldInput
              id="email"
              name="email"
              type="email"
              placeholder="you@company.com"
              autoComplete="email"
              invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              onChange={() => clearError("email")}
            />
            {errors.email && (
              <p id="email-error" className="font-mono text-[11px] font-bold text-red">
                {errors.email}
              </p>
            )}
          </div>
        )}

        {mode !== "forgot" && (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password" className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]">
                {mode === "reset" ? "New password" : "Password"}
              </Label>
              {mode === "login" && (
                <Link
                  href="/forgot-password"
                  className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-red underline-offset-4 hover:underline"
                >
                  Forgot?
                </Link>
              )}
            </div>
            <div className="relative">
              <FieldInput
                id="password"
                name="password"
                type={show ? "text" : "password"}
                placeholder="At least 8 characters"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                className="pr-11"
                invalid={!!errors.password}
                aria-describedby={errors.password ? "password-error" : undefined}
                onChange={() => clearError("password")}
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                aria-label={show ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink hover:text-red"
              >
                {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            {errors.password && (
              <p id="password-error" className="font-mono text-[11px] font-bold text-red">
                {errors.password}
              </p>
            )}
          </div>
        )}

        {mode === "reset" && (
          <div className="flex flex-col gap-2">
            <Label htmlFor="confirm" className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]">
              Confirm new password
            </Label>
            <FieldInput
              id="confirm"
              name="confirm"
              type="password"
              placeholder="Re-enter password"
              autoComplete="new-password"
              invalid={!!errors.confirm}
              aria-describedby={errors.confirm ? "confirm-error" : undefined}
              onChange={() => clearError("confirm")}
            />
            {errors.confirm && (
              <p id="confirm-error" className="font-mono text-[11px] font-bold text-red">
                {errors.confirm}
              </p>
            )}
          </div>
        )}

        {mode === "signup" && (
          <div className="flex flex-col gap-1">
            <label className="flex items-start gap-2.5 text-sm font-medium text-muted-foreground">
              <input
                type="checkbox"
                name="terms"
                className="mt-0.5 size-4 shrink-0 accent-[var(--red)]"
                onChange={() => clearError("terms")}
              />
              <span>
                I agree to the{" "}
                <Link href="/policies/terms" className="font-bold text-red underline-offset-4 hover:underline">
                  Terms
                </Link>{" "}
                and{" "}
                <Link href="/policies/privacy" className="font-bold text-red underline-offset-4 hover:underline">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            {errors.terms && (
              <p className="font-mono text-[11px] font-bold text-red">{errors.terms}</p>
            )}
          </div>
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
