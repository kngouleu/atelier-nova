type Props={brand:string;eyebrow:string;title:string;accent:string;image:string;lead:string;action:string;features:{n:string,title:string,text:string}[];quote:string};
export default function ConceptShowcase(p:Props){return <main className="concept-page" style={{"--concept-accent":p.accent} as React.CSSProperties}>
  <header className="concept-nav"><a href="#top" className="concept-brand">{p.brand}<i>●</i></a><nav><a href="#experience">Experience</a><a href="#how">How it works</a><a href="#contact">Contact</a></nav><a href="#contact" className="concept-button">{p.action}</a></header>
  <section className="concept-hero" id="top"><div><p>{p.eyebrow}</p><h1>{p.title}</h1><span>{p.lead}</span><a href="#experience" className="concept-button">Explore the experience →</a></div><figure style={{backgroundImage:`linear-gradient(160deg,transparent,rgba(0,0,0,.35)),url(${p.image})`}}><b>CONCEPT<br/>EXPERIENCE</b></figure></section>
  <section className="concept-features" id="experience">{p.features.map(x=><article key={x.n}><b>{x.n}</b><h2>{x.title}</h2><p>{x.text}</p></article>)}</section>
  <section className="concept-quote" id="how"><p>“{p.quote}”</p><span>A focused digital journey · Designed by Vantelo</span></section>
  <section className="concept-contact" id="contact"><p>READY FOR THE NEXT STEP?</p><h2>{p.action}</h2><a href="https://wa.me/33781717281" className="concept-button">Start now →</a></section>
  <footer className="concept-footer"><a href="/portfolio">← Back to Vantelo</a><b>{p.brand}</b><small>Interactive portfolio concept</small></footer>
  </main>}
