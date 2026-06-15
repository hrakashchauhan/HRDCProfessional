/** Metadata only (no components) — safe to import from client + server. */
export type DesignMeta = { slug: string; num: string; name: string; vibe: string; blurb: string };

export const designList: DesignMeta[] = [
  { slug: "01-broadsheet", num: "01", name: "The Broadsheet", vibe: "Editorial", blurb: "Magazine authority + warmth — serif, red/cream, asymmetric." },
  { slug: "02-midnight-product", num: "02", name: "Midnight Product", vibe: "Dark SaaS", blurb: "Modern platform energy — dark canvas, indigo glow, glass." },
  { slug: "03-bento-studio", num: "03", name: "Bento Studio", vibe: "Product-led", blurb: "Apple-keynote bento grid surfacing the whole product." },
  { slug: "04-warm-humanist", num: "04", name: "Warm Humanist", vibe: "Human", blurb: "Belonging-first — warm sand/coral, rounded, friendly." },
  { slug: "05-neo-brutalist", num: "05", name: "Neo-Brutalist", vibe: "Bold", blurb: "Thick borders, hard shadows, electric accent. Unmissable." },
  { slug: "06-institutional-trust", num: "06", name: "Institutional Trust", vibe: "Corporate", blurb: "Enterprise navy/blue, structured, maximum credibility." },
  { slug: "07-aurora-glass", num: "07", name: "Aurora Glass", vibe: "Premium", blurb: "Frosted glass over slow aurora gradients. Dreamy." },
  { slug: "08-indian-heritage", num: "08", name: "Indian Heritage Modern", vibe: "Cultural", blurb: "India-first — indigo/marigold, jali motifs, ownable." },
  { slug: "09-swiss-minimal", num: "09", name: "Swiss Minimal", vibe: "Minimal", blurb: "Quiet luxury — whitespace, grid, one red accent." },
  { slug: "10-kinetic-type", num: "10", name: "Kinetic Type", vibe: "Motion", blurb: "A movement you feel — huge animated type, marquees." },
  { slug: "11-newsroom", num: "11", name: "Newsroom", vibe: "Publication", blurb: "HRDC as the HR paper of record — columns, bylines." },
  { slug: "12-soft-clay", num: "12", name: "Soft Clay", vibe: "Friendly 3D", blurb: "Claymorphic, pastel, tactile, delightful." },
  { slug: "13-monochrome-signal", num: "13", name: "Monochrome + Signal", vibe: "Quiet luxury", blurb: "Near-black & off-white, one signal accent, refined." },
  { slug: "14-maximalist-collage", num: "14", name: "Maximalist Collage", vibe: "Maximalist", blurb: "Stickers, badges, cut-outs — community as hero." },
  { slug: "15-spatial-dimensional", num: "15", name: "Spatial", vibe: "Immersive", blurb: "Depth, layered glass, parallax — future-facing." },
];

export const getMeta = (slug: string) => designList.find((d) => d.slug === slug);
