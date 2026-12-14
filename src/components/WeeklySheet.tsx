import React from 'react';
import { CalendarDays, Check, X } from 'lucide-react';
import { WEEKLY_PROGRAM, getTodayWeeklyItem } from '../lib/weekly';

interface WeeklySheetProps {
  isOpen: boolean;
  weeklyCounts: Record<string, number>;
  activeSessionId: string;
  onClose: () => void;
  onSelectWeeklyItem: (weeklyId: string) => void;
}

export const WeeklySheet: React.FC<WeeklySheetProps> = ({
  isOpen,
  weeklyCounts,
  activeSessionId,
  onClose,
  onSelectWeeklyItem,
}) => {
  if (!isOpen) return null;

  const todayItem = getTodayWeeklyItem();
  const completedDaysCount = WEEKLY_PROGRAM.filter(
    (item) => (weeklyCounts[item.id] || 0) >= item.target
  ).length;
  const allCompleted = completedDaysCount === WEEKLY_PROGRAM.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-[3px] animate-fade-in"
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'var(--bg-surface-solid)',
          borderColor: 'var(--border-subtle)',
        }}
        className="w-full max-w-md rounded-t-[2rem] border-t px-5 pt-3 pb-6 safe-bottom shadow-2xl animate-sheet-up max-h-[86vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{ backgroundColor: 'var(--border-strong)' }}
          className="mx-auto mb-4 h-1 w-10 rounded-full"
        />

        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <h2 className="text-base font-semibold tracking-tight">Haftalık Program</h2>
            <span
              style={{
                backgroundColor: allCompleted ? 'var(--gold-soft)' : 'var(--accent-soft)',
                color: allCompleted ? 'var(--gold)' : 'var(--accent)',
              }}
              className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold tabular-nums"
            >
              {completedDaysCount} / {WEEKLY_PROGRAM.length}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-secondary)',
            }}
            className="btn-spring flex h-8 w-8 items-center justify-center rounded-full cursor-pointer"
            aria-label="Kapat"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Overall Weekly Bar */}
        <div
          style={{ backgroundColor: 'var(--accent-ring-track)' }}
          className="mb-4 h-1.5 w-full rounded-full overflow-hidden"
        >
          <div
            style={{
              width: `${(completedDaysCount / WEEKLY_PROGRAM.length) * 100}%`,
              backgroundColor: allCompleted ? 'var(--gold)' : 'var(--accent)',
              transition: 'width 350ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="h-full rounded-full"
          />
        </div>

        {/* 6-Day Schedule List */}
        <div className="overflow-y-auto soft-scroll space-y-2 pr-0.5">
          {WEEKLY_PROGRAM.map((item) => {
            const count = weeklyCounts[item.id] || 0;
            const isCompleted = count >= item.target;
            const isToday = todayItem?.id === item.id;
            const isActive = activeSessionId === item.id;
            const progressPct = Math.min(100, (count / item.target) * 100);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectWeeklyItem(item.id);
                  onClose();
                }}
                style={{
                  backgroundColor: isActive
                    ? isCompleted
                      ? 'var(--gold-soft)'
                      : 'var(--accent-soft)'
                    : 'var(--bg-elevated)',
                  borderColor: isActive
                    ? isCompleted
                      ? 'color-mix(in srgb, var(--gold) 45%, transparent)'
                      : 'color-mix(in srgb, var(--accent) 45%, transparent)'
                    : isToday
                    ? 'var(--border-strong)'
                    : 'var(--border-subtle)',
                }}
                className="btn-spring w-full text-left rounded-2xl border p-3.5 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  {/* Day Pill / Checkmark */}
                  <div
                    style={{
                      backgroundColor: isCompleted
                        ? 'var(--gold-soft)'
                        : isToday
                        ? 'var(--accent-soft)'
                        : 'var(--bg-surface-solid)',
                      color: isCompleted
                        ? 'var(--gold)'
                        : isToday
                        ? 'var(--accent)'
                        : 'var(--text-secondary)',
                      borderColor: isCompleted
                        ? 'color-mix(in srgb, var(--gold) 35%, transparent)'
                        : isToday
                        ? 'color-mix(in srgb, var(--accent) 35%, transparent)'
                        : 'var(--border-subtle)',
                    }}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-xs font-semibold"
                  >
                    {isCompleted ? (
                      <Check className="h-4 w-4" strokeWidth={2.75} />
                    ) : (
                      <span>{item.shortDay}</span>
                    )}
                  </div>

                  {/* Title & Progress */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-semibold">
                        {item.title}
                      </span>
                      {isToday && (
                        <span
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            color: 'var(--accent)',
                          }}
                          className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                        >
                          Bugün
                        </span>
                      )}
                    </div>

                    <div
                      style={{ color: 'var(--text-secondary)' }}
                      className="mt-0.5 flex items-center gap-1.5 text-xs"
                    >
                      <span>{item.dayName}</span>
                      <span style={{ color: 'var(--border-strong)' }}>·</span>
                      <span
                        className="tabular-nums font-medium"
                        style={{ color: isCompleted ? 'var(--gold)' : 'var(--text-secondary)' }}
                      >
                        {count.toLocaleString('tr-TR')} / {item.target.toLocaleString('tr-TR')}
                      </span>
                    </div>
                  </div>

                  {/* Active Dot */}
                  {isActive && (
                    <span
                      style={{
                        backgroundColor: isCompleted ? 'var(--gold)' : 'var(--accent)',
                      }}
                      className="h-2 w-2 shrink-0 rounded-full"
                    />
                  )}
                </div>

                {/* Slim Progress Bar when started */}
                {count > 0 && (
                  <div
                    style={{ backgroundColor: 'var(--accent-ring-track)' }}
                    className="mt-2.5 h-1 w-full rounded-full overflow-hidden"
                  >
                    <div
                      style={{
                        width: `${progressPct}%`,
                        backgroundColor: isCompleted ? 'var(--gold)' : 'var(--accent)',
                      }}
                      className="h-full rounded-full"
                    />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Footer Note */}
        <div
          style={{ color: 'var(--text-muted)' }}
          className="mt-4 flex items-center justify-center gap-1.5 text-[11px]"
        >
          <CalendarDays className="h-3.5 w-3.5 shrink-0" />
          <span>Her Pazartesi otomatik sıfırlanır · Geçmişin korunur</span>
        </div>
      </div>
    </div>
  );
};
