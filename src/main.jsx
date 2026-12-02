import React from 'react';
import { createRoot } from 'react-dom/client';
import { ShoppingBag, Menu, ArrowUpRight, Instagram, MessageCircle, Heart, X } from 'lucide-react';
import './style.css';

const projects = [
  { title: 'Carnets personnalisés', kind: 'Papeterie', image: 'photo-1517842645767-c639042777db' },
  { title: 'Créations pour vos événements', kind: 'Événementiel', image: 'photo-1511795409834-ef04bbd61622' },
  { title: 'Petites attentions sur mesure', kind: 'Personnalisation', image: 'photo-1513364776144-60967b0f800f' },
];
const services = [
  ['Création graphique', 'Logos, affiches et supports de communication.'],
  ['Photographie professionnelle', 'Photos de marque, shootings et événements.'],
  ['Impression & personnalisation', 'Objets et supports uniques, imaginés pour vous.'],
];
function App() {
  const [cart, setCart] = React.useState(0);
  const [menu, setMenu] = React.useState(false);
  const [toast, setToast] = React.useState('');
  const addToCart = (name) => {
    setCart((count) => count + 1);
    setToast(`${name} ajouté au panier`);
    window.setTimeout(() => setToast(''), 2400);
  };
  const navItems = [
    ['Accueil', '#accueil'], ['À propos', '#apropos'], ['Services', '#services'],
    ['Boutique', '#boutique'], ['Galerie', '#galerie'], ['Témoignages', '#temoignages'],
    ['Contact', '#contact'], ['Espace client', '#contact'],
  ];
  return <>
    <header className="header">
      <a className="brand" href="#accueil" aria-label="Ps23Inspire, accueil"><span className="brand-mark">P</span><span>Ps23Inspire</span></a>
      <button className="mobile-toggle" onClick={() => setMenu(!menu)} aria-label={menu ? 'Fermer le menu' : 'Ouvrir le menu'}>{menu ? <X/> : <Menu/>}</button>
      <nav className={menu ? 'nav open' : 'nav'} aria-label="Navigation principale">
        {navItems.map(([label, href], index) => <a className={index === 0 ? 'active' : ''} key={label} href={href} onClick={() => setMenu(false)}>{label}</a>)}
      </nav>
      <button className="cart" onClick={() => document.getElementById('boutique').scrollIntoView({ behavior: 'smooth' })} aria-label={`Voir le panier, ${cart} article(s)`}>
        <ShoppingBag size={18}/><span>Panier</span><b>{cart}</b>
      </button>
    </header>
    <main>
      <section className="hero" id="accueil">
        <div className="hero-copy">
          <p className="eyebrow">CRÉATIVITÉ · IMPRESSION · PERSONNALISATION</p>
          <h1>Votre créativité,<br/>notre passion.</h1>
          <p className="intro">Des créations graphiques élégantes et des objets personnalisés qui valorisent votre image et vos événements.</p>
          <div className="actions">
            <a className="button primary" href="#services">Découvrir nos services</a>
            <a className="button secondary" href="#boutique">Commander maintenant</a>
          </div>
          <div className="tags"><span>Affiches</span><span>Logos</span><span>Photographie</span><span>Personnalisation</span></div>
        </div>
        <div className="hero-art"><img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=85" alt="Une équipe créative échange autour d’un projet"/><span className="hero-note">VOS IDÉES, NOTRE SAVOIR-FAIRE</span></div>
      </section>
      <section className="services section-pink" id="services">
        <div className="section-label">NOS SERVICES</div>
        <h2>Des solutions complètes pour votre image et vos projets.</h2>
        <div className="service-grid">{services.map(([title, detail]) => <article className="service-card" key={title}><h3>{title}</h3><p>{detail}</p><a href="#contact" aria-label={`En savoir plus sur ${title}`}>Découvrir <ArrowUpRight size={16}/></a></article>)}</div>
      </section>
      <section className="gallery" id="galerie">
        <div className="section-label">QUELQUES RÉALISATIONS</div>
        <h2>Des projets élégants, modernes et impactants.</h2>
        <div className="project-grid">{projects.map((project, index) => <article className="project-card" key={project.title}>
          <div className="project-image"><img src={`https://images.unsplash.com/${project.image}?auto=format&fit=crop&w=900&q=82`} alt={project.title}/><span>0{index + 1}</span></div>
          <div className="project-copy"><span>{project.kind}</span><h3>{project.title}</h3><button className="add" onClick={() => addToCart(project.title)}>Ajouter au panier <ShoppingBag size={16}/></button></div>
        </article>)}</div>
      </section>
      <section className="stats" id="apropos">
        <div className="section-label">POURQUOI NOUS CHOISIR</div>
        <h2>Une expertise complète au service de votre image.</h2>
        <div className="stats-grid"><article><b>250+</b><span>Projets livrés</span></article><article><b>98%</b><span>Satisfaction client</span></article><article><b>24h</b><span>Réponse moyenne</span></article><article><b>100%</b><span>Créations sur mesure</span></article></div>
      </section>
      <section className="cta" id="temoignages"><div><span>PRÊT À CRÉER VOTRE PROCHAIN IMPACT ?</span><h2>Faisons de votre projet une réussite visuelle.</h2></div><a href="#contact">Nous contacter <ArrowUpRight size={18}/></a></section>
      <section className="contact" id="contact"><div><div className="section-label">ON COMMENCE QUAND ?</div><h2>Parlons de votre<br/>prochaine idée.</h2></div><div className="contact-side"><p>Un cadeau à préparer, un événement à embellir ou une marque à faire rayonner ? Nous serons ravis d’en discuter.</p><a className="button primary" href="https://wa.me/2250767140094" target="_blank" rel="noreferrer"><MessageCircle size={17}/> Écrivez-nous sur WhatsApp</a><span>ABIDJAN, CÔTE D’IVOIRE · +225 07 67 14 09 4</span></div></section>
    </main>
    <footer><a className="brand footer-brand" href="#accueil"><span className="brand-mark">P</span><span>Ps23Inspire</span></a><span>Votre créativité, notre passion.</span><a href="https://instagram.com" aria-label="Instagram"><Instagram size={18}/></a><small>© 2026 Ps23Inspire</small></footer>
    {toast && <div className="toast" role="status"><ShoppingBag size={17}/>{toast}</div>}
  </>;
}
createRoot(document.getElementById('root')).render(<App/>);

