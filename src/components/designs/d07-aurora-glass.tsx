import { NAV, HERO, STATS, PILLARS, CTA, FOOTER } from "./shared";

export function D07() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Inter:wght@400;500&display=swap" />
      <style>{css}</style>
      <div className="d07">
        <div className="d07-aurora" aria-hidden><span className="b1" /><span className="b2" /><span className="b3" /></div>
        <header className="d07-nav">
          <span className="d07-logo">✦ HRDC</span>
          <nav>{NAV.map((n) => <a key={n}>{n}</a>)}</nav>
          <a className="d07-join">{HERO.ctaPrimary}</a>
        </header>

        <section className="d07-hero">
          <span className="d07-kick">{HERO.kicker}</span>
          <h1>{HERO.titleA} <span className="d07-grad">{HERO.titleB}</span></h1>
          <p>{HERO.sub}</p>
          <div className="d07-cta"><a className="d07-btn">{HERO.ctaPrimary} →</a><a className="d07-glassbtn">{HERO.ctaSecondary}</a></div>
          <div className="d07-stats">
            {STATS.map((s) => (<div key={s.l} className="d07-glass"><b>{s.v}</b><span>{s.l}</span></div>))}
          </div>
        </section>

        <section className="d07-pillars">
          <h2>The future of HR, in one calm place.</h2>
          <div className="d07-grid">
            {PILLARS.map((p) => (<article key={p.n} className="d07-glass"><span className="d07-pn">{p.n}</span><h3>{p.t}</h3><p>{p.d}</p></article>))}
          </div>
        </section>

        <section className="d07-band d07-glass">
          <h2>{CTA.title}</h2>
          <p>{CTA.sub}</p>
          <a className="d07-btn">{CTA.button} →</a>
        </section>
        <footer className="d07-foot"><span className="d07-logo">✦ HRDC</span><span>{FOOTER}</span></footer>
      </div>
    </>
  );
}

const css = `
.d07{--ind:#6d5ef6;--teal:#2dd4bf;--cor:#fb7185;--ink:#1c1830;--mut:#5b5670;position:relative;min-height:100dvh;background:#f4f3ff;color:var(--ink);font-family:Inter,sans-serif;overflow:hidden}
.d07 *{box-sizing:border-box;margin:0}
.d07 h1,.d07 h2,.d07 h3{font-family:Outfit,sans-serif;letter-spacing:-.02em}
.d07 a{cursor:pointer;text-decoration:none;color:inherit}
.d07-aurora{position:absolute;inset:0;z-index:0;filter:blur(70px)}
.d07-aurora span{position:absolute;border-radius:50%;opacity:.55;animation:d07f 18s ease-in-out infinite alternate}
.d07-aurora .b1{width:40rem;height:40rem;left:-10rem;top:-12rem;background:var(--ind)}
.d07-aurora .b2{width:34rem;height:34rem;right:-8rem;top:2rem;background:var(--cor);animation-delay:-6s}
.d07-aurora .b3{width:30rem;height:30rem;left:40%;bottom:-12rem;background:var(--teal);animation-delay:-3s}
@keyframes d07f{to{transform:translate3d(4%,5%,0) scale(1.12)}}
.d07>*{position:relative;z-index:1}
.d07-glass{background:rgba(255,255,255,.55);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,.7);box-shadow:0 16px 50px -20px rgba(72,60,160,.35)}
.d07-nav{display:flex;align-items:center;justify-content:space-between;max-width:1160px;margin:18px auto 0;padding:14px 22px;gap:18px;border-radius:999px;background:rgba(255,255,255,.5);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.6)}
.d07-logo{font-family:Outfit;font-weight:800;font-size:20px}
.d07-nav nav{display:flex;gap:22px;flex-wrap:wrap}.d07-nav nav a{font-size:14px;color:var(--mut);font-weight:500}.d07-nav nav a:hover{color:var(--ink)}
.d07-join{background:var(--ink);color:#fff;padding:10px 20px;border-radius:999px;font-weight:600;font-size:14px}
.d07-hero{max-width:920px;margin:0 auto;padding:72px 24px 30px;text-align:center}
.d07-kick{font-size:13px;font-weight:600;color:var(--ind);background:rgba(255,255,255,.6);border:1px solid rgba(255,255,255,.7);padding:7px 16px;border-radius:999px}
.d07-hero h1{font-size:clamp(2.6rem,6.5vw,4.8rem);font-weight:800;line-height:1.04;margin:24px 0}
.d07-grad{background:linear-gradient(110deg,var(--ind),var(--cor) 60%,var(--teal));-webkit-background-clip:text;background-clip:text;color:transparent}
.d07-hero p{font-size:18px;color:var(--mut);max-width:36rem;margin:0 auto}
.d07-cta{display:flex;gap:12px;justify-content:center;margin-top:30px;flex-wrap:wrap}
.d07-btn{background:linear-gradient(135deg,var(--ind),var(--cor));color:#fff;padding:15px 28px;border-radius:999px;font-weight:600;box-shadow:0 14px 40px -10px rgba(109,94,246,.6)}
.d07-glassbtn{background:rgba(255,255,255,.6);border:1px solid rgba(255,255,255,.8);padding:15px 28px;border-radius:999px;font-weight:600;backdrop-filter:blur(10px)}
.d07-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:56px}
.d07-stats div{border-radius:20px;padding:24px 16px}
.d07-stats b{font-family:Outfit;font-size:28px;font-weight:800;display:block}.d07-stats span{font-size:12px;color:var(--mut)}
.d07-pillars{max-width:1160px;margin:0 auto;padding:56px 24px}
.d07-pillars h2{font-family:Outfit;font-size:clamp(1.9rem,4vw,2.7rem);font-weight:800;text-align:center;margin-bottom:36px}
.d07-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.d07-grid article{border-radius:22px;padding:26px}
.d07-pn{font-family:Outfit;font-weight:800;color:var(--ind)}
.d07-grid h3{font-size:18px;font-weight:700;margin:8px 0 6px}.d07-grid p{font-size:14px;color:var(--mut)}
.d07-band{max-width:980px;margin:30px auto 0;padding:64px 28px;text-align:center;border-radius:30px}
.d07-band h2{font-family:Outfit;font-size:clamp(2rem,5vw,3.2rem);font-weight:800;max-width:20ch;margin:0 auto}.d07-band p{color:var(--mut);margin:14px auto 26px;max-width:42ch}
.d07-foot{max-width:1160px;margin:0 auto;padding:36px 24px 110px;display:flex;justify-content:space-between;color:var(--mut);font-size:13px}
@media(max-width:880px){.d07-stats{grid-template-columns:repeat(2,1fr)}.d07-grid{grid-template-columns:1fr}.d07-nav nav{display:none}}
`;
