import React, { useEffect, useRef } from 'react';
import type { DhikrDuaText } from '../lib/weekly';

interface DuaCardProps {
  sessionId: string;
  dua: DhikrDuaText;
  count: number;
}

export const DuaCard: React.FC<DuaCardProps> = ({ sessionId, dua, count }) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const isHundredthNext = Boolean(dua.everyHundredth && count % 100 === 99);
  const nextOrder = count + 1;

  // Reset scroll position when switching between scheduled dhikrs
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [sessionId]);

  const activeArabic =
    isHundredthNext && dua.everyHundredth ? dua.everyHundredth.arabic : dua.arabic;
  const activeTransliteration =
    isHundredthNext && dua.everyHundredth
      ? dua.everyHundredth.transliteration
      : dua.transliteration;

  return (
    <div
      onPointerDown={(e) => e.stopPropagation()}
      className="px-5 pt-2.5 z-20 animate-dua-in"
    >
      <div
        style={{
          backgroundColor: isHundredthNext ? 'var(--gold-soft)' : 'var(--bg-surface)',
          borderColor: isHundredthNext
            ? 'color-mix(in srgb, var(--gold) 42%, transparent)'
            : 'var(--border-subtle)',
          boxShadow: 'var(--shadow-soft)',
        }}
        className="relative w-full rounded-[1.5rem] border backdrop-blur-md transition-colors duration-300 overflow-hidden"
      >
        <div
          ref={scrollRef}
          className={`overflow-y-auto soft-scroll overscroll-contain px-4 ${
            dua.isLong ? 'max-h-[34vh] min-h-[148px] pt-3.5 pb-6' : 'py-4'
          }`}
        >
          {/* Special 100th Milestone Badge */}
          {isHundredthNext && (
            <div className="mb-2 flex justify-center">
              <span
                style={{
                  backgroundColor: 'var(--gold)',
                  color: 'var(--bg-app)',
                }}
                className="animate-badge-in inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wide"
              >
                {nextOrder}. Zikir
              </span>
            </div>
          )}

          {/* Arabic Text */}
          <p
            dir="rtl"
            lang="ar"
            style={{
              color: isHundredthNext ? 'var(--gold)' : 'var(--text-primary)',
            }}
            className={`font-arabic text-center select-text whitespace-pre-line transition-colors duration-300 ${
              dua.isLong
                ? 'text-[1.2rem] leading-[2.05]'
                : 'text-[1.55rem] leading-[2.05]'
            }`}
          >
            {activeArabic}
          </p>

          {/* Subtle Divider */}
          <div
            style={{
              backgroundColor: isHundredthNext
                ? 'color-mix(in srgb, var(--gold) 28%, transparent)'
                : 'var(--border-subtle)',
            }}
            className="mx-auto my-2.5 h-px w-16"
          />

          {/* Turkish Transliteration */}
          <p
            style={{
              color: isHundredthNext ? 'var(--text-primary)' : 'var(--text-secondary)',
            }}
            className={`text-center select-text whitespace-pre-line transition-colors duration-300 ${
              dua.isLong
                ? 'text-[12.5px] leading-[1.68]'
                : 'text-[13.5px] leading-[1.58] font-medium'
            }`}
          >
            {activeTransliteration}
          </p>

          {/* Subtle 100th Reminder when on 1..99 */}
          {dua.everyHundredth && !isHundredthNext && (
            <p
              style={{ color: 'var(--text-muted)' }}
              className="mt-2.5 text-center text-[11px] leading-snug"
            >
              {dua.everyHundredth.note}
            </p>
          )}
        </div>

        {/* Soft bottom fade cue for scrollable long prayers */}
        {dua.isLong && (
          <div
            style={{
              background:
                'linear-gradient(to top, var(--bg-surface-solid) 0%, transparent 100%)',
            }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-7"
          />
        )}
      </div>
    </div>
  );
};
