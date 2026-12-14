export interface WeeklyDhikrItem {
  dayOfWeek: 1 | 2 | 3 | 4 | 5 | 6; // 1 = Monday ... 6 = Saturday
  id: string;
  dayName: string;
  shortDay: string;
  title: string;
  target: number;
}

export const WEEKLY_PROGRAM: WeeklyDhikrItem[] = [
  {
    dayOfWeek: 1,
    id: 'weekly-1',
    dayName: 'Pazartesi',
    shortDay: 'Pzt',
    title: 'Tevhid',
    target: 600,
  },
  {
    dayOfWeek: 2,
    id: 'weekly-2',
    dayName: 'Salı',
    shortDay: 'Sal',
    title: 'La Havle',
    target: 384,
  },
  {
    dayOfWeek: 3,
    id: 'weekly-3',
    dayName: 'Çarşamba',
    shortDay: 'Çar',
    title: 'La Havle',
    target: 384,
  },
  {
    dayOfWeek: 4,
    id: 'weekly-4',
    dayName: 'Perşembe',
    shortDay: 'Per',
    title: 'Salatı Nariye',
    target: 17,
  },
  {
    dayOfWeek: 5,
    id: 'weekly-5',
    dayName: 'Cuma',
    shortDay: 'Cum',
    title: 'Salatı Nariye',
    target: 17,
  },
  {
    dayOfWeek: 6,
    id: 'weekly-6',
    dayName: 'Cumartesi',
    shortDay: 'Cmt',
    title: 'Salatı Münciye',
    target: 8,
  },
];

/**
 * Returns the Monday date key (YYYY-MM-DD) for the given date's week.
 * Resets automatically every Monday at 00:00 local time.
 */
export function getWeekStartKey(date: Date = new Date()): string {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = d.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const diffToMonday = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diffToMonday);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const dayNum = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${dayNum}`;
}

export function getTodayWeeklyItem(date: Date = new Date()): WeeklyDhikrItem | null {
  const day = date.getDay();
  return WEEKLY_PROGRAM.find((item) => item.dayOfWeek === day) || null;
}

export function getWeeklyItemById(id: string): WeeklyDhikrItem | null {
  return WEEKLY_PROGRAM.find((item) => item.id === id) || null;
}

export function isWeeklyId(id: string): boolean {
  return id.startsWith('weekly-');
}
