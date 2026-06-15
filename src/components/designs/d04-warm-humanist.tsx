import { NAV, HERO, STATS, PILLARS, CTA, FOOTER } from "./shared";

export function D04() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Inter:wght@400;500;600&display=swap" />
      <style>{css}</style>
      <div className="d04">
        <header className="d04-nav">
          <span className="d04-logo">HRDC</span>
          <nav>{NAV.map((n) => <a key={n}>{n}</a>)}</nav>
          <a className="d04-join">{HERO.ctaPrimary}</a>
        </header>

        <section className="d04-hero">
          <div>
            <span className="d04-kick">♥ {HERO.kicker}</span>
            <h1>You hold everyone together.<br /><span>We&apos;ve got you.</span></h1>
            <p>{HERO.sub}</p>
            <div className="d04-cta"><a className="d04-btn">{HERO.ctaPrimary}</a><a className="d04-btn2">{HERO.ctaSecondary} →</a></div>
            <div className="d04-people">
              <span className="a1" /><span className="a2" /><span className="a3" /><span className="a4" />
              <small>Joined by 3,20,000+ HRs across India</small>
            </div>
          </div>
          <div className="d04-art">
            <div className="d04-blob" />
            <div className="d04-quote">“The first place that made HR feel less lonely.”<b>— Priya, TA Lead</b></div>
          </div>
        </section>

        <section className="d04-stats">
          {STATS.map((s) => (<div key={s.l}><b>{s.v}</b><span>{s.l}</span></div>))}
        </section>

        <section className="d04-pillars">
          <h2>Built around you, not around features.</h2>
          <div className="d04-grid">
            {PILLARS.map((p, i) => (
              <article key={p.n} className={`c${i % 3}`}><span>{p.t.split(" ")[0][0]}</span><h3>{p.t}</h3><p>{p.d}</p></article>
            ))}
          </div>
        </section>

        <section className="d04-band">
          <h2>{CTA.title}</h2>
          <p>{CTA.sub}</p>
          <a className="d04-btn">{CTA.button}</a>
        </section>
        <footer className="d04-foot"><span className="d04-logo">HRDC</span><span>{FOOTER}</span></footer>
      </div>
    </>
  );
}

const css = `
.d04{--sand:#f5efe6;--cor:#f4633a;--terra:#c5532e;--brown:#2e2a26;--sage:#8aa17d;--mut:#7a7066;min-height:100dvh;background:var(--sand);color:var(--brown);font-family:Inter,sans-serif}
.d04 *{box-sizing:border-box;margin:0}
.d04 h1,.d04 h2,.d04 h3{font-family:'Bricolage Grotesque',sans-serif;letter-spacing:-.02em}
.d04 a{cursor:pointer;text-decoration:none;color:inherit}
.d04-nav{display:flex;align-items:center;justify-content:space-between;max-width:1160px;margin:0 auto;padding:24px 28px;gap:18px}
.d04-logo{font-family:'Bricolage Grotesque';font-weight:800;font-size:22px;color:var(--terra)}
.d04-nav nav{display:flex;gap:22px;flex-wrap:wrap}.d04-nav nav a{font-size:14px;color:var(--mut);font-weight:500}.d04-nav nav a:hover{color:var(--brown)}
.d04-join{background:var(--cor);color:#fff;padding:12px 22px;border-radius:999px;font-weight:600;font-size:14px}
.d04-hero{max-width:1160px;margin:0 auto;padding:36px 28px 56px;display:grid;grid-template-columns:1.1fr .9fr;gap:44px;align-items:center}
.d04-kick{display:inline-block;background:#fff;color:var(--terra);padding:7px 16px;border-radius:999px;font-size:13px;font-weight:600}
.d04-hero h1{font-size:clamp(2.6rem,6vw,4.4rem);font-weight:700;line-height:1.04;margin:22px 0}.d04-hero h1 span{color:var(--cor)}
.d04-hero p{font-size:18px;color:var(--mut);max-width:32rem}
.d04-cta{display:flex;gap:12px;margin:28px 0;flex-wrap:wrap}
.d04-btn{background:var(--brown);color:var(--sand);padding:15px 28px;border-radius:999px;font-weight:600}
.d04-btn2{background:#fff;padding:15px 28px;border-radius:999px;font-weight:600}
.d04-people{display:flex;align-items:center;gap:10px}
.d04-people span{width:38px;height:38px;border-radius:999px;border:3px solid var(--sand);margin-left:-14px;display:inline-block}
.d04-people span:first-of-type{margin-left:0}
.d04-people .a1{background:var(--cor)}.d04-people .a2{background:var(--sage)}.d04-people .a3{background:var(--terra)}.d04-people .a4{background:#d8a24a}
.d04-people small{margin-left:8px;color:var(--mut)}
.d04-art{position:relative;aspect-ratio:1;border-radius:36px;background:linear-gradient(150deg,var(--cor),var(--terra) 60%,#d8a24a);overflow:hidden;box-shadow:0 40px 70px -30px rgba(197,83,46,.5)}
.d04-blob{position:absolute;inset:0;background:radial-gradient(20rem 16rem at 75% 20%,rgba(255,255,255,.35),transparent 60%)}
.d04-quote{position:absolute;left:22px;right:22px;bottom:22px;background:rgba(255,255,255,.92);border-radius:20px;padding:20px;font-family:'Bricolage Grotesque';font-size:18px;font-weight:600;color:var(--brown)}
.d04-quote b{display:block;margin-top:8px;font-size:13px;font-weight:600;color:var(--terra)}
.d04-stats{max-width:1160px;margin:0 auto;padding:10px 28px 40px;display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.d04-stats div{background:#fff;border-radius:24px;padding:24px;text-align:center}
.d04-stats b{font-family:'Bricolage Grotesque';font-size:30px;font-weight:800;color:var(--terra);display:block}.d04-stats span{font-size:13px;color:var(--mut)}
.d04-pillars{max-width:1160px;margin:0 auto;padding:40px 28px}
.d04-pillars h2{font-size:clamp(1.9rem,4vw,2.8rem);font-weight:700;max-width:18ch;margin-bottom:34px}
.d04-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.d04-grid article{background:#fff;border-radius:28px;padding:28px}
.d04-grid article span{display:grid;place-items:center;width:48px;height:48px;border-radius:16px;font-family:'Bricolage Grotesque';font-weight:800;color:#fff;font-size:20px;margin-bottom:16px}
.d04-grid .c0 span{background:var(--cor)}.d04-grid .c1 span{background:var(--sage)}.d04-grid .c2 span{background:var(--terra)}
.d04-grid h3{font-size:19px;font-weight:700;margin-bottom:6px}.d04-grid p{font-size:14px;color:var(--mut)}
.d04-band{max-width:1160px;margin:40px auto;padding:72px 28px;text-align:center;background:var(--brown);color:var(--sand);border-radius:40px}
.d04-band h2{font-size:clamp(2rem,5vw,3.3rem);font-weight:700;max-width:20ch;margin:0 auto}.d04-band p{color:rgba(245,239,230,.7);margin:16px auto 28px;max-width:42ch}
.d04-band .d04-btn{background:var(--cor);color:#fff}
.d04-foot{max-width:1160px;margin:0 auto;padding:34px 28px 110px;display:flex;justify-content:space-between;color:var(--mut);font-size:13px}
@media(max-width:880px){.d04-hero{grid-template-columns:1fr}.d04-stats{grid-template-columns:repeat(2,1fr)}.d04-grid{grid-template-columns:1fr}.d04-nav nav{display:none}}
`;
