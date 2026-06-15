import { NAV, HERO, STATS, PILLARS, CTA, FOOTER } from "./shared";

export function D13() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&display=swap" />
      <style>{css}</style>
      <div className="d13">
        <header className="d13-nav">
          <span className="d13-logo">HRDC<i>.</i></span>
          <nav>{NAV.map((n) => <a key={n}>{n}</a>)}</nav>
          <a className="d13-join">{HERO.ctaPrimary}</a>
        </header>

        <section className="d13-hero">
          <span className="d13-kick"><i className="d13-sig" /> {HERO.kicker}</span>
          <h1>Connecting HRs.<br /><em>Empowering</em> Professionals.</h1>
          <p>{HERO.sub}</p>
          <div className="d13-cta"><a className="d13-btn">{HERO.ctaPrimary} →</a><a className="d13-link">{HERO.ctaSecondary}</a></div>
        </section>

        <section className="d13-stats">
          {STATS.map((s) => (<div key={s.l}><b>{s.v}</b><span>{s.l}</span></div>))}
        </section>

        <section className="d13-pillars">
          <span className="d13-label">Six pillars</span>
          <div className="d13-grid">
            {PILLARS.map((p) => (<article key={p.n}><span className="d13-num">{p.n}<i className="d13-sig" /></span><h3>{p.t}</h3><p>{p.d}</p></article>))}
          </div>
        </section>

        <section className="d13-band">
          <h2>This is your community.<br /><em>Your people.</em></h2>
          <a className="d13-btn">{CTA.button} →</a>
        </section>
        <footer className="d13-foot"><span className="d13-logo">HRDC<i>.</i></span><span>{FOOTER}</span></footer>
      </div>
    </>
  );
}

const css = `
.d13{--bg:#0a0a0a;--paper:#fafaf8;--red:#e40303;--mut:#8a8a86;min-height:100dvh;background:var(--bg);color:var(--paper);font-family:Inter,sans-serif;letter-spacing:-.01em}
.d13 *{box-sizing:border-box;margin:0}
.d13 a{cursor:pointer;text-decoration:none;color:inherit}
.d13 em{font-family:'Instrument Serif',serif;font-style:italic;font-weight:400}
.d13-sig{display:inline-block;width:7px;height:7px;border-radius:999px;background:var(--red)}
.d13-nav{display:flex;align-items:center;justify-content:space-between;max-width:1180px;margin:0 auto;padding:26px 30px;gap:18px;border-bottom:1px solid rgba(250,250,248,.12)}
.d13-logo{font-weight:700;font-size:19px}.d13-logo i{color:var(--red);font-style:normal}
.d13-nav nav{display:flex;gap:26px;flex-wrap:wrap}.d13-nav nav a{font-size:13px;color:var(--mut);text-transform:uppercase;letter-spacing:.06em}.d13-nav nav a:hover{color:var(--paper)}
.d13-join{font-size:13px;font-weight:600;border:1px solid rgba(250,250,248,.25);padding:10px 20px;border-radius:999px}
.d13-hero{max-width:1180px;margin:0 auto;padding:90px 30px 60px}
.d13-kick{display:inline-flex;align-items:center;gap:10px;font-size:12px;text-transform:uppercase;letter-spacing:.16em;color:var(--mut)}
.d13-hero h1{font-size:clamp(2.8rem,8vw,6rem);font-weight:600;line-height:1.0;letter-spacing:-.04em;margin:26px 0}
.d13-hero h1 em{color:var(--paper)}
.d13-hero p{font-size:18px;color:var(--mut);max-width:32rem}
.d13-cta{display:flex;gap:24px;align-items:center;margin-top:34px;flex-wrap:wrap}
.d13-btn{background:var(--red);color:#fff;padding:15px 28px;border-radius:999px;font-weight:600}
.d13-link{font-weight:600;color:var(--paper);border-bottom:1px solid var(--red);padding-bottom:2px}
.d13-stats{max-width:1180px;margin:0 auto;padding:0 30px;display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid rgba(250,250,248,.12);border-bottom:1px solid rgba(250,250,248,.12)}
.d13-stats div{padding:34px 18px;border-right:1px solid rgba(250,250,248,.08)}.d13-stats div:last-child{border-right:none}
.d13-stats b{font-size:clamp(2rem,4vw,3rem);font-weight:600;letter-spacing:-.03em;display:block}.d13-stats span{font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:var(--mut)}
.d13-pillars{max-width:1180px;margin:0 auto;padding:70px 30px}
.d13-label{font-size:12px;text-transform:uppercase;letter-spacing:.16em;color:var(--red)}
.d13-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:0 40px;margin-top:24px}
.d13-grid article{border-top:1px solid rgba(250,250,248,.14);padding:28px 0}
.d13-num{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--mut);font-weight:600}
.d13-grid h3{font-size:20px;font-weight:600;margin:14px 0 6px}.d13-grid p{font-size:14px;color:var(--mut)}
.d13-band{max-width:1180px;margin:0 auto;padding:100px 30px;border-top:1px solid rgba(250,250,248,.12);text-align:center}
.d13-band h2{font-size:clamp(2.4rem,6vw,4.4rem);font-weight:600;letter-spacing:-.03em;line-height:1.04;margin-bottom:34px}
.d13-foot{max-width:1180px;margin:0 auto;padding:30px;display:flex;justify-content:space-between;color:var(--mut);font-size:13px;border-top:1px solid rgba(250,250,248,.12);padding-bottom:110px}
@media(max-width:880px){.d13-stats{grid-template-columns:repeat(2,1fr)}.d13-grid{grid-template-columns:1fr}.d13-nav nav{display:none}}
`;
