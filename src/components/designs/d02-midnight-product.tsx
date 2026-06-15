import { NAV, HERO, STATS, PILLARS, CTA, FOOTER } from "./shared";

export function D02() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500&display=swap" />
      <style>{css}</style>
      <div className="d02">
        <div className="d02-glow" aria-hidden />
        <header className="d02-nav">
          <span className="d02-logo">◈ HRDC</span>
          <nav>{NAV.map((n) => <a key={n}>{n}</a>)}</nav>
          <a className="d02-join">{HERO.ctaPrimary}</a>
        </header>

        <section className="d02-hero">
          <span className="d02-kick">{HERO.kicker}</span>
          <h1>{HERO.titleA}<br /><span className="d02-grad">{HERO.titleB}</span></h1>
          <p>{HERO.sub}</p>
          <div className="d02-cta">
            <a className="d02-btn">{HERO.ctaPrimary} →</a>
            <a className="d02-btn-ghost">{HERO.ctaSecondary}</a>
          </div>
          <div className="d02-stats">
            {STATS.map((s) => (<div key={s.l} className="d02-card"><b>{s.v}</b><span>{s.l}</span></div>))}
          </div>
        </section>

        <section className="d02-pillars">
          <h2>Everything inside, in one platform.</h2>
          <div className="d02-grid">
            {PILLARS.map((p) => (
              <article key={p.n} className="d02-tile">
                <span className="d02-dot" />
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="d02-band">
          <h2>{CTA.title}</h2>
          <p>{CTA.sub}</p>
          <a className="d02-btn">{CTA.button} →</a>
        </section>
        <footer className="d02-foot"><span className="d02-logo">◈ HRDC</span><span>{FOOTER}</span></footer>
      </div>
    </>
  );
}

const css = `
.d02{--bg:#0b0b12;--ind:#6366f1;--vio:#a855f7;--mint:#34d399;position:relative;min-height:100dvh;background:var(--bg);color:#e7e7f0;font-family:Inter,sans-serif;overflow:hidden}
.d02 *{box-sizing:border-box;margin:0}
.d02 a{cursor:pointer;text-decoration:none;color:inherit}
.d02-glow{position:absolute;inset:0;z-index:0;background:
 radial-gradient(60rem 40rem at 15% -10%,rgba(99,102,241,.35),transparent 60%),
 radial-gradient(50rem 35rem at 95% 5%,rgba(168,85,247,.28),transparent 55%),
 radial-gradient(40rem 30rem at 60% 100%,rgba(52,211,153,.16),transparent 55%)}
.d02>*{position:relative;z-index:1}
.d02-nav{display:flex;align-items:center;justify-content:space-between;max-width:1160px;margin:0 auto;padding:22px 28px;gap:18px}
.d02-logo{font-weight:800;font-size:20px;letter-spacing:-.02em}
.d02-nav nav{display:flex;gap:22px;flex-wrap:wrap}.d02-nav nav a{font-size:14px;color:rgba(231,231,240,.6)}.d02-nav nav a:hover{color:#fff}
.d02-join{background:linear-gradient(135deg,var(--ind),var(--vio));padding:10px 18px;border-radius:10px;font-weight:600;font-size:14px}
.d02-hero{max-width:980px;margin:0 auto;padding:70px 28px 40px;text-align:center}
.d02-kick{font-family:'JetBrains Mono',monospace;font-size:12px;color:rgba(231,231,240,.55);border:1px solid rgba(255,255,255,.12);padding:6px 14px;border-radius:999px;background:rgba(255,255,255,.03)}
.d02-hero h1{font-size:clamp(2.6rem,7vw,5rem);font-weight:800;line-height:1.04;letter-spacing:-.03em;margin:26px 0}
.d02-grad{background:linear-gradient(110deg,var(--ind),var(--vio) 55%,var(--mint));-webkit-background-clip:text;background-clip:text;color:transparent}
.d02-hero p{font-size:18px;color:rgba(231,231,240,.65);max-width:38rem;margin:0 auto}
.d02-cta{display:flex;gap:12px;justify-content:center;margin-top:32px;flex-wrap:wrap}
.d02-btn{background:linear-gradient(135deg,var(--ind),var(--vio));padding:15px 26px;border-radius:12px;font-weight:600;box-shadow:0 12px 40px -10px rgba(99,102,241,.7)}
.d02-btn-ghost{padding:15px 26px;border-radius:12px;font-weight:600;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04)}
.d02-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:56px}
.d02-card{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:24px 18px;backdrop-filter:blur(10px)}
.d02-card b{font-size:28px;font-weight:800;display:block;background:linear-gradient(120deg,#fff,#b9b9e8);-webkit-background-clip:text;background-clip:text;color:transparent}
.d02-card span{font-size:12px;color:rgba(231,231,240,.5)}
.d02-pillars{max-width:1160px;margin:0 auto;padding:60px 28px}
.d02-pillars h2{font-size:clamp(1.8rem,4vw,2.6rem);font-weight:800;text-align:center;letter-spacing:-.02em;margin-bottom:38px}
.d02-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.d02-tile{background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:26px}
.d02-dot{display:block;width:34px;height:34px;border-radius:10px;background:linear-gradient(135deg,var(--ind),var(--vio));margin-bottom:16px}
.d02-tile h3{font-size:18px;font-weight:700;margin-bottom:8px}.d02-tile p{font-size:14px;color:rgba(231,231,240,.6)}
.d02-band{max-width:1000px;margin:40px auto;padding:70px 28px;text-align:center;border-radius:26px;border:1px solid rgba(255,255,255,.1);background:radial-gradient(40rem 20rem at 50% 0%,rgba(99,102,241,.3),transparent 60%)}
.d02-band h2{font-size:clamp(2rem,5vw,3.2rem);font-weight:800;letter-spacing:-.02em;max-width:18ch;margin:0 auto}
.d02-band p{color:rgba(231,231,240,.6);margin:16px auto 28px;max-width:40ch}
.d02-foot{max-width:1160px;margin:0 auto;padding:36px 28px 110px;display:flex;justify-content:space-between;color:rgba(231,231,240,.45);font-size:13px;border-top:1px solid rgba(255,255,255,.08)}
@media(max-width:860px){.d02-stats{grid-template-columns:repeat(2,1fr)}.d02-grid{grid-template-columns:1fr}.d02-nav nav{display:none}}
`;
