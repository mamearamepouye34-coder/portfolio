export interface ColorPalette {
  id: string;
  name: string;
  description: string;
  bg: string;
  fg: string;
  accent: string;
}

export interface FontOption {
  name: string;
  category: string;
  weights: string;
  previewText: string;
}

export const COLOR_PALETTES: ColorPalette[] = [
  {
    id: 'saumon-editorial',
    name: 'Saumon Éditorial',
    description: 'Signature originale — Saumon, blanc pur et noir doux',
    bg: '#FFFFFF',
    fg: '#171717',
    accent: '#F28C82',
  },
  {
    id: 'terracotta-creme',
    name: 'Terracotta & Crème',
    description: 'Chaleur minérale et papier éditorial ivoire',
    bg: '#FAF7F2',
    fg: '#1C1917',
    accent: '#D97757',
  },
  {
    id: 'sauge-lin',
    name: 'Sauge & Lin',
    description: 'Douceur botanique et contraste forêt profonde',
    bg: '#F6F7F4',
    fg: '#18221D',
    accent: '#7FA087',
  },
  {
    id: 'lavande-nuit',
    name: 'Lavande & Encre',
    description: 'Minimalisme contemporain aux accents lilas',
    bg: '#FFFFFF',
    fg: '#14141F',
    accent: '#A78BFA',
  },
  {
    id: 'cobalt-galerie',
    name: 'Cobalt Galerie',
    description: 'Esthétique musée claire et bleu électrique maîtrisé',
    bg: '#F8FAFC',
    fg: '#0F172A',
    accent: '#3B82F6',
  },
  {
    id: 'noir-studio',
    name: 'Noir Studio',
    description: 'Mode sombre artistique relevé de saumon lumineux',
    bg: '#121212',
    fg: '#F5F5F4',
    accent: '#F28C82',
  },
];

export const FONT_OPTIONS: FontOption[] = [
  {
    name: 'Poppins',
    category: 'Géométrique & Moderne',
    weights: '300;400;500;600;700;800;900',
    previewText: 'Élégance géométrique et lisibilité parfaite.',
  },
  {
    name: 'Syne',
    category: 'Expressive & Awwwards',
    weights: '500;600;700;800',
    previewText: 'Audace sculpturale pour grands titres.',
  },
  {
    name: 'Plus Jakarta Sans',
    category: 'Éditoriale & Contemporaine',
    weights: '300;400;500;600;700;800',
    previewText: 'Équilibre moderne et raffiné.',
  },
  {
    name: 'Space Grotesk',
    category: 'Design & Tech',
    weights: '300;400;500;600;700',
    previewText: 'Caractère technique et architectural.',
  },
  {
    name: 'Outfit',
    category: 'Minimaliste & Douce',
    weights: '300;400;500;600;700;800',
    previewText: 'Courbes épurées et contemporaines.',
  },
  {
    name: 'DM Sans',
    category: 'Studio & Neutre',
    weights: '300;400;500;700',
    previewText: 'Clarté suisse intemporelle.',
  },
  {
    name: 'Montserrat',
    category: 'Classique & Structurée',
    weights: '300;400;500;600;700;800',
    previewText: 'Force typographique urbaine.',
  },
  {
    name: 'Playfair Display',
    category: 'Serif Haute Couture',
    weights: '400;500;600;700;800',
    previewText: 'Raffinement éditorial et magazine.',
  },
];

/**
 * Computes accessible foreground color (#171717 or #FFFFFF) for a given hex background.
 */
export function getContrastForeground(hex: string): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return '#171717';
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  const lum = 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  return lum > 0.36 ? '#171717' : '#FFFFFF';
}

export function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return `rgba(23, 23, 23, ${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
