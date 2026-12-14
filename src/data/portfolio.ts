/**
 * MODÈLES ET DONNÉES PAR DÉFAUT DU PORTFOLIO
 * Utilisés comme valeurs initiales et solution de repli si Supabase n'est pas encore configuré.
 */

export interface SocialLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  sortOrder: number;
  title: string;
  category: string;
  shortDescription: string;
  image: string;
  aspect: 'landscape' | 'portrait' | 'square';
  gallery: string[];
  editorialNote: string;
  meta: {
    context: string;
    deliverables: string[];
  };
}

export interface ExpertiseItem {
  id: string;
  index: string;
  sortOrder: number;
  title: string;
  tag: string;
}

export interface PortfolioSettings {
  firstName: string;
  lastName: string;
  roleLabel: string;
  heroHeadline: string;
  marqueeWords: string[];
  aboutStatement: string;
  bioParagraphs: string[];
  portraitImage: string;
  portraitCaption: string;
  cvUrl: string;
  cvLabel: string;
  statementQuote: string;
  contactHeadline: string;
  contactEmail: string;
  contactCtaLabel: string;
  socials: SocialLink[];
  fontHeading: string;
  fontBody: string;
  paletteId: string;
  colorBg: string;
  colorFg: string;
  colorAccent: string;
}

export interface PortfolioState {
  settings: PortfolioSettings;
  expertises: ExpertiseItem[];
  projects: ProjectItem[];
}

export const PORTFOLIO_NAVIGATION = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'À propos', href: '#a-propos' },
  { label: 'Projets', href: '#projets' },
  { label: 'Contact', href: '#contact' },
];

export const DEFAULT_PORTFOLIO_STATE: PortfolioState = {
  settings: {
    firstName: 'Mame Arame',
    lastName: 'Pouye',
    roleLabel: 'Assistante digitale en formation',
    heroHeadline:
      "Assistante digitale en formation, passionnée par le design graphique, le digital et la création d'expériences visuelles.",
    marqueeWords: ['DESIGN GRAPHIQUE', 'DIGITAL DESIGN', 'CRÉATIVITÉ', 'UI/UX'],
    aboutStatement:
      "Mon parcours a changé de direction, mais ma curiosité est restée intacte. Aujourd'hui, j'explore le design graphique et le digital pour transformer les idées en expériences visuelles.",
    bioParagraphs: [
      'Derrière chaque création, il y a une idée, une intention et une histoire à raconter.',
      "Passionnée par l'univers du digital et de la création visuelle, j'explore les possibilités du design graphique et des outils numériques pour donner vie aux idées et concevoir des univers visuels singuliers.",
      "J'aime expérimenter, jouer avec les formes, les couleurs et la typographie, tout en recherchant l'équilibre entre esthétique, cohérence et créativité.",
      "À travers mes projets, je continue d'affirmer mon identité créative et de développer ma vision du design.",
    ],
    portraitImage: '/images/portrait.jpg',
    portraitCaption: 'Mame Arame Pouye',
    cvUrl: '',
    cvLabel: 'Télécharger mon CV',
    statementQuote: 'Je transforme les idées en expériences visuelles.',
    contactHeadline: 'Un projet en tête ? Parlons-en.',
    contactEmail: 'mamearamepouye34@gmail.com',
    contactCtaLabel: 'Envoyer un message',
    socials: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/' },
      { label: 'Behance', url: 'https://www.behance.net/' },
      { label: 'Instagram', url: 'https://www.instagram.com/' },
    ],
    fontHeading: 'Poppins',
    fontBody: 'Poppins',
    paletteId: 'creme-editoriale',
    colorBg: '#F3F3E9',
    colorFg: '#111111',
    colorAccent: '#D92D20',
  },

  expertises: [
    { id: 'exp-1', index: '01', sortOrder: 1, title: 'Design graphique', tag: 'Éditorial & Print' },
    { id: 'exp-2', index: '02', sortOrder: 2, title: 'UI/UX Design', tag: 'Interfaces & Parcours' },
    { id: 'exp-3', index: '03', sortOrder: 3, title: 'Création digitale', tag: 'Expériences Web' },
    { id: 'exp-4', index: '04', sortOrder: 4, title: 'Identité visuelle', tag: 'Direction Artistique' },
    { id: 'exp-5', index: '05', sortOrder: 5, title: 'Création de contenus', tag: 'Storytelling Visuel' },
  ],

  projects: [
    {
      id: 'pharma-plus',
      index: '01',
      sortOrder: 1,
      title: 'Pharma+',
      category: 'Identité visuelle & Projet digital',
      shortDescription: 'Identité visuelle et projet digital dans le domaine de la santé.',
      image: '/images/pharma-plus/brand-guideline.jpg',
      aspect: 'landscape',
      gallery: [
        '/images/pharma-plus/abribus.jpg',
        '/images/pharma-plus/carrousel.png',
        '/images/pharma-plus/flyer.jpg',
        '/images/pharma-plus/cartes-visite.png',
        '/images/pharma-plus/logo.png',
        '/images/pharma-plus/logo-horizontal.png',
      ],
      editorialNote:
        "Création de l'identité visuelle complète de Pharma+ : conception du logotype croix et géolocalisation, planche Brand Guideline, cartes de visite, flyer promotionnel et affichage abribus.",
      meta: {
        context: 'Domaine de la santé — Application & Identité',
        deliverables: [
          'Identité visuelle & Logo',
          'Brand Guideline',
          'Abribus & Flyer',
          'Cartes de visite',
        ],
      },
    },
    {
      id: 'lolli',
      index: '02',
      sortOrder: 2,
      title: 'Lolli',
      category: 'Projet collectif & Innovation',
      shortDescription: "Projet collectif autour de l'innovation, de la donnée et de la technologie.",
      image: '/images/lolli/identite-globale.jpg',
      aspect: 'portrait',
      gallery: [
        '/images/lolli/rollup.jpg',
        '/images/lolli/panneau.jpg',
        '/images/lolli/cartes-visite.jpg',
      ],
      editorialNote:
        "Projet collectif Lolli — « Transformer la donnée en action ». Conception de l'identité visuelle et de ses supports de communication : papeterie corporate, cartes de visite, kakémono roll-up et affichage grand format.",
      meta: {
        context: 'Projet de groupe — Innovation & Technologie',
        deliverables: [
          'Travail collectif',
          'Identité visuelle',
          'Papeterie & Cartes de visite',
          'Roll-up & Affichage',
        ],
      },
    },
    {
      id: 'fruvita',
      index: '03',
      sortOrder: 3,
      title: 'Fruvita',
      category: 'Identité visuelle & Supports de communication',
      shortDescription: "Identité visuelle complète d'une marque de jus naturels.",
      image: '/images/fruvita/flyer.jpg',
      aspect: 'portrait',
      gallery: [
        '/images/fruvita/logo.jpg',
        '/images/fruvita/billboard.jpg',
        '/images/fruvita/depliant.jpg',
        '/images/fruvita/carrousel.png',
        '/images/fruvita/totem.jpg',
        '/images/fruvita/flyer-presentation.jpg',
      ],
      editorialNote:
        "Création de l'identité visuelle complète de Fruvita : conception du logotype, déclinaisons print (flyer, dépliant triptyque), affichage grand format (panneau urbain et totem) ainsi que carrousel social media.",
      meta: {
        context: 'Marque de jus naturels',
        deliverables: [
          'Logo & Identité visuelle',
          'Affichage & Totem',
          'Flyer & Dépliant',
          'Carrousel Instagram',
        ],
      },
    },
    {
      id: 'mon-jewelry',
      index: '04',
      sortOrder: 4,
      title: 'Mon Jewelry',
      category: 'Identité visuelle',
      shortDescription: "Projet de création d'identité visuelle pour une marque de bijoux.",
      image: '/images/jewelry/collection.jpg',
      aspect: 'landscape',
      gallery: ['/images/jewelry/logo.png'],
      editorialNote:
        "Création de l'identité visuelle Mon Jewelry : conception du logotype or et noir avec couronne géométrique et mise en page éditoriale de l'affiche de présentation de collection.",
      meta: {
        context: 'Création de marque — Bijouterie',
        deliverables: ['Identité visuelle', 'Logotype', 'Affiche collection'],
      },
    },
  ],
};

// Rétro-compatibilité éventuelle
export const PORTFOLIO_DATA = {
  navigation: PORTFOLIO_NAVIGATION,
};
