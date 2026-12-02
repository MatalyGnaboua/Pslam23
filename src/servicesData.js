// Référentiel unique utilisé par les badges d'accueil, la page Services et les modales.
export const services = [
  {
    category: 'Identité visuelle',
    title: 'Créations de logos',
    image: 'photo-1513364776144-60967b0f800f',
    products: [
      { name: 'Logo professionnel', price: 15000, image: 'photo-1634942536790-2537db5a2f66' },
      { name: 'Logo événementiel', price: 12000, image: 'photo-1626785774573-4b799315345d' },
      { name: 'Logo pour réseau social', price: 8000, image: 'photo-1611162617474-5b21e879e113' },
    ],
  },
  {
    category: 'Évènements',
    title: 'Décoration évènement',
    image: 'photo-1511795409834-ef04bbd61622',
    products: [
      { name: 'Décoration anniversaire', price: 25000, image: 'photo-1530103862676-de8c9de7078a' },
      { name: 'Décoration mariage', price: 35000, image: 'photo-1519741497674-611481863552' },
      { name: 'Décoration baptême', price: 30000, image: 'photo-1519167758481-83f550bb49b3' },
    ],
  },
  {
    category: 'Papeterie',
    title: 'Confection de carnet',
    image: 'photo-1517842645767-c639042777db',
    products: [
      { name: 'Carnet personnalisé', price: 12000, image: 'photo-1517842645767-c639042777db' },
      { name: 'Bloc-notes', price: 8500, image: 'photo-1544716278-ca5e3f4abd8c' },
      { name: 'Carnet illustré', price: 15000, image: 'photo-1516979187457-637abb4f9353' },
    ],
  },
  {
    category: 'Lecture',
    title: 'Marque-page',
    image: 'photo-1544716278-ca5e3f4abd8c',
    products: [
      { name: 'Marque-page classique', price: 2500, image: 'photo-1544716278-ca5e3f4abd8c' },
      { name: 'Marque-page personnalisé', price: 3500, image: 'photo-1519682337058-a94d519337bc' },
      { name: 'Lot de 5 marque-pages', price: 10000, image: 'photo-1512820790803-83ca734da794' },
    ],
  },
  {
    category: 'Souvenirs',
    title: 'Cadre photo',
    image: 'photo-1513519245088-0e12902e5a38',
    products: [
      { name: 'Cadre photo classique', price: 10000, image: 'photo-1513519245088-0e12902e5a38' },
      { name: 'Cadre photo personnalisé', price: 15000, image: 'photo-1513364776144-60967b0f800f' },
      { name: 'Cadre souvenir premium', price: 20000, image: 'photo-1490312278390-ab64016e0aa9' },
    ],
  },
  {
    category: 'Personnalisation',
    title: 'Stickers',
    image: 'photo-1561070791-2526d30994b5',
    products: [
      { name: 'Planche de stickers', price: 3200, image: 'photo-1561070791-2526d30994b5' },
      { name: 'Pack stickers personnalisés', price: 8500, image: 'photo-1513364776144-60967b0f800f' },
      { name: 'Stickers grand format', price: 12000, image: 'photo-1544816155-12df9643f363' },
    ],
  },
];

export const serviceCategories = [...new Set(services.map(({ category }) => category))];
