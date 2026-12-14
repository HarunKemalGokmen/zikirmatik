import React, { useState } from 'react';
import { Check, Plus, Target, Trash2, X } from 'lucide-react';
import type { DhikrSession } from '../types';
import { FREE_SESSION_ID } from '../lib/storage';

interface SessionSheetProps {
  isOpen: boolean;
  sessions: DhikrSession[];
  activeSessionId: string;
  onClose: () => void;
  onSelectSession: (id: string) => void;
  onCreateSession: (name: string, target: number | null) => void;
  onDeleteSession: (id: string) => void;
}

const TARGET_PRESETS: { label: string; value: number | null }[] = [
  { label: 'Hedefsiz', value: null },
  { label: '33', value: 33 },
  { label: '99', value: 99 },
  { label: '100', value: 100 },
  { label: '500', value: 500 },
  { label: '1000', value: 1000 },
];

export const SessionSheet: React.FC<SessionSheetProps> = ({
  isOpen,
  sessions,
  activeSessionId,
  onClose,
  onSelectSession,
  onCreateSession,
  onDeleteSession,
}) => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [name, setName] = useState('');
  const [selectedPreset, setSelectedPreset] = useState<number | null>(33);
  const [customTarget, setCustomTarget] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedCustom = customTarget.trim() ? parseInt(customTarget.trim(), 10) : null;
    const finalTarget =
      parsedCustom && !Number.isNaN(parsedCustom) && parsedCustom > 0
        ? parsedCustom
        : selectedPreset;

    const trimmedName = name.trim();
    const fallbackName = finalTarget ? `${finalTarget}'lik Zikir` : 'Özel Zikir';

    onCreateSession(trimmedName || fallbackName, finalTarget);
    setName('');
    setCustomTarget('');
    setSelectedPreset(33);
    setShowCreateForm(false);
    onClose();
  };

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
        {/* Drag handle */}
        <div
          style={{ backgroundColor: 'var(--border-strong)' }}
          className="mx-auto mb-4 h-1 w-10 rounded-full"
        />

        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold tracking-tight">Zikirler</h2>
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

        <div className="overflow-y-auto soft-scroll space-y-4 pr-0.5">
          {/* New session toggle / form */}
          {!showCreateForm ? (
            <button
              type="button"
              onClick={() => setShowCreateForm(true)}
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-on)',
              }}
              className="w-full flex items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-semibold transition-opacity active:opacity-90 cursor-pointer"
            >
              <Plus className="h-4 w-4" strokeWidth={2.4} />
              <span>Yeni Zikir veya Hedef Başlat</span>
            </button>
          ) : (
            <form
              onSubmit={handleSubmit}
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
              }}
              className="rounded-2xl border p-4 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">Yeni Zikir</span>
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  style={{ color: 'var(--text-secondary)' }}
                  className="text-xs font-medium cursor-pointer"
                >
                  Vazgeç
                </button>
              </div>

              <div>
                <label
                  style={{ color: 'var(--text-secondary)' }}
                  className="block text-xs font-medium mb-1.5"
                >
                  İsim (isteğe bağlı)
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Örn. Tevhit Hatmi"
                  maxLength={36}
                  style={{
                    backgroundColor: 'var(--bg-surface-solid)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                />
              </div>

              <div>
                <label
                  style={{ color: 'var(--text-secondary)' }}
                  className="block text-xs font-medium mb-2"
                >
                  Hedef Sayı (uyarı titreşimi için)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {TARGET_PRESETS.map((preset) => {
                    const isSelected = customTarget === '' && selectedPreset === preset.value;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setSelectedPreset(preset.value);
                          setCustomTarget('');
                        }}
                        style={{
                          backgroundColor: isSelected
                            ? 'var(--accent)'
                            : 'var(--bg-surface-solid)',
                          color: isSelected ? 'var(--accent-on)' : 'var(--text-primary)',
                          borderColor: isSelected ? 'var(--accent)' : 'var(--border-subtle)',
                        }}
                        className="rounded-xl border py-2 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>

                <input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={1000000}
                  value={customTarget}
                  onChange={(e) => setCustomTarget(e.target.value)}
                  placeholder="Veya özel sayı yaz (örn. 70000)"
                  style={{
                    backgroundColor: 'var(--bg-surface-solid)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                  className="mt-2.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
                />
              </div>

              <button
                type="submit"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: '#ffffff',
                }}
                className="w-full rounded-xl py-3 text-sm font-semibold cursor-pointer active:opacity-90"
              >
                Başlat
              </button>
            </form>
          )}

          {/* Sessions List */}
          <div className="space-y-2">
            {sessions.map((item) => {
              const isActive = item.id === activeSessionId;
              const isFree = item.id === FREE_SESSION_ID || item.isFree;
              const hasTarget = typeof item.target === 'number' && item.target > 0;
              const progressPct = hasTarget
                ? Math.min(100, ((item.count % (item.target as number)) / (item.target as number)) * 100)
                : 0;
              const isDoneCycle =
                hasTarget && item.count > 0 && item.count % (item.target as number) === 0;

              return (
                <div
                  key={item.id}
                  onClick={() => {
                    onSelectSession(item.id);
                    onClose();
                  }}
                  style={{
                    backgroundColor: isActive ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                    borderColor: isActive
                      ? 'color-mix(in srgb, var(--accent) 40%, transparent)'
                      : 'var(--border-subtle)',
                  }}
                  className="group relative rounded-2xl border p-3.5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-semibold">{item.name}</span>
                        {isActive && (
                          <span
                            style={{
                              backgroundColor: 'var(--accent)',
                              color: 'var(--accent-on)',
                            }}
                            className="inline-flex h-4 w-4 items-center justify-center rounded-full"
                          >
                            <Check className="h-2.5 w-2.5" strokeWidth={3} />
                          </span>
                        )}
                      </div>

                      <div
                        style={{ color: 'var(--text-secondary)' }}
                        className="mt-1 flex items-center gap-2 text-xs tabular-nums"
                      >
                        <span>{item.count.toLocaleString('tr-TR')}</span>
                        {hasTarget ? (
                          <span className="inline-flex items-center gap-1">
                            <Target className="h-3 w-3" />
                            <span>Hedef {(item.target as number).toLocaleString('tr-TR')}</span>
                          </span>
                        ) : (
                          <span>Hedefsiz</span>
                        )}
                      </div>
                    </div>

                    {!isFree && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteSession(item.id);
                        }}
                        style={{ color: 'var(--text-muted)' }}
                        className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-black/5 cursor-pointer"
                        aria-label={`${item.name} zikrini sil`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  {hasTarget && (
                    <div
                      style={{ backgroundColor: 'var(--accent-ring-track)' }}
                      className="mt-2.5 h-1 w-full rounded-full overflow-hidden"
                    >
                      <div
                        style={{
                          width: `${isDoneCycle ? 100 : progressPct}%`,
                          backgroundColor: isDoneCycle ? 'var(--gold)' : 'var(--accent)',
                        }}
                        className="h-full rounded-full"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
