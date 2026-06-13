import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LinkedinIcon, YoutubeIcon, FacebookIcon } from "@/components/brand/social-icons";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { footerNav, policyNav, siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand + newsletter */}
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              India&apos;s largest community built by HRs, for HRs — bridging knowledge with practice, talent with
              opportunity, and people with a powerful network.
            </p>
            <form className="mt-6 flex max-w-sm items-center gap-2" aria-label="Newsletter signup">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <Input id="footer-email" type="email" placeholder="you@company.com" autoComplete="email" />
              <Button type="submit" variant="accent" size="icon" aria-label="Subscribe">
                <ArrowRight className="size-4" />
              </Button>
            </form>
            <div className="mt-6 flex items-center gap-2">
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
                <h3 className="text-sm font-semibold text-foreground">{col.title}</h3>
                <ul className="mt-4 space-y-3">
                  {col.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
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

        <Separator className="my-10" />

        <div className="flex flex-col gap-6">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {policyNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col items-start justify-between gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center">
            <p>© {siteConfig.founded}–2026 {siteConfig.name}. All rights reserved.</p>
            <p>Made in India · by HRs, for HRs.</p>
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
      className="grid size-9 place-items-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-brand-200 hover:text-foreground"
    >
      {children}
    </Link>
  );
}
