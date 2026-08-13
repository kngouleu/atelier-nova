"use client";

import { FormEvent, useState } from "react";

const services = [
  { n: "01", title: "Rénovation intérieure", text: "Cuisine, salle de bain et pièces de vie repensées de A à Z." },
  { n: "02", title: "Peinture & finitions", text: "Des murs impeccables, des teintes justes et des finitions durables." },
  { n: "03", title: "Électricité & plomberie", text: "Mise aux normes et installations réalisées par des artisans qualifiés." },
];

const projects = [
  { city: "Lyon 6e", type: "Appartement haussmannien", result: "82 m² rénovés en 9 semaines", cls: "project-one" },
  { city: "Villeurbanne", type: "Cuisine familiale", result: "Livrée clé en main", cls: "project-two" },
  { city: "Caluire", type: "Salle de bain", result: "Optimisée en 12 jours", cls: "project-three" },
];

export default function Home() {
  const [sent, setSent] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <main>
      <header className="nav">
        <a className="brand" href="#top" aria-label="Atelier Nova, accueil"><span>AN</span> Atelier Nova</a>
        <nav aria-label="Navigation principale">
          <a href="#services">Services</a><a href="#realisations">Réalisations</a><a href="#avis">Avis</a>
        </nav>
        <a className="nav-cta" href="#devis">Obtenir un devis <b>↗</b></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Artisan rénovation · Lyon & alentours</p>
          <h1>Des espaces qui<br />vous ressemblent<span>.</span></h1>
          <p className="intro">Nous transformons votre intérieur avec exigence, transparence et un vrai sens du détail.</p>
          <div className="hero-actions">
            <a className="button dark" href="#devis">Estimer mon projet <span>→</span></a>
            <a className="text-link" href="#realisations">Voir nos réalisations <span>↓</span></a>
          </div>
          <div className="proof"><div className="faces"><i>LM</i><i>SR</i><i>JD</i></div><div><strong>4,9/5</strong><br /><small>+ de 80 clients satisfaits</small></div></div>
        </div>
        <div className="hero-visual" aria-label="Intérieur contemporain rénové">
          <div className="room"><div className="window"/><div className="lamp"/><div className="sofa"/><div className="table"/><div className="plant">♧</div></div>
          <div className="badge"><b>10 ans</b><span>d&apos;expérience</span></div>
          <div className="quote-card"><span>“</span><p>Un chantier fluide, propre et livré exactement à la date annoncée.</p><b>— Marion, Lyon 3e</b></div>
        </div>
      </section>

      <section className="marquee" aria-label="Nos garanties"><span>DEVIS GRATUIT</span><i>✦</i><span>DÉLAIS RESPECTÉS</span><i>✦</i><span>GARANTIE DÉCENNALE</span><i>✦</i><span>INTERLOCUTEUR UNIQUE</span></section>

      <section className="section services" id="services">
        <div className="section-head"><div><p className="eyebrow"><span /> Notre savoir-faire</p><h2>Un seul partenaire.<br />Tous les corps de métier.</h2></div><p>De la première esquisse à la dernière finition, nous coordonnons l&apos;ensemble de votre projet.</p></div>
        <div className="service-grid">{services.map((s) => <article key={s.n}><span>{s.n}</span><div className="service-icon">{s.n === "01" ? "⌂" : s.n === "02" ? "◒" : "⌁"}</div><h3>{s.title}</h3><p>{s.text}</p><a href="#devis" aria-label={`En savoir plus sur ${s.title}`}>En savoir plus →</a></article>)}</div>
      </section>

      <section className="projects section" id="realisations">
        <div className="section-head"><div><p className="eyebrow light"><span /> Projets récents</p><h2>Notre travail parle<br />pour nous.</h2></div><p>Des intérieurs pensés pour durer et adaptés à la vraie vie de nos clients.</p></div>
        <div className="project-grid">{projects.map((p) => <article className={p.cls} key={p.city}><div className="project-art"><span>{p.type}</span></div><div className="project-info"><div><small>{p.city}</small><h3>{p.type}</h3></div><p>{p.result}</p></div></article>)}</div>
      </section>

      <section className="testimonials section" id="avis">
        <p className="eyebrow"><span /> Ils nous font confiance</p><div className="rating-big">4,9 <small>/ 5</small></div><div className="stars">★★★★★</div>
        <blockquote>“L&apos;équipe a compris notre besoin dès le premier rendez-vous. Le résultat dépasse ce qu&apos;on imaginait, sans mauvaise surprise sur le budget.”</blockquote>
        <p className="author"><b>Claire & Thomas R.</b><span>Rénovation complète · Lyon 2e</span></p>
      </section>

      <section className="quote-section" id="devis">
        <div className="quote-copy"><p className="eyebrow light"><span /> Parlons de votre projet</p><h2>Votre nouvel intérieur<br />commence ici.</h2><p>Décrivez-nous votre projet en quelques mots. Nous vous rappelons sous 24 h pour une première estimation gratuite.</p><ul><li>✓ Visite et devis gratuits</li><li>✓ Budget clair, sans frais cachés</li><li>✓ Réponse sous 24 heures</li></ul></div>
        <form onSubmit={submit}>
          {sent ? <div className="success"><b>Merci, votre demande est bien partie !</b><p>Nous vous recontactons sous 24 heures.</p><button type="button" onClick={() => setSent(false)}>Faire une autre demande</button></div> : <>
            <div className="form-row"><label>Votre nom<input required placeholder="Ex. Camille Martin" /></label><label>Téléphone<input required type="tel" placeholder="06 00 00 00 00" /></label></div>
            <label>Email<input required type="email" placeholder="camille@email.fr" /></label>
            <label>Type de projet<select required defaultValue=""><option value="" disabled>Sélectionnez votre projet</option><option>Rénovation complète</option><option>Cuisine</option><option>Salle de bain</option><option>Peinture et finitions</option></select></label>
            <label>Parlez-nous de votre projet<textarea required placeholder="Surface, ville, délai souhaité..." rows={4} /></label>
            <button className="button coral" type="submit">Recevoir mon estimation <span>→</span></button><small className="privacy">Vos informations restent strictement confidentielles.</small>
          </>}
        </form>
      </section>

      <footer><a className="brand" href="#top"><span>AN</span> Atelier Nova</a><p>Rénovation intérieure à Lyon et alentours.</p><div><a href="#services">Services</a><a href="#realisations">Réalisations</a><a href="#devis">Contact</a></div><small>Concept de démonstration · Portfolio digital</small></footer>
    </main>
  );
}
