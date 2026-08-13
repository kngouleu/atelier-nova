import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kevin — Web Designer & Developer",
  description: "Conversion-focused websites for ambitious businesses worldwide. Based near Paris, France.",
};

const work = [
  { href: "/", tag: "CONSTRUCTION · LEAD GENERATION", title: "Atelier Nova", text: "A premium renovation website designed to turn visitors into qualified leads.", cls: "pf-art nova" },
  { href: "/bistro-luma", tag: "RESTAURANT · BOOKINGS", title: "Bistro Luma", text: "A vibrant Mediterranean restaurant experience built to fill tables.", cls: "pf-art luma" },
  { href: "/pulse-coach", tag: "COACHING · CONVERSION", title: "Pulse Coaching", text: "A high-energy landing page that turns motivation into action.", cls: "pf-art pulse" },
];

export default function Portfolio() {
  return <main className="portfolio-page">
    <header className="pf-nav"><a href="#top" className="pf-logo">K<span>+</span></a><nav><a href="#work">Work</a><a href="#services">Services</a><a href="#contact">Contact</a></nav><a className="pf-pill" href="https://wa.me/33781717281">Start a project</a></header>
    <section className="pf-hero" id="top"><div><p className="pf-kicker">KEVIN · WEB DESIGNER & DEVELOPER · PARIS</p><h1>Websites people<br />want to <em>click.</em></h1><p>I design fast, modern websites that help ambitious businesses look credible, stand out and turn visitors into customers — anywhere in the world.</p><div className="pf-hero-buttons"><a href="#work" className="pf-main-btn">Explore my work ↓</a><a href="https://wa.me/33781717281" className="pf-text-btn">Let&apos;s talk on WhatsApp →</a></div><small className="pf-available"><i /> Available for international projects</small></div><div className="pf-orbit"><span>STRATEGY</span><span>DESIGN</span><span>WEB</span><b>K</b></div></section>
    <section className="pf-strip"><span>Business websites</span><i>✦</i><span>Landing pages</span><i>✦</i><span>Digital identity</span><i>✦</i><span>Fast delivery</span></section>
    <section className="pf-work" id="work"><div className="pf-title"><p>SELECTED PROJECTS · 2026</p><h2>Real work.<br />Real impact.</h2></div><div className="pf-grid">{work.map((item, i) => <a href={item.href} className={`pf-card ${i === 0 ? "wide" : ""}`} key={item.href}><div className={item.cls}><b>{item.title.charAt(0)}</b><span>View project ↗</span></div><small>{item.tag}</small><h3>{item.title}</h3><p>{item.text}</p></a>)}</div></section>
    <section className="pf-offer" id="services"><div><p>A SIMPLE PROCESS</p><h2>Your professional website,<br />without the headache.</h2></div><ol><li><b>01</b><span><strong>We define</strong>A focused call to understand your business, audience and goals.</span></li><li><b>02</b><span><strong>I create</strong>Strategy, copy, design and development — handled in one place.</span></li><li><b>03</b><span><strong>You grow</strong>A polished website ready to share and bring in new opportunities.</span></li></ol></section>
    <section className="pf-cta" id="contact"><p>HAVE A PROJECT IN MIND?</p><h2>Let&apos;s build something<br /><em>useful and memorable.</em></h2><div className="pf-contact-actions"><a href="https://wa.me/33781717281">WhatsApp me →</a><a href="mailto:Kngouleu@gmail.com">Send an email →</a></div><div className="pf-contact-details"><span><small>EMAIL</small>Kngouleu@gmail.com</span><span><small>PHONE / WHATSAPP</small>+33 7 81 71 72 81</span><span><small>BASE</small>Melun / Paris, France · Worldwide</span></div></section>
    <footer className="pf-footer"><b>KEVIN K+</b><span>Conversion-focused websites for businesses worldwide.</span><small>© 2026 · Melun / Paris, France</small></footer>
  </main>;
}
