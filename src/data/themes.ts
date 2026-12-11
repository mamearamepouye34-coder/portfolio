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
    id: 'creme-editoriale',
    name: 'Crème Éditoriale',
    description: 'Papier crème #F3F3E9, encre #111111 et rouge éditorial #D92D20',
    bg: '#F3F3E9',
    fg: '#111111',
    accent: '#D92D20',
  },
  {
    id: 'papier-encre',
    name: 'Papier & Encre',
    description: 'Gris papier #E9E9E6, encre #111111 et rouge #D92D20',
    bg: '#E9E9E6',
    fg: '#111111',
    accent: '#D92D20',
  },
  {
    id: 'papier-encre-mono',
    name: 'Papier & Encre (Pur)',
    description: 'Papier #E9E9E6 et encre #111111 monochrome',
    bg: '#E9E9E6',
    fg: '#111111',
    accent: '#111111',
  },
  {
    id: 'nuit-champagne',
    name: 'Nuit & Champagne',
    description: 'Mode sombre #0F0F11, texte #E9E9E6 et or champagne #F1D9A8',
    bg: '#0F0F11',
    fg: '#E9E9E6',
    accent: '#F1D9A8',
  },
  {
    id: 'saumon-editorial',
    name: 'Saumon & Blanc Pur',
    description: 'Blanc pur #FFFFFF, noir doux #171717 et saumon #F28C82',
    bg: '#FFFFFF',
    fg: '#171717',
    accent: '#F28C82',
  },
  {
    id: 'noir-studio',
    name: 'Noir Studio',
    description: 'Mode sombre #121212 relevé de saumon #F28C82',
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
