import { NAV, HERO, STATS, PILLARS, CTA, FOOTER } from "./shared";

export function D15() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500&display=swap" />
      <style>{css}</style>
      <div className="d15">
        <div className="d15-stars" aria-hidden />
        <header className="d15-nav">
          <span className="d15-logo">◆ HRDC</span>
          <nav>{NAV.map((n) => <a key={n}>{n}</a>)}</nav>
          <a className="d15-join">{HERO.ctaPrimary}</a>
        </header>

        <section className="d15-hero">
          <div className="d15-hero-l">
            <span className="d15-kick">{HERO.kicker}</span>
            <h1>{HERO.titleA} <span className="d15-grad">{HERO.titleB}</span></h1>
            <p>{HERO.sub}</p>
            <div className="d15-cta"><a className="d15-btn">{HERO.ctaPrimary} →</a><a className="d15-btn2">{HERO.ctaSecondary}</a></div>
          </div>
          <div className="d15-scene">
            <div className="d15-layer l3" />
            <div className="d15-layer l2"><span>Verified HR roles</span><b>1,200+</b></div>
            <div className="d15-layer l1">
              <span className="d15-l1k">The community</span>
              <b className="d15-big">3,20,000+</b>
              <span className="d15-l1d">HR professionals</span>
            </div>
          </div>
        </section>

        <section className="d15-stats">
          {STATS.map((s) => (<div key={s.l}><b>{s.v}</b><span>{s.l}</span></div>))}
        </section>

        <section className="d15-pillars">
          <h2>A platform with real depth.</h2>
          <div className="d15-grid">
            {PILLARS.map((p) => (<article key={p.n}><span className="d15-pn">{p.n}</span><h3>{p.t}</h3><p>{p.d}</p></article>))}
          </div>
        </section>

        <section className="d15-band">
          <h2>{CTA.title}</h2>
          <p>{CTA.sub}</p>
          <a className="d15-btn">{CTA.button} →</a>
        </section>
        <footer className="d15-foot"><span className="d15-logo">◆ HRDC</span><span>{FOOTER}</span></footer>
      </div>
    </>
  );
}

const css = `
.d15{--bg:#0a0e1a;--ind:#6366f1;--cyan:#22d3ee;--ink2:#aeb6cc;position:relative;min-height:100dvh;background:var(--bg);color:#eaf0ff;font-family:Inter,sans-serif;overflow:hidden}
.d15 *{box-sizing:border-box;margin:0}
.d15 h1,.d15 h2,.d15 h3,.d15-logo,.d15 b{font-family:'Space Grotesk',sans-serif}
.d15 a{cursor:pointer;text-decoration:none;color:inherit}
.d15-stars{position:absolute;inset:0;z-index:0;background:
 radial-gradient(50rem 30rem at 80% -5%,rgba(99,102,241,.4),transparent 60%),
 radial-gradient(40rem 26rem at 10% 30%,rgba(34,211,238,.22),transparent 60%)}
.d15>*{position:relative;z-index:1}
.d15-nav{display:flex;align-items:center;justify-content:space-between;max-width:1180px;margin:0 auto;padding:22px 28px;gap:18px}
.d15-logo{font-weight:700;font-size:20px}
.d15-nav nav{display:flex;gap:22px;flex-wrap:wrap}.d15-nav nav a{font-size:14px;color:var(--ink2)}.d15-nav nav a:hover{color:#fff}
.d15-join{background:linear-gradient(135deg,var(--ind),var(--cyan));color:#06121a;padding:10px 20px;border-radius:10px;font-weight:600;font-size:14px}
.d15-hero{max-width:1180px;margin:0 auto;padding:40px 28px 56px;display:grid;grid-template-columns:1.05fr .95fr;gap:40px;align-items:center}
.d15-kick{font-size:12px;text-transform:uppercase;letter-spacing:.14em;color:var(--cyan)}
.d15-hero h1{font-size:clamp(2.6rem,6vw,4.6rem);font-weight:700;line-height:1.04;margin:18px 0}
.d15-grad{background:linear-gradient(110deg,var(--ind),var(--cyan));-webkit-background-clip:text;background-clip:text;color:transparent}
.d15-hero p{font-size:18px;color:var(--ink2);max-width:32rem}
.d15-cta{display:flex;gap:12px;margin-top:30px;flex-wrap:wrap}
.d15-btn{background:linear-gradient(135deg,var(--ind),var(--cyan));color:#06121a;padding:15px 26px;border-radius:12px;font-weight:600;box-shadow:0 16px 50px -12px rgba(34,211,238,.5)}
.d15-btn2{border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.04);padding:15px 26px;border-radius:12px;font-weight:600}
.d15-scene{position:relative;height:360px;perspective:1200px}
.d15-layer{position:absolute;border-radius:20px;border:1px solid rgba(255,255,255,.14);background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,.03));backdrop-filter:blur(12px);box-shadow:0 40px 80px -30px rgba(0,0,0,.7);animation:d15float 7s ease-in-out infinite}
.d15-layer.l1{left:8%;top:18%;width:62%;padding:28px;transform:rotateY(-16deg) rotateX(8deg)}
.d15-layer.l2{right:4%;top:4%;width:46%;padding:20px;transform:rotateY(-16deg) rotateX(8deg);animation-delay:-2s}
.d15-layer.l3{right:10%;bottom:6%;width:40%;height:120px;transform:rotateY(-16deg) rotateX(8deg);background:linear-gradient(135deg,rgba(99,102,241,.4),rgba(34,211,238,.25));animation-delay:-4s}
@keyframes d15float{50%{transform:translateY(-14px) rotateY(-16deg) rotateX(8deg)}}
.d15-l1k{font-size:12px;text-transform:uppercase;letter-spacing:.12em;color:var(--ink2)}
.d15-big{display:block;font-size:clamp(2.4rem,5vw,3.4rem);font-weight:700;margin:8px 0 2px;background:linear-gradient(110deg,#fff,var(--cyan));-webkit-background-clip:text;background-clip:text;color:transparent}
.d15-l1d{font-size:14px;color:var(--ink2)}
.d15-layer.l2 span{font-size:12px;color:var(--ink2)}.d15-layer.l2 b{display:block;font-size:26px;font-weight:700;margin-top:6px}
.d15-stats{max-width:1180px;margin:0 auto;padding:20px 28px;display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.d15-stats div{border:1px solid rgba(255,255,255,.12);border-radius:16px;padding:22px 16px;background:rgba(255,255,255,.03)}
.d15-stats b{font-size:28px;font-weight:700;display:block}.d15-stats span{font-size:12px;color:var(--ink2)}
.d15-pillars{max-width:1180px;margin:0 auto;padding:50px 28px}
.d15-pillars h2{font-size:clamp(1.9rem,4vw,2.7rem);font-weight:700;text-align:center;margin-bottom:34px}
.d15-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.d15-grid article{border:1px solid rgba(255,255,255,.12);border-radius:18px;padding:26px;background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.02))}
.d15-pn{font-family:'Space Grotesk';font-weight:700;color:var(--cyan)}
.d15-grid h3{font-size:18px;font-weight:600;margin:8px 0 6px}.d15-grid p{font-size:14px;color:var(--ink2)}
.d15-band{max-width:1000px;margin:30px auto;padding:70px 28px;text-align:center;border-radius:28px;border:1px solid rgba(255,255,255,.12);background:radial-gradient(40rem 18rem at 50% 0%,rgba(34,211,238,.22),transparent 60%)}
.d15-band h2{font-size:clamp(2rem,5vw,3.2rem);font-weight:700;max-width:20ch;margin:0 auto}.d15-band p{color:var(--ink2);margin:14px auto 26px;max-width:42ch}
.d15-foot{max-width:1180px;margin:0 auto;padding:36px 28px 110px;display:flex;justify-content:space-between;color:var(--ink2);font-size:13px;border-top:1px solid rgba(255,255,255,.1)}
@media(max-width:900px){.d15-hero{grid-template-columns:1fr}.d15-scene{height:300px}.d15-stats{grid-template-columns:repeat(2,1fr)}.d15-grid{grid-template-columns:1fr}.d15-nav nav{display:none}}
`;
