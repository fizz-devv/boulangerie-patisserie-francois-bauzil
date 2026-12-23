export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://boulangerie-patisserie-francois-bauzil.vercel.app";

export const BAKERY = {
  name: "Boulangerie Pâtisserie François Bauzil",
  shortName: "François Bauzil",
  legalName: "BOULANGERIE FRANCOIS BAUZIL",
  tagline: "Boulangerie · Pâtisserie artisanale",
  city: "Mirepoix",
  department: "Ariège (09)",
  postalCode: "09500",
  street: "9 Cours du Jeu du Mail",
  fullAddress: "9 Cours du Jeu du Mail, 09500 Mirepoix",
  phoneDisplay: "05 34 03 12 93",
  phoneHref: "tel:+33534031293",
  email: "boulangeriebauzil@gmail.com",
  emailHref: "mailto:boulangeriebauzil@gmail.com",
  facebookUrl: "https://www.facebook.com/profile.php?id=100057402941448",
  googleMapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=43.087410,1.878385",
  googleMapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=43.087410,1.878385",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=43.087410,1.878385&z=16&output=embed",
  coords: {
    lat: 43.08741,
    lng: 1.878385,
  },
  rating: {
    value: "4,6",
    numeric: 4.6,
    count: 131,
  },
  payments: ["Carte bancaire", "Espèces"],
  legal: {
    form: "Société à responsabilité limitée (SARL)",
    siren: "850 996 927",
    siret: "850 996 927 00016",
    rcs: "RCS Foix",
    naf: "10.71C — Boulangerie et boulangerie-pâtisserie",
    founded: "17 mai 2019",
  },
  story: {
    paragraphs: [
      "Après 13 années passées en tant qu’ouvrier boulanger-pâtissier, j’ai choisi de m’installer à Mirepoix.",
      "Attaché à mon département et à la ville de Mirepoix, le choix de cette reprise a été une évidence.",
      "Passionné par mon métier, je souhaite offrir à ma clientèle des produits de qualité en sélectionnant rigoureusement mes matières premières.",
    ],
  },
} as const;

export const OPENING_HOURS = [
  { day: "Lundi", morning: "7h00 – 13h00", afternoon: "15h00 – 19h00", closed: false },
  { day: "Mardi", morning: "7h00 – 13h00", afternoon: "15h00 – 19h00", closed: false },
  { day: "Mercredi", morning: "Fermé", afternoon: "", closed: true },
  { day: "Jeudi", morning: "7h00 – 13h00", afternoon: "15h00 – 19h00", closed: false },
  { day: "Vendredi", morning: "7h00 – 13h00", afternoon: "15h00 – 19h00", closed: false },
  { day: "Samedi", morning: "7h00 – 13h00", afternoon: "15h00 – 19h00", closed: false },
  { day: "Dimanche", morning: "7h00 – 13h00", afternoon: "", closed: false },
] as const;

export interface BreadItem {
  name: string;
  weight?: string;
  note: string;
  category: "classique" | "specialite";
}

export const BREADS: BreadItem[] = [
  {
    name: "Baguette de tradition",
    weight: "300 g",
    note: "Croûte dorée et craquante, mie alvéolée façonnée au fournil.",
    category: "classique",
  },
  {
    name: "L’Ariégeois (boule)",
    weight: "700 g",
    note: "Pain de caractère généreusement fariné, scarifié à la main.",
    category: "classique",
  },
  {
    name: "Gros Ariégeois",
    weight: "1,4 kg",
    note: "Grand format de partage à la croûte épaisse et à la belle conservation.",
    category: "classique",
  },
  {
    name: "Couronne",
    weight: "500 g",
    note: "Forme traditionnelle bien cuite, idéale pour les repas en famille.",
    category: "classique",
  },
  {
    name: "Pain complet",
    weight: "400 g",
    note: "Farine complète savoureuse, moulée et légèrement farinée.",
    category: "classique",
  },
  {
    name: "Campagne",
    note: "Le goût authentique du pain de village au quotidien.",
    category: "specialite",
  },
  {
    name: "Seigle",
    note: "Mie sombre et aromatique, parfait avec fromages et charcuteries.",
    category: "specialite",
  },
  {
    name: "Céréales",
    note: "Riche en graines torréfiées pour une texture croquante.",
    category: "specialite",
  },
  {
    name: "Nordik",
    note: "Recette aux graines et farines typées, moelleuse et généreuse.",
    category: "specialite",
  },
  {
    name: "Meule rustique",
    note: "Farine de meule au parfum franc de blé et croûte ambrée.",
    category: "specialite",
  },
  {
    name: "Artisane",
    note: "Pain signature cuit à point selon les fournées de la journée.",
    category: "specialite",
  },
];

export const VIENNOISERIES = [
  {
    name: "Croissants au beurre",
    detail: "Feuilletage pur beurre, doré et croustillant chaque matin.",
  },
  {
    name: "Chocolatines",
    detail: "Pâte levée feuilletée généreuse garnie de chocolat fondant.",
  },
  {
    name: "Chaussons aux pommes",
    detail: "Feuilleté caramélisé et compote fondante.",
  },
  {
    name: "Pains aux raisins",
    detail: "Brioche feuilletée roulée, crème pâtissière et raisins.",
  },
  {
    name: "Brioches",
    detail: "Mie filante et parfumée, préparée avec soin au fournil.",
  },
] as const;

export const PATISSERIES = [
  {
    name: "Mille-feuilles",
    detail: "Feuilletage caramélisé, crème vanille et glaçage traditionnel.",
  },
  {
    name: "Tartelettes & tartes",
    detail: "Créations fruitées ou meringuées au fil des saisons.",
  },
  {
    name: "Pâtisseries individuelles",
    detail: "Chocolat, vanille, entremets et classiques de la maison en vitrine.",
  },
  {
    name: "Gâteaux à partager",
    detail: "Pour vos repas de famille, anniversaires et commandes sur demande.",
  },
] as const;

export const SNACKING = [
  {
    name: "Sandwichs frais",
    detail: "Garnis minute avec le pain croustillant de la boulangerie.",
  },
  {
    name: "Pizzas à la part",
    detail: "Pâte boulangère généreuse, cuite sur place pour la pause de midi.",
  },
  {
    name: "Quiches & salades",
    detail: "Préparations salées simples et fraîches disponibles selon la journée.",
  },
] as const;

export const REVIEWS = [
  {
    author: "Ivan I.",
    text: "Boulangerie d’exception. Du pain à la viennoiserie, en passant par les brioches et pains aux raisins, tout est travaillé avec soin. Des prix très abordables.",
  },
  {
    author: "Sylvie S.",
    text: "Excellente pâtisserie ainsi que le pain et les viennoiseries. Nous venons chaque fois de loin pour nous régaler !",
  },
  {
    author: "Jeremy R.",
    text: "Pain, viennoiseries, snacking et pâtisseries toujours au top ! Accueil chaleureux et souriant, je recommande.",
  },
  {
    author: "David S.",
    text: "Tout était très bon, notamment les croissants au beurre. Très bon service et équipe sympathique.",
  },
] as const;
