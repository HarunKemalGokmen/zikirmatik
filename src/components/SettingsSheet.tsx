import React from 'react';
import { Check, Hand, Vibrate, X } from 'lucide-react';
import type { AppSettings } from '../types';
import { THEMES } from '../lib/themes';

interface SettingsSheetProps {
  isOpen: boolean;
  settings: AppSettings;
  onClose: () => void;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
}

export const SettingsSheet: React.FC<SettingsSheetProps> = ({
  isOpen,
  settings,
  onClose,
  onUpdateSettings,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 backdrop-blur-[4px] animate-fade-in"
      onClick={onClose}
    >
      <div
        className="sheet-surface w-full max-w-md rounded-t-[2rem] border-t px-5 pt-3 pb-6 safe-bottom animate-sheet-up max-h-[88vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{ backgroundColor: 'var(--border-strong)' }}
          className="mx-auto mb-4 h-1 w-10 rounded-full"
        />

        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-semibold tracking-tight">Ayarlar</h2>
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

        <div className="overflow-y-auto soft-scroll space-y-5 pr-0.5">
          {/* Curated Themes 2x3 Grid */}
          <div>
            <div className="flex items-center justify-between mb-2.5 px-0.5">
              <span
                style={{ color: 'var(--text-secondary)' }}
                className="text-xs font-semibold"
              >
                Tema
              </span>
              <span style={{ color: 'var(--text-muted)' }} className="text-[11px]">
                {THEMES.length} atmosfer
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {THEMES.map((theme) => {
                const isSelected = settings.theme === theme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => onUpdateSettings({ theme: theme.id })}
                    aria-pressed={isSelected}
                    style={{
                      backgroundColor: isSelected ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                      borderColor: isSelected
                        ? 'color-mix(in srgb, var(--accent) 55%, transparent)'
                        : 'var(--border-subtle)',
                    }}
                    className="btn-spring relative flex items-center gap-3 rounded-2xl border p-3 text-left cursor-pointer"
                  >
                    {/* Luminous Mini Ring Swatch */}
                    <div
                      style={{
                        background: `radial-gradient(circle at 50% 0%, ${theme.glowHex} 0%, ${theme.bgHex} 75%)`,
                        borderColor: 'rgba(255, 255, 255, 0.12)',
                      }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                    >
                      <svg width="26" height="26" viewBox="0 0 26 26" className="-rotate-90">
                        <circle
                          cx="13"
                          cy="13"
                          r="9.5"
                          fill={theme.surfaceHex}
                          stroke="rgba(255,255,255,0.14)"
                          strokeWidth="2.2"
                        />
                        <circle
                          cx="13"
                          cy="13"
                          r="9.5"
                          fill="none"
                          stroke={theme.accentHex}
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeDasharray="44 20"
                        />
                        <circle cx="13" cy="13" r="2.1" fill={theme.goldHex} />
                      </svg>
                    </div>

                    <div className="min-w-0 flex-1 pr-3">
                      <div className="truncate text-xs font-semibold">{theme.name}</div>
                      <div
                        style={{ color: 'var(--text-secondary)' }}
                        className="truncate text-[11px]"
                      >
                        {theme.subtitle}
                      </div>
                    </div>

                    {isSelected && (
                      <span
                        style={{
                          backgroundColor: 'var(--accent)',
                          color: 'var(--accent-on)',
                        }}
                        className="absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full"
                      >
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Preferences */}
          <div
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
            }}
            className="rounded-2xl border divide-y divide-[var(--border-subtle)]"
          >
            {/* Full screen tap */}
            <button
              type="button"
              onClick={() => onUpdateSettings({ fullScreenTap: !settings.fullScreenTap })}
              className="w-full flex items-center justify-between gap-3 px-4 py-4 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Hand className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                <div>
                  <div className="text-sm font-medium">Tam Ekran Dokunma</div>
                  <div style={{ color: 'var(--text-secondary)' }} className="text-[11px]">
                    Ekrana bakmadan her yerden say
                  </div>
                </div>
              </div>
              <div
                style={{
                  backgroundColor: settings.fullScreenTap
                    ? 'var(--accent)'
                    : 'var(--border-strong)',
                }}
                className="relative h-6 w-11 shrink-0 rounded-full transition-colors duration-250"
              >
                <span
                  style={{
                    backgroundColor: settings.fullScreenTap ? 'var(--accent-on)' : '#e5e7eb',
                  }}
                  className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full shadow transition-transform duration-250 ease-out ${
                    settings.fullScreenTap ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </div>
            </button>

            {/* Haptics */}
            <button
              type="button"
              onClick={() => onUpdateSettings({ hapticsEnabled: !settings.hapticsEnabled })}
              className="w-full flex items-center justify-between gap-3 px-4 py-4 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Vibrate className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                <div>
                  <div className="text-sm font-medium">Titreşim (Haptik)</div>
                  <div style={{ color: 'var(--text-secondary)' }} className="text-[11px]">
                    Dokunuşta hafif, hedefte özel titreşim
                  </div>
                </div>
              </div>
              <div
                style={{
                  backgroundColor: settings.hapticsEnabled
                    ? 'var(--accent)'
                    : 'var(--border-strong)',
                }}
                className="relative h-6 w-11 shrink-0 rounded-full transition-colors duration-250"
              >
                <span
                  style={{
                    backgroundColor: settings.hapticsEnabled ? 'var(--accent-on)' : '#e5e7eb',
                  }}
                  className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full shadow transition-transform duration-250 ease-out ${
                    settings.hapticsEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
