import { theme } from './theme';
import type { ExploreGame } from './exploreGames';

export type ExploreUniverse = 'Futbol' | 'Yakında';
export type ExploreSort = 'Önerilen' | 'En kısa' | 'A–Z';
export type ExploreFilter = 'Tümü' | ExploreGame['category'];

export const EXPLORE_UNIVERSES: ExploreUniverse[] = ['Futbol', 'Yakında'];

export const EXPLORE_FILTERS: ExploreFilter[] = [
  'Tümü',
  'Strateji',
  'Tahmin',
  'Hafıza',
  'Kelime',
];

export const EXPLORE_SORTS: ExploreSort[] = ['Önerilen', 'En kısa', 'A–Z'];

export const EXPLORE_COLOR: Record<ExploreGame['color'], string> = {
  mint: theme.explore.mint,
  lilac: theme.explore.lilac,
  peach: theme.explore.peach,
  sky: theme.explore.sky,
  butter: theme.explore.butter,
};

export const EXPLORE_INK: Record<ExploreGame['color'], string> = {
  mint: '#2e4220',
  lilac: '#3e2e51',
  peach: '#684631',
  sky: '#314969',
  butter: '#5a4a1c',
};

/** Feature hero — XOX purple band */
export const FEATURE_PURPLE = '#6b5a9a';
export const FEATURE_PURPLE_INK = '#f3e9ff';
