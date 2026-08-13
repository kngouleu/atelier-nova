const work = [
  { href: "/", tag: "Artisan · Génération de leads", title: "Atelier Nova", text: "Site premium de rénovation avec formulaire de devis.", cls: "pf-art nova" },
  { href: "/bistro-luma", tag: "Restaurant · Réservation", title: "Bistro Luma", text: "Une adresse méditerranéenne pensée pour remplir les tables.", cls: "pf-art luma" },
  { href: "/pulse-coach", tag: "Coaching · Conversion", title: "Pulse Coaching", text: "Landing page énergique pour vendre un accompagnement.", cls: "pf-art pulse" },
];

export default function Portfolio() {
  return <main className="portfolio-page">
    <header className="pf-nav"><a href="#top" className="pf-logo">K<span>+</span></a><nav><a href="#projets">Projets</a><a href="#offre">Offre</a><a href="mailto:contact@studio-k.fr">Contact</a></nav><a className="pf-pill" href="mailto:contact@studio-k.fr">Parler de votre projet</a></header>
    <section className="pf-hero" id="top"><div><p className="pf-kicker">Studio digital indépendant · France</p><h1>Des sites qui donnent<br />envie de <em>cliquer.</em></h1><p>Je conçois des expériences web rapides, modernes et pensées pour transformer vos visiteurs en clients.</p><a href="#projets" className="pf-main-btn">Découvrir mes projets ↓</a></div><div className="pf-orbit"><span>STRATÉGIE</span><span>DESIGN</span><span>WEB</span><b>K</b></div></section>
    <section className="pf-strip"><span>Sites vitrines</span><i>✦</i><span>Landing pages</span><i>✦</i><span>Identité digitale</span><i>✦</i><span>Livraison rapide</span></section>
    <section className="pf-work" id="projets"><div className="pf-title"><p>PROJETS SÉLECTIONNÉS · 2026</p><h2>Du concret, pas<br />des promesses.</h2></div><div className="pf-grid">{work.map((item, i) => <a href={item.href} className={`pf-card ${i === 0 ? "wide" : ""}`} key={item.href}><div className={item.cls}><b>{item.title.charAt(0)}</b><span>Voir le site ↗</span></div><small>{item.tag}</small><h3>{item.title}</h3><p>{item.text}</p></a>)}</div></section>
    <section className="pf-offer" id="offre"><div><p>UNE OFFRE SIMPLE</p><h2>Votre site professionnel,<br />sans prise de tête.</h2></div><ol><li><b>01</b><span><strong>On cadre</strong>Un échange pour comprendre votre activité et vos objectifs.</span></li><li><b>02</b><span><strong>Je crée</strong>Design, textes et développement réunis au même endroit.</span></li><li><b>03</b><span><strong>Vous vendez</strong>Un site prêt à être partagé et à recevoir des prospects.</span></li></ol></section>
    <section className="pf-cta"><p>UN PROJET EN TÊTE ?</p><h2>Faisons quelque chose<br /><em>d’utile et de beau.</em></h2><a href="mailto:contact@studio-k.fr">Me contacter →</a></section>
    <footer className="pf-footer"><b>STUDIO K+</b><span>Sites web pour indépendants et entreprises locales.</span><small>© 2026 · Portfolio de démonstration</small></footer>
  </main>;
}
