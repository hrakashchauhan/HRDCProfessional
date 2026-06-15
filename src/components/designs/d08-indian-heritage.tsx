import { NAV, HERO, STATS, PILLARS, CTA, FOOTER } from "./shared";

export function D08() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anek+Latin:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap" />
      <style>{css}</style>
      <div className="d08">
        <div className="d08-jali" aria-hidden />
        <header className="d08-nav">
          <span className="d08-logo">❋ HRDC</span>
          <nav>{NAV.map((n) => <a key={n}>{n}</a>)}</nav>
          <a className="d08-join">{HERO.ctaPrimary}</a>
        </header>

        <section className="d08-hero">
          <span className="d08-kick">{HERO.kicker}</span>
          <h1>{HERO.titleA}<br /><span>{HERO.titleB}</span></h1>
          <p>{HERO.sub}</p>
          <div className="d08-cta"><a className="d08-btn">{HERO.ctaPrimary} →</a><a className="d08-btn2">{HERO.ctaSecondary}</a></div>
        </section>

        <section className="d08-stats">
          {STATS.map((s) => (<div key={s.l}><b>{s.v}</b><span>{s.l}</span></div>))}
        </section>

        <section className="d08-pillars">
          <h2>Built by HRs, for HRs — across all of India.</h2>
          <div className="d08-grid">
            {PILLARS.map((p, i) => (<article key={p.n}><span className={`d08-ic i${i % 3}`}>❋</span><h3>{p.t}</h3><p>{p.d}</p></article>))}
          </div>
        </section>

        <section className="d08-band">
          <div className="d08-jali2" aria-hidden />
          <h2>{CTA.title}</h2>
          <p>{CTA.sub}</p>
          <a className="d08-btn">{CTA.button} →</a>
        </section>
        <footer className="d08-foot"><span className="d08-logo">❋ HRDC</span><span>{FOOTER}</span></footer>
      </div>
    </>
  );
}

const css = `
.d08{--ind:#283593;--mari:#f4a300;--terra:#b5482e;--cream:#fbf3e4;--green:#1f4d3a;--mut:#6b5d49;position:relative;min-height:100dvh;background:var(--cream);color:#2a2418;font-family:Inter,sans-serif}
.d08 *{box-sizing:border-box;margin:0}
.d08 h1,.d08 h2,.d08 h3{font-family:'Anek Latin',sans-serif;letter-spacing:-.01em}
.d08 a{cursor:pointer;text-decoration:none;color:inherit}
.d08-jali{position:absolute;top:0;left:0;right:0;height:8px;background:repeating-linear-gradient(90deg,var(--terra) 0 14px,var(--mari) 14px 28px,var(--ind) 28px 42px)}
.d08-nav{display:flex;align-items:center;justify-content:space-between;max-width:1160px;margin:0 auto;padding:26px 24px 18px;gap:18px}
.d08-logo{font-family:'Anek Latin';font-weight:800;font-size:22px;color:var(--ind)}
.d08-nav nav{display:flex;gap:22px;flex-wrap:wrap}.d08-nav nav a{font-size:14px;color:var(--mut);font-weight:600}.d08-nav nav a:hover{color:var(--ind)}
.d08-join{background:var(--terra);color:#fff;padding:11px 20px;border-radius:8px;font-weight:600;font-size:14px}
.d08-hero{max-width:1000px;margin:0 auto;padding:48px 24px 30px;text-align:center}
.d08-kick{display:inline-block;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--terra);background:#fff;border:1px solid #ece0c8;padding:7px 16px;border-radius:999px}
.d08-hero h1{font-family:'Anek Latin';font-size:clamp(2.6rem,7vw,5rem);font-weight:800;line-height:1.03;color:var(--ind);margin:22px 0}.d08-hero h1 span{color:var(--terra)}
.d08-hero p{font-size:18px;color:var(--mut);max-width:38rem;margin:0 auto}
.d08-cta{display:flex;gap:12px;justify-content:center;margin-top:30px;flex-wrap:wrap}
.d08-btn{background:var(--ind);color:#fff;padding:15px 28px;border-radius:8px;font-weight:600}
.d08-btn2{background:var(--mari);color:#3a2a00;padding:15px 28px;border-radius:8px;font-weight:700}
.d08-stats{max-width:1000px;margin:30px auto 0;padding:0 24px;display:grid;grid-template-columns:repeat(4,1fr);gap:0;border:2px solid var(--ind);border-radius:14px;overflow:hidden;background:#fff}
.d08-stats div{padding:24px 16px;text-align:center;border-right:1px solid #ece0c8}.d08-stats div:last-child{border-right:none}
.d08-stats b{font-family:'Anek Latin';font-size:30px;font-weight:800;color:var(--terra);display:block}.d08-stats span{font-size:12px;color:var(--mut)}
.d08-pillars{max-width:1160px;margin:0 auto;padding:56px 24px}
.d08-pillars h2{font-family:'Anek Latin';font-size:clamp(1.9rem,4vw,2.8rem);font-weight:800;color:var(--ind);text-align:center;max-width:20ch;margin:0 auto 36px}
.d08-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.d08-grid article{background:#fff;border:1px solid #ece0c8;border-radius:14px;padding:26px}
.d08-ic{display:grid;place-items:center;width:46px;height:46px;border-radius:12px;font-size:20px;color:#fff;margin-bottom:16px}
.d08-ic.i0{background:var(--ind)}.d08-ic.i1{background:var(--mari);color:#3a2a00}.d08-ic.i2{background:var(--green)}
.d08-grid h3{font-family:'Anek Latin';font-size:19px;font-weight:700;color:var(--ind);margin-bottom:6px}.d08-grid p{font-size:14px;color:var(--mut)}
.d08-band{position:relative;max-width:1160px;margin:0 auto 40px;padding:72px 28px;text-align:center;background:var(--ind);color:var(--cream);border-radius:20px;overflow:hidden}
.d08-jali2{position:absolute;inset:0;opacity:.18;background:radial-gradient(circle at center,transparent 6px,var(--mari) 7px,transparent 8px);background-size:26px 26px}
.d08-band h2{font-family:'Anek Latin';position:relative;font-size:clamp(2rem,5vw,3.2rem);font-weight:800;max-width:20ch;margin:0 auto}
.d08-band p{position:relative;color:rgba(251,243,228,.75);margin:16px auto 28px;max-width:42ch}
.d08-band .d08-btn{position:relative;background:var(--mari);color:#3a2a00}
.d08-foot{max-width:1160px;margin:0 auto;padding:30px 24px 110px;display:flex;justify-content:space-between;color:var(--mut);font-size:13px;border-top:1px solid #ece0c8}
@media(max-width:880px){.d08-stats{grid-template-columns:repeat(2,1fr)}.d08-stats div:nth-child(2){border-right:none}.d08-grid{grid-template-columns:1fr}.d08-nav nav{display:none}}
`;
