import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LinkedinIcon, YoutubeIcon, FacebookIcon } from "@/components/brand/social-icons";
import { Logo } from "@/components/brand/logo";
import { Input } from "@/components/ui/input";
import { footerNav, policyNav, siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t-[3px] border-ink bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand + newsletter */}
          <div className="lg:col-span-4">
            {/* Inverted logo for dark bg */}
            <Link
              href="/"
              className="inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow"
            >
              <span className="grid size-9 place-items-center border-2 border-yellow bg-yellow shadow-[3px_3px_0_#e40303]">
                <span className="text-base font-black leading-none text-ink">★</span>
              </span>
              <span className="text-lg font-black tracking-tight text-white">
                HRDC<span className="text-red">*</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm font-medium leading-relaxed text-white/50">
              India&apos;s largest community built by HRs, for HRs — bridging knowledge with practice, talent
              with opportunity.
            </p>
            <form className="mt-6 flex max-w-sm items-center gap-0" aria-label="Newsletter signup">
              <label htmlFor="footer-email" className="sr-only">Email address</label>
              <Input
                id="footer-email"
                type="email"
                placeholder="you@company.com"
                autoComplete="email"
                className="rounded-none border-2 border-white/30 bg-white/10 text-white placeholder:text-white/40 focus:border-yellow"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="border-2 border-yellow bg-yellow px-4 py-2.5 font-mono text-sm font-black text-ink transition-all hover:bg-yellow/90"
              >
                <ArrowRight className="size-4" />
              </button>
            </form>
            <div className="mt-6 flex items-center gap-3">
              <SocialLink href={siteConfig.socials.linkedin} label="LinkedIn">
                <LinkedinIcon className="size-4" />
              </SocialLink>
              <SocialLink href={siteConfig.socials.youtube} label="YouTube">
                <YoutubeIcon className="size-4" />
              </SocialLink>
              <SocialLink href={siteConfig.socials.facebook} label="Facebook">
                <FacebookIcon className="size-4" />
              </SocialLink>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {footerNav.map((col) => (
              <div key={col.title}>
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-yellow">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {col.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-sm font-medium text-white/50 transition-colors hover:text-yellow"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="my-10 h-[3px] bg-white/10" />

        <div className="flex flex-col gap-5">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {policyNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-xs font-medium text-white/35 transition-colors hover:text-white/70"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col items-start justify-between gap-2 font-mono text-xs text-white/30 sm:flex-row sm:items-center">
            <p>© {siteConfig.founded}–2026 {siteConfig.name}. All rights reserved.</p>
            <p>MADE IN INDIA · BY HRs, FOR HRs.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid size-9 place-items-center border-2 border-white/20 text-white/50 transition-colors hover:border-yellow hover:text-yellow"
    >
      {children}
    </Link>
  );
}
