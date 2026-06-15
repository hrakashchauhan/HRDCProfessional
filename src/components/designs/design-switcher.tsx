"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { designList } from "./list";

export function DesignSwitcher() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const slug = pathname.split("/").pop() ?? "";
  const idx = designList.findIndex((d) => d.slug === slug);
  if (idx < 0) return null;
  const cur = designList[idx];
  const prev = designList[(idx - 1 + designList.length) % designList.length];
  const next = designList[(idx + 1) % designList.length];

  const pill: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    height: 38,
    minWidth: 38,
    padding: "0 12px",
    borderRadius: 999,
    color: "#fff",
    textDecoration: "none",
    fontSize: 13,
    fontWeight: 600,
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.12)",
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: 18,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 9999,
        fontFamily: "ui-sans-serif, system-ui, sans-serif",
      }}
    >
      {open && (
        <div
          style={{
            position: "absolute",
            bottom: 56,
            left: "50%",
            transform: "translateX(-50%)",
            width: 320,
            maxHeight: "60vh",
            overflowY: "auto",
            background: "#15151c",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 16,
            padding: 8,
            boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
          }}
        >
          {designList.map((d) => (
            <Link
              key={d.slug}
              href={`/designs/${d.slug}`}
              onClick={() => setOpen(false)}
              style={{
                display: "flex",
                gap: 10,
                alignItems: "baseline",
                padding: "9px 10px",
                borderRadius: 10,
                textDecoration: "none",
                color: d.slug === slug ? "#fff" : "rgba(255,255,255,0.7)",
                background: d.slug === slug ? "rgba(255,255,255,0.10)" : "transparent",
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 700, color: "#ff5a4a", width: 20 }}>{d.num}</span>
              <span style={{ flex: 1 }}>
                <span style={{ display: "block", fontSize: 13, fontWeight: 600 }}>{d.name}</span>
                <span style={{ display: "block", fontSize: 11, color: "rgba(255,255,255,0.45)" }}>{d.vibe}</span>
              </span>
            </Link>
          ))}
        </div>
      )}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: 6,
          background: "rgba(18,18,24,0.86)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: 999,
          boxShadow: "0 12px 40px rgba(0,0,0,0.45)",
        }}
      >
        <Link href={`/designs/${prev.slug}`} style={pill} aria-label="Previous design">
          ‹
        </Link>
        <button
          onClick={() => setOpen((o) => !o)}
          style={{ ...pill, cursor: "pointer", background: "transparent", border: "none" }}
        >
          <span style={{ color: "#ff5a4a", marginRight: 8 }}>{cur.num}</span>
          {cur.name}
          <span style={{ marginLeft: 8, opacity: 0.6 }}>▾</span>
        </button>
        <Link href={`/designs/${next.slug}`} style={pill} aria-label="Next design">
          ›
        </Link>
        <Link href="/designs" style={{ ...pill, background: "#ff5a4a", border: "none" }} title="All designs">
          ▦
        </Link>
      </div>
    </div>
  );
}
