import { NAV, HERO, STATS, PILLARS, CTA, FOOTER } from "./shared";

export function D12() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Nunito:wght@400;500;600;700&display=swap" />
      <style>{css}</style>
      <div className="d12">
        <header className="d12-nav">
          <span className="d12-logo"><i>✺</i>HRDC</span>
          <nav>{NAV.map((n) => <a key={n}>{n}</a>)}</nav>
          <a className="d12-join">{HERO.ctaPrimary}</a>
        </header>

        <section className="d12-hero">
          <span className="d12-kick">✺ {HERO.kicker}</span>
          <h1>{HERO.titleA} <span>{HERO.titleB}</span></h1>
          <p>{HERO.sub}</p>
          <div className="d12-cta"><a className="d12-btn">{HERO.ctaPrimary}</a><a className="d12-btn2">{HERO.ctaSecondary}</a></div>
          <div className="d12-stats">
            {STATS.map((s, i) => (<div key={s.l} className={`q${i % 4}`}><b>{s.v}</b><span>{s.l}</span></div>))}
          </div>
        </section>

        <section className="d12-pillars">
          <h2>Soft on the outside, serious about your growth.</h2>
          <div className="d12-grid">
            {PILLARS.map((p, i) => (<article key={p.n}><span className={`d12-ic c${i % 4}`}>✺</span><h3>{p.t}</h3><p>{p.d}</p></article>))}
          </div>
        </section>

        <section className="d12-band">
          <h2>{CTA.title}</h2>
          <p>{CTA.sub}</p>
          <a className="d12-btn">{CTA.button}</a>
        </section>
        <footer className="d12-foot"><span className="d12-logo"><i>✺</i>HRDC</span><span>{FOOTER}</span></footer>
      </div>
    </>
  );
}

const css = `
.d12{--bg:#eef0fb;--ink:#3a3550;--lilac:#a78bfa;--peach:#fb9b6b;--mint:#34d3a6;--sky:#56b8f5;--mut:#7a7591;min-height:100dvh;background:linear-gradient(180deg,#eef0fb,#fdeef0);color:var(--ink);font-family:Nunito,sans-serif}
.d12 *{box-sizing:border-box;margin:0}
.d12 h1,.d12 h2,.d12 h3,.d12-logo{font-family:'Baloo 2',sans-serif}
.d12 a{cursor:pointer;text-decoration:none;color:inherit}
.d12-clay{box-shadow:10px 10px 24px rgba(150,140,190,.3),-8px -8px 20px rgba(255,255,255,.9)}
.d12-nav{display:flex;align-items:center;justify-content:space-between;max-width:1140px;margin:0 auto;padding:24px 26px;gap:18px}
.d12-logo{font-weight:800;font-size:22px;display:inline-flex;align-items:center;gap:6px}.d12-logo i{color:var(--peach);font-style:normal}
.d12-nav nav{display:flex;gap:22px;flex-wrap:wrap}.d12-nav nav a{font-size:15px;color:var(--mut);font-weight:600}.d12-nav nav a:hover{color:var(--ink)}
.d12-join{background:var(--lilac);color:#fff;padding:12px 22px;border-radius:999px;font-weight:700;box-shadow:6px 6px 16px rgba(167,139,250,.4),-4px -4px 12px rgba(255,255,255,.8)}
.d12-hero{max-width:920px;margin:0 auto;padding:50px 26px 20px;text-align:center}
.d12-kick{display:inline-block;background:#fff;padding:9px 18px;border-radius:999px;font-weight:700;font-size:14px;color:var(--peach);box-shadow:6px 6px 16px rgba(150,140,190,.25),-5px -5px 14px rgba(255,255,255,.9)}
.d12-hero h1{font-size:clamp(2.6rem,6.5vw,4.6rem);font-weight:800;line-height:1.06;margin:24px 0}.d12-hero h1 span{color:var(--lilac)}
.d12-hero p{font-size:18px;color:var(--mut);max-width:34rem;margin:0 auto;font-weight:500}
.d12-cta{display:flex;gap:14px;justify-content:center;margin-top:30px;flex-wrap:wrap}
.d12-btn{background:var(--peach);color:#fff;padding:15px 30px;border-radius:999px;font-weight:800;box-shadow:8px 8px 20px rgba(251,155,107,.4),-5px -5px 14px rgba(255,255,255,.8)}
.d12-btn2{background:#fff;color:var(--ink);padding:15px 30px;border-radius:999px;font-weight:700;box-shadow:8px 8px 20px rgba(150,140,190,.25),-5px -5px 14px rgba(255,255,255,.9)}
.d12-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:54px}
.d12-stats div{background:#fff;border-radius:26px;padding:24px 16px;box-shadow:10px 10px 24px rgba(150,140,190,.25),-8px -8px 20px rgba(255,255,255,.9)}
.d12-stats b{font-family:'Baloo 2';font-size:30px;font-weight:800;display:block}.d12-stats span{font-size:13px;color:var(--mut);font-weight:600}
.d12-stats .q0 b{color:var(--peach)}.d12-stats .q1 b{color:var(--mint)}.d12-stats .q2 b{color:var(--sky)}.d12-stats .q3 b{color:var(--lilac)}
.d12-pillars{max-width:1140px;margin:0 auto;padding:54px 26px}
.d12-pillars h2{font-size:clamp(1.9rem,4vw,2.8rem);font-weight:800;text-align:center;max-width:18ch;margin:0 auto 36px}
.d12-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.d12-grid article{background:#fff;border-radius:30px;padding:28px;box-shadow:10px 10px 26px rgba(150,140,190,.22),-8px -8px 22px rgba(255,255,255,.9)}
.d12-ic{display:grid;place-items:center;width:52px;height:52px;border-radius:18px;color:#fff;font-size:22px;margin-bottom:16px}
.d12-ic.c0{background:var(--peach)}.d12-ic.c1{background:var(--mint)}.d12-ic.c2{background:var(--sky)}.d12-ic.c3{background:var(--lilac)}
.d12-grid h3{font-size:20px;font-weight:700;margin-bottom:6px}.d12-grid p{font-size:14.5px;color:var(--mut);font-weight:500}
.d12-band{max-width:1000px;margin:30px auto;padding:70px 28px;text-align:center;background:var(--lilac);color:#fff;border-radius:40px;box-shadow:14px 14px 36px rgba(167,139,250,.4),-10px -10px 28px rgba(255,255,255,.6)}
.d12-band h2{font-size:clamp(2rem,5vw,3.2rem);font-weight:800;max-width:20ch;margin:0 auto}.d12-band p{opacity:.85;margin:14px auto 26px;max-width:42ch;font-weight:500}
.d12-band .d12-btn{background:#fff;color:var(--lilac)}
.d12-foot{max-width:1140px;margin:0 auto;padding:30px 26px 110px;display:flex;justify-content:space-between;color:var(--mut);font-size:14px;font-weight:600}
@media(max-width:880px){.d12-stats{grid-template-columns:repeat(2,1fr)}.d12-grid{grid-template-columns:1fr}.d12-nav nav{display:none}}
`;
