import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, NavLink, Outlet, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Heart, Instagram, Mail, MapPin, Menu, MessageCircle, Minus, Phone, Plus, ShoppingBag, Sparkles, X } from 'lucide-react';
import './style.css';

const navItems = [
  ['Accueil', '/'], ['À propos', '/a-propos'], ['Services', '/services'], ['Boutique', '/boutique'],
  ['Galerie', '/galerie'], ['Témoignages', '/témoignages'], ['Contact', '/contact'], ['Espace client', '/espace-client'],
];
const services = [
  { category: 'IDENTITÉ VISUELLE', title: 'Créations de logos', image: 'photo-1513364776144-60967b0f800f', description: 'Une identité singulière pour faire rayonner votre marque.' },
  { category: 'ÉVÈNEMENTS', title: 'Décoration évènement', image: 'photo-1511795409834-ef04bbd61622', description: 'Des détails personnalisés pour célébrer vos plus beaux moments.', options: ['Décoration anniversaire — 25 000 XOF', 'Décoration mariage — 35 000 XOF', 'Décoration baptême — 30 000 XOF'] },
  { category: 'PAPETERIE', title: 'Confection de carnet', image: 'photo-1517842645767-c639042777db', description: 'Des carnets illustrés et confectionnés selon vos envies.' },
  { category: 'LECTURE', title: 'Marque-page', image: 'photo-1544716278-ca5e3f4abd8c', description: 'Une petite création à glisser dans votre livre préféré.' },
  { category: 'SOUVENIRS', title: 'Cadre photo', image: 'photo-1513519245088-0e12902e5a38', description: 'Un souvenir précieux mis en valeur avec soin.' },
  { category: 'PERSONNALISATION', title: 'Stickers', image: 'photo-1561070791-2526d30994b5', description: 'Des stickers personnalisés pour vos idées et vos emballages.' },
];
const products = [
  { name: 'Carnet personnalisé', category: 'Papeterie', price: 12000, image: 'photo-1517842645767-c639042777db', description: 'Un carnet unique, imaginé à votre image.' },
  { name: 'Bloc-notes', category: 'Papeterie', price: 8500, image: 'photo-1544716278-ca5e3f4abd8c', description: 'Un indispensable élégant pour vos idées.' },
  { name: 'Porte-clés personnalisé', category: 'Cadeaux', price: 3200, image: 'photo-1513364776144-60967b0f800f', description: 'Une petite attention à emporter partout.' },
];
const formatPrice = (price) => new Intl.NumberFormat('fr-FR').format(price);
const imageUrl = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;

function SiteLayout({ cartCount }) {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const location = useLocation();
  React.useEffect(() => { setMenuOpen(false); window.scrollTo(0, 0); }, [location.pathname]);
  return <>
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Pslam 23, accueil"><span className="brand-mark">P</span><span>Pslam 23</span></Link>
      <button className="menu-toggle" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navigation principale">
        {navItems.map(([label, path]) => <NavLink key={path} to={path} end={path === '/'} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{label}</NavLink>)}
      </nav>
      <Link className="cart-link" to="/boutique?panier=1" aria-label={`Voir le panier : ${cartCount} article(s)`}><ShoppingBag size={18}/><span>Panier</span><b>{cartCount}</b></Link>
    </header>
    <main><Outlet/></main>
    <footer className="site-footer"><Link className="brand footer-brand" to="/"><span className="brand-mark">P</span><span>Pslam 23</span></Link><p>Votre créativité, notre passion.</p><a href="https://instagram.com" aria-label="Instagram"><Instagram size={18}/></a><small>© {new Date().getFullYear()} Pslam 23 · Abidjan, Côte d’Ivoire</small></footer>
  </>;
}

function PageBanner({ eyebrow, title, description }) {
  return <section className="page-banner"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{description && <p className="banner-description">{description}</p>}</section>;
}

function HomePage() {
  return <>
    <section className="home-hero"><div className="hero-copy"><p className="eyebrow">CRÉATIVITÉ · IMPRESSION · PERSONNALISATION</p><h1>Votre créativité,<br/>notre passion.</h1><p className="hero-lead">Des créations graphiques élégantes et des objets personnalisés qui valorisent votre image et vos événements.</p><div className="hero-actions"><Link className="button button-solid" to="/services">Découvrir nos services</Link><Link className="button button-outline" to="/boutique">Commander maintenant</Link></div><div className="hero-tags"><span>Affiches</span><span>Logos</span><span>Photographie</span><span>Personnalisation</span></div></div><div className="hero-visual"><img src={imageUrl('photo-1521737711867-e3b97375f902', 1100)} alt="Une équipe créative échange autour d’un projet"/><span>DES IDÉES QUI PRENNENT VIE À ABIDJAN</span></div></section>
    <section className="home-services"><p className="eyebrow">NOS SERVICES</p><h2>Des solutions complètes pour votre image et vos projets.</h2><div className="home-service-grid">{[['Création graphique','Affiches, flyers, logos et supports de communication sur mesure.'],['Photographie professionnelle','Photos de marque, shootings et couvertures d’événements.'],['Impression & personnalisation','Objets personnalisés et créations uniques.']].map(([title,desc])=><article className="home-service-card" key={title}><h3>{title}</h3><p>{desc}</p></article>)}</div><Link className="underlined-link" to="/services">Voir tous nos services <ArrowRight size={16}/></Link></section>
    <section className="home-gallery"><p className="eyebrow">QUELQUES RÉALISATIONS</p><h2>Des projets élégants, modernes et impactants.</h2><div className="home-project-grid">{services.slice(0,3).map((item)=><article key={item.title}><img src={imageUrl(item.image, 800)} alt={item.title}/><h3>{item.title}</h3><p>{item.category}</p></article>)}</div><Link className="underlined-link" to="/galerie">Parcourir la galerie <ArrowRight size={16}/></Link></section>
    <StatsSection/>
    <CallToAction/>
  </>;
}

function AboutPage() {
  return <><PageBanner eyebrow="À PROPOS DE L’ATELIER" title="Des idées créatives, réalisées avec cœur." description="Pslam 23 est un atelier de création graphique et de personnalisation basé à Abidjan."/><section className="content-section about-grid"><div><p className="eyebrow">NOTRE IDENTITÉ</p><h2>Votre créativité,<br/><em>notre passion.</em></h2><p>Nous accompagnons les particuliers, les associations et les petites entreprises dans la création de leurs visuels et objets personnalisés. Chaque projet commence par votre idée et prend forme avec attention.</p></div><img src={imageUrl('photo-1521737711867-e3b97375f902', 900)} alt="Échange créatif autour d’un projet"/></section><section className="values-section"><p className="eyebrow">NOS ENGAGEMENTS</p><h2>Une création pensée pour vous.</h2><div className="value-grid"><article><Sparkles/><h3>Créativité</h3><p>Des propositions originales, adaptées à votre projet.</p></article><article><Heart/><h3>Soin du détail</h3><p>Une attention particulière aux finitions et à la personnalisation.</p></article><article><MapPin/><h3>Proximité</h3><p>Un atelier à Abidjan, à l’écoute de vos besoins.</p></article></div></section></>;
}

function ServicesPage({ onAdd }) {
  const [selected, setSelected] = React.useState(null);
  const [option, setOption] = React.useState('');
  const navigate = useNavigate();
  const orderService = () => {
    if (selected.options?.length && option) onAdd({ name: option.split(' — ')[0], price: Number(option.match(/[\d ]+(?= XOF)/)?.[0].replaceAll(' ', '') || 0) });
    else { navigate('/contact'); }
    setSelected(null); setOption('');
  };
  return <><PageBanner eyebrow="NOS SERVICES" title="Choisissez une création, puis sélectionnez le produit exact."/><section className="service-page-grid">{services.map((service) => <article className="service-product-card" key={service.title}><img src={imageUrl(service.image, 850)} alt={service.title}/><div className="service-card-body"><p className="eyebrow">{service.category}</p><h2>{service.title}</h2><button className="pill-button" onClick={() => { setSelected(service); setOption(service.options?.[0] || ''); }}>Commander</button></div></article>)}</section>{selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><section className="service-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Fermer"><X size={20}/></button><p className="eyebrow">CHOIX DU PRODUIT</p><h2 id="modal-title">{selected.title}</h2><p>{selected.description}</p>{selected.options?.length ? <label className="field-label">Sélectionnez une formule<select value={option} onChange={(event) => setOption(event.target.value)}>{selected.options.map((choice) => <option key={choice}>{choice}</option>)}</select></label> : <p className="quote-note">Cette création est personnalisée selon votre projet. Contactez-nous pour recevoir un devis.</p>}<button className="button button-solid modal-action" onClick={orderService}>{selected.options?.length ? 'Ajouter au panier' : 'Demander un devis'} <ArrowRight size={16}/></button></section></div>}</>;
}

function ShopPage({ cart, onAdd, onQuantity }) {
  const location = useLocation();
  const showCartInitially = new URLSearchParams(location.search).get('panier') === '1';
  const [showCart, setShowCart] = React.useState(showCartInitially);
  return <><PageBanner eyebrow="BOUTIQUE EN LIGNE" title="Des créations à offrir, à garder, à personnaliser." description="Découvrez les créations de l’atelier et ajoutez vos coups de cœur au panier."/><section className="shop-toolbar"><span>{cart.reduce((sum, item) => sum + item.quantity, 0)} article(s) dans le panier</span><button className="pill-button" onClick={() => setShowCart(!showCart)}>{showCart ? 'Continuer mes achats' : 'Voir mon panier'}</button></section>{showCart && <section className="cart-panel"><h2>Votre panier</h2>{cart.length ? <>{cart.map((item) => <div className="cart-row" key={item.name}><span>{item.name}</span><div className="quantity-control"><button aria-label="Diminuer" onClick={() => onQuantity(item.name, -1)}><Minus size={14}/></button><b>{item.quantity}</b><button aria-label="Augmenter" onClick={() => onQuantity(item.name, 1)}><Plus size={14}/></button></div><strong>{formatPrice(item.price * item.quantity)} XOF</strong></div>)}<p className="cart-total">Total estimé <b>{formatPrice(cart.reduce((sum, item) => sum + item.price * item.quantity, 0))} XOF</b></p><Link to="/contact" className="button button-solid">Continuer la commande</Link></> : <p>Votre panier est vide pour le moment.</p>}</section>}<section className="shop-grid">{products.map((product) => <article className="shop-card" key={product.name}><img src={imageUrl(product.image, 850)} alt={product.name}/><div className="shop-card-body"><p className="eyebrow">{product.category}</p><div className="shop-product-heading"><h2>{product.name}</h2><strong>{formatPrice(product.price)} <small>XOF</small></strong></div><p>{product.description}</p><button className="button button-solid" onClick={() => onAdd(product)}>Ajouter au panier <Plus size={16}/></button></div></article>)}</section></>;
}

function GalleryPage() {
  const [category, setCategory] = React.useState('Tout');
  const categories = ['Tout', 'Identité visuelle', 'Événements', 'Papeterie', 'Personnalisation'];
  const categoryMap = { 'Identité visuelle': ['IDENTITÉ VISUELLE'], 'Événements': ['ÉVÈNEMENTS'], 'Papeterie': ['PAPETERIE', 'LECTURE'], 'Personnalisation': ['PERSONNALISATION'] };
  const filtered = category === 'Tout' ? services : services.filter((item) => categoryMap[category]?.includes(item.category));
  return <><PageBanner eyebrow="GALERIE" title="Quelques créations de l’atelier." description="Un aperçu des univers et des pièces que nous réalisons."/><div className="filter-row">{categories.map((item) => <button className={category === item ? 'filter active' : 'filter'} key={item} onClick={() => setCategory(item)}>{item}</button>)}</div><section className="gallery-page-grid">{filtered.map((item) => <article key={item.title}><img src={imageUrl(item.image, 900)} alt={item.title}/><p className="eyebrow">{item.category}</p><h2>{item.title}</h2></article>)}</section></>;
}

function TestimonialsPage() {
  const [sent, setSent] = React.useState(false);
  return <><PageBanner eyebrow="TÉMOIGNAGES" title="Vos mots nous inspirent." description="Votre expérience avec l’atelier compte. Partagez votre avis après votre commande."/><section className="review-form-wrap">{sent ? <div className="form-success"><Check/><h2>Merci pour votre avis !</h2><p>L’enregistrement en ligne sera activé avec l’espace client.</p></div> : <form className="review-form" onSubmit={(event) => { event.preventDefault(); setSent(true); }}><h2>Déposer un témoignage</h2><label>Votre nom<input required name="name"/></label><label>Votre note<select defaultValue="5"><option value="5">5 étoiles</option><option value="4">4 étoiles</option><option value="3">3 étoiles</option><option value="2">2 étoiles</option><option value="1">1 étoile</option></select></label><label>Votre avis<textarea required rows="5" name="review"/></label><button className="button button-solid">Envoyer mon avis</button><small>Ce formulaire de démonstration ne transmet pas encore l’avis.</small></form>}</section></>;
}

function ContactPage() {
  const [sent, setSent] = React.useState(false);
  return <><PageBanner eyebrow="CONTACT" title="Parlons de votre prochain projet." description="Décrivez-nous votre idée ; nous vous répondrons dans les meilleurs délais."/><section className="contact-page"><div className="contact-details"><h2>Retrouvons-nous</h2><p><MapPin/> Abidjan, Côte d’Ivoire</p><p><Phone/> +225 07 67 14 09 4</p><p><Mail/> contact@pslam23.com</p><a className="button button-solid" href="https://wa.me/2250767140094" target="_blank" rel="noreferrer"><MessageCircle size={17}/> WhatsApp</a></div>{sent ? <div className="form-success"><Check/><h2>Message prêt à être envoyé.</h2><p>Pour un envoi immédiat, écrivez-nous sur WhatsApp.</p></div> : <form className="contact-form" onSubmit={(event) => { event.preventDefault(); setSent(true); }}><label>Nom complet<input required name="name"/></label><label>E-mail<input required type="email" name="email"/></label><label>Objet<input required name="subject"/></label><label>Votre message<textarea required rows="5" name="message"/></label><button className="button button-solid">Envoyer le message <ArrowRight size={16}/></button><small>Ce formulaire de démonstration ne transmet pas encore les messages.</small></form>}</section></>;
}

function ClientPage() {
  return <><PageBanner eyebrow="ESPACE CLIENT" title="Bienvenue dans votre espace." description="Connectez-vous pour retrouver vos commandes et suivre leur avancement."/><section className="client-panel"><div className="client-icon"><Heart/></div><h2>Votre compte client</h2><p>La connexion et le suivi de commandes seront disponibles dès l’activation des comptes clients.</p><Link className="button button-solid" to="/contact">Besoin d’aide ? Contactez-nous</Link></section></>;
}

function StatsSection() {
  return <section className="stats-section"><p className="eyebrow">POURQUOI NOUS CHOISIR</p><h2>Une expertise complète au service de votre image.</h2><div className="stats-grid">{[['250+','Projets livrés'],['98%','Satisfaction client'],['24h','Réponse moyenne'],['100%','Créations sur mesure']].map(([value,label])=><article key={label}><b>{value}</b><span>{label}</span></article>)}</div></section>;
}
function CallToAction() { return <section className="cta-section"><div><p className="eyebrow">PRÊT À CRÉER VOTRE PROCHAIN IMPACT ?</p><h2>Faisons de votre projet une réussite visuelle.</h2></div><Link to="/contact">Nous contacter <ArrowUpRight size={18}/></Link></section>; }
function NotFound() { return <section className="not-found"><p className="eyebrow">PAGE INTROUVABLE</p><h1>Cette page n’existe pas.</h1><Link className="button button-solid" to="/">Retour à l’accueil</Link></section>; }

function App() {
  const [cart, setCart] = React.useState(() => { try { return JSON.parse(localStorage.getItem('pslam23-cart') || '[]'); } catch { return []; } });
  const [toast, setToast] = React.useState('');
  React.useEffect(() => { localStorage.setItem('pslam23-cart', JSON.stringify(cart)); }, [cart]);
  const addToCart = (product) => {
    setCart((items) => { const found = items.find((item) => item.name === product.name); return found ? items.map((item) => item.name === product.name ? { ...item, quantity: item.quantity + 1 } : item) : [...items, { name: product.name, price: product.price || 0, quantity: 1 }]; });
    setToast(`${product.name} ajouté au panier`); window.setTimeout(() => setToast(''), 2400);
  };
  const updateQuantity = (name, difference) => setCart((items) => items.map((item) => item.name === name ? { ...item, quantity: item.quantity + difference } : item).filter((item) => item.quantity > 0));
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  return <BrowserRouter><Routes>
    <Route element={<SiteLayout cartCount={cartCount}/> }>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/a-propos" element={<AboutPage/>}/>
      <Route path="/services" element={<ServicesPage onAdd={addToCart}/>}/>
      <Route path="/boutique" element={<ShopPage cart={cart} onAdd={addToCart} onQuantity={updateQuantity}/>}/>
      <Route path="/galerie" element={<GalleryPage/>}/>
      <Route path="/témoignages" element={<TestimonialsPage/>}/>
      <Route path="/contact" element={<ContactPage/>}/>
      <Route path="/espace-client" element={<ClientPage/>}/>
      <Route path="*" element={<NotFound/>}/>
    </Route>
  </Routes>{toast && <div className="toast" role="status"><ShoppingBag size={17}/>{toast}</div>}</BrowserRouter>;
}

createRoot(document.getElementById('root')).render(<App/>);
