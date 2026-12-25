import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Play,
  ScrollText,
  Sparkles,
  Sunrise,
  X,
} from 'lucide-react';
import { WEEKLY_PROGRAM, getTodayWeeklyItem } from '../lib/weekly';
import {
  DAILY_EVRAD_ITEMS,
  EVRAD_ITEMS,
  type DailyGroup,
  type EvradCounterOption,
  type EvradItem,
} from '../lib/evrad';

export type ProgramTab = 'weekly' | 'daily' | 'hatim';

interface ProgramSheetProps {
  isOpen: boolean;
  initialTab: ProgramTab;
  weeklyCounts: Record<string, number>;
  evradCounts: Record<string, number>;
  dailyChecked: Record<string, boolean>;
  activeSessionId: string;
  onClose: () => void;
  onSelectWeeklyItem: (weeklyId: string) => void;
  onToggleDailyCheck: (evradId: string) => void;
  onStartEvradCounter: (counterOption: EvradCounterOption) => void;
}

const DAILY_GROUP_META: { id: DailyGroup; label: string; icon: 'sunrise' | 'clock' | 'sparkles' }[] = [
  { id: 'sabah-aksam', label: 'Sabah & Akşam', icon: 'sunrise' },
  { id: 'namaz', label: 'Namazlarda', icon: 'clock' },
  { id: 'her-zaman', label: 'Gün İçinde', icon: 'sparkles' },
];

export const ProgramSheet: React.FC<ProgramSheetProps> = ({
  isOpen,
  initialTab,
  weeklyCounts,
  evradCounts,
  dailyChecked,
  activeSessionId,
  onClose,
  onSelectWeeklyItem,
  onToggleDailyCheck,
  onStartEvradCounter,
}) => {
  const [activeTab, setActiveTab] = useState<ProgramTab>(initialTab);
  const [selectedEvrad, setSelectedEvrad] = useState<EvradItem | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setSelectedEvrad(null);
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [activeTab, selectedEvrad]);

  if (!isOpen) return null;

  const todayItem = getTodayWeeklyItem();
  const completedWeeklyCount = WEEKLY_PROGRAM.filter(
    (item) => (weeklyCounts[item.id] || 0) >= item.target
  ).length;
  const allWeeklyCompleted = completedWeeklyCount === WEEKLY_PROGRAM.length;

  const checkedDailyCount = DAILY_EVRAD_ITEMS.filter((item) => dailyChecked[item.id]).length;
  const allDailyCompleted = checkedDailyCount === DAILY_EVRAD_ITEMS.length;

  const specialHatims = EVRAD_ITEMS.filter((i) => i.category === 'hatim');
  const burdeItems = EVRAD_ITEMS.filter((i) => i.category === 'burde');
  const majorHatims = EVRAD_ITEMS.filter((i) => i.category === 'major-hatim');
  const guideItems = EVRAD_ITEMS.filter((i) => i.category === 'guide');

  const getEvradProgressLabel = (item: EvradItem): string | null => {
    if (!item.counterOptions || item.counterOptions.length === 0) return null;
    if (item.counterOptions.length === 1) {
      const opt = item.counterOptions[0];
      const count = evradCounts[opt.id] || 0;
      if (count <= 0) return null;
      return `${count.toLocaleString('tr-TR')} / ${opt.target.toLocaleString('tr-TR')}`;
    }
    const activeParts = item.counterOptions
      .map((opt) => ({ count: evradCounts[opt.id] || 0, target: opt.target }))
      .filter((p) => p.count > 0);
    if (activeParts.length === 0) return null;
    return activeParts
      .map((p) => `${p.count.toLocaleString('tr-TR')}/${p.target.toLocaleString('tr-TR')}`)
      .join(' · ');
  };

  const renderGroupIcon = (icon: 'sunrise' | 'clock' | 'sparkles') => {
    if (icon === 'sunrise') return <Sunrise className="h-3.5 w-3.5" style={{ color: 'var(--gold)' }} />;
    if (icon === 'clock') return <Clock className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />;
    return <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />;
  };

  const renderEvradRow = (item: EvradItem, showCheck: boolean) => {
    const isChecked = Boolean(dailyChecked[item.id]);
    const isActiveInCounter = Boolean(
      item.counterOptions?.some((opt) => opt.id === activeSessionId)
    );
    const progressText = getEvradProgressLabel(item);

    return (
      <div
        key={item.id}
        style={{
          backgroundColor: isActiveInCounter
            ? 'var(--accent-soft)'
            : isChecked && showCheck
            ? 'color-mix(in srgb, var(--gold-soft) 55%, var(--bg-elevated))'
            : 'var(--bg-elevated)',
          borderColor: isActiveInCounter
            ? 'color-mix(in srgb, var(--accent) 45%, transparent)'
            : isChecked && showCheck
            ? 'color-mix(in srgb, var(--gold) 28%, transparent)'
            : 'var(--border-subtle)',
        }}
        className="rounded-2xl border px-3.5 py-3 flex items-center gap-3 transition-colors duration-200"
      >
        {showCheck && (
          <button
            type="button"
            onClick={() => onToggleDailyCheck(item.id)}
            aria-label={`${item.title} okundu işaretle`}
            aria-pressed={isChecked}
            style={{
              backgroundColor: isChecked ? 'var(--gold)' : 'transparent',
              borderColor: isChecked ? 'var(--gold)' : 'var(--border-strong)',
              color: 'var(--bg-app)',
            }}
            className="btn-spring flex h-6 w-6 shrink-0 items-center justify-center rounded-full border cursor-pointer"
          >
            {isChecked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
          </button>
        )}

        <button
          type="button"
          onClick={() => setSelectedEvrad(item)}
          className="flex flex-1 items-center justify-between gap-2.5 min-w-0 text-left cursor-pointer"
        >
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span
                className="truncate text-[13.5px] font-semibold"
                style={{
                  color:
                    isChecked && showCheck
                      ? 'color-mix(in srgb, var(--text-primary) 78%, var(--gold))'
                      : 'var(--text-primary)',
                }}
              >
                {item.title}
              </span>
              {isActiveInCounter && (
                <span
                  style={{ backgroundColor: 'var(--accent)' }}
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                />
              )}
            </div>
            <div
              style={{ color: 'var(--text-secondary)' }}
              className="mt-0.5 flex items-center gap-1.5 text-[11.5px] truncate"
            >
              <span className="truncate">{item.timing}</span>
              {progressText && (
                <>
                  <span style={{ color: 'var(--border-strong)' }}>·</span>
                  <span
                    className="shrink-0 font-semibold tabular-nums"
                    style={{ color: 'var(--accent)' }}
                  >
                    {progressText}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span
              style={{
                backgroundColor: item.counterOptions
                  ? 'var(--accent-soft)'
                  : 'var(--bg-surface-solid)',
                color: item.counterOptions ? 'var(--accent)' : 'var(--text-secondary)',
              }}
              className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold tabular-nums"
            >
              {item.badge}
            </span>
            <ChevronRight className="h-3.5 w-3.5" style={{ color: 'var(--text-muted)' }} />
          </div>
        </button>
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 backdrop-blur-[4px] animate-fade-in"
      onClick={onClose}
    >
      <div
        className="sheet-surface w-full max-w-md rounded-t-[2rem] border-t px-5 pt-3 pb-6 safe-bottom animate-sheet-up h-[88vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag Handle */}
        <div
          style={{ backgroundColor: 'var(--border-strong)' }}
          className="mx-auto mb-3.5 h-1 w-10 shrink-0 rounded-full"
        />

        {/* ==================== DETAIL READING VIEW ==================== */}
        {selectedEvrad ? (
          <div className="flex flex-col flex-1 min-h-0 animate-fade-in">
            {/* Detail Header */}
            <div className="flex items-center justify-between gap-2 mb-3 shrink-0">
              <button
                type="button"
                onClick={() => setSelectedEvrad(null)}
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--text-primary)',
                  borderColor: 'var(--border-subtle)',
                }}
                className="btn-spring inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Geri</span>
              </button>

              <span
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                }}
                className="rounded-full px-3 py-1 text-[11px] font-semibold tabular-nums"
              >
                {selectedEvrad.badge}
              </span>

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

            {/* Scrollable Reading Content */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto soft-scroll pr-0.5 space-y-3.5 pb-2">
              {/* Title & Usul Callout */}
              <div>
                <h2 className="text-[17px] font-semibold tracking-tight leading-snug">
                  {selectedEvrad.title}
                </h2>
                <div
                  style={{
                    backgroundColor: 'color-mix(in srgb, var(--accent-soft) 55%, var(--bg-elevated))',
                    borderColor: 'color-mix(in srgb, var(--accent) 26%, transparent)',
                  }}
                  className="mt-2.5 rounded-2xl border px-3.5 py-2.5"
                >
                  <p
                    style={{ color: 'var(--text-secondary)' }}
                    className="text-xs leading-relaxed"
                  >
                    {selectedEvrad.usulNote}
                  </p>
                </div>
              </div>

              {/* Prayer Sections */}
              {selectedEvrad.sections.map((section, idx) => (
                <div
                  key={`${selectedEvrad.id}-sec-${idx}`}
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-subtle)',
                  }}
                  className="rounded-[1.35rem] border p-4 space-y-3"
                >
                  {section.label && (
                    <div className="flex items-center gap-2">
                      <span
                        style={{ backgroundColor: 'var(--accent)' }}
                        className="h-1.5 w-1.5 rounded-full"
                      />
                      <span
                        style={{ color: 'var(--accent)' }}
                        className="text-[11px] font-semibold uppercase tracking-wider"
                      >
                        {section.label}
                      </span>
                    </div>
                  )}

                  {section.arabic && (
                    <p
                      dir="rtl"
                      lang="ar"
                      style={{ color: 'var(--text-primary)' }}
                      className="font-arabic text-right text-[1.35rem] leading-[2.2] select-text"
                    >
                      {section.arabic}
                    </p>
                  )}

                  {section.arabic && section.transliteration && (
                    <div
                      style={{ backgroundColor: 'var(--border-subtle)' }}
                      className="h-px w-full"
                    />
                  )}

                  {section.transliteration && (
                    <div>
                      <span
                        style={{ color: 'var(--text-muted)' }}
                        className="block text-[10.5px] font-semibold uppercase tracking-wider mb-1"
                      >
                        Okunuşu
                      </span>
                      <p
                        style={{ color: 'var(--text-secondary)' }}
                        className="text-[13px] leading-[1.7] select-text"
                      >
                        {section.transliteration}
                      </p>
                    </div>
                  )}

                  {section.makamLines && (
                    <div className="space-y-2.5">
                      {section.makamLines.map((line, lineIdx) => (
                        <div
                          key={lineIdx}
                          style={{
                            backgroundColor: line.highlight
                              ? 'var(--gold-soft)'
                              : 'color-mix(in srgb, var(--bg-surface-solid) 80%, transparent)',
                            borderColor: line.highlight
                              ? 'color-mix(in srgb, var(--gold) 36%, transparent)'
                              : 'var(--border-subtle)',
                          }}
                          className="rounded-xl border px-3.5 py-2.5 space-y-1.5"
                        >
                          <p
                            dir="rtl"
                            lang="ar"
                            style={{
                              color: line.highlight ? 'var(--gold)' : 'var(--text-primary)',
                            }}
                            className="font-arabic text-right text-[1.22rem] leading-[2.05] select-text"
                          >
                            {line.arabic}
                          </p>
                          <p
                            style={{
                              color: line.highlight
                                ? 'var(--text-primary)'
                                : 'var(--text-secondary)',
                            }}
                            className="text-[11.5px] leading-relaxed select-text"
                          >
                            {line.transliteration}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {section.bulletPoints && (
                    <div className="flex flex-wrap gap-2 pt-0.5">
                      {section.bulletPoints.map((point, pIdx) => (
                        <span
                          key={pIdx}
                          style={{
                            backgroundColor: 'var(--bg-surface-solid)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-primary)',
                          }}
                          className="rounded-xl border px-3 py-1.5 text-xs font-medium"
                        >
                          {point}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Sticky Action Footer */}
            {(selectedEvrad.category === 'daily' ||
              (selectedEvrad.counterOptions && selectedEvrad.counterOptions.length > 0)) && (
              <div
                style={{ borderColor: 'var(--border-subtle)' }}
                className="pt-3.5 mt-2 border-t shrink-0 space-y-2"
              >
                {selectedEvrad.counterOptions && selectedEvrad.counterOptions.length > 1 ? (
                  <div className="space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      {selectedEvrad.counterOptions.map((opt) => {
                        const existing = evradCounts[opt.id] || 0;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              onStartEvradCounter(opt);
                              onClose();
                            }}
                            style={{
                              backgroundColor: 'var(--accent)',
                              color: 'var(--accent-on)',
                            }}
                            className="btn-spring flex items-center justify-center gap-1.5 rounded-xl py-3 px-3 text-xs font-semibold cursor-pointer"
                          >
                            <Play className="h-3.5 w-3.5 fill-current" />
                            <span className="truncate">
                              {existing > 0
                                ? `${opt.buttonLabel} (${existing})`
                                : opt.buttonLabel}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {selectedEvrad.category === 'daily' && (
                      <button
                        type="button"
                        onClick={() => onToggleDailyCheck(selectedEvrad.id)}
                        style={{
                          backgroundColor: dailyChecked[selectedEvrad.id]
                            ? 'var(--gold-soft)'
                            : 'var(--bg-elevated)',
                          color: dailyChecked[selectedEvrad.id]
                            ? 'var(--gold)'
                            : 'var(--text-primary)',
                          borderColor: dailyChecked[selectedEvrad.id]
                            ? 'color-mix(in srgb, var(--gold) 36%, transparent)'
                            : 'var(--border-subtle)',
                        }}
                        className="btn-spring w-full flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-semibold cursor-pointer"
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                        <span>
                          {dailyChecked[selectedEvrad.id]
                            ? 'Bugün Okundu İşaretli'
                            : 'Bugün Okudum İşaretle'}
                        </span>
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    {selectedEvrad.category === 'daily' && (
                      <button
                        type="button"
                        onClick={() => onToggleDailyCheck(selectedEvrad.id)}
                        style={{
                          backgroundColor: dailyChecked[selectedEvrad.id]
                            ? 'var(--gold-soft)'
                            : 'var(--bg-elevated)',
                          color: dailyChecked[selectedEvrad.id]
                            ? 'var(--gold)'
                            : 'var(--text-primary)',
                          borderColor: dailyChecked[selectedEvrad.id]
                            ? 'color-mix(in srgb, var(--gold) 36%, transparent)'
                            : 'var(--border-subtle)',
                        }}
                        className={`btn-spring flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-3 text-xs font-semibold cursor-pointer ${
                          selectedEvrad.counterOptions?.length ? '' : 'w-full'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                        <span>{dailyChecked[selectedEvrad.id] ? 'Okundu' : 'Okudum'}</span>
                      </button>
                    )}

                    {selectedEvrad.counterOptions?.[0] && (
                      <button
                        type="button"
                        onClick={() => {
                          onStartEvradCounter(selectedEvrad.counterOptions![0]);
                          onClose();
                        }}
                        style={{
                          backgroundColor: 'var(--accent)',
                          color: 'var(--accent-on)',
                        }}
                        className="btn-spring flex-1 flex items-center justify-center gap-2 rounded-xl py-3 px-4 text-xs font-semibold cursor-pointer"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" />
                        <span>
                          {(evradCounts[selectedEvrad.counterOptions[0].id] || 0) > 0
                            ? `Devam Et (${(
                                evradCounts[selectedEvrad.counterOptions[0].id] || 0
                              ).toLocaleString('tr-TR')}/${selectedEvrad.counterOptions[0].target.toLocaleString('tr-TR')})`
                            : selectedEvrad.counterOptions[0].buttonLabel}
                        </span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          /* ==================== TABBED HUB VIEW ==================== */
          <div className="flex flex-col flex-1 min-h-0">
            {/* Sheet Header */}
            <div className="flex items-center justify-between mb-3.5 shrink-0">
              <div className="flex items-center gap-2">
                <h2 className="text-base font-semibold tracking-tight">Program &amp; Evrâd</h2>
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

            {/* Segmented Tab Bar */}
            <div
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
              }}
              className="grid grid-cols-3 gap-1 rounded-2xl border p-1 mb-4 shrink-0"
            >
              {(
                [
                  { id: 'weekly', label: 'Haftalık', icon: CalendarDays },
                  { id: 'daily', label: 'Günlük', icon: BookOpen },
                  { id: 'hatim', label: 'Hatimler', icon: ScrollText },
                ] as const
              ).map(({ id, label, icon: Icon }) => {
                const isSelected = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveTab(id)}
                    style={{
                      backgroundColor: isSelected ? 'var(--bg-surface-solid)' : 'transparent',
                      color: isSelected ? 'var(--accent)' : 'var(--text-secondary)',
                      boxShadow: isSelected
                        ? '0 4px 12px -4px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06)'
                        : 'none',
                    }}
                    className="btn-spring flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold cursor-pointer"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content Area */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto soft-scroll pr-0.5">
              {/* TAB 1: WEEKLY SCHEDULE */}
              {activeTab === 'weekly' && (
                <div className="space-y-3 animate-fade-in">
                  {/* Weekly Progress Summary */}
                  <div
                    style={{
                      backgroundColor: allWeeklyCompleted
                        ? 'var(--gold-soft)'
                        : 'var(--bg-elevated)',
                      borderColor: allWeeklyCompleted
                        ? 'color-mix(in srgb, var(--gold) 30%, transparent)'
                        : 'var(--border-subtle)',
                    }}
                    className="rounded-2xl border p-3.5"
                  >
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span style={{ color: 'var(--text-secondary)' }}>Haftalık İlerleme</span>
                      <span
                        className="font-semibold tabular-nums"
                        style={{
                          color: allWeeklyCompleted ? 'var(--gold)' : 'var(--accent)',
                        }}
                      >
                        {completedWeeklyCount} / {WEEKLY_PROGRAM.length} gün
                      </span>
                    </div>
                    <div
                      style={{ backgroundColor: 'var(--accent-ring-track)' }}
                      className="h-1.5 w-full rounded-full overflow-hidden"
                    >
                      <div
                        style={{
                          width: `${(completedWeeklyCount / WEEKLY_PROGRAM.length) * 100}%`,
                          backgroundColor: allWeeklyCompleted ? 'var(--gold)' : 'var(--accent)',
                          transition: 'width 350ms cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                        className="h-full rounded-full"
                      />
                    </div>
                  </div>

                  {/* 6-Day Schedule Cards */}
                  <div className="space-y-2">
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
                                  style={{
                                    color: isCompleted ? 'var(--gold)' : 'var(--text-secondary)',
                                  }}
                                >
                                  {count.toLocaleString('tr-TR')} /{' '}
                                  {item.target.toLocaleString('tr-TR')}
                                </span>
                              </div>
                            </div>

                            {isActive && (
                              <span
                                style={{
                                  backgroundColor: isCompleted ? 'var(--gold)' : 'var(--accent)',
                                }}
                                className="h-2 w-2 shrink-0 rounded-full"
                              />
                            )}
                          </div>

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

                  <div
                    style={{ color: 'var(--text-muted)' }}
                    className="pt-2 pb-1 flex items-center justify-center gap-1.5 text-[11px]"
                  >
                    <CalendarDays className="h-3.5 w-3.5 shrink-0" />
                    <span>Her Pazartesi otomatik sıfırlanır · Geçmişin korunur</span>
                  </div>
                </div>
              )}

              {/* TAB 2: DAILY EVRAD */}
              {activeTab === 'daily' && (
                <div className="space-y-4 pb-2 animate-fade-in">
                  {/* Daily Progress Banner */}
                  <div
                    style={{
                      backgroundColor: allDailyCompleted
                        ? 'var(--gold-soft)'
                        : 'var(--bg-elevated)',
                      borderColor: allDailyCompleted
                        ? 'color-mix(in srgb, var(--gold) 30%, transparent)'
                        : 'var(--border-subtle)',
                    }}
                    className="rounded-2xl border p-3.5"
                  >
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span style={{ color: 'var(--text-secondary)' }}>Bugünkü Evrâd Takibi</span>
                      <span
                        className="font-semibold tabular-nums"
                        style={{
                          color: allDailyCompleted ? 'var(--gold)' : 'var(--accent)',
                        }}
                      >
                        {checkedDailyCount} / {DAILY_EVRAD_ITEMS.length} okundu
                      </span>
                    </div>
                    <div
                      style={{ backgroundColor: 'var(--accent-ring-track)' }}
                      className="h-1.5 w-full rounded-full overflow-hidden"
                    >
                      <div
                        style={{
                          width: `${(checkedDailyCount / DAILY_EVRAD_ITEMS.length) * 100}%`,
                          backgroundColor: allDailyCompleted ? 'var(--gold)' : 'var(--accent)',
                          transition: 'width 350ms cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                        className="h-full rounded-full"
                      />
                    </div>
                  </div>

                  {/* Grouped by Time of Day */}
                  {DAILY_GROUP_META.map((group) => {
                    const groupItems = DAILY_EVRAD_ITEMS.filter(
                      (i) => i.dailyGroup === group.id
                    );
                    if (groupItems.length === 0) return null;
                    return (
                      <div key={group.id} className="space-y-2">
                        <div className="flex items-center gap-1.5 px-1">
                          {renderGroupIcon(group.icon)}
                          <span
                            style={{ color: 'var(--text-secondary)' }}
                            className="text-[11px] font-semibold uppercase tracking-wider"
                          >
                            {group.label}
                          </span>
                        </div>
                        <div className="space-y-2">
                          {groupItems.map((item) => renderEvradRow(item, true))}
                        </div>
                      </div>
                    );
                  })}

                  <p
                    style={{ color: 'var(--text-muted)' }}
                    className="text-center text-[11px] pt-1"
                  >
                    Okuma işaretleri her gece yarısı yenilenir
                  </p>
                </div>
              )}

              {/* TAB 3: HATIMS, KASIDE-I BURDE & GUIDE */}
              {activeTab === 'hatim' && (
                <div className="space-y-5 pb-2 animate-fade-in">
                  {/* Special Hatims */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 px-1">
                      <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                      <span
                        style={{ color: 'var(--text-secondary)' }}
                        className="text-[11px] font-semibold uppercase tracking-wider"
                      >
                        Özel Hatimler
                      </span>
                    </div>
                    <div className="space-y-2">
                      {specialHatims.map((item) => renderEvradRow(item, false))}
                    </div>
                  </div>

                  {/* Kaside-i Burde */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between px-1">
                      <div className="flex items-center gap-1.5">
                        <ScrollText className="h-3.5 w-3.5" style={{ color: 'var(--gold)' }} />
                        <span
                          style={{ color: 'var(--text-secondary)' }}
                          className="text-[11px] font-semibold uppercase tracking-wider"
                        >
                          Kaside-i Bürde
                        </span>
                      </div>
                      <span style={{ color: 'var(--text-muted)' }} className="text-[10.5px]">
                        Makam Usulü
                      </span>
                    </div>
                    <div className="space-y-2">
                      {burdeItems.map((item) => renderEvradRow(item, false))}
                    </div>
                  </div>

                  {/* Major Hatim Rules */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 px-1">
                      <BookOpen className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                      <span
                        style={{ color: 'var(--text-secondary)' }}
                        className="text-[11px] font-semibold uppercase tracking-wider"
                      >
                        Büyük Hatim Usulleri
                      </span>
                    </div>
                    <div className="space-y-2">
                      {majorHatims.map((item) => renderEvradRow(item, false))}
                    </div>
                  </div>

                  {/* Guide & Nafile */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 px-1">
                      <Compass className="h-3.5 w-3.5" style={{ color: 'var(--gold)' }} />
                      <span
                        style={{ color: 'var(--text-secondary)' }}
                        className="text-[11px] font-semibold uppercase tracking-wider"
                      >
                        İbadet &amp; Rehber
                      </span>
                    </div>
                    <div className="space-y-2">
                      {guideItems.map((item) => renderEvradRow(item, false))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
