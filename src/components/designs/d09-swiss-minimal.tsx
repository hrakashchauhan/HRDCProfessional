import { NAV, HERO, STATS, PILLARS, CTA, FOOTER } from "./shared";

export function D09() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" />
      <style>{css}</style>
      <div className="d09">
        <header className="d09-nav">
          <span className="d09-logo">HRDC</span>
          <nav>{NAV.map((n, i) => <a key={n}><span>{String(i + 1).padStart(2, "0")}</span>{n}</a>)}</nav>
          <a className="d09-join">{HERO.ctaPrimary}</a>
        </header>

        <section className="d09-hero">
          <span className="d09-kick">— {HERO.kicker}</span>
          <h1>{HERO.titleA}<br />{HERO.titleB}</h1>
          <div className="d09-hero-b">
            <p>{HERO.sub}</p>
            <div className="d09-cta"><a className="d09-btn">{HERO.ctaPrimary}</a><a className="d09-link">{HERO.ctaSecondary} →</a></div>
          </div>
        </section>

        <section className="d09-stats">
          {STATS.map((s, i) => (<div key={s.l}><span className="d09-sn">{String(i + 1).padStart(2, "0")}</span><b>{s.v}</b><span>{s.l}</span></div>))}
        </section>

        <section className="d09-pillars">
          <div className="d09-ph"><span>What we do</span><h2>Six pillars.</h2></div>
          <div className="d09-grid">
            {PILLARS.map((p) => (<article key={p.n}><span className="d09-num">{p.n}</span><div><h3>{p.t}</h3><p>{p.d}</p></div></article>))}
          </div>
        </section>

        <section className="d09-band">
          <h2>{CTA.title}</h2>
          <a className="d09-btn">{CTA.button}</a>
        </section>
        <footer className="d09-foot"><span className="d09-logo">HRDC</span><span>{FOOTER}</span></footer>
      </div>
    </>
  );
}

const css = `
.d09{--red:#e40303;--ink:#0a0a0a;--mut:#6b7280;--bd:#e5e5e5;min-height:100dvh;background:#fff;color:var(--ink);font-family:Inter,sans-serif;letter-spacing:-.01em}
.d09 *{box-sizing:border-box;margin:0}
.d09 a{cursor:pointer;text-decoration:none;color:inherit}
.d09-nav{display:flex;align-items:center;justify-content:space-between;max-width:1200px;margin:0 auto;padding:28px 32px;gap:20px;border-bottom:1px solid var(--ink)}
.d09-logo{font-weight:800;font-size:20px;letter-spacing:-.04em}
.d09-nav nav{display:flex;gap:26px;flex-wrap:wrap}
.d09-nav nav a{font-size:13px;font-weight:500;display:inline-flex;gap:6px;align-items:baseline}.d09-nav nav a span{font-size:10px;color:var(--mut)}.d09-nav nav a:hover{color:var(--red)}
.d09-join{font-size:13px;font-weight:700;border:1px solid var(--ink);padding:10px 20px;border-radius:0}
.d09-hero{max-width:1200px;margin:0 auto;padding:80px 32px 60px}
.d09-kick{font-size:13px;font-weight:600;color:var(--red)}
.d09-hero h1{font-size:clamp(3rem,9vw,7rem);font-weight:800;line-height:.96;letter-spacing:-.045em;margin:20px 0 0}
.d09-hero-b{display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-top:48px;border-top:1px solid var(--bd);padding-top:28px}
.d09-hero-b p{font-size:18px;color:var(--mut);max-width:34rem}
.d09-cta{display:flex;gap:24px;align-items:center;justify-content:flex-end;flex-wrap:wrap}
.d09-btn{background:var(--red);color:#fff;padding:15px 30px;font-weight:700;font-size:15px}
.d09-link{font-weight:700;border-bottom:2px solid var(--ink)}
.d09-stats{max-width:1200px;margin:0 auto;padding:0 32px;display:grid;grid-template-columns:repeat(4,1fr);gap:0;border-top:1px solid var(--ink);border-bottom:1px solid var(--ink)}
.d09-stats div{padding:32px 20px;border-right:1px solid var(--bd)}.d09-stats div:last-child{border-right:none}
.d09-sn{font-size:11px;color:var(--mut)}
.d09-stats b{display:block;font-size:clamp(2rem,4vw,3rem);font-weight:800;letter-spacing:-.03em;margin:10px 0 4px}.d09-stats div>span:last-child{font-size:13px;color:var(--mut)}
.d09-pillars{max-width:1200px;margin:0 auto;padding:70px 32px}
.d09-ph{display:flex;align-items:baseline;gap:24px;margin-bottom:20px}.d09-ph span{font-size:13px;color:var(--red);font-weight:600}.d09-ph h2{font-size:clamp(2rem,5vw,3.4rem);font-weight:800;letter-spacing:-.04em}
.d09-grid{display:grid;grid-template-columns:1fr 1fr}
.d09-grid article{display:flex;gap:20px;padding:28px 0;border-top:1px solid var(--bd)}
.d09-grid article:nth-child(odd){padding-right:40px;border-right:1px solid var(--bd)}
.d09-grid article:nth-child(even){padding-left:40px}
.d09-num{font-size:13px;font-weight:700;color:var(--red);min-width:24px}
.d09-grid h3{font-size:19px;font-weight:700;margin-bottom:6px}.d09-grid p{font-size:14px;color:var(--mut)}
.d09-band{max-width:1200px;margin:0 auto;padding:90px 32px;border-top:1px solid var(--ink);display:flex;align-items:flex-end;justify-content:space-between;gap:30px;flex-wrap:wrap}
.d09-band h2{font-size:clamp(2rem,5vw,3.6rem);font-weight:800;letter-spacing:-.04em;max-width:18ch}
.d09-foot{max-width:1200px;margin:0 auto;padding:30px 32px 110px;display:flex;justify-content:space-between;color:var(--mut);font-size:13px;border-top:1px solid var(--ink)}
@media(max-width:860px){.d09-hero-b{grid-template-columns:1fr}.d09-cta{justify-content:flex-start}.d09-stats{grid-template-columns:repeat(2,1fr)}.d09-grid{grid-template-columns:1fr}.d09-grid article:nth-child(odd){padding-right:0;border-right:none}.d09-grid article:nth-child(even){padding-left:0}.d09-nav nav{display:none}}
`;
