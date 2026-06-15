import { NAV, HERO, STATS, PILLARS, CTA, FOOTER } from "./shared";

export function D05() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@600;700&display=swap" />
      <style>{css}</style>
      <div className="d05">
        <header className="d05-nav">
          <span className="d05-logo">HRDC*</span>
          <nav>{NAV.map((n) => <a key={n}>{n}</a>)}</nav>
          <a className="d05-join">{HERO.ctaPrimary}</a>
        </header>

        <section className="d05-hero">
          <span className="d05-tag">{HERO.kicker}</span>
          <h1>HR ISN&apos;T A SUPPORT ROLE.<br /><span>IT&apos;S A FORCE.</span></h1>
          <p>{HERO.sub}</p>
          <div className="d05-cta"><a className="d05-btn">{HERO.ctaPrimary} →</a><a className="d05-btn2">{HERO.ctaSecondary}</a></div>
          <div className="d05-stamp">★ 3,20,000+ HRs</div>
        </section>

        <section className="d05-stats">
          {STATS.map((s, i) => (<div key={s.l} className={`s${i % 4}`}><b>{s.v}</b><span>{s.l}</span></div>))}
        </section>

        <section className="d05-pillars">
          <h2>SIX PILLARS. NO FLUFF.</h2>
          <div className="d05-grid">
            {PILLARS.map((p, i) => (
              <article key={p.n} className={`g${i % 3}`}><span className="d05-num">{p.n}</span><h3>{p.t}</h3><p>{p.d}</p></article>
            ))}
          </div>
        </section>

        <section className="d05-band">
          <h2>{CTA.title}</h2>
          <p>{CTA.sub}</p>
          <a className="d05-btn">{CTA.button} →</a>
        </section>
        <footer className="d05-foot"><span className="d05-logo">HRDC*</span><span>{FOOTER}</span></footer>
      </div>
    </>
  );
}

const css = `
.d05{--paper:#fdfcf7;--ink:#0a0a0a;--blue:#2d5bff;--yellow:#ffe600;--red:#ff3b30;min-height:100dvh;background:var(--paper);color:var(--ink);font-family:'Space Grotesk',sans-serif}
.d05 *{box-sizing:border-box;margin:0}
.d05 a{cursor:pointer;text-decoration:none;color:inherit}
.d05 h1,.d05 h2,.d05 h3{font-weight:700;letter-spacing:-.01em}
.d05-nav{display:flex;align-items:center;justify-content:space-between;max-width:1180px;margin:0 auto;padding:20px 24px;gap:16px;border-bottom:3px solid var(--ink)}
.d05-logo{font-weight:700;font-size:24px}
.d05-nav nav{display:flex;gap:18px;flex-wrap:wrap}.d05-nav nav a{font-family:'JetBrains Mono',monospace;font-size:13px;font-weight:600;text-transform:uppercase}
.d05-join{background:var(--blue);color:#fff;padding:10px 18px;border:3px solid var(--ink);box-shadow:4px 4px 0 var(--ink);font-weight:700}
.d05-hero{max-width:1180px;margin:0 auto;padding:56px 24px;position:relative}
.d05-tag{display:inline-block;font-family:'JetBrains Mono',monospace;font-size:12px;font-weight:700;text-transform:uppercase;background:var(--yellow);border:3px solid var(--ink);padding:6px 14px}
.d05-hero h1{font-size:clamp(2.6rem,8vw,6rem);line-height:.98;margin:24px 0;text-transform:uppercase}.d05-hero h1 span{background:var(--blue);color:#fff;padding:0 12px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.d05-hero p{font-size:18px;max-width:34rem;font-weight:500}
.d05-cta{display:flex;gap:14px;margin-top:30px;flex-wrap:wrap}
.d05-btn{background:var(--red);color:#fff;padding:16px 28px;border:3px solid var(--ink);box-shadow:6px 6px 0 var(--ink);font-weight:700;font-size:16px}
.d05-btn2{background:var(--paper);padding:16px 28px;border:3px solid var(--ink);box-shadow:6px 6px 0 var(--ink);font-weight:700}
.d05-stamp{position:absolute;top:40px;right:24px;transform:rotate(8deg);background:var(--yellow);border:3px solid var(--ink);padding:14px 18px;font-family:'JetBrains Mono';font-weight:700;box-shadow:5px 5px 0 var(--ink)}
.d05-stats{max-width:1180px;margin:0 auto;padding:0 24px 40px;display:grid;grid-template-columns:repeat(4,1fr);gap:0}
.d05-stats div{border:3px solid var(--ink);margin-left:-3px;padding:26px 20px}
.d05-stats .s0{background:var(--blue);color:#fff}.d05-stats .s1{background:var(--yellow)}.d05-stats .s2{background:var(--red);color:#fff}.d05-stats .s3{background:var(--paper)}
.d05-stats b{font-size:34px;font-weight:700;display:block}.d05-stats span{font-family:'JetBrains Mono';font-size:12px;text-transform:uppercase;font-weight:600}
.d05-pillars{max-width:1180px;margin:0 auto;padding:40px 24px}
.d05-pillars h2{font-size:clamp(1.8rem,5vw,3rem);text-transform:uppercase;margin-bottom:28px}
.d05-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.d05-grid article{border:3px solid var(--ink);box-shadow:6px 6px 0 var(--ink);padding:24px;background:#fff}
.d05-grid .g1{background:var(--yellow)}.d05-grid .g2{background:#eaf0ff}
.d05-num{font-family:'JetBrains Mono';font-weight:700;font-size:14px;background:var(--ink);color:#fff;padding:3px 8px;display:inline-block}
.d05-grid h3{font-size:20px;text-transform:uppercase;margin:14px 0 6px}.d05-grid p{font-size:14px;font-weight:500}
.d05-band{max-width:1180px;margin:40px auto;padding:64px 28px;text-align:center;background:var(--ink);color:var(--paper);border:3px solid var(--ink)}
.d05-band h2{font-size:clamp(2rem,5vw,3.4rem);text-transform:uppercase;max-width:20ch;margin:0 auto}.d05-band p{margin:16px auto 26px;max-width:42ch;font-weight:500;opacity:.8}
.d05-band .d05-btn{background:var(--yellow);color:var(--ink);box-shadow:6px 6px 0 var(--blue)}
.d05-foot{max-width:1180px;margin:0 auto;padding:30px 24px 110px;display:flex;justify-content:space-between;font-family:'JetBrains Mono';font-size:13px;border-top:3px solid var(--ink)}
@media(max-width:880px){.d05-stats{grid-template-columns:repeat(2,1fr)}.d05-grid{grid-template-columns:1fr}.d05-nav nav{display:none}.d05-stamp{display:none}}
`;
