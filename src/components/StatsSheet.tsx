import React from 'react';
import { Flame, X } from 'lucide-react';
import type { DailyHistory } from '../types';
import { calculateStreak, formatTurkishDate, getLastNDays, getTodayKey } from '../lib/date';

interface StatsSheetProps {
  isOpen: boolean;
  dailyHistory: DailyHistory;
  totalAllTime: number;
  onClose: () => void;
}

export const StatsSheet: React.FC<StatsSheetProps> = ({
  isOpen,
  dailyHistory,
  totalAllTime,
  onClose,
}) => {
  if (!isOpen) return null;

  const todayKey = getTodayKey();
  const todayCount = dailyHistory[todayKey] || 0;
  const streak = calculateStreak(dailyHistory);
  const last7Days = getLastNDays(7);
  const maxDayCount = Math.max(1, ...last7Days.map((d) => dailyHistory[d.key] || 0));

  const recentEntries = Object.entries(dailyHistory)
    .filter(([, count]) => count > 0)
    .sort(([a], [b]) => b.localeCompare(a))
    .slice(0, 14);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 backdrop-blur-[2px] animate-fade-in"
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'var(--bg-surface-solid)',
          borderColor: 'var(--border-subtle)',
        }}
        className="w-full max-w-md rounded-t-[2rem] border-t px-5 pt-3 pb-6 safe-bottom shadow-2xl animate-sheet-up max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{ backgroundColor: 'var(--border-strong)' }}
          className="mx-auto mb-4 h-1 w-10 rounded-full"
        />

        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold tracking-tight">Geçmiş & İstatistik</h2>
          <button
            type="button"
            onClick={onClose}
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-secondary)',
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full cursor-pointer"
            aria-label="Kapat"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto soft-scroll space-y-5 pr-0.5">
          {/* Summary cards */}
          <div className="grid grid-cols-3 gap-2.5">
            <div
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
              }}
              className="rounded-2xl border p-3.5"
            >
              <span style={{ color: 'var(--text-secondary)' }} className="text-[11px] font-medium">
                Bugün
              </span>
              <div className="mt-1 text-xl font-semibold tabular-nums">
                {todayCount.toLocaleString('tr-TR')}
              </div>
            </div>

            <div
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
              }}
              className="rounded-2xl border p-3.5"
            >
              <span style={{ color: 'var(--text-secondary)' }} className="text-[11px] font-medium">
                Toplam
              </span>
              <div className="mt-1 text-xl font-semibold tabular-nums">
                {totalAllTime.toLocaleString('tr-TR')}
              </div>
            </div>

            <div
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
              }}
              className="rounded-2xl border p-3.5"
            >
              <span
                style={{ color: 'var(--text-secondary)' }}
                className="flex items-center gap-1 text-[11px] font-medium"
              >
                <Flame className="h-3 w-3" style={{ color: 'var(--gold)' }} />
                Seri
              </span>
              <div className="mt-1 text-xl font-semibold tabular-nums">
                {streak} <span className="text-xs font-normal" style={{ color: 'var(--text-secondary)' }}>gün</span>
              </div>
            </div>
          </div>

          {/* Last 7 days bar chart */}
          <div
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
            }}
            className="rounded-2xl border p-4"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold">Son 7 Gün</span>
              <span style={{ color: 'var(--text-muted)' }} className="text-[11px]">
                Günlük toplam
              </span>
            </div>

            <div className="grid grid-cols-7 gap-2 items-end h-28">
              {last7Days.map((day) => {
                const count = dailyHistory[day.key] || 0;
                const heightPct = count > 0 ? Math.max(12, Math.round((count / maxDayCount) * 100)) : 5;
                const isToday = day.key === todayKey;

                return (
                  <div key={day.key} className="flex flex-col items-center gap-1.5 h-full justify-end">
                    <span
                      style={{ color: count > 0 ? 'var(--text-secondary)' : 'transparent' }}
                      className="text-[10px] font-medium tabular-nums"
                    >
                      {count > 999 ? `${(count / 1000).toFixed(1)}b` : count}
                    </span>
                    <div className="w-full flex items-end justify-center flex-1">
                      <div
                        style={{
                          height: `${heightPct}%`,
                          backgroundColor:
                            count === 0
                              ? 'var(--accent-ring-track)'
                              : isToday
                              ? 'var(--accent)'
                              : 'color-mix(in srgb, var(--accent) 45%, transparent)',
                        }}
                        className="w-full max-w-[24px] rounded-lg transition-all duration-300"
                      />
                    </div>
                    <span
                      style={{
                        color: isToday ? 'var(--text-primary)' : 'var(--text-muted)',
                      }}
                      className={`text-[11px] ${isToday ? 'font-semibold' : 'font-medium'}`}
                    >
                      {day.shortDay}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent daily logs */}
          <div>
            <h3
              style={{ color: 'var(--text-secondary)' }}
              className="text-xs font-semibold mb-2 px-1"
            >
              Günlük Kayıtlar
            </h3>

            {recentEntries.length === 0 ? (
              <div
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--text-muted)',
                }}
                className="rounded-2xl py-8 text-center text-xs"
              >
                Henüz kayıt yok. Zikir çekmeye başladığında gün gün burada görünecek.
              </div>
            ) : (
              <div
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-subtle)',
                }}
                className="rounded-2xl border divide-y divide-[var(--border-subtle)]"
              >
                {recentEntries.map(([dateKey, count]) => (
                  <div
                    key={dateKey}
                    className="flex items-center justify-between px-4 py-3 text-sm"
                  >
                    <span style={{ color: 'var(--text-secondary)' }}>
                      {formatTurkishDate(dateKey)}
                    </span>
                    <span className="font-semibold tabular-nums">
                      {count.toLocaleString('tr-TR')}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
