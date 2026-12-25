export type ThemeId =
  | 'emerald'
  | 'iznik'
  | 'amber'
  | 'midnight'
  | 'dawn'
  | 'obsidian';

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  subtitle: string;
  bgHex: string;
  surfaceHex: string;
  accentHex: string;
  goldHex: string;
  glowHex: string;
}

export const THEMES: ThemeDefinition[] = [
  {
    id: 'emerald',
    name: 'Zümrüt',
    subtitle: 'Ferah orman',
    bgHex: '#0D1412',
    surfaceHex: '#16221E',
    accentHex: '#52C49A',
    goldHex: '#E6C17A',
    glowHex: '#1E4639',
  },
  {
    id: 'iznik',
    name: 'İznik',
    subtitle: 'Çini turkuazı',
    bgHex: '#0B1418',
    surfaceHex: '#132229',
    accentHex: '#56C2C9',
    goldHex: '#E8C884',
    glowHex: '#193D47',
  },
  {
    id: 'amber',
    name: 'Kehribar',
    subtitle: 'Sıcak kadife',
    bgHex: '#14100E',
    surfaceHex: '#211B18',
    accentHex: '#D8A26E',
    goldHex: '#ECCB8E',
    glowHex: '#3E2B1E',
  },
  {
    id: 'midnight',
    name: 'Gece',
    subtitle: 'Gök safiri',
    bgHex: '#0D121C',
    surfaceHex: '#161E2E',
    accentHex: '#7EA6D8',
    goldHex: '#E1BE80',
    glowHex: '#1E2D47',
  },
  {
    id: 'dawn',
    name: 'Fecir',
    subtitle: 'Şafak gülü',
    bgHex: '#140F17',
    surfaceHex: '#201826',
    accentHex: '#D4949A',
    goldHex: '#EBC88B',
    glowHex: '#392335',
  },
  {
    id: 'obsidian',
    name: 'Obsidyen',
    subtitle: 'Saf karbon',
    bgHex: '#080809',
    surfaceHex: '#151517',
    accentHex: '#D4CFC7',
    goldHex: '#DFBE82',
    glowHex: '#232220',
  },
];

export const VALID_THEME_IDS: ThemeId[] = THEMES.map((t) => t.id);

export function isValidThemeId(value: unknown): value is ThemeId {
  return typeof value === 'string' && VALID_THEME_IDS.includes(value as ThemeId);
}

export function getThemeById(id: ThemeId): ThemeDefinition {
  return THEMES.find((t) => t.id === id) || THEMES[0];
}
