export type ThemeId = 'emerald' | 'amber' | 'midnight' | 'obsidian';

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  subtitle: string;
  bgHex: string;
  surfaceHex: string;
  accentHex: string;
  goldHex: string;
}

export const THEMES: ThemeDefinition[] = [
  {
    id: 'emerald',
    name: 'Zümrüt',
    subtitle: 'Orman gecesi',
    bgHex: '#0C100F',
    surfaceHex: '#141C19',
    accentHex: '#4EB38F',
    goldHex: '#DEB770',
  },
  {
    id: 'amber',
    name: 'Kehribar',
    subtitle: 'Sıcak kömür',
    bgHex: '#110F0E',
    surfaceHex: '#1A1715',
    accentHex: '#C99A6B',
    goldHex: '#E5C48B',
  },
  {
    id: 'midnight',
    name: 'Gece',
    subtitle: 'Mat çivit',
    bgHex: '#0C1017',
    surfaceHex: '#131924',
    accentHex: '#7A9CC6',
    goldHex: '#D8B67D',
  },
  {
    id: 'obsidian',
    name: 'Obsidyen',
    subtitle: 'Saf OLED',
    bgHex: '#070707',
    surfaceHex: '#121212',
    accentHex: '#C9C5BE',
    goldHex: '#D6B67C',
  },
];

export const VALID_THEME_IDS: ThemeId[] = THEMES.map((t) => t.id);

export function isValidThemeId(value: unknown): value is ThemeId {
  return typeof value === 'string' && VALID_THEME_IDS.includes(value as ThemeId);
}

export function getThemeById(id: ThemeId): ThemeDefinition {
  return THEMES.find((t) => t.id === id) || THEMES[0];
}
