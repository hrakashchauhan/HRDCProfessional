import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { PageHeader } from "@/components/marketing/page-header";
import { ContactForm } from "@/components/marketing/contact-form";
import { LinkedinIcon, YoutubeIcon, FacebookIcon } from "@/components/brand/social-icons";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the HRDC Professional team, or join India's largest HR community.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact & join"
        title={
          <>
            Let&apos;s talk. Or better — <span className="red-accent font-semibold">come join us.</span>
          </>
        }
        lede="Questions about the community, partnerships, or posting a job? Drop us a line. Or skip the form and join 3,20,000+ HR professionals today."
      />

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <aside className="lg:col-span-5">
              <div className="flex flex-col gap-6">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-colors hover:border-brand-200"
                >
                  <span className="grid size-11 place-items-center rounded-lg bg-primary text-primary-foreground">
                    <Mail className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-foreground">Email us</span>
                    <span className="block text-sm text-muted-foreground">{siteConfig.email}</span>
                  </span>
                </a>

                <a
                  href={siteConfig.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-colors hover:border-brand-200"
                >
                  <span className="grid size-11 place-items-center rounded-lg bg-tag-teal text-tag-teal-foreground">
                    <MessageCircle className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-foreground">Join a WhatsApp group</span>
                    <span className="block text-sm text-muted-foreground">Active communities nationwide</span>
                  </span>
                </a>

                <div className="rounded-2xl border border-border bg-secondary p-6 text-secondary-foreground">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-deep">Follow along</p>
                  <div className="mt-4 flex items-center gap-2">
                    {[
                      { href: siteConfig.socials.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
                      { href: siteConfig.socials.youtube, label: "YouTube", Icon: YoutubeIcon },
                      { href: siteConfig.socials.facebook, label: "Facebook", Icon: FacebookIcon },
                    ].map(({ href, label, Icon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="grid size-10 place-items-center rounded-full border border-ink/15 bg-card text-foreground transition-colors hover:border-red hover:text-red"
                      >
                        <Icon className="size-4" />
                      </a>
                    ))}
                  </div>
                  <Link
                    href="/signup"
                    className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-red-deep hover:underline"
                  >
                    Join the community free <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
