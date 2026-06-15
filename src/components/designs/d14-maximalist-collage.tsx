import { NAV, HERO, STATS, PILLARS, CTA, FOOTER } from "./shared";

export function D14() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Caveat:wght@600;700&family=Inter:wght@400;500;600&display=swap" />
      <style>{css}</style>
      <div className="d14">
        <header className="d14-nav">
          <span className="d14-logo">HRDC★</span>
          <nav>{NAV.map((n) => <a key={n}>{n}</a>)}</nav>
          <a className="d14-join">{HERO.ctaPrimary}</a>
        </header>

        <section className="d14-hero">
          <span className="d14-hand">by HRs, for HRs ↓</span>
          <h1>Connecting <span className="m1">HRs.</span><br />Empowering <span className="m2">Professionals.</span></h1>
          <p>{HERO.sub}</p>
          <div className="d14-cta"><a className="d14-btn">{HERO.ctaPrimary} ✦</a><a className="d14-btn2">{HERO.ctaSecondary}</a></div>
          <div className="d14-stickers">
            {STATS.map((s, i) => (<div key={s.l} className={`st s${i % 4}`}><b>{s.v}</b><span>{s.l}</span></div>))}
          </div>
        </section>

        <section className="d14-pillars">
          <h2>Six big reasons <span className="d14-hl">to belong.</span></h2>
          <div className="d14-grid">
            {PILLARS.map((p, i) => (<article key={p.n} className={`p${i % 4}`}><span className="d14-badge">{p.n}</span><h3>{p.t}</h3><p>{p.d}</p></article>))}
          </div>
        </section>

        <section className="d14-band">
          <span className="d14-hand">★ join the movement ★</span>
          <h2>{CTA.title}</h2>
          <a className="d14-btn">{CTA.button}</a>
        </section>
        <footer className="d14-foot"><span className="d14-logo">HRDC★</span><span>{FOOTER}</span></footer>
      </div>
    </>
  );
}

const css = `
.d14{--cream:#fdf6e9;--ink:#16130f;--red:#ef3e36;--teal:#17b3a3;--mari:#f6a609;--cobalt:#2f5bea;min-height:100dvh;background:var(--cream);color:var(--ink);font-family:Inter,sans-serif}
.d14 *{box-sizing:border-box;margin:0}
.d14 h1,.d14 h2,.d14 h3,.d14-logo{font-family:Syne,sans-serif;font-weight:800}
.d14 a{cursor:pointer;text-decoration:none;color:inherit}
.d14-hand{font-family:Caveat,cursive;font-weight:700;font-size:24px;color:var(--red)}
.d14-nav{display:flex;align-items:center;justify-content:space-between;max-width:1180px;margin:0 auto;padding:22px 26px;gap:16px}
.d14-logo{font-size:24px}
.d14-nav nav{display:flex;gap:18px;flex-wrap:wrap}.d14-nav nav a{font-size:14px;font-weight:600}.d14-nav nav a:hover{color:var(--red)}
.d14-join{background:var(--cobalt);color:#fff;padding:10px 18px;border:2.5px solid var(--ink);border-radius:10px;box-shadow:4px 4px 0 var(--ink);font-weight:700;font-size:14px}
.d14-hero{max-width:1080px;margin:0 auto;padding:30px 26px;text-align:center}
.d14-hero h1{font-size:clamp(2.8rem,8vw,6rem);line-height:1.0;margin:14px 0 18px}
.d14-hero .m1{background:var(--mari);padding:0 10px;border:3px solid var(--ink);display:inline-block;transform:rotate(-2deg)}
.d14-hero .m2{color:#fff;background:var(--red);padding:0 10px;border:3px solid var(--ink);display:inline-block;transform:rotate(1.5deg)}
.d14-hero p{font-size:18px;max-width:34rem;margin:0 auto;font-weight:500}
.d14-cta{display:flex;gap:14px;justify-content:center;margin-top:26px;flex-wrap:wrap}
.d14-btn{background:var(--red);color:#fff;padding:15px 28px;border:3px solid var(--ink);border-radius:12px;box-shadow:6px 6px 0 var(--ink);font-weight:800}
.d14-btn2{background:#fff;padding:15px 28px;border:3px solid var(--ink);border-radius:12px;box-shadow:6px 6px 0 var(--ink);font-weight:700}
.d14-stickers{display:flex;gap:18px;justify-content:center;flex-wrap:wrap;margin-top:44px}
.d14-stickers .st{border:3px solid var(--ink);border-radius:14px;padding:16px 22px;box-shadow:5px 5px 0 var(--ink);min-width:130px}
.d14-stickers .s0{background:var(--mari);transform:rotate(-3deg)}.d14-stickers .s1{background:var(--teal);color:#fff;transform:rotate(2deg)}.d14-stickers .s2{background:#fff;transform:rotate(-1.5deg)}.d14-stickers .s3{background:var(--cobalt);color:#fff;transform:rotate(3deg)}
.d14-stickers b{font-family:Syne;font-size:28px;display:block}.d14-stickers span{font-size:12px;font-weight:600}
.d14-pillars{max-width:1180px;margin:0 auto;padding:54px 26px}
.d14-pillars h2{font-size:clamp(2rem,5vw,3.2rem);text-align:center;margin-bottom:34px}
.d14-hl{background:var(--mari);padding:0 8px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.d14-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.d14-grid article{border:3px solid var(--ink);border-radius:18px;padding:24px;box-shadow:6px 6px 0 var(--ink);position:relative;background:#fff}
.d14-grid .p0{background:#fff}.d14-grid .p1{background:#eafaf7}.d14-grid .p2{background:#fff5e0}.d14-grid .p3{background:#eaf0ff}
.d14-badge{position:absolute;top:-14px;left:18px;background:var(--ink);color:#fff;font-family:Syne;font-weight:800;width:34px;height:34px;border-radius:999px;display:grid;place-items:center;font-size:13px}
.d14-grid h3{font-size:20px;margin:12px 0 6px}.d14-grid p{font-size:14px;font-weight:500}
.d14-band{max-width:1080px;margin:30px auto;padding:60px 28px;text-align:center;background:var(--teal);color:#fff;border:3px solid var(--ink);border-radius:26px;box-shadow:10px 10px 0 var(--ink)}
.d14-band .d14-hand{color:#fff}
.d14-band h2{font-size:clamp(2rem,5vw,3.2rem);max-width:20ch;margin:10px auto 26px}
.d14-band .d14-btn{background:var(--mari);color:var(--ink)}
.d14-foot{max-width:1180px;margin:0 auto;padding:30px 26px 110px;display:flex;justify-content:space-between;font-size:13px;font-weight:600}
@media(max-width:880px){.d14-grid{grid-template-columns:1fr}.d14-nav nav{display:none}}
`;
