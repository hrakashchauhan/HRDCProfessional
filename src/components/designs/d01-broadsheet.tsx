import { NAV, HERO, STATS, PILLARS, CTA, FOOTER } from "./shared";

export function D01() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..900;1,9..144,400..900&family=Inter:wght@400;500;600;700&display=swap" />
      <style>{css}</style>
      <div className="d01">
        <header className="d01-nav">
          <a className="d01-logo">HRDC<span>.</span></a>
          <nav>{NAV.map((n) => <a key={n}>{n}</a>)}</nav>
          <a className="d01-join">{HERO.ctaPrimary}</a>
        </header>

        <section className="d01-hero">
          <div className="d01-hero-l">
            <div className="d01-kick"><span className="d01-spark">✦</span> {HERO.kicker}</div>
            <h1>{HERO.titleA}<br /><em>{HERO.titleB}</em></h1>
            <p>{HERO.sub}</p>
            <div className="d01-cta">
              <a className="d01-btn-red">{HERO.ctaPrimary} →</a>
              <a className="d01-btn-out">{HERO.ctaSecondary}</a>
            </div>
          </div>
          <aside className="d01-panel">
            <span className="d01-panel-k">The community</span>
            <span className="d01-panel-n">3,20,000+</span>
            <span className="d01-panel-d">HR professionals, growing every day.</span>
            <div className="d01-panel-row">
              {STATS.slice(0, 3).map((s) => (<div key={s.l}><b>{s.v}</b><span>{s.l.split(" ")[0]}</span></div>))}
            </div>
          </aside>
        </section>

        <section className="d01-pillars">
          <h2>Six pillars. One community that has your back.</h2>
          <div className="d01-grid">
            {PILLARS.map((p) => (
              <article key={p.n}>
                <span className="d01-num">{p.n}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="d01-band">
          <h2>{CTA.title}</h2>
          <p>{CTA.sub}</p>
          <a className="d01-btn-cream">{CTA.button} →</a>
        </section>

        <footer className="d01-foot"><span className="d01-logo">HRDC<span>.</span></span><span>{FOOTER}</span></footer>
      </div>
    </>
  );
}

const css = `
.d01{--red:#e40303;--ink:#1b1613;--cream:#fff4d3;--ivory:#fbf7ee;--mut:#6e6357;min-height:100dvh;background:var(--ivory);color:var(--ink);font-family:Inter,sans-serif;line-height:1.5;-webkit-font-smoothing:antialiased}
.d01 *{box-sizing:border-box;margin:0}
.d01 h1,.d01 h2,.d01 h3{font-family:Fraunces,serif;letter-spacing:-.02em}
.d01 a{cursor:pointer;text-decoration:none;color:inherit}
.d01-nav{display:flex;align-items:center;justify-content:space-between;max-width:1180px;margin:0 auto;padding:22px 28px;gap:20px}
.d01-logo{font-family:Fraunces,serif;font-weight:800;font-size:22px}.d01-logo span{color:var(--red)}
.d01-nav nav{display:flex;gap:22px;flex-wrap:wrap}.d01-nav nav a{font-size:14px;color:var(--mut);font-weight:500}.d01-nav nav a:hover{color:var(--ink)}
.d01-join{background:var(--red);color:#fff;padding:10px 18px;border-radius:999px;font-weight:600;font-size:14px}
.d01-hero{max-width:1180px;margin:0 auto;padding:40px 28px 64px;display:grid;grid-template-columns:1.4fr .9fr;gap:48px;align-items:center}
.d01-kick{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--red)}
.d01-spark{color:var(--red)}
.d01-hero h1{font-size:clamp(2.6rem,6vw,4.6rem);font-weight:500;line-height:1.02;margin:22px 0}.d01-hero h1 em{font-style:italic;color:var(--red)}
.d01-hero p{font-size:18px;color:var(--mut);max-width:30rem}
.d01-cta{display:flex;gap:12px;margin-top:30px;flex-wrap:wrap}
.d01-btn-red{background:var(--red);color:#fff;padding:15px 26px;border-radius:999px;font-weight:600}
.d01-btn-out{border:1px solid rgba(27,22,19,.25);padding:15px 26px;border-radius:999px;font-weight:600}
.d01-panel{background:var(--red);color:var(--cream);border-radius:18px;padding:34px;box-shadow:0 30px 60px -30px rgba(228,3,3,.5)}
.d01-panel-k{font-size:11px;text-transform:uppercase;letter-spacing:.2em;opacity:.75}
.d01-panel-n{font-family:Fraunces,serif;font-weight:600;font-size:clamp(3rem,6vw,4.5rem);display:block;line-height:1;margin:10px 0}
.d01-panel-d{font-size:14px;opacity:.85}
.d01-panel-row{display:flex;gap:16px;margin-top:26px;border-top:1px solid rgba(255,244,211,.25);padding-top:20px}
.d01-panel-row b{font-family:Fraunces,serif;font-size:24px;display:block}.d01-panel-row span{font-size:11px;text-transform:uppercase;opacity:.65}
.d01-pillars{max-width:1180px;margin:0 auto;padding:40px 28px}
.d01-pillars h2{font-size:clamp(1.8rem,4vw,2.7rem);font-weight:600;max-width:18ch;margin-bottom:36px}
.d01-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:0 40px}
.d01-grid article{border-top:2px solid var(--ink);padding:26px 0}
.d01-num{font-family:Fraunces,serif;font-size:42px;color:var(--red);font-weight:500}
.d01-grid h3{font-size:20px;font-weight:600;margin:14px 0 6px}.d01-grid p{font-size:14px;color:var(--mut)}
.d01-band{max-width:1180px;margin:40px auto;padding:70px 28px;background:var(--ink);color:var(--cream);border-radius:24px;text-align:center}
.d01-band h2{font-size:clamp(2rem,5vw,3.4rem);font-weight:500;max-width:20ch;margin:0 auto}.d01-band h2 ::selection{background:var(--red)}
.d01-band p{color:rgba(255,244,211,.7);margin:18px auto 0;max-width:40ch}
.d01-btn-cream{display:inline-block;margin-top:30px;background:var(--cream);color:var(--ink);padding:16px 30px;border-radius:999px;font-weight:700}
.d01-foot{max-width:1180px;margin:0 auto;padding:36px 28px 110px;display:flex;justify-content:space-between;color:var(--mut);font-size:13px;border-top:1px solid rgba(27,22,19,.1)}
@media(max-width:860px){.d01-hero{grid-template-columns:1fr}.d01-grid{grid-template-columns:1fr}.d01-nav nav{display:none}}
`;
