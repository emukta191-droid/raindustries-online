export const site = {
  name: 'R A Industries',
  domain: 'raindustries.online',
  url: 'https://raindustries.online',
  tagline: 'Importer, Manufacturer & Supplier',
  phoneDisplay: '+880 1712-158608',
  phone: '+8801712158608',
  whatsapp: '8801712158608',
  wechat: '+880 1712-158608',
  email: 'raindustriesa@yahoo.com, raindustriesbd@gmail.com',
  factories: [
   
    {
      name: 'Factory 1',
      address: 'Kapatia Para, Mawna, Sreepur, Gazipur-1740, Bangladesh',
    },
  ],
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'products', label: 'Product' },
  { id: 'contact', label: 'Contact' },
];

export const categories = [
  { id: 'all', label: 'All Products' },
  { id: 'food', label: 'Food & Cooking' },
  { id: 'bakery', label: 'Bakery & Dairy' },
  { id: 'care', label: 'Home & Personal Care' },
];

export const products = [
  {
    id: 'mustard-oil',
    name: 'Sunrise Pure Mustard Oil',
    category: 'food',
    image: '/img/p-mustard.jpg',
    desc: 'Pungent mustard oil with the traditional ghani aroma, for everyday cooking, bhorta and pickles.',
    pack: '3 bottle sizes',
    badge: 'Own brand',
  },
  {
    id: 'msg',
    name: 'Shanghai-Moto Monosodium Glutamate',
    category: 'food',
    image: '/img/p-msg.jpg',
    desc: 'Fine-crystal MSG imported and packed for home kitchens, restaurants and caterers.',
    pack: '100 g pouch & bulk',
    badge: 'Halal certified',
  },
  {
    id: 'msg-450g',
    name: 'Special Shanghai-Moto MSG (450g)',
    category: 'food',
    image: '/img/p-msg-450g.jpg',
    desc: 'Food grade 99%+ pure monosodium glutamate packed for restaurants, caterers and bulk use.',
    pack: '450 gm pouch',
    badge: 'Halal certified',
  },
  {
    id: 'beet-lobon',
    name: 'Sunrise Beet Lobon (Black Salt)',
    category: 'food',
    image: '/img/p-salt.jpg',
    desc: 'Aromatic black salt in a handy shaker jar, made for fruit, chutney, chotpoti and jhalmuri.',
    pack: 'Shaker jar',
  },
  {
    id: 'baking-powder',
    name: 'Sunrise Baking Powder',
    category: 'bakery',
    image: '/img/p-baking.jpg',
    desc: 'Dependable rise for cakes, biscuits and pitha. Trusted by home bakers and bakeries alike.',
    pack: 'Sealed tin',
  },
  {
    id: 'corn-flour',
    name: 'Sunrise Corn Flour',
    category: 'bakery',
    image: '/img/p-corn.jpg',
    desc: 'Smooth, fine corn flour for soups, sauces, custards and crispy coatings.',
    pack: 'Sealed tin',
  },
  {
    id: 'milk-powder',
    name: 'Skimmed Milk Powder',
    category: 'bakery',
    image: '/img/p-milk.jpg',
    desc: 'Imported spray-dried skimmed milk powder for tea stalls, sweet shops and bakery production.',
    pack: 'Imported',
  },
  {
    id: 'glycerine',
    name: 'Sunrise Glycerine',
    category: 'care',
    image: '/img/p-glycerine.jpg',
    desc: '100% glycerine that keeps skin soft and moisturised through the dry season.',
    pack: '60 g & 120 g',
    badge: 'Own brand',
  },
  {
    id: 'detergent',
    name: 'Sunrise Pure Detergent Powder',
    category: 'care',
    image: '/img/p-detergent.jpg',
    desc: 'Premium synthetic detergent with a 3-in-1 formula for bright, fresh-smelling laundry.',
    pack: '3-in-1 formula',
  },
  {
    id: 'personal-care',
    name: 'Personal Care Range',
    category: 'care',
    image: '/img/care.jpg',
    desc: 'Shampoo, soap, lotion, toothpaste and more from leading brands, supplied wholesale to shops.',
    pack: 'Wholesale supply',
    wide: true,
  },
  {
    id: 'cosmetics',
    name: 'Cosmetics & Makeup',
    category: 'care',
    image: '/img/makeup.jpg',
    desc: 'Lipstick, nail polish, foundation, compacts and eye makeup for beauty retailers.',
    pack: 'Wholesale supply',
    wide: true,
  },
];

export const waLink = (text) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

/* ------------------------------------------------------------------ */
/* Company profile & leadership (About page)                           */
/* ------------------------------------------------------------------ */

export const company = {
  established: 2020,
  overview:
    'R A Industries is a leading FMCG manufacturer of cosmetics, food and edible oil in Bangladesh. Since our founding in 2020 we have grown into a team of more than 500 people, producing around 20 types of FMCG products and distributing them across 30 districts of the country.',
  mission:
    'Every brand we build is dedicated to one promise: delivering quality, taste and innovation to every home.',
  stats: [
    { value: 2020, label: 'Established', plain: true },
    { value: 500, suffix: '+', label: 'Team members' },
    { value: 20, suffix: '+', label: 'FMCG product types' },
    { value: 64, label: 'Districts covered' },
  ],
  sectors: ['Cosmetics', 'Food', 'Edible Oil'],
  brands: [
    { name: 'Sunrise', note: 'Everyday food & home care essentials' },
    { name: 'Shanghai Moto', note: 'Tasting salt' },
    { name: 'Rodba', note: 'Quality, taste & innovation' },
  ],
};

export const leadership = [
  {
    name: 'Afrin Farhana',
    title: 'Chairman',
    origin: 'Gazipur',
    bio: 'Afrin Farhana hails from a respected family of Mymensingh. A hard-working, committed industrialist with an excellent business track record, she has established herself as one of the resourceful entrepreneurs of the country. She leads the company’s sales, marketing, supply chain and administration, running each with success and efficiency.',
    focus: ['Sales', 'Marketing', 'Supply Chain', 'Administration'],
    tone: 'berry',
  },
  {
    name: 'Dr. Rifa Tasnia Anisha',
    title: 'Managing Director',
    origin: 'Gazipur',
    bio: 'Dr. Rifa Tasnia Anisha hails from a respected family of Gazipur. A hard-working, committed industrialist with an excellent business track record, she has established herself as one of the resourceful entrepreneurs of the country. She oversees the company’s factory operations, keeping production running successfully and efficiently.',
    focus: ['Factory Operations', 'Manufacturing'],
    tone: 'grass',
  },
];
