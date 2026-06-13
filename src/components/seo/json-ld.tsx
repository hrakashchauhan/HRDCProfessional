import { siteConfig } from "@/config/site";

/** Renders a JSON-LD <script>. Pass any schema.org object. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // Controlled, server-rendered structured data (not user input).
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  foundingDate: String(siteConfig.founded),
  areaServed: "IN",
  sameAs: [siteConfig.socials.linkedin, siteConfig.socials.youtube, siteConfig.socials.facebook],
};
