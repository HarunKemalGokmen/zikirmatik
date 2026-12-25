import React, { useEffect, useRef, useState } from 'react';
import { Check, Minus, RotateCcw } from 'lucide-react';
import type { DhikrSession } from '../types';

interface RippleItem {
  id: number;
  x: number;
  y: number;
  isGold: boolean;
}

interface PulseItem {
  id: number;
  isGold: boolean;
}

interface CounterDisplayProps {
  session: DhikrSession;
  fullScreenTap: boolean;
  justReachedTarget: boolean;
  compact?: boolean;
  onIncrement: () => void;
  onDecrement: () => void;
  onRequestReset: () => void;
}

function getFontSizeClass(count: number, compact: boolean): string {
  const digits = String(count).length;
  if (compact) {
    if (digits <= 3) return 'text-[3.35rem] leading-none';
    if (digits === 4) return 'text-[2.75rem] leading-none';
    if (digits === 5) return 'text-[2.25rem] leading-none';
    return 'text-[1.95rem] leading-none';
  }
  if (digits <= 3) return 'text-[4.75rem] leading-none';
  if (digits === 4) return 'text-[3.95rem] leading-none';
  if (digits === 5) return 'text-[3.2rem] leading-none';
  return 'text-[2.7rem] leading-none';
}

export const CounterDisplay: React.FC<CounterDisplayProps> = ({
  session,
  fullScreenTap,
  justReachedTarget,
  compact = false,
  onIncrement,
  onDecrement,
  onRequestReset,
}) => {
  const [ripples, setRipples] = useState<RippleItem[]>([]);
  const [pulses, setPulses] = useState<PulseItem[]>([]);
  const [pressed, setPressed] = useState(false);
  const [direction, setDirection] = useState<'up' | 'down'>('up');
  const prevCountRef = useRef(session.count);

  const hasTarget = typeof session.target === 'number' && session.target > 0;
  const target = hasTarget ? (session.target as number) : 0;

  const completedCycles = hasTarget ? Math.floor(session.count / target) : 0;
  const remainder = hasTarget ? session.count % target : 0;
  const isExactTargetHit = hasTarget && session.count > 0 && remainder === 0;
  const cycleCount = hasTarget ? (isExactTargetHit ? target : remainder) : session.count;
  const progress = hasTarget ? Math.min(1, cycleCount / target) : 0;
  const isGoldState = isExactTargetHit || justReachedTarget;

  useEffect(() => {
    if (session.count < prevCountRef.current) {
      setDirection('down');
    } else if (session.count > prevCountRef.current) {
      setDirection('up');
    }
    prevCountRef.current = session.count;
  }, [session.count]);

  useEffect(() => {
    if (ripples.length === 0) return;
    const timer = window.setTimeout(() => {
      setRipples((prev) => prev.slice(1));
    }, 700);
    return () => window.clearTimeout(timer);
  }, [ripples]);

  useEffect(() => {
    if (pulses.length === 0) return;
    const timer = window.setTimeout(() => {
      setPulses((prev) => prev.slice(1));
    }, 680);
    return () => window.clearTimeout(timer);
  }, [pulses]);

  const handleTap = (e: React.PointerEvent<HTMLElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    const container = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - container.left;
    const y = e.clientY - container.top;

    const nextCount = session.count + 1;
    const willHitTarget = hasTarget && nextCount > 0 && nextCount % target === 0;

    setDirection('up');
    setRipples((prev) => [
      ...prev.slice(-4),
      { id: Date.now() + Math.random(), x, y, isGold: willHitTarget },
    ]);
    setPulses((prev) => [
      ...prev.slice(-2),
      { id: Date.now() + Math.random(), isGold: willHitTarget },
    ]);
    onIncrement();
  };

  // SVG Ring Geometry (adapts smoothly when Dua card is open)
  const ringSize = compact ? 204 : 296;
  const strokeWidth = compact ? 4.5 : 5.5;
  const radius = (ringSize - strokeWidth * 2 - (compact ? 12 : 16)) / 2;
  const innerOrnamentRadius = radius - (compact ? 12 : 17);
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = hasTarget ? circumference * (1 - progress) : circumference;
  const innerInsetPx = compact ? 14 : 20;

  const displayedCount = hasTarget ? cycleCount : session.count;

  return (
    <div
      onPointerDown={fullScreenTap ? handleTap : undefined}
      className={`relative flex-1 w-full flex flex-col items-center justify-center overflow-hidden px-6 ${
        fullScreenTap ? 'cursor-pointer' : ''
      }`}
    >
      {/* Ambient radial aura behind ring */}
      <div
        className={`pointer-events-none absolute rounded-full blur-3xl transition-all duration-500 ${
          compact ? 'h-[270px] w-[270px]' : 'h-[400px] w-[400px]'
        } ${isGoldState ? 'animate-aura-breathe' : ''}`}
        style={{
          background: isGoldState
            ? 'radial-gradient(circle, var(--bg-app-glow-gold) 0%, transparent 68%)'
            : 'radial-gradient(circle, var(--bg-app-glow) 0%, transparent 68%)',
        }}
      />

      {/* Full-screen soft touch ripples */}
      {fullScreenTap &&
        ripples.map((r) => (
          <span
            key={r.id}
            style={{
              left: r.x,
              top: r.y,
              background: r.isGold
                ? 'radial-gradient(circle, var(--gold-ripple) 0%, transparent 70%)'
                : 'radial-gradient(circle, var(--accent-ripple) 0%, transparent 70%)',
            }}
            className="pointer-events-none absolute h-32 w-32 rounded-full animate-ripple-soft"
          />
        ))}

      {/* Subtle status pill when target hit or multiple rounds */}
      <div
        className={`flex items-center justify-center z-10 transition-all duration-250 ${
          compact ? 'mb-2 h-6' : 'mb-5 h-8'
        }`}
      >
        {isGoldState ? (
          <div
            style={{
              backgroundColor: 'var(--gold-soft)',
              color: 'var(--gold)',
              borderColor: 'color-mix(in srgb, var(--gold) 32%, transparent)',
            }}
            className="animate-badge-in inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold tracking-wide"
          >
            <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span>
              {completedCycles > 1
                ? `${completedCycles}. tur tamamlandı`
                : 'Hedefe ulaşıldı'}
            </span>
          </div>
        ) : hasTarget && completedCycles > 0 ? (
          <span
            style={{ color: 'var(--text-secondary)' }}
            className="animate-fade-in text-xs font-medium tracking-wide tabular-nums"
          >
            {completedCycles + 1}. tur · Toplam {session.count.toLocaleString('tr-TR')}
          </span>
        ) : null}
      </div>

      {/* Main Ring Counter */}
      <button
        type="button"
        onPointerDown={(e) => {
          setPressed(true);
          if (!fullScreenTap) {
            handleTap(e);
          }
        }}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        onPointerCancel={() => setPressed(false)}
        aria-label="Zikir sayısını artır"
        className="relative z-10 flex items-center justify-center rounded-full focus:outline-none select-none cursor-pointer"
        style={{
          width: ringSize,
          height: ringSize,
          transform: pressed ? 'scale3d(0.962, 0.962, 1)' : 'scale3d(1, 1, 1)',
          transition: pressed
            ? 'transform 95ms cubic-bezier(0.22, 1, 0.36, 1), width 280ms cubic-bezier(0.22, 1, 0.36, 1), height 280ms cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 360ms cubic-bezier(0.34, 1.56, 0.64, 1), width 280ms cubic-bezier(0.22, 1, 0.36, 1), height 280ms cubic-bezier(0.22, 1, 0.36, 1)',
          willChange: 'transform',
        }}
      >
        {/* Outer fluid pulse rings */}
        {pulses.map((p) => (
          <span
            key={p.id}
            style={{
              borderColor: p.isGold ? 'var(--gold)' : 'var(--accent)',
            }}
            className="pointer-events-none absolute inset-2 rounded-full border-[1.5px] animate-ring-halo"
          />
        ))}

        {/* Inner tactile frosted glass disk with subtle top-left sheen */}
        <div
          style={{
            inset: innerInsetPx,
            background:
              'radial-gradient(circle at 30% 22%, var(--bg-card-highlight) 0%, transparent 60%), var(--bg-surface)',
            borderColor: isGoldState
              ? 'color-mix(in srgb, var(--gold) 38%, transparent)'
              : 'var(--border-subtle)',
            boxShadow: 'var(--shadow-circle)',
          }}
          className="absolute rounded-full border backdrop-blur-md transition-all duration-300 overflow-hidden"
        >
          {!fullScreenTap &&
            ripples.map((r) => (
              <span
                key={r.id}
                style={{
                  left: r.x - innerInsetPx,
                  top: r.y - innerInsetPx,
                  background: r.isGold
                    ? 'radial-gradient(circle, var(--gold-ripple) 0%, transparent 70%)'
                    : 'radial-gradient(circle, var(--accent-ripple) 0%, transparent 70%)',
                }}
                className="pointer-events-none absolute h-28 w-28 rounded-full animate-ripple-soft"
              />
            ))}
        </div>

        {/* SVG Progress Ring */}
        <svg
          width={ringSize}
          height={ringSize}
          viewBox={`0 0 ${ringSize} ${ringSize}`}
          className="pointer-events-none relative -rotate-90"
        >
          {/* Delicate inner orbital accent */}
          <circle
            cx={ringSize / 2}
            cy={ringSize / 2}
            r={innerOrnamentRadius}
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth={1}
            strokeDasharray="2 7"
            opacity={0.75}
          />
          {/* Base Track */}
          <circle
            cx={ringSize / 2}
            cy={ringSize / 2}
            r={radius}
            fill="none"
            stroke="var(--accent-ring-track)"
            strokeWidth={strokeWidth}
          />
          {/* Smooth Animated Progress */}
          {hasTarget && (
            <circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={radius}
              fill="none"
              stroke={isGoldState ? 'var(--gold)' : 'var(--accent)'}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{
                transition:
                  'stroke-dashoffset 420ms cubic-bezier(0.22, 1, 0.36, 1), stroke 360ms ease, filter 360ms ease',
                filter: isGoldState
                  ? 'drop-shadow(0 0 9px var(--gold-glow))'
                  : 'drop-shadow(0 0 7px var(--accent-glow))',
              }}
            />
          )}
        </svg>

        {/* Centered Number */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4">
          <span
            key={`num-${session.count}`}
            style={{ color: isGoldState ? 'var(--gold)' : 'var(--text-primary)' }}
            className={`tabular-nums font-semibold tracking-tight transition-colors duration-350 ${
              direction === 'down' ? 'animate-count-drop' : 'animate-count-rise'
            } ${getFontSizeClass(displayedCount, compact)}`}
          >
            {displayedCount.toLocaleString('tr-TR')}
          </span>

          {hasTarget ? (
            <span
              style={{ color: 'var(--text-secondary)' }}
              className={`${
                compact ? 'mt-1.5 text-xs' : 'mt-2.5 text-sm'
              } font-medium tabular-nums tracking-wide`}
            >
              / {target.toLocaleString('tr-TR')}
            </span>
          ) : (
            <span
              style={{ color: 'var(--text-muted)' }}
              className="mt-3 text-xs font-medium tracking-widest uppercase transition-opacity duration-300"
            >
              {session.count === 0 ? 'Dokun' : 'Serbest'}
            </span>
          )}
        </div>
      </button>

      {/* Ring-Bottom Controls: Left Decrement (-), Right Reset */}
      <div
        onPointerDown={(e) => e.stopPropagation()}
        className={`z-10 flex items-center justify-between transition-all duration-250 ${
          compact ? 'mt-4 w-[224px] px-2' : 'mt-7 w-[276px] px-3'
        }`}
      >
        <button
          type="button"
          onClick={onDecrement}
          disabled={session.count === 0}
          style={{
            color: session.count === 0 ? 'var(--text-muted)' : 'var(--text-primary)',
          }}
          className={`glass-surface btn-spring flex items-center justify-center rounded-full border disabled:opacity-35 cursor-pointer ${
            compact ? 'h-10 w-10' : 'h-12 w-12'
          }`}
          aria-label="Sayıyı bir azalt"
          title="Eksilt (-1)"
        >
          <Minus className={compact ? 'h-4 w-4' : 'h-5 w-5'} strokeWidth={2.2} />
        </button>

        <button
          type="button"
          onClick={() => {
            if (session.count > 0) onRequestReset();
          }}
          disabled={session.count === 0}
          style={{
            color: session.count === 0 ? 'var(--text-muted)' : 'var(--text-primary)',
          }}
          className={`glass-surface btn-spring flex items-center justify-center rounded-full border disabled:opacity-35 cursor-pointer ${
            compact ? 'h-10 w-10' : 'h-12 w-12'
          }`}
          aria-label="Sayacı sıfırla"
          title="Sıfırla"
        >
          <RotateCcw className={compact ? 'h-4 w-4' : 'h-[18px] w-[18px]'} strokeWidth={2} />
        </button>
      </div>

      {/* Subtle hint for full-screen tap mode */}
      <div
        className={`flex items-center justify-center z-10 ${
          compact ? 'mt-2 h-4' : 'mt-5 h-5'
        }`}
      >
        {fullScreenTap && (
          <span
            style={{ color: 'var(--text-muted)' }}
            className="animate-fade-in text-[11px] font-medium tracking-wide"
          >
            Ekranın herhangi bir yerine dokunarak sayabilirsin
          </span>
        )}
      </div>
    </div>
  );
};
