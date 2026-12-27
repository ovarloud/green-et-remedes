import type { CourseId, CourseMetadata } from '../types/game';

export const COURSES: readonly CourseMetadata[] = [
  {
    id: 'maux-quotidien',
    title: 'Golf des Maux du Quotidien',
    shortTitle: 'Maux du Quotidien',
    subtitle: 'Santé & Naturopathie pratique',
    universe: 'health',
    accentColor: '#1B4D3E',
    badgeLabel: 'Santé humaine',
    description:
      'Dos, digestion, sommeil, articulations, ORL et petits bobos de la vie active et du jardin.',
    iconName: 'HeartPulse',
  },
  {
    id: 'acupression-reflexo',
    title: "Golf de l'Acupression & Réflexologie",
    shortTitle: 'Acupression & Réflexo',
    subtitle: 'Points méridiens · Mains, pieds, tête & oreilles',
    universe: 'health',
    accentColor: '#2B6E68',
    badgeLabel: 'Points & Méridiens',
    description:
      'Repérez visuellement où appuyer sur les mains, les pieds, la tête et les oreilles pour soulager les maux du quotidien.',
    iconName: 'Hand',
  },
  {
    id: 'herboriste-aroma',
    title: "Golf de l'Herboriste & Aromathérapie",
    shortTitle: 'Herboriste & Aroma',
    subtitle: 'Plantes médicinales & Huiles essentielles',
    universe: 'health',
    accentColor: '#3A7D5C',
    badgeLabel: 'Plantes & HE',
    description:
      'Tisanes, décoctions, cataplasmes, hydrolats et huiles essentielles du Sud en toute sécurité.',
    iconName: 'Leaf',
  },
  {
    id: 'potager-verger-sud',
    title: 'Golf du Potager & Verger du Sud',
    shortTitle: 'Potager & Verger',
    subtitle: 'Jardin nourricier méditerranéen',
    universe: 'garden',
    accentColor: '#C86D44',
    badgeLabel: 'Jardin nourricier',
    description:
      'Tomates, citronnier, olivier, figuier, courgettes, aromatiques, paillage et purins naturels.',
    iconName: 'Sprout',
  },
  {
    id: 'fleurs-massifs-sud',
    title: 'Golf des Fleurs & Massifs Méditerranéens',
    shortTitle: 'Fleurs & Massifs',
    subtitle: "Jardin d'ornement & Climat sec",
    universe: 'garden',
    accentColor: '#8B5E83',
    badgeLabel: 'Ornement du Sud',
    description:
      'Rosiers, lavandes, lauriers-roses, bougainvilliers, sols calcaires, taille et protection mistral.',
    iconName: 'Flower2',
  },
  {
    id: 'grand-tour-provence',
    title: 'Grand Tour de Provence',
    shortTitle: 'Grand Tour (Mixte)',
    subtitle: 'Le parcours signature · Santé, Points & Jardin',
    universe: 'mixed',
    accentColor: '#C9A24D',
    badgeLabel: 'Mixte 5 univers',
    description:
      'Un 18 trous complet mêlant équitablement naturopathie, acupression & réflexologie, herboristerie et jardins du Sud.',
    iconName: 'Sun',
  },
];

export function getCourseById(id: CourseId): CourseMetadata {
  const found = COURSES.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Parcours inconnu : ${id}`);
  }
  return found;
}
