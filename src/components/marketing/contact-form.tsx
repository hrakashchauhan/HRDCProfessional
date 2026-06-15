"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";
import { HR_DOMAINS } from "@/lib/data";

type Status = "idle" | "submitting" | "done";
type Errors = Partial<Record<"name" | "email" | "role" | "message", string>>;

const fieldClass =
  "flex h-11 w-full border-[3px] border-ink bg-paper px-3.5 text-sm font-medium text-ink shadow-[3px_3px_0_#0a0a0a] transition-all placeholder:text-muted-foreground focus-visible:outline-none focus-visible:-translate-x-0.5 focus-visible:-translate-y-0.5 focus-visible:shadow-[5px_5px_0_#0a0a0a] aria-[invalid=true]:border-red aria-[invalid=true]:shadow-[3px_3px_0_#e40303]";
const selectClass = fieldClass;
const labelClass = "font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink";

/**
 * Brutalist contact form with inline client validation + optimistic success.
 * Mock-only: no network — fires a success toast and swaps to a done panel.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const { toast } = useToast();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const role = String(data.get("role") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Please tell us your name.";
    if (!email) next.email = "An email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email address.";
    if (!role) next.role = "Please pick what describes you.";
    if (!message) next.message = "Add a short message.";
    else if (message.length < 10) next.message = "A little more detail helps (min 10 characters).";

    setErrors(next);
    if (Object.keys(next).length > 0) {
      toast("Please fix the highlighted fields.", "error");
      return;
    }

    setStatus("submitting");
    // Simulated submit — wired to a real route handler in a later phase.
    setTimeout(() => {
      setStatus("done");
      toast("Message sent — we'll be in touch soon!", "success");
    }, 700);
  }

  if (status === "done") {
    return (
      <div className="flex flex-col items-center gap-4 border-[3px] border-ink bg-teal p-10 text-center text-white shadow-[5px_5px_0_#0a0a0a]">
        <span className="grid size-14 place-items-center border-[3px] border-ink bg-paper text-ink">
          <Check className="size-7" />
        </span>
        <h3 className="text-2xl font-black uppercase tracking-[-0.01em]">Thanks — we&apos;ve got it.</h3>
        <p className="max-w-sm text-sm font-medium text-white/85">
          A member of the HRDC team will get back to you soon. In the meantime, why not join the community?
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="border-[3px] border-ink bg-card p-6 shadow-[5px_5px_0_#0a0a0a] sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name" className={labelClass}>
            Full name
          </Label>
          <Input
            id="name"
            name="name"
            required
            placeholder="Your name"
            autoComplete="name"
            className={fieldClass}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className="font-mono text-[11px] font-bold text-red">
              {errors.name}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="email" className={labelClass}>
            Email
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@company.com"
            autoComplete="email"
            className={fieldClass}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="font-mono text-[11px] font-bold text-red">
              {errors.email}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="role" className={labelClass}>
            I am a…
          </Label>
          <select
            id="role"
            name="role"
            required
            defaultValue=""
            className={selectClass}
            aria-invalid={errors.role ? true : undefined}
            aria-describedby={errors.role ? "role-error" : undefined}
          >
            <option value="" disabled>
              Select one
            </option>
            <option>HR Professional</option>
            <option>HR Leader / Mentor</option>
            <option>Company / Recruiter</option>
            <option>Other</option>
          </select>
          {errors.role && (
            <p id="role-error" className="font-mono text-[11px] font-bold text-red">
              {errors.role}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="domain" className={labelClass}>
            HR domain
          </Label>
          <select id="domain" name="domain" defaultValue="" className={selectClass}>
            <option value="">Not applicable</option>
            {HR_DOMAINS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-2">
        <Label htmlFor="message" className={labelClass}>
          Message
        </Label>
        <Textarea
          id="message"
          name="message"
          required
          placeholder="How can we help?"
          rows={5}
          className="border-[3px] border-ink bg-paper px-3.5 py-2.5 text-sm font-medium text-ink shadow-[3px_3px_0_#0a0a0a] transition-all placeholder:text-muted-foreground focus-visible:outline-none focus-visible:-translate-x-0.5 focus-visible:-translate-y-0.5 focus-visible:shadow-[5px_5px_0_#0a0a0a] aria-[invalid=true]:border-red aria-[invalid=true]:shadow-[3px_3px_0_#e40303]"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <p id="message-error" className="font-mono text-[11px] font-bold text-red">
            {errors.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        variant="accent"
        size="lg"
        className="mt-6 w-full sm:w-auto"
        disabled={status === "submitting"}
      >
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
