import { NAV, HERO, STATS, PILLARS, CTA, FOOTER } from "./shared";

export function D10() {
  const ticker = ["CONNECT", "EMPOWER", "GROW", "BELONG", "RISE"];
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600&display=swap" />
      <style>{css}</style>
      <div className="d10">
        <header className="d10-nav">
          <span className="d10-logo">HRDC<i>*</i></span>
          <nav>{NAV.map((n) => <a key={n}>{n}</a>)}</nav>
          <a className="d10-join">{HERO.ctaPrimary}</a>
        </header>

        <section className="d10-hero">
          <span className="d10-kick">{HERO.kicker}</span>
          <h1>CONNECTING HRS.<br /><span>EMPOWERING</span><br />PROFESSIONALS.</h1>
          <p>{HERO.sub}</p>
          <div className="d10-cta"><a className="d10-btn">{HERO.ctaPrimary} →</a><a className="d10-btn2">{HERO.ctaSecondary}</a></div>
        </section>

        <div className="d10-marquee"><div className="d10-track">
          {[...ticker, ...ticker, ...ticker].map((w, i) => (<span key={i}>{w}<i>✸</i></span>))}
        </div></div>

        <section className="d10-stats">
          {STATS.map((s) => (<div key={s.l}><b>{s.v}</b><span>{s.l}</span></div>))}
        </section>

        <section className="d10-pillars">
          {PILLARS.map((p) => (
            <article key={p.n}><span className="d10-num">{p.n}</span><h3>{p.t}</h3><p>{p.d}</p></article>
          ))}
        </section>

        <section className="d10-band">
          <h2>{CTA.title}</h2>
          <a className="d10-btn">{CTA.button} →</a>
        </section>
        <footer className="d10-foot"><span className="d10-logo">HRDC<i>*</i></span><span>{FOOTER}</span></footer>
      </div>
    </>
  );
}

const css = `
.d10{--bg:#0c0c0c;--paper:#f2f0ea;--acid:#d6ff3f;min-height:100dvh;background:var(--bg);color:var(--paper);font-family:Inter,sans-serif;overflow:hidden}
.d10 *{box-sizing:border-box;margin:0}
.d10 a{cursor:pointer;text-decoration:none;color:inherit}
.d10 h1,.d10 h2,.d10 h3,.d10-num,.d10-logo,.d10-stats b{font-family:Anton,sans-serif;font-weight:400;letter-spacing:.01em}
.d10-nav{display:flex;align-items:center;justify-content:space-between;max-width:1200px;margin:0 auto;padding:22px 28px;gap:18px}
.d10-logo{font-size:26px}.d10-logo i{color:var(--acid);font-style:normal}
.d10-nav nav{display:flex;gap:22px;flex-wrap:wrap}.d10-nav nav a{font-size:13px;font-weight:500;text-transform:uppercase;letter-spacing:.06em;color:rgba(242,240,234,.6)}.d10-nav nav a:hover{color:var(--acid)}
.d10-join{background:var(--acid);color:#0c0c0c;padding:10px 20px;border-radius:0;font-weight:700;font-size:13px;text-transform:uppercase}
.d10-hero{max-width:1200px;margin:0 auto;padding:50px 28px 30px}
.d10-kick{font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.16em;color:var(--acid)}
.d10-hero h1{font-size:clamp(3.4rem,13vw,11rem);line-height:.86;text-transform:uppercase;margin:18px 0}.d10-hero h1 span{color:var(--acid)}
.d10-hero p{font-size:18px;color:rgba(242,240,234,.6);max-width:34rem}
.d10-cta{display:flex;gap:14px;margin-top:28px;flex-wrap:wrap}
.d10-btn{background:var(--acid);color:#0c0c0c;padding:16px 30px;font-weight:700;text-transform:uppercase;font-size:15px}
.d10-btn2{border:2px solid rgba(242,240,234,.3);padding:16px 30px;font-weight:600;text-transform:uppercase}
.d10-marquee{border-top:2px solid var(--acid);border-bottom:2px solid var(--acid);overflow:hidden;padding:14px 0;margin:24px 0}
.d10-track{display:flex;gap:34px;white-space:nowrap;width:max-content;animation:d10m 22s linear infinite}
.d10-track span{font-family:Anton;font-size:clamp(2rem,5vw,3.4rem);text-transform:uppercase;display:inline-flex;align-items:center;gap:34px}.d10-track i{color:var(--acid);font-style:normal;font-size:.6em}
@keyframes d10m{to{transform:translateX(-33.33%)}}
.d10-stats{max-width:1200px;margin:0 auto;padding:30px 28px;display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.d10-stats div{border-left:3px solid var(--acid);padding-left:16px}
.d10-stats b{font-size:clamp(2.4rem,5vw,3.6rem);display:block;line-height:1}.d10-stats span{font-size:12px;text-transform:uppercase;color:rgba(242,240,234,.55)}
.d10-pillars{max-width:1200px;margin:0 auto;padding:30px 28px}
.d10-pillars article{display:grid;grid-template-columns:auto 1fr 2fr;gap:24px;align-items:center;padding:26px 0;border-top:1px solid rgba(242,240,234,.18)}
.d10-num{font-size:40px;color:var(--acid)}
.d10-pillars h3{font-size:clamp(1.4rem,3vw,2.2rem);text-transform:uppercase}.d10-pillars p{color:rgba(242,240,234,.55);font-size:14px}
.d10-band{max-width:1200px;margin:30px auto;padding:80px 28px;text-align:center}
.d10-band h2{font-size:clamp(2.6rem,8vw,6rem);text-transform:uppercase;line-height:.92;max-width:16ch;margin:0 auto 30px}
.d10-foot{max-width:1200px;margin:0 auto;padding:30px 28px 110px;display:flex;justify-content:space-between;color:rgba(242,240,234,.5);font-size:13px;border-top:1px solid rgba(242,240,234,.18)}
@media(max-width:880px){.d10-stats{grid-template-columns:repeat(2,1fr)}.d10-pillars article{grid-template-columns:auto 1fr}.d10-pillars p{grid-column:2}.d10-nav nav{display:none}}
`;
