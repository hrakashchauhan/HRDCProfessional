"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { HR_DOMAINS } from "@/lib/data";

/**
 * Visual contact form with inline validation + optimistic success state.
 * Wired to a real endpoint (Resend/Route Handler) in a later phase.
 */
export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    setStatus("submitting");
    // Simulated submit — replaced by a real action in B2.
    setTimeout(() => setStatus("done"), 700);
  }

  if (status === "done") {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-10 text-center shadow-soft">
        <span className="grid size-12 place-items-center rounded-full bg-tag-teal text-tag-teal-foreground">
          <Check className="size-6" />
        </span>
        <h3 className="font-display text-xl font-semibold text-foreground">Thanks — we&apos;ve got it.</h3>
        <p className="max-w-sm text-sm text-muted-foreground">
          A member of the HRDC team will get back to you soon. In the meantime, why not join the community?
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" name="name" required placeholder="Your name" autoComplete="name" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required placeholder="you@company.com" autoComplete="email" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="role">I am a…</Label>
          <select
            id="role"
            name="role"
            required
            defaultValue=""
            className="flex h-11 w-full rounded-xl border border-input bg-card px-3.5 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="" disabled>
              Select one
            </option>
            <option>HR Professional</option>
            <option>HR Leader / Mentor</option>
            <option>Company / Recruiter</option>
            <option>Other</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="domain">HR domain</Label>
          <select
            id="domain"
            name="domain"
            defaultValue=""
            className="flex h-11 w-full rounded-xl border border-input bg-card px-3.5 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="">Not applicable</option>
            {HR_DOMAINS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-2">
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" name="message" required placeholder="How can we help?" rows={5} />
      </div>
      <Button type="submit" variant="accent" size="lg" className="mt-6 w-full sm:w-auto" disabled={status === "submitting"}>
        {status === "submitting" ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Sending…
          </>
        ) : (
          "Send message"
        )}
      </Button>
    </form>
  );
}
