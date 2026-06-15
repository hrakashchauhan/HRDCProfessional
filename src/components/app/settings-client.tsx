"use client";

import { useState } from "react";
import {
  User,
  IdCard,
  Bell,
  ShieldCheck,
  Lock,
  Save,
  QrCode,
  Check,
  X,
  Plus,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AppPageHeader } from "@/components/app/app-page-header";
import { useToast } from "@/components/ui/toast";
import { HR_DOMAINS } from "@/lib/data";
import type { HrDomain } from "@/lib/data/types";

export type SettingsUser = {
  name: string;
  email: string;
  handle: string;
  headline: string;
  location: string;
  about: string;
  domains: HrDomain[];
  skills: string[];
};

type TabKey = "account" | "profile" | "notifications" | "privacy" | "security";

const TABS: { key: TabKey; label: string; icon: LucideIcon }[] = [
  { key: "account", label: "Account", icon: User },
  { key: "profile", label: "Profile", icon: IdCard },
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "privacy", label: "Privacy", icon: ShieldCheck },
  { key: "security", label: "Security", icon: Lock },
];

export function SettingsClient({ user }: { user: SettingsUser }) {
  const { toast } = useToast();
  const [tab, setTab] = useState<TabKey>("account");

  // Account
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [headline, setHeadline] = useState(user.headline);
  const [location, setLocation] = useState(user.location);

  // Profile
  const [about, setAbout] = useState(user.about);
  const [domains, setDomains] = useState<HrDomain[]>(user.domains);
  const [skills, setSkills] = useState<string[]>(user.skills);
  const [skillDraft, setSkillDraft] = useState("");

  // Notifications
  const [notif, setNotif] = useState({
    jobAlerts: true,
    eventReminders: true,
    feedReplies: true,
    mentions: true,
    weeklyDigest: false,
    productNews: false,
  });

  // Privacy
  const [privacy, setPrivacy] = useState({
    publicProfile: true,
    showEmail: false,
    showInSearch: true,
    showActivity: true,
  });

  // Security
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [twoFAEnabled, setTwoFAEnabled] = useState(false);
  const [twoFASetup, setTwoFASetup] = useState(false);
  const [otp, setOtp] = useState("");

  function toggleDomain(d: HrDomain) {
    setDomains((prev) => (prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]));
  }

  function addSkill() {
    const s = skillDraft.trim();
    if (!s || skills.some((x) => x.toLowerCase() === s.toLowerCase())) {
      setSkillDraft("");
      return;
    }
    setSkills((prev) => [...prev, s]);
    setSkillDraft("");
  }

  function removeSkill(s: string) {
    setSkills((prev) => prev.filter((x) => x !== s));
  }

  function save(section: string) {
    toast(`Saved ${section}`, "success");
  }

  function changePassword() {
    if (!pw.current || !pw.next || !pw.confirm) {
      toast("Fill in every password field", "error");
      return;
    }
    if (pw.next !== pw.confirm) {
      toast("New passwords don't match", "error");
      return;
    }
    setPw({ current: "", next: "", confirm: "" });
    toast("Saved — password changed", "success");
  }

  function verify2FA() {
    if (otp.replace(/\s/g, "").length !== 6) {
      toast("Enter the 6-digit code", "error");
      return;
    }
    setTwoFAEnabled(true);
    setTwoFASetup(false);
    setOtp("");
    toast("Saved — two-factor authentication enabled", "success");
  }

  function disable2FA() {
    setTwoFAEnabled(false);
    setTwoFASetup(false);
    setOtp("");
    toast("Two-factor authentication disabled", "info");
  }

  return (
    <div className="mx-auto max-w-4xl">
      <AppPageHeader
        eyebrow="Settings"
        title="Settings"
        description="Manage your account, profile, notifications, privacy and security — all in one place."
      />

      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        {/* Tab rail */}
        <nav aria-label="Settings sections" className="lg:sticky lg:top-6 lg:self-start">
          <ul
            role="tablist"
            aria-orientation="vertical"
            className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {TABS.map((t) => {
              const active = tab === t.key;
              const Icon = t.icon;
              return (
                <li key={t.key} className="shrink-0">
                  <button
                    role="tab"
                    id={`tab-${t.key}`}
                    aria-selected={active}
                    aria-controls={`panel-${t.key}`}
                    onClick={() => setTab(t.key)}
                    className={cn(
                      "flex w-full items-center gap-2 border-[3px] border-ink px-3 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] transition-all",
                      active
                        ? "bg-ink text-paper shadow-none"
                        : "bg-paper text-ink shadow-[3px_3px_0_#0a0a0a] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none",
                    )}
                  >
                    <Icon className="size-4" aria-hidden /> {t.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Panels */}
        <div className="min-w-0">
          {tab === "account" && (
            <Panel id="account" title="Account" description="Your core identity on the platform.">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="set-name" label="Full name">
                  <TextInput id="set-name" value={name} onChange={setName} />
                </Field>
                <Field id="set-email" label="Email address">
                  <TextInput id="set-email" type="email" value={email} onChange={setEmail} />
                </Field>
                <Field id="set-headline" label="Headline" className="sm:col-span-2">
                  <TextInput
                    id="set-headline"
                    value={headline}
                    onChange={setHeadline}
                    placeholder="e.g. Talent Acquisition Lead"
                  />
                </Field>
                <Field id="set-location" label="Location" className="sm:col-span-2">
                  <TextInput
                    id="set-location"
                    value={location}
                    onChange={setLocation}
                    placeholder="City, State"
                  />
                </Field>
              </div>
              <SaveBar onSave={() => save("account details")} />
            </Panel>
          )}

          {tab === "profile" && (
            <Panel id="profile" title="Profile" description="How you show up across the community.">
              <Field id="set-about" label="About">
                <textarea
                  id="set-about"
                  value={about}
                  onChange={(e) => setAbout(e.target.value)}
                  rows={5}
                  className="w-full resize-none border-[3px] border-ink bg-paper px-3 py-2.5 text-sm font-medium text-ink placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  placeholder="Tell the community about yourself…"
                />
              </Field>

              <fieldset className="mt-6">
                <legend className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink">
                  HR domains
                </legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {HR_DOMAINS.map((d) => {
                    const on = domains.includes(d);
                    return (
                      <button
                        key={d}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggleDomain(d)}
                        className={cn(
                          "inline-flex items-center gap-1.5 border-[3px] border-ink px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] transition-all",
                          on
                            ? "bg-cobalt text-white shadow-none"
                            : "bg-paper text-ink shadow-[3px_3px_0_#0a0a0a] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none",
                        )}
                      >
                        {on && <Check className="size-3.5" aria-hidden />}
                        {d}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset className="mt-6">
                <legend className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink">
                  Skills
                </legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {skills.length === 0 && (
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                      No skills yet — add one below.
                    </p>
                  )}
                  {skills.map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center gap-1.5 border-2 border-ink bg-yellow px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-ink"
                    >
                      {s}
                      <button
                        type="button"
                        onClick={() => removeSkill(s)}
                        aria-label={`Remove ${s}`}
                        className="grid size-4 place-items-center border border-ink bg-paper text-ink hover:bg-red hover:text-white"
                      >
                        <X className="size-3" aria-hidden />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="mt-3 flex gap-2">
                  <label htmlFor="set-skill" className="sr-only">
                    Add a skill
                  </label>
                  <input
                    id="set-skill"
                    value={skillDraft}
                    onChange={(e) => setSkillDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addSkill();
                      }
                    }}
                    placeholder="Add a skill…"
                    className="h-11 max-w-xs flex-1 border-[3px] border-ink bg-paper px-3 text-sm font-medium text-ink placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  <Button type="button" variant="secondary" size="default" onClick={addSkill}>
                    <Plus className="size-4" aria-hidden /> Add
                  </Button>
                </div>
              </fieldset>

              <SaveBar onSave={() => save("profile")} />
            </Panel>
          )}

          {tab === "notifications" && (
            <Panel
              id="notifications"
              title="Notifications"
              description="Choose what lands in your inbox and on-platform."
            >
              <div className="flex flex-col divide-y-[3px] divide-ink border-[3px] border-ink bg-paper shadow-[5px_5px_0_#0a0a0a]">
                <Toggle
                  label="Job alerts"
                  hint="New roles matching your domains."
                  checked={notif.jobAlerts}
                  onChange={(v) => setNotif((s) => ({ ...s, jobAlerts: v }))}
                />
                <Toggle
                  label="Event reminders"
                  hint="Before events you've registered for."
                  checked={notif.eventReminders}
                  onChange={(v) => setNotif((s) => ({ ...s, eventReminders: v }))}
                />
                <Toggle
                  label="Feed replies"
                  hint="When someone comments on your posts."
                  checked={notif.feedReplies}
                  onChange={(v) => setNotif((s) => ({ ...s, feedReplies: v }))}
                />
                <Toggle
                  label="Mentions"
                  hint="When someone @mentions you."
                  checked={notif.mentions}
                  onChange={(v) => setNotif((s) => ({ ...s, mentions: v }))}
                />
                <Toggle
                  label="Weekly digest"
                  hint="A Monday roundup of the community."
                  checked={notif.weeklyDigest}
                  onChange={(v) => setNotif((s) => ({ ...s, weeklyDigest: v }))}
                />
                <Toggle
                  label="Product news"
                  hint="Occasional updates about new features."
                  checked={notif.productNews}
                  onChange={(v) => setNotif((s) => ({ ...s, productNews: v }))}
                />
              </div>
              <SaveBar onSave={() => save("notification preferences")} />
            </Panel>
          )}

          {tab === "privacy" && (
            <Panel
              id="privacy"
              title="Privacy"
              description="Control who can see you and your activity."
            >
              <div className="flex flex-col divide-y-[3px] divide-ink border-[3px] border-ink bg-paper shadow-[5px_5px_0_#0a0a0a]">
                <Toggle
                  label="Public profile"
                  hint="Anyone on the platform can view your profile."
                  checked={privacy.publicProfile}
                  onChange={(v) => setPrivacy((s) => ({ ...s, publicProfile: v }))}
                />
                <Toggle
                  label="Show email"
                  hint="Display your email on your public profile."
                  checked={privacy.showEmail}
                  onChange={(v) => setPrivacy((s) => ({ ...s, showEmail: v }))}
                />
                <Toggle
                  label="Appear in search"
                  hint="Let members find you via global search."
                  checked={privacy.showInSearch}
                  onChange={(v) => setPrivacy((s) => ({ ...s, showInSearch: v }))}
                />
                <Toggle
                  label="Show activity"
                  hint="Display your posts and reactions on your profile."
                  checked={privacy.showActivity}
                  onChange={(v) => setPrivacy((s) => ({ ...s, showActivity: v }))}
                />
              </div>
              <SaveBar onSave={() => save("privacy settings")} />
            </Panel>
          )}

          {tab === "security" && (
            <Panel
              id="security"
              title="Security"
              description="Keep your account locked down."
            >
              {/* Change password */}
              <section
                aria-label="Change password"
                className="border-[3px] border-ink bg-paper p-5 shadow-[5px_5px_0_#0a0a0a]"
              >
                <h3 className="text-base font-black uppercase tracking-tight text-foreground">
                  Change password
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  <Field id="pw-current" label="Current">
                    <TextInput
                      id="pw-current"
                      type="password"
                      value={pw.current}
                      onChange={(v) => setPw((s) => ({ ...s, current: v }))}
                      placeholder="••••••••"
                    />
                  </Field>
                  <Field id="pw-next" label="New">
                    <TextInput
                      id="pw-next"
                      type="password"
                      value={pw.next}
                      onChange={(v) => setPw((s) => ({ ...s, next: v }))}
                      placeholder="••••••••"
                    />
                  </Field>
                  <Field id="pw-confirm" label="Confirm">
                    <TextInput
                      id="pw-confirm"
                      type="password"
                      value={pw.confirm}
                      onChange={(v) => setPw((s) => ({ ...s, confirm: v }))}
                      placeholder="••••••••"
                    />
                  </Field>
                </div>
                <div className="mt-5">
                  <Button type="button" variant="default" onClick={changePassword}>
                    <Lock className="size-4" aria-hidden /> Change password
                  </Button>
                </div>
              </section>

              {/* Two-factor authentication */}
              <section
                aria-label="Two-factor authentication"
                className="mt-6 border-[3px] border-ink bg-cream p-5 shadow-[5px_5px_0_#0a0a0a]"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-black uppercase tracking-tight text-foreground">
                      Two-factor authentication
                    </h3>
                    <p className="mt-1 max-w-md text-sm font-medium text-muted-foreground">
                      Add a TOTP authenticator app for a second layer of security at sign-in.
                    </p>
                  </div>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 border-2 border-ink px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em]",
                      twoFAEnabled ? "bg-teal text-white" : "bg-paper text-ink",
                    )}
                  >
                    {twoFAEnabled ? (
                      <>
                        <Check className="size-3" aria-hidden /> Enabled
                      </>
                    ) : (
                      "Disabled"
                    )}
                  </span>
                </div>

                {!twoFAEnabled && !twoFASetup && (
                  <div className="mt-5">
                    <Button type="button" variant="accent" onClick={() => setTwoFASetup(true)}>
                      <ShieldCheck className="size-4" aria-hidden /> Enable 2FA
                    </Button>
                  </div>
                )}

                {twoFASetup && (
                  <div className="mt-5 grid gap-5 sm:grid-cols-[auto_1fr]">
                    {/* Fake QR placeholder */}
                    <div
                      className="grid size-40 place-items-center border-[3px] border-ink bg-paper shadow-[4px_4px_0_#0a0a0a]"
                      role="img"
                      aria-label="QR code placeholder — scan with your authenticator app"
                    >
                      <QrCode className="size-20 text-ink" aria-hidden />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-foreground">
                        1. Scan the QR code with your authenticator app.
                      </p>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                        Or enter setup key:{" "}
                        <span className="text-ink">JBSWY3DPEHPK3PXP</span>
                      </p>
                      <p className="mt-4 text-sm font-bold text-foreground">
                        2. Enter the 6-digit code to verify.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <label htmlFor="otp" className="sr-only">
                          Verification code
                        </label>
                        <input
                          id="otp"
                          inputMode="numeric"
                          autoComplete="one-time-code"
                          value={otp}
                          onChange={(e) => setOtp(e.target.value.replace(/[^\d ]/g, "").slice(0, 7))}
                          placeholder="123 456"
                          className="h-11 w-36 border-[3px] border-ink bg-paper px-3 text-center font-mono text-base font-bold tracking-[0.3em] text-ink placeholder:tracking-[0.3em] placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        />
                        <Button type="button" variant="default" onClick={verify2FA}>
                          <Check className="size-4" aria-hidden /> Verify &amp; enable
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          onClick={() => {
                            setTwoFASetup(false);
                            setOtp("");
                          }}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                {twoFAEnabled && (
                  <div className="mt-5">
                    <Button type="button" variant="outline" onClick={disable2FA}>
                      <X className="size-4" aria-hidden /> Disable 2FA
                    </Button>
                  </div>
                )}
              </section>
            </Panel>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- Primitives ------------------------------- */

function Panel({
  id,
  title,
  description,
  children,
}: {
  id: TabKey;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section
      role="tabpanel"
      id={`panel-${id}`}
      aria-labelledby={`tab-${id}`}
      tabIndex={0}
      className="focus-visible:outline-none"
    >
      <div className="mb-5">
        <h2 className="text-xl font-black uppercase tracking-[-0.025em] text-foreground">{title}</h2>
        <p className="mt-1 text-sm font-medium text-muted-foreground">{description}</p>
      </div>
      {children}
    </section>
  );
}

function Field({
  id,
  label,
  className,
  children,
}: {
  id: string;
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function TextInput({
  id,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="h-11 w-full border-[3px] border-ink bg-paper px-3 text-sm font-medium text-ink placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    />
  );
}

function Toggle({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 p-4">
      <div className="min-w-0">
        <p className="text-sm font-black tracking-tight text-foreground">{label}</p>
        <p className="mt-0.5 text-sm font-medium text-muted-foreground">{hint}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative inline-flex h-7 w-12 shrink-0 items-center border-[3px] border-ink transition-colors",
          checked ? "bg-teal" : "bg-paper",
        )}
      >
        <span
          className={cn(
            "block size-4 border-2 border-ink bg-paper transition-transform",
            checked ? "translate-x-[22px]" : "translate-x-[2px]",
          )}
        />
      </button>
    </div>
  );
}

function SaveBar({ onSave }: { onSave: () => void }) {
  return (
    <div className="mt-6 flex justify-end border-t-[3px] border-ink pt-5">
      <Button type="button" variant="accent" onClick={onSave}>
        <Save className="size-4" aria-hidden /> Save changes
      </Button>
    </div>
  );
}
