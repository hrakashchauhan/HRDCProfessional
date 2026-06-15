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
            Let&apos;s talk. Or better — <span className="mark-yellow">come join us.</span>
          </>
        }
        lede="Questions about the community, partnerships, or posting a job? Drop us a line. Or skip the form and join 3,20,000+ HR professionals today."
      />

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <aside className="lg:col-span-5">
              <div className="flex flex-col gap-5">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group flex items-center gap-4 border-[3px] border-ink bg-card p-5 shadow-[5px_5px_0_#0a0a0a] transition-all hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none"
                >
                  <span className="grid size-11 shrink-0 place-items-center border-[3px] border-ink bg-red text-white">
                    <Mail className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-black text-foreground">Email us</span>
                    <span className="block font-mono text-[11px] text-muted-foreground">{siteConfig.email}</span>
                  </span>
                  <ArrowUpRight className="ml-auto size-5 text-ink/40 transition-colors group-hover:text-red" />
                </a>

                <a
                  href={siteConfig.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 border-[3px] border-ink bg-card p-5 shadow-[5px_5px_0_#0a0a0a] transition-all hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none"
                >
                  <span className="grid size-11 shrink-0 place-items-center border-[3px] border-ink bg-teal text-white">
                    <MessageCircle className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-black text-foreground">Join a WhatsApp group</span>
                    <span className="block font-mono text-[11px] text-muted-foreground">Active communities nationwide</span>
                  </span>
                  <ArrowUpRight className="ml-auto size-5 text-ink/40 transition-colors group-hover:text-red" />
                </a>

                <div className="border-[3px] border-ink bg-cream p-6 shadow-[5px_5px_0_#0a0a0a]">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-red">Follow along</p>
                  <div className="mt-4 flex items-center gap-3">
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
                        className="grid size-11 place-items-center border-[3px] border-ink bg-paper text-foreground shadow-[3px_3px_0_#0a0a0a] transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:bg-yellow hover:shadow-none"
                      >
                        <Icon className="size-4" />
                      </a>
                    ))}
                  </div>
                  <Link
                    href="/signup"
                    className="mt-6 inline-flex items-center gap-1 font-mono text-xs font-bold uppercase tracking-[0.12em] text-ink underline-offset-4 hover:text-red hover:underline"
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
