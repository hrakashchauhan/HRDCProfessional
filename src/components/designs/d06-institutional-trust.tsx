import { NAV, HERO, STATS, PILLARS, CTA, FOOTER } from "./shared";

export function D06() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap" />
      <style>{css}</style>
      <div className="d06">
        <div className="d06-top">Trusted by HR teams across 25+ Indian cities · Verified community since 2018</div>
        <header className="d06-nav">
          <span className="d06-logo"><i /> HRDC Professional</span>
          <nav>{NAV.map((n) => <a key={n}>{n}</a>)}</nav>
          <div className="d06-actions"><a className="d06-login">Log in</a><a className="d06-join">{HERO.ctaPrimary}</a></div>
        </header>

        <section className="d06-hero">
          <div>
            <span className="d06-kick">India&apos;s HR Community Network</span>
            <h1>{HERO.titleA} {HERO.titleB}</h1>
            <p>{HERO.sub}</p>
            <div className="d06-cta"><a className="d06-join">{HERO.ctaPrimary}</a><a className="d06-out">{HERO.ctaSecondary}</a></div>
            <ul className="d06-checks"><li>✓ Verified jobs</li><li>✓ Free to join</li><li>✓ Mentorship</li></ul>
          </div>
          <div className="d06-card">
            <span className="d06-card-k">The HRDC network</span>
            {STATS.map((s) => (<div key={s.l} className="d06-row"><b>{s.v}</b><span>{s.l}</span></div>))}
          </div>
        </section>

        <section className="d06-pillars">
          <h2>A complete platform for HR professionals</h2>
          <div className="d06-grid">
            {PILLARS.map((p) => (<article key={p.n}><span className="d06-ic">{p.n}</span><h3>{p.t}</h3><p>{p.d}</p></article>))}
          </div>
        </section>

        <section className="d06-band">
          <div><h2>{CTA.title}</h2><p>{CTA.sub}</p></div>
          <a className="d06-join">{CTA.button}</a>
        </section>
        <footer className="d06-foot"><span className="d06-logo"><i /> HRDC Professional</span><span>{FOOTER}</span></footer>
      </div>
    </>
  );
}

const css = `
.d06{--navy:#14213d;--royal:#1d4ed8;--slate:#475569;--bg:#f8fafc;--sky:#0ea5e9;--bd:#e2e8f0;min-height:100dvh;background:var(--bg);color:var(--navy);font-family:Inter,sans-serif}
.d06 *{box-sizing:border-box;margin:0}
.d06 h1,.d06 h2,.d06 h3{font-family:'IBM Plex Sans',sans-serif;letter-spacing:-.01em}
.d06 a{cursor:pointer;text-decoration:none;color:inherit}
.d06-top{background:var(--navy);color:#cbd5e1;text-align:center;font-size:12.5px;padding:8px}
.d06-nav{display:flex;align-items:center;justify-content:space-between;max-width:1200px;margin:0 auto;padding:18px 24px;gap:18px;border-bottom:1px solid var(--bd)}
.d06-logo{font-family:'IBM Plex Sans';font-weight:700;font-size:18px;display:inline-flex;align-items:center;gap:8px}
.d06-logo i{width:22px;height:22px;border-radius:6px;background:var(--royal);display:inline-block}
.d06-nav nav{display:flex;gap:22px;flex-wrap:wrap}.d06-nav nav a{font-size:14px;color:var(--slate);font-weight:500}.d06-nav nav a:hover{color:var(--navy)}
.d06-actions{display:flex;gap:10px;align-items:center}
.d06-login{font-weight:600;font-size:14px;color:var(--royal)}
.d06-join{background:var(--royal);color:#fff;padding:11px 20px;border-radius:8px;font-weight:600;font-size:14px}
.d06-hero{max-width:1200px;margin:0 auto;padding:56px 24px;display:grid;grid-template-columns:1.2fr .8fr;gap:48px;align-items:center}
.d06-kick{font-size:13px;font-weight:600;color:var(--royal);text-transform:uppercase;letter-spacing:.06em}
.d06-hero h1{font-size:clamp(2.4rem,5vw,3.8rem);font-weight:700;line-height:1.08;margin:16px 0}
.d06-hero p{font-size:18px;color:var(--slate);max-width:34rem}
.d06-cta{display:flex;gap:12px;margin:28px 0 18px;flex-wrap:wrap}
.d06-out{border:1px solid var(--bd);background:#fff;padding:11px 20px;border-radius:8px;font-weight:600}
.d06-checks{display:flex;gap:20px;list-style:none;flex-wrap:wrap}.d06-checks li{font-size:14px;color:var(--slate);font-weight:500}
.d06-card{background:#fff;border:1px solid var(--bd);border-radius:14px;padding:28px;box-shadow:0 20px 40px -24px rgba(20,33,61,.3)}
.d06-card-k{font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.08em;color:var(--slate)}
.d06-row{display:flex;align-items:baseline;justify-content:space-between;padding:14px 0;border-bottom:1px solid var(--bd)}
.d06-row:last-child{border-bottom:none}.d06-row b{font-family:'IBM Plex Sans';font-size:26px;font-weight:700;color:var(--royal)}.d06-row span{font-size:13px;color:var(--slate)}
.d06-pillars{max-width:1200px;margin:0 auto;padding:30px 24px 60px}
.d06-pillars h2{font-size:clamp(1.7rem,3.5vw,2.4rem);font-weight:700;text-align:center;margin-bottom:36px}
.d06-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.d06-grid article{background:#fff;border:1px solid var(--bd);border-radius:12px;padding:24px}
.d06-ic{display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:#eff4ff;color:var(--royal);font-weight:700;margin-bottom:14px}
.d06-grid h3{font-size:17px;font-weight:700;margin-bottom:6px}.d06-grid p{font-size:14px;color:var(--slate)}
.d06-band{max-width:1200px;margin:0 auto 40px;padding:48px 40px;background:var(--navy);color:#fff;border-radius:16px;display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap}
.d06-band h2{font-size:clamp(1.6rem,3vw,2.2rem);font-weight:700;max-width:24ch}.d06-band p{color:#cbd5e1;margin-top:10px;max-width:46ch}
.d06-band .d06-join{background:var(--sky);font-size:16px;padding:14px 26px}
.d06-foot{max-width:1200px;margin:0 auto;padding:28px 24px 110px;display:flex;justify-content:space-between;color:var(--slate);font-size:13px;border-top:1px solid var(--bd)}
@media(max-width:880px){.d06-hero{grid-template-columns:1fr}.d06-grid{grid-template-columns:1fr}.d06-nav nav{display:none}}
`;
