import type { AppState, DhikrSession, EvradProgress, WeeklyProgress } from '../types';
import { getTodayKey } from './date';
import { DAILY_RESET_COUNTER_IDS, isEvradCounterId } from './evrad';
import { isValidThemeId } from './themes';
import { getTodayWeeklyItem, getWeekStartKey, isWeeklyId } from './weekly';

const STORAGE_KEY = 'zikirmatik_state_v1';

export const FREE_SESSION_ID = 'free-session';

function createDefaultFreeSession(): DhikrSession {
  const now = new Date().toISOString();
  return {
    id: FREE_SESSION_ID,
    name: 'Serbest',
    count: 0,
    target: null,
    isFree: true,
    createdAt: now,
    updatedAt: now,
  };
}

function createFreshWeekly(date: Date = new Date()): WeeklyProgress {
  return {
    weekKey: getWeekStartKey(date),
    counts: {},
    lastAutoDayKey: getTodayKey(date),
  };
}

function createFreshEvrad(date: Date = new Date()): EvradProgress {
  return {
    dailyDateKey: getTodayKey(date),
    dailyChecked: {},
    counts: {},
  };
}

export function syncWeeklyWithCurrentDate(state: AppState, now: Date = new Date()): AppState {
  const currentWeekKey = getWeekStartKey(now);
  const todayKey = getTodayKey(now);
  const todayItem = getTodayWeeklyItem(now);

  let nextWeekly = state.weekly;
  let nextEvrad = state.evrad || createFreshEvrad(now);
  let nextActiveId = state.activeSessionId;
  let changed = false;

  // Reset weekly progress when a new Monday begins
  if (!nextWeekly || nextWeekly.weekKey !== currentWeekKey) {
    nextWeekly = {
      weekKey: currentWeekKey,
      counts: {},
      lastAutoDayKey: todayKey,
    };
    nextActiveId = todayItem ? todayItem.id : FREE_SESSION_ID;
    changed = true;
  } else if (nextWeekly.lastAutoDayKey !== todayKey) {
    // New day within the same week: auto-focus today's scheduled dhikr
    nextWeekly = {
      ...nextWeekly,
      lastAutoDayKey: todayKey,
    };
    nextActiveId = todayItem ? todayItem.id : FREE_SESSION_ID;
    changed = true;
  }

  // Reset daily Evrad checkmarks & daily short counters on new day (preserve multi-day hatim counts)
  if (nextEvrad.dailyDateKey !== todayKey) {
    const preservedCounts: Record<string, number> = {};
    for (const [key, val] of Object.entries(nextEvrad.counts || {})) {
      if (!DAILY_RESET_COUNTER_IDS.has(key)) {
        preservedCounts[key] = val;
      }
    }
    nextEvrad = {
      dailyDateKey: todayKey,
      dailyChecked: {},
      counts: preservedCounts,
    };
    changed = true;
  }

  if (!changed) return state;

  return {
    ...state,
    weekly: nextWeekly,
    evrad: nextEvrad,
    activeSessionId: nextActiveId,
  };
}

export function getInitialState(): AppState {
  const now = new Date();
  const todayItem = getTodayWeeklyItem(now);
  const defaultActiveId = todayItem ? todayItem.id : FREE_SESSION_ID;

  const fallback: AppState = {
    sessions: [createDefaultFreeSession()],
    activeSessionId: defaultActiveId,
    weekly: createFreshWeekly(now),
    evrad: createFreshEvrad(now),
    dailyHistory: {},
    totalAllTime: 0,
    settings: {
      theme: 'emerald',
      hapticsEnabled: true,
      fullScreenTap: false,
      showDuaText: false,
    },
  };

  if (typeof window === 'undefined') return fallback;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<AppState>;

    const sessions =
      Array.isArray(parsed.sessions) && parsed.sessions.length > 0
        ? parsed.sessions
        : [createDefaultFreeSession()];

    if (!sessions.some((s) => s.id === FREE_SESSION_ID)) {
      sessions.unshift(createDefaultFreeSession());
    }

    const parsedWeekly: WeeklyProgress =
      parsed.weekly &&
      typeof parsed.weekly.weekKey === 'string' &&
      parsed.weekly.counts &&
      typeof parsed.weekly.counts === 'object'
        ? {
            weekKey: parsed.weekly.weekKey,
            counts: parsed.weekly.counts,
            lastAutoDayKey:
              typeof parsed.weekly.lastAutoDayKey === 'string'
                ? parsed.weekly.lastAutoDayKey
                : '',
          }
        : {
            weekKey: '',
            counts: {},
            lastAutoDayKey: '',
          };

    const parsedEvrad: EvradProgress =
      parsed.evrad && typeof parsed.evrad === 'object'
        ? {
            dailyDateKey:
              typeof parsed.evrad.dailyDateKey === 'string'
                ? parsed.evrad.dailyDateKey
                : getTodayKey(now),
            dailyChecked:
              parsed.evrad.dailyChecked && typeof parsed.evrad.dailyChecked === 'object'
                ? parsed.evrad.dailyChecked
                : {},
            counts:
              parsed.evrad.counts && typeof parsed.evrad.counts === 'object'
                ? parsed.evrad.counts
                : {},
          }
        : createFreshEvrad(now);

    const candidateActiveId = parsed.activeSessionId;
    const isValidActive =
      typeof candidateActiveId === 'string' &&
      (isWeeklyId(candidateActiveId) ||
        isEvradCounterId(candidateActiveId) ||
        sessions.some((s) => s.id === candidateActiveId));

    const hydrated: AppState = {
      sessions,
      activeSessionId: isValidActive ? (candidateActiveId as string) : defaultActiveId,
      weekly: parsedWeekly,
      evrad: parsedEvrad,
      dailyHistory:
        parsed.dailyHistory && typeof parsed.dailyHistory === 'object'
          ? parsed.dailyHistory
          : {},
      totalAllTime: typeof parsed.totalAllTime === 'number' ? parsed.totalAllTime : 0,
      settings: {
        theme: isValidThemeId(parsed.settings?.theme) ? parsed.settings.theme : 'emerald',
        hapticsEnabled:
          typeof parsed.settings?.hapticsEnabled === 'boolean'
            ? parsed.settings.hapticsEnabled
            : true,
        fullScreenTap:
          typeof parsed.settings?.fullScreenTap === 'boolean'
            ? parsed.settings.fullScreenTap
            : false,
        showDuaText:
          typeof parsed.settings?.showDuaText === 'boolean'
            ? parsed.settings.showDuaText
            : false,
      },
    };

    return syncWeeklyWithCurrentDate(hydrated, now);
  } catch {
    return fallback;
  }
}

export function saveState(state: AppState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}
