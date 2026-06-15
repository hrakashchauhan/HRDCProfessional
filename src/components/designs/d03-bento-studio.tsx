import { NAV, HERO, STATS, PILLARS, CTA, FOOTER } from "./shared";

export function D03() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" />
      <style>{css}</style>
      <div className="d03">
        <header className="d03-nav">
          <span className="d03-logo"><i>✦</i>HRDC</span>
          <nav>{NAV.map((n) => <a key={n}>{n}</a>)}</nav>
          <a className="d03-join">{HERO.ctaPrimary}</a>
        </header>

        <section className="d03-bento">
          <div className="d03-tile d03-hero">
            <span className="d03-kick">{HERO.kicker}</span>
            <h1>{HERO.titleA} <span>{HERO.titleB}</span></h1>
            <p>{HERO.sub}</p>
            <div className="d03-cta"><a className="d03-btn">{HERO.ctaPrimary} →</a><a className="d03-btn2">{HERO.ctaSecondary}</a></div>
          </div>
          <div className="d03-tile d03-join-tile"><b>3,20,000+</b><span>members and growing</span></div>
          {STATS.slice(0, 3).map((s, i) => (
            <div key={s.l} className={`d03-tile d03-stat s${i}`}><b>{s.v}</b><span>{s.l}</span></div>
          ))}
          {PILLARS.map((p, i) => (
            <div key={p.n} className={`d03-tile d03-pill p${i % 3}`}>
              <span className="d03-pn">{p.n}</span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </div>
          ))}
        </section>

        <section className="d03-band">
          <h2>{CTA.title}</h2>
          <p>{CTA.sub}</p>
          <a className="d03-btn">{CTA.button} →</a>
        </section>
        <footer className="d03-foot"><span className="d03-logo"><i>✦</i>HRDC</span><span>{FOOTER}</span></footer>
      </div>
    </>
  );
}

const css = `
.d03{--bg:#eceef2;--ink:#111318;--ind:#2a2a8c;--cor:#ff5c39;--teal:#13b5a6;--mut:#5b6171;min-height:100dvh;background:var(--bg);color:var(--ink);font-family:'Plus Jakarta Sans',sans-serif}
.d03 *{box-sizing:border-box;margin:0}
.d03 a{cursor:pointer;text-decoration:none;color:inherit}
.d03-nav{display:flex;align-items:center;justify-content:space-between;max-width:1200px;margin:0 auto;padding:22px 24px;gap:18px}
.d03-logo{font-weight:800;font-size:20px;display:inline-flex;align-items:center;gap:6px}.d03-logo i{color:var(--cor);font-style:normal}
.d03-nav nav{display:flex;gap:20px;flex-wrap:wrap}.d03-nav nav a{font-size:14px;color:var(--mut);font-weight:600}.d03-nav nav a:hover{color:var(--ink)}
.d03-join{background:var(--ink);color:#fff;padding:11px 18px;border-radius:12px;font-weight:700;font-size:14px}
.d03-bento{max-width:1200px;margin:0 auto;padding:16px 24px 24px;display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:148px;gap:14px;grid-auto-flow:dense}
.d03-tile{background:#fff;border-radius:22px;padding:24px;box-shadow:0 1px 2px rgba(17,19,24,.04),0 14px 30px -22px rgba(17,19,24,.3);overflow:hidden}
.d03-hero{grid-column:span 2;grid-row:span 2;display:flex;flex-direction:column;justify-content:center}
.d03-kick{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--cor)}
.d03-hero h1{font-size:clamp(2rem,4vw,3.1rem);font-weight:800;line-height:1.04;letter-spacing:-.03em;margin:14px 0 12px}.d03-hero h1 span{color:var(--ind)}
.d03-hero p{font-size:15px;color:var(--mut);max-width:34ch}
.d03-cta{display:flex;gap:10px;margin-top:20px;flex-wrap:wrap}
.d03-btn{background:var(--cor);color:#fff;padding:13px 22px;border-radius:12px;font-weight:700}
.d03-btn2{background:#f1f1f4;padding:13px 22px;border-radius:12px;font-weight:700}
.d03-join-tile{grid-column:span 2;background:var(--ind);color:#fff;display:flex;flex-direction:column;justify-content:center}
.d03-join-tile b{font-size:clamp(2rem,4vw,3rem);font-weight:800;letter-spacing:-.02em}.d03-join-tile span{opacity:.7;font-size:14px}
.d03-stat{display:flex;flex-direction:column;justify-content:center}.d03-stat b{font-size:30px;font-weight:800}.d03-stat span{font-size:12px;color:var(--mut)}
.d03-stat.s0{background:linear-gradient(160deg,#fff,#ffe9e2)}.d03-stat.s1{background:linear-gradient(160deg,#fff,#e2faf6)}.d03-stat.s2{background:linear-gradient(160deg,#fff,#e7e7fb)}
.d03-pill{display:flex;flex-direction:column;justify-content:flex-start}
.d03-pn{font-size:13px;font-weight:800;color:var(--cor)}
.d03-pill h3{font-size:16px;font-weight:700;margin:8px 0 6px}.d03-pill p{font-size:12.5px;color:var(--mut);line-height:1.45}
.d03-pill.p1{background:var(--ink);color:#fff}.d03-pill.p1 p{color:rgba(255,255,255,.6)}.d03-pill.p1 .d03-pn{color:var(--teal)}
.d03-band{max-width:1200px;margin:24px auto;padding:64px 24px;text-align:center;background:#fff;border-radius:28px}
.d03-band h2{font-size:clamp(1.9rem,4vw,3rem);font-weight:800;letter-spacing:-.02em;max-width:20ch;margin:0 auto}
.d03-band p{color:var(--mut);margin:14px auto 26px;max-width:42ch}
.d03-foot{max-width:1200px;margin:0 auto;padding:30px 24px 110px;display:flex;justify-content:space-between;color:var(--mut);font-size:13px}
@media(max-width:900px){.d03-bento{grid-template-columns:repeat(2,1fr)}.d03-hero{grid-column:span 2}.d03-join-tile{grid-column:span 2}.d03-nav nav{display:none}}
@media(max-width:540px){.d03-bento{grid-template-columns:1fr;grid-auto-rows:auto}.d03-hero,.d03-join-tile{grid-column:span 1}}
`;
