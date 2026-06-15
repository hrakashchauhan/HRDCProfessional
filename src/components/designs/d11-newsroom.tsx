import { NAV, HERO, STATS, PILLARS, CTA, FOOTER } from "./shared";

export function D11() {
  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400..800;1,6..72,400..600&family=Inter:wght@500;600;700&display=swap" />
      <style>{css}</style>
      <div className="d11">
        <div className="d11-mast">
          <span className="d11-side">Vol. 8 · Est. 2018</span>
          <h1 className="d11-title">The HRDC Professional</h1>
          <span className="d11-side d11-r">New Delhi · Pan-India</span>
        </div>
        <nav className="d11-nav">{["Home", ...NAV].map((n) => <a key={n}>{n}</a>)}<a className="d11-join">{HERO.ctaPrimary}</a></nav>

        <section className="d11-lead">
          <div className="d11-story">
            <span className="d11-kick">The Community Report</span>
            <h2>{HERO.titleA} {HERO.titleB}</h2>
            <p className="d11-stand">{HERO.sub}</p>
            <p className="d11-body">India&apos;s largest HR community has spent eight years turning isolated practitioners into a connected, 3,20,000-strong network — bridging knowledge with practice, talent with opportunity, and people with a powerful, supportive community. <a className="d11-cont">Join free →</a></p>
          </div>
          <aside className="d11-aside">
            <span className="d11-kick">By the numbers</span>
            {STATS.map((s) => (<div key={s.l} className="d11-num"><b>{s.v}</b><span>{s.l}</span></div>))}
          </aside>
        </section>

        <section className="d11-sections">
          <span className="d11-kick d11-c">Inside the community</span>
          <div className="d11-cols">
            {PILLARS.map((p) => (<article key={p.n}><h3>{p.t}</h3><p>{p.d}</p></article>))}
          </div>
        </section>

        <section className="d11-band">
          <h2>{CTA.title}</h2>
          <p>{CTA.sub}</p>
          <a className="d11-join">{CTA.button}</a>
        </section>
        <footer className="d11-foot"><span>The HRDC Professional</span><span>{FOOTER}</span></footer>
      </div>
    </>
  );
}

const css = `
.d11{--paper:#fbfaf7;--ink:#14110d;--red:#c81e1e;--mut:#6b6358;--bd:#ddd8cf;min-height:100dvh;background:var(--paper);color:var(--ink);font-family:'Newsreader',Georgia,serif}
.d11 *{box-sizing:border-box;margin:0}
.d11 a{cursor:pointer;text-decoration:none;color:inherit}
.d11-kick{font-family:Inter,sans-serif;font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--red)}
.d11-mast{max-width:1180px;margin:0 auto;padding:26px 28px 14px;display:flex;align-items:center;justify-content:center;gap:20px;position:relative;border-bottom:3px double var(--ink)}
.d11-title{font-weight:800;font-size:clamp(2rem,6vw,4.4rem);letter-spacing:-.01em;text-align:center}
.d11-side{font-family:Inter,sans-serif;font-size:11px;text-transform:uppercase;letter-spacing:.1em;color:var(--mut);position:absolute;left:28px;bottom:18px}.d11-side.d11-r{left:auto;right:28px}
.d11-nav{max-width:1180px;margin:0 auto;padding:10px 28px;display:flex;gap:22px;align-items:center;border-bottom:1px solid var(--ink);font-family:Inter,sans-serif;flex-wrap:wrap}
.d11-nav a{font-size:13px;font-weight:600;color:var(--mut)}.d11-nav a:hover{color:var(--red)}
.d11-join{margin-left:auto;background:var(--red);color:#fff;padding:8px 16px;border-radius:2px;font-weight:700}
.d11-lead{max-width:1180px;margin:0 auto;padding:34px 28px;display:grid;grid-template-columns:1fr 300px;gap:36px;border-bottom:1px solid var(--bd)}
.d11-story h2{font-size:clamp(2.2rem,5vw,3.8rem);font-weight:700;line-height:1.05;margin:10px 0 14px;letter-spacing:-.01em}
.d11-stand{font-size:20px;font-style:italic;color:#3a342c;margin-bottom:16px}
.d11-body{font-size:16.5px;line-height:1.7;columns:2;column-gap:28px}.d11-cont{color:var(--red);font-weight:600;font-family:Inter,sans-serif;font-size:14px}
.d11-aside{border-left:1px solid var(--bd);padding-left:28px}
.d11-num{padding:14px 0;border-bottom:1px solid var(--bd)}.d11-num b{font-size:34px;font-weight:800;display:block;line-height:1}.d11-num span{font-family:Inter,sans-serif;font-size:12px;color:var(--mut)}
.d11-sections{max-width:1180px;margin:0 auto;padding:30px 28px}
.d11-c{display:block;margin-bottom:16px;border-bottom:1px solid var(--ink);padding-bottom:8px}
.d11-cols{display:grid;grid-template-columns:repeat(3,1fr);gap:28px}
.d11-cols article{border-top:2px solid var(--ink);padding-top:14px}
.d11-cols h3{font-size:22px;font-weight:700;margin-bottom:6px}.d11-cols p{font-size:15px;line-height:1.6;color:#3a342c}
.d11-band{max-width:1180px;margin:20px auto 0;padding:60px 28px;text-align:center;border-top:3px double var(--ink);border-bottom:3px double var(--ink)}
.d11-band h2{font-size:clamp(2rem,5vw,3.2rem);font-weight:800;max-width:20ch;margin:0 auto}.d11-band p{font-style:italic;color:var(--mut);margin:12px auto 24px;max-width:46ch}
.d11-band .d11-join{margin:0;display:inline-block;font-size:16px;padding:13px 26px}
.d11-foot{max-width:1180px;margin:0 auto;padding:28px;display:flex;justify-content:space-between;color:var(--mut);font-family:Inter,sans-serif;font-size:13px;padding-bottom:110px}
@media(max-width:880px){.d11-lead{grid-template-columns:1fr}.d11-aside{border-left:none;padding-left:0;border-top:1px solid var(--bd);padding-top:16px}.d11-body{columns:1}.d11-cols{grid-template-columns:1fr}.d11-side{display:none}}
`;
