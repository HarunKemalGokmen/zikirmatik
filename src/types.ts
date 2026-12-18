import type { ThemeId } from './lib/themes';

export interface DhikrSession {
  id: string;
  name: string;
  count: number;
  target: number | null;
  isFree?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface WeeklyProgress {
  weekKey: string; // Monday YYYY-MM-DD
  counts: Record<string, number>; // e.g. 'weekly-1' -> 120
  lastAutoDayKey: string; // YYYY-MM-DD so new calendar day auto-selects today's dhikr once
}

export interface DailyHistory {
  [dateKey: string]: number; // YYYY-MM-DD -> total count
}

export interface AppSettings {
  theme: ThemeId;
  hapticsEnabled: boolean;
  fullScreenTap: boolean;
  showDuaText: boolean;
}

export interface AppState {
  sessions: DhikrSession[];
  activeSessionId: string; // Either a DhikrSession.id or a WeeklyDhikrItem.id ('weekly-1'..'weekly-6')
  weekly: WeeklyProgress;
  dailyHistory: DailyHistory;
  totalAllTime: number;
  settings: AppSettings;
}
