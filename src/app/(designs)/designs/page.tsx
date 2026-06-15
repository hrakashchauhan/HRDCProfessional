import type { Metadata } from "next";
import Link from "next/link";
import { designList } from "@/components/designs/list";

export const metadata: Metadata = { title: "Design Lab — 15 directions", robots: { index: false } };

export default function DesignGalleryPage() {
  return (
    <main style={{ minHeight: "100dvh", background: "#0c0c12", color: "#fff", fontFamily: "ui-sans-serif, system-ui, sans-serif" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto", padding: "64px 24px 120px" }}>
        <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#ff5a4a" }}>
          HRDC Professional · Design Lab
        </p>
        <h1 style={{ marginTop: 14, fontSize: "clamp(2rem,5vw,3.4rem)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.02em" }}>
          15 homepage directions.<br />
          <span style={{ color: "rgba(255,255,255,0.5)" }}>Nothing matches. Pick one.</span>
        </h1>
        <p style={{ marginTop: 16, maxWidth: 620, color: "rgba(255,255,255,0.6)", fontSize: 17, lineHeight: 1.6 }}>
          Each is a fully self-contained design system for the same HRDC content — open any one, then use the floating
          switcher to flip through all 15 live.
        </p>

        <div
          style={{
            marginTop: 48,
            display: "grid",
            gap: 16,
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          }}
        >
          {designList.map((d) => (
            <Link
              key={d.slug}
              href={`/designs/${d.slug}`}
              style={{
                display: "block",
                padding: 22,
                borderRadius: 18,
                textDecoration: "none",
                color: "#fff",
                background: "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
                border: "1px solid rgba(255,255,255,0.10)",
                transition: "border-color .2s",
              }}
            >
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
                <span style={{ fontSize: 34, fontWeight: 800, color: "#ff5a4a", lineHeight: 1 }}>{d.num}</span>
                <span style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "rgba(255,255,255,0.45)" }}>
                  {d.vibe}
                </span>
              </div>
              <h2 style={{ marginTop: 18, fontSize: 20, fontWeight: 700 }}>{d.name}</h2>
              <p style={{ marginTop: 8, fontSize: 14, lineHeight: 1.5, color: "rgba(255,255,255,0.6)" }}>{d.blurb}</p>
              <span style={{ marginTop: 16, display: "inline-block", fontSize: 13, fontWeight: 600, color: "#ff5a4a" }}>Open live →</span>
            </Link>
          ))}
        </div>

        <p style={{ marginTop: 48, fontSize: 14 }}>
          <Link href="/" style={{ color: "rgba(255,255,255,0.6)" }}>
            ← Back to the live site
          </Link>
        </p>
      </div>
    </main>
  );
}
