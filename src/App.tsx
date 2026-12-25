import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import {
  BarChart3,
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  Hand,
  SlidersHorizontal,
  Vibrate,
} from 'lucide-react';
import type { AppSettings, AppState, DhikrSession } from './types';
import {
  FREE_SESSION_ID,
  getInitialState,
  saveState,
  syncWeeklyWithCurrentDate,
} from './lib/storage';
import { getTodayKey } from './lib/date';
import { getThemeById } from './lib/themes';
import {
  WEEKLY_PROGRAM,
  getTodayWeeklyItem,
  getWeeklyItemById,
  isWeeklyId,
} from './lib/weekly';
import {
  DAILY_EVRAD_ITEMS,
  getEvradCounterById,
  isEvradCounterId,
  type EvradCounterOption,
} from './lib/evrad';
import {
  triggerMilestoneHaptic,
  triggerTapHaptic,
  triggerTargetReachedHaptic,
  triggerUndoHaptic,
} from './lib/haptics';
import { CounterDisplay } from './components/CounterDisplay';
import { DuaCard } from './components/DuaCard';
import { SessionSheet } from './components/SessionSheet';
import { StatsSheet } from './components/StatsSheet';
import { SettingsSheet } from './components/SettingsSheet';
import { ProgramSheet, type ProgramTab } from './components/ProgramSheet';

type ActiveModal = 'none' | 'sessions' | 'program' | 'stats' | 'settings' | 'confirmReset';

export default function App() {
  const [state, setState] = useState<AppState>(() => getInitialState());
  const [activeModal, setActiveModal] = useState<ActiveModal>('none');
  const [programTab, setProgramTab] = useState<ProgramTab>('weekly');
  const [justReachedTarget, setJustReachedTarget] = useState(false);
  const targetTimerRef = useRef<number | null>(null);

  const todayWeeklyItem = getTodayWeeklyItem();
  const todayWeeklyCount = todayWeeklyItem ? state.weekly.counts[todayWeeklyItem.id] || 0 : 0;
  const isTodayCompleted = Boolean(
    todayWeeklyItem && todayWeeklyCount >= todayWeeklyItem.target
  );
  const completedWeeklyDays = useMemo(
    () =>
      WEEKLY_PROGRAM.filter((item) => (state.weekly.counts[item.id] || 0) >= item.target)
        .length,
    [state.weekly.counts]
  );

  const checkedDailyEvradCount = useMemo(
    () => DAILY_EVRAD_ITEMS.filter((item) => state.evrad.dailyChecked[item.id]).length,
    [state.evrad.dailyChecked]
  );
  const allDailyEvradDone = checkedDailyEvradCount === DAILY_EVRAD_ITEMS.length;

  const activeWeeklyItem = useMemo(
    () => getWeeklyItemById(state.activeSessionId),
    [state.activeSessionId]
  );
  const activeEvradCounter = useMemo(
    () => getEvradCounterById(state.activeSessionId),
    [state.activeSessionId]
  );

  const activeDua = activeWeeklyItem?.dua || activeEvradCounter?.dua || null;
  const canShowDua = Boolean(activeDua);
  const isDuaVisible = canShowDua && state.settings.showDuaText;

  // Build unified active DhikrSession object for CounterDisplay
  const activeSession: DhikrSession = useMemo(() => {
    if (activeWeeklyItem) {
      const isToday = todayWeeklyItem?.id === activeWeeklyItem.id;
      return {
        id: activeWeeklyItem.id,
        name: isToday
          ? activeWeeklyItem.title
          : `${activeWeeklyItem.shortDay} · ${activeWeeklyItem.title}`,
        count: state.weekly.counts[activeWeeklyItem.id] || 0,
        target: activeWeeklyItem.target,
        isFree: false,
        createdAt: state.weekly.weekKey,
        updatedAt: state.weekly.weekKey,
      };
    }

    if (activeEvradCounter) {
      return {
        id: activeEvradCounter.id,
        name: activeEvradCounter.sessionTitle,
        count: state.evrad.counts[activeEvradCounter.id] || 0,
        target: activeEvradCounter.target,
        isFree: false,
        createdAt: state.evrad.dailyDateKey,
        updatedAt: state.evrad.dailyDateKey,
      };
    }

    return (
      state.sessions.find((s) => s.id === state.activeSessionId) || state.sessions[0]
    );
  }, [
    activeEvradCounter,
    activeWeeklyItem,
    state.activeSessionId,
    state.evrad,
    state.sessions,
    state.weekly,
    todayWeeklyItem,
  ]);

  // Persist state on changes
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Re-check date/week rollover when app regains focus
  useEffect(() => {
    const handleFocusOrVisible = () => {
      if (document.visibilityState === 'hidden') return;
      setState((prev) => syncWeeklyWithCurrentDate(prev, new Date()));
    };

    window.addEventListener('focus', handleFocusOrVisible);
    document.addEventListener('visibilitychange', handleFocusOrVisible);
    return () => {
      window.removeEventListener('focus', handleFocusOrVisible);
      document.removeEventListener('visibilitychange', handleFocusOrVisible);
    };
  }, []);

  // Apply selected theme to DOM, meta theme-color, and native Android StatusBar
  useEffect(() => {
    const themeDef = getThemeById(state.settings.theme);
    document.documentElement.setAttribute('data-theme', themeDef.id);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', themeDef.bgHex);
    }

    if (Capacitor.isNativePlatform()) {
      StatusBar.setStyle({ style: Style.Dark }).catch(() => {});
      StatusBar.setBackgroundColor({ color: themeDef.bgHex }).catch(() => {});
    }
  }, [state.settings.theme]);

  useEffect(() => {
    return () => {
      if (targetTimerRef.current) {
        window.clearTimeout(targetTimerRef.current);
      }
    };
  }, []);

  const openProgramModal = useCallback((tab: ProgramTab) => {
    setProgramTab(tab);
    setActiveModal('program');
  }, []);

  const handleIncrement = useCallback(() => {
    const todayKey = getTodayKey();
    const hasTarget =
      typeof activeSession.target === 'number' && activeSession.target > 0;
    const nextCount = activeSession.count + 1;
    const reachedTarget =
      hasTarget && nextCount > 0 && nextCount % (activeSession.target as number) === 0;
    const reachedHundredthPrep = Boolean(
      activeDua?.everyHundredth && nextCount % 100 === 99
    );

    if (reachedTarget) {
      triggerTargetReachedHaptic(state.settings.hapticsEnabled);
      setJustReachedTarget(true);
      if (targetTimerRef.current) window.clearTimeout(targetTimerRef.current);
      targetTimerRef.current = window.setTimeout(() => {
        setJustReachedTarget(false);
      }, 2400);
    } else if (reachedHundredthPrep) {
      triggerMilestoneHaptic(state.settings.hapticsEnabled);
      if (justReachedTarget) setJustReachedTarget(false);
    } else {
      triggerTapHaptic(state.settings.hapticsEnabled);
      if (justReachedTarget) setJustReachedTarget(false);
    }

    const now = new Date().toISOString();
    setState((prev) => {
      const weeklyActive = isWeeklyId(prev.activeSessionId);
      const evradActive = isEvradCounterId(prev.activeSessionId);

      let nextEvrad = prev.evrad;
      if (evradActive) {
        const updatedCount = (prev.evrad.counts[prev.activeSessionId] || 0) + 1;
        const opt = getEvradCounterById(prev.activeSessionId);
        const shouldAutoCheckDaily = Boolean(
          opt?.isDailyReset && updatedCount >= opt.target
        );

        nextEvrad = {
          ...prev.evrad,
          counts: {
            ...prev.evrad.counts,
            [prev.activeSessionId]: updatedCount,
          },
          dailyChecked:
            shouldAutoCheckDaily && opt
              ? {
                  ...prev.evrad.dailyChecked,
                  [opt.parentEvradId]: true,
                }
              : prev.evrad.dailyChecked,
        };
      }

      return {
        ...prev,
        sessions:
          weeklyActive || evradActive
            ? prev.sessions
            : prev.sessions.map((s) =>
                s.id === prev.activeSessionId
                  ? { ...s, count: s.count + 1, updatedAt: now }
                  : s
              ),
        weekly: weeklyActive
          ? {
              ...prev.weekly,
              counts: {
                ...prev.weekly.counts,
                [prev.activeSessionId]: (prev.weekly.counts[prev.activeSessionId] || 0) + 1,
              },
            }
          : prev.weekly,
        evrad: nextEvrad,
        dailyHistory: {
          ...prev.dailyHistory,
          [todayKey]: (prev.dailyHistory[todayKey] || 0) + 1,
        },
        totalAllTime: prev.totalAllTime + 1,
      };
    });
  }, [activeDua, activeSession, justReachedTarget, state.settings.hapticsEnabled]);

  const handleDecrement = useCallback(() => {
    if (activeSession.count <= 0) return;

    triggerUndoHaptic(state.settings.hapticsEnabled);
    setJustReachedTarget(false);

    const todayKey = getTodayKey();
    const now = new Date().toISOString();

    setState((prev) => {
      const weeklyActive = isWeeklyId(prev.activeSessionId);
      const evradActive = isEvradCounterId(prev.activeSessionId);
      const currentToday = prev.dailyHistory[todayKey] || 0;
      const currentWeeklyCount = prev.weekly.counts[prev.activeSessionId] || 0;
      const currentEvradCount = prev.evrad.counts[prev.activeSessionId] || 0;

      return {
        ...prev,
        sessions:
          weeklyActive || evradActive
            ? prev.sessions
            : prev.sessions.map((s) =>
                s.id === prev.activeSessionId
                  ? { ...s, count: Math.max(0, s.count - 1), updatedAt: now }
                  : s
              ),
        weekly: weeklyActive
          ? {
              ...prev.weekly,
              counts: {
                ...prev.weekly.counts,
                [prev.activeSessionId]: Math.max(0, currentWeeklyCount - 1),
              },
            }
          : prev.weekly,
        evrad: evradActive
          ? {
              ...prev.evrad,
              counts: {
                ...prev.evrad.counts,
                [prev.activeSessionId]: Math.max(0, currentEvradCount - 1),
              },
            }
          : prev.evrad,
        dailyHistory: {
          ...prev.dailyHistory,
          [todayKey]: Math.max(0, currentToday - 1),
        },
        totalAllTime: Math.max(0, prev.totalAllTime - 1),
      };
    });
  }, [activeSession.count, state.settings.hapticsEnabled]);

  const handleResetConfirm = useCallback(() => {
    triggerUndoHaptic(state.settings.hapticsEnabled);
    setJustReachedTarget(false);
    const now = new Date().toISOString();

    setState((prev) => {
      const weeklyActive = isWeeklyId(prev.activeSessionId);
      const evradActive = isEvradCounterId(prev.activeSessionId);
      return {
        ...prev,
        sessions:
          weeklyActive || evradActive
            ? prev.sessions
            : prev.sessions.map((s) =>
                s.id === prev.activeSessionId ? { ...s, count: 0, updatedAt: now } : s
              ),
        weekly: weeklyActive
          ? {
              ...prev.weekly,
              counts: {
                ...prev.weekly.counts,
                [prev.activeSessionId]: 0,
              },
            }
          : prev.weekly,
        evrad: evradActive
          ? {
              ...prev.evrad,
              counts: {
                ...prev.evrad.counts,
                [prev.activeSessionId]: 0,
              },
            }
          : prev.evrad,
      };
    });
    setActiveModal('none');
  }, [state.settings.hapticsEnabled]);

  const handleUpdateSettings = useCallback((patch: Partial<AppSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...patch,
      },
    }));
  }, []);

  const handleSelectSession = useCallback((id: string) => {
    setJustReachedTarget(false);
    setState((prev) => ({
      ...prev,
      activeSessionId: id,
    }));
  }, []);

  const handleToggleDailyCheck = useCallback(
    (evradId: string) => {
      triggerTapHaptic(state.settings.hapticsEnabled);
      setState((prev) => ({
        ...prev,
        evrad: {
          ...prev.evrad,
          dailyChecked: {
            ...prev.evrad.dailyChecked,
            [evradId]: !prev.evrad.dailyChecked[evradId],
          },
        },
      }));
    },
    [state.settings.hapticsEnabled]
  );

  const handleStartEvradCounter = useCallback((counterOption: EvradCounterOption) => {
    setJustReachedTarget(false);
    setState((prev) => ({
      ...prev,
      activeSessionId: counterOption.id,
      settings: {
        ...prev.settings,
        showDuaText: true,
      },
    }));
  }, []);

  const handleCreateSession = useCallback((name: string, target: number | null) => {
    const now = new Date().toISOString();
    const newSession: DhikrSession = {
      id: `session-${Date.now()}`,
      name,
      count: 0,
      target,
      createdAt: now,
      updatedAt: now,
    };

    setJustReachedTarget(false);
    setState((prev) => ({
      ...prev,
      sessions: [prev.sessions[0], newSession, ...prev.sessions.slice(1)],
      activeSessionId: newSession.id,
    }));
  }, []);

  const handleDeleteSession = useCallback((id: string) => {
    if (id === FREE_SESSION_ID) return;
    setState((prev) => {
      const remaining = prev.sessions.filter((s) => s.id !== id);
      const nextActive =
        prev.activeSessionId === id ? FREE_SESSION_ID : prev.activeSessionId;
      return {
        ...prev,
        sessions: remaining,
        activeSessionId: nextActive,
      };
    });
  }, []);

  // Desktop keyboard shortcut for previewing
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeModal !== 'none') return;
      const targetEl = e.target as HTMLElement | null;
      if (targetEl && ['INPUT', 'TEXTAREA', 'BUTTON'].includes(targetEl.tagName)) return;

      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        handleIncrement();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, handleIncrement]);

  const isViewingTodayWeekly = Boolean(
    todayWeeklyItem && state.activeSessionId === todayWeeklyItem.id
  );

  return (
    <div className="app-shell h-full w-full flex flex-col items-center">
      <div className="h-full w-full max-w-md flex flex-col justify-between">
        {/* Top Navigation Bar */}
        <header className="safe-top px-5 pb-2 flex items-center justify-between gap-3 z-20">
          {/* Active Session Selector */}
          <button
            type="button"
            onClick={() => setActiveModal('sessions')}
            className="glass-surface btn-spring flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold max-w-[66%] cursor-pointer"
          >
            <span
              style={{
                backgroundColor: activeSession.target ? 'var(--accent)' : 'var(--text-muted)',
              }}
              className="h-2 w-2 shrink-0 rounded-full transition-colors duration-300"
            />
            <span className="truncate">{activeSession.name}</span>
            <ChevronDown
              className="h-4 w-4 shrink-0"
              style={{ color: 'var(--text-secondary)' }}
            />
          </button>

          {/* Right Action Icons (Clean 2-icon top bar preserved) */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveModal('stats')}
              style={{ color: 'var(--text-secondary)' }}
              className="glass-surface btn-spring flex h-10 w-10 items-center justify-center rounded-full border cursor-pointer"
              aria-label="Geçmiş ve İstatistikler"
              title="Geçmiş & İstatistik"
            >
              <BarChart3 className="h-[18px] w-[18px]" />
            </button>

            <button
              type="button"
              onClick={() => setActiveModal('settings')}
              style={{ color: 'var(--text-secondary)' }}
              className="glass-surface btn-spring flex h-10 w-10 items-center justify-center rounded-full border cursor-pointer"
              aria-label="Ayarlar"
              title="Ayarlar"
            >
              <SlidersHorizontal className="h-[18px] w-[18px]" />
            </button>
          </div>
        </header>

        {/* Unified Slim Program & Evrad Strip (Design B) */}
        <div className="px-5 pt-1.5 z-20">
          <div
            style={{
              backgroundColor: isTodayCompleted ? 'var(--gold-soft)' : 'var(--bg-surface)',
              borderColor: isTodayCompleted
                ? 'color-mix(in srgb, var(--gold) 32%, transparent)'
                : 'var(--border-subtle)',
              boxShadow: 'var(--shadow-soft)',
            }}
            className="w-full flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-2 backdrop-blur-md"
          >
            {/* Left Side: Today's Weekly Program -> opens Weekly Tab */}
            <button
              type="button"
              onClick={() => openProgramModal('weekly')}
              className="flex items-center gap-2 min-w-0 flex-1 py-0.5 text-left cursor-pointer"
            >
              {isTodayCompleted ? (
                <span
                  style={{ backgroundColor: 'var(--gold)', color: 'var(--bg-app)' }}
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                >
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
              ) : (
                <CalendarDays
                  className="h-4 w-4 shrink-0"
                  style={{ color: 'var(--accent)' }}
                />
              )}

              {todayWeeklyItem ? (
                <div className="min-w-0 flex items-center gap-1.5 text-xs truncate">
                  <span style={{ color: 'var(--text-secondary)' }} className="shrink-0">
                    {todayWeeklyItem.shortDay}
                  </span>
                  <span style={{ color: 'var(--border-strong)' }}>·</span>
                  <span
                    className="font-semibold truncate"
                    style={{
                      color: isTodayCompleted ? 'var(--gold)' : 'var(--text-primary)',
                    }}
                  >
                    {todayWeeklyItem.target} {todayWeeklyItem.title}
                  </span>
                </div>
              ) : (
                <div className="min-w-0 flex items-center gap-1.5 text-xs truncate">
                  <span style={{ color: 'var(--text-secondary)' }}>Pazar</span>
                  <span style={{ color: 'var(--border-strong)' }}>·</span>
                  <span className="font-semibold">
                    Haftalık ({completedWeeklyDays}/6)
                  </span>
                </div>
              )}
            </button>

            {/* Right Side: Quick "Geç" (when away) + Evrâd pill -> opens Daily Evrâd Tab */}
            <div className="flex items-center gap-1.5 shrink-0">
              {todayWeeklyItem && !isViewingTodayWeekly && (
                <button
                  type="button"
                  onClick={() => handleSelectSession(todayWeeklyItem.id)}
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-primary)',
                    borderColor: 'var(--border-subtle)',
                  }}
                  className="btn-spring rounded-full border px-2.5 py-0.5 text-[11px] font-semibold cursor-pointer"
                >
                  Geç
                </button>
              )}

              <button
                type="button"
                onClick={() => openProgramModal('daily')}
                style={{
                  backgroundColor: allDailyEvradDone ? 'var(--gold-soft)' : 'var(--accent-soft)',
                  color: allDailyEvradDone ? 'var(--gold)' : 'var(--accent)',
                }}
                className="btn-spring inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tabular-nums cursor-pointer"
                aria-label="Günlük Evrâd ve Hatimler"
              >
                <span>Evrâd {checkedDailyEvradCount}/{DAILY_EVRAD_ITEMS.length}</span>
                <ChevronRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Optional Dua Text Card (for Weekly Dhikrs & Started Evrâd/Hatims) */}
        {isDuaVisible && activeDua && (
          <DuaCard
            sessionId={activeSession.id}
            dua={activeDua}
            count={activeSession.count}
          />
        )}

        {/* Center Interactive Ring Counter + Decrement & Reset Below */}
        <CounterDisplay
          session={activeSession}
          fullScreenTap={state.settings.fullScreenTap}
          justReachedTarget={justReachedTarget}
          compact={isDuaVisible}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onRequestReset={() => setActiveModal('confirmReset')}
        />

        {/* Minimal Floating Bottom Dock */}
        <footer className="safe-bottom px-5 pt-1 flex justify-center z-20">
          <div className="glass-surface inline-flex items-center gap-1 rounded-full border p-1.5">
            <button
              type="button"
              onClick={() =>
                handleUpdateSettings({ fullScreenTap: !state.settings.fullScreenTap })
              }
              style={{
                backgroundColor: state.settings.fullScreenTap
                  ? 'var(--accent-soft)'
                  : 'transparent',
                color: state.settings.fullScreenTap
                  ? 'var(--accent)'
                  : 'var(--text-secondary)',
              }}
              className="btn-spring flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-medium cursor-pointer"
              aria-label="Tam ekran dokunma modu"
            >
              <Hand className="h-3.5 w-3.5" />
              <span>Tam Ekran</span>
            </button>

            <button
              type="button"
              onClick={() =>
                handleUpdateSettings({ hapticsEnabled: !state.settings.hapticsEnabled })
              }
              style={{
                backgroundColor: state.settings.hapticsEnabled
                  ? 'var(--accent-soft)'
                  : 'transparent',
                color: state.settings.hapticsEnabled
                  ? 'var(--accent)'
                  : 'var(--text-secondary)',
              }}
              className="btn-spring flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-medium cursor-pointer"
              aria-label="Titreşimi aç veya kapat"
            >
              <Vibrate className="h-3.5 w-3.5" />
              <span>Titreşim</span>
            </button>

            {canShowDua && (
              <button
                type="button"
                onClick={() =>
                  handleUpdateSettings({ showDuaText: !state.settings.showDuaText })
                }
                style={{
                  backgroundColor: state.settings.showDuaText
                    ? 'var(--accent-soft)'
                    : 'transparent',
                  color: state.settings.showDuaText
                    ? 'var(--accent)'
                    : 'var(--text-secondary)',
                }}
                className="btn-spring flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-medium cursor-pointer"
                aria-label="Dua metnini göster veya gizle"
                aria-pressed={state.settings.showDuaText}
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Dua</span>
              </button>
            )}
          </div>
        </footer>
      </div>

      {/* Modals & Drawers */}
      <ProgramSheet
        isOpen={activeModal === 'program'}
        initialTab={programTab}
        weeklyCounts={state.weekly.counts}
        evradCounts={state.evrad.counts}
        dailyChecked={state.evrad.dailyChecked}
        activeSessionId={state.activeSessionId}
        onClose={() => setActiveModal('none')}
        onSelectWeeklyItem={handleSelectSession}
        onToggleDailyCheck={handleToggleDailyCheck}
        onStartEvradCounter={handleStartEvradCounter}
      />

      <SessionSheet
        isOpen={activeModal === 'sessions'}
        sessions={state.sessions}
        activeSessionId={state.activeSessionId}
        onClose={() => setActiveModal('none')}
        onSelectSession={handleSelectSession}
        onCreateSession={handleCreateSession}
        onDeleteSession={handleDeleteSession}
      />

      <StatsSheet
        isOpen={activeModal === 'stats'}
        dailyHistory={state.dailyHistory}
        totalAllTime={state.totalAllTime}
        onClose={() => setActiveModal('none')}
      />

      <SettingsSheet
        isOpen={activeModal === 'settings'}
        settings={state.settings}
        onClose={() => setActiveModal('none')}
        onUpdateSettings={handleUpdateSettings}
      />

      {/* Reset Confirmation Dialog */}
      {activeModal === 'confirmReset' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-6 backdrop-blur-[4px] animate-fade-in"
          onClick={() => setActiveModal('none')}
        >
          <div
            className="sheet-surface w-full max-w-xs rounded-[1.75rem] border p-5 animate-sheet-up"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-semibold">Sayacı sıfırla?</h3>
            <p
              style={{ color: 'var(--text-secondary)' }}
              className="mt-1.5 text-xs leading-relaxed"
            >
              <strong>{activeSession.name}</strong> sayacı sıfırlanacak. Günlük ve toplam
              geçmişin korunur.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setActiveModal('none')}
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--text-primary)',
                }}
                className="btn-spring rounded-xl py-2.5 text-xs font-semibold cursor-pointer"
              >
                Vazgeç
              </button>
              <button
                type="button"
                onClick={handleResetConfirm}
                style={{
                  backgroundColor: 'var(--danger)',
                  color: '#ffffff',
                }}
                className="btn-spring rounded-xl py-2.5 text-xs font-semibold cursor-pointer"
              >
                Sıfırla
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
