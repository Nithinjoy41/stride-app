import React from 'react';
import type { BodyArea } from '../types';

export function BrandMark({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="24" height="24" rx="7" fill="#C8F542" />
      <path
        d="M8.5 18.5L13 9.5H16.2L11.7 18.5H8.5ZM14.5 18.5L19 9.5H20.8L16.3 18.5H14.5Z"
        fill="#0B0C0E"
      />
    </svg>
  );
}

export const AREA_META: Record<BodyArea | 'core', { label: string; short: string; color: string }> = {
  apt: { label: 'APT / Lower Back', short: 'APT', color: '#C8F542' },
  hip: { label: 'Hip Mobility', short: 'HIP', color: '#4CE0B3' },
  groin: { label: 'Groin / Adductor', short: 'GROIN', color: '#F4B942' },
  hamstring: { label: 'Hamstring', short: 'HAM', color: '#94A3B8' },
  core: { label: 'Core Control', short: 'CORE', color: '#C8F542' }
};

export function painColor(val: number): string {
  if (val <= 2) return '#4CE0B3';
  if (val <= 4) return '#C8F542';
  if (val <= 6) return '#F4B942';
  return '#F26D6D';
}

export function painLabel(val: number): string {
  if (val <= 1) return 'Minimal';
  if (val <= 3) return 'Mild';
  if (val <= 5) return 'Moderate';
  if (val <= 7) return 'Elevated';
  return 'High';
}

export function AreaBadge({ area }: { area: BodyArea | 'core' }) {
  const m = AREA_META[area] || AREA_META.apt;
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] font-semibold tracking-wider uppercase font-mono-num border border-white/10 bg-white/[0.04]"
      style={{ color: m.color }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: m.color }} />
      {m.short}
    </span>
  );
}

export function SafetyPill({ status, label }: { status: 'cleared' | 'modify' | 'rest'; label?: string }) {
  const styles = {
    cleared: 'text-[#4CE0B3] bg-[#4CE0B3]/10 border-[#4CE0B3]/25',
    modify: 'text-[#F4B942] bg-[#F4B942]/10 border-[#F4B942]/25',
    rest: 'text-[#F26D6D] bg-[#F26D6D]/10 border-[#F26D6D]/25'
  };
  const dot = {
    cleared: '#4CE0B3',
    modify: '#F4B942',
    rest: '#F26D6D'
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] font-semibold tracking-wider uppercase font-mono-num border ${styles[status]}`}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: dot[status] }} />
      {label || status}
    </span>
  );
}

export function ReadinessRing({ score, status }: { score: number; status: 'green' | 'amber' | 'red' }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.max(0, Math.min(100, score)) / 100) * circumference;
  const stroke = status === 'green' ? '#C8F542' : status === 'amber' ? '#F4B942' : '#F26D6D';

  return (
    <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
      <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r={radius} stroke="rgba(255,255,255,0.08)" strokeWidth="6" fill="none" />
        <circle
          cx="40"
          cy="40"
          r={radius}
          stroke={stroke}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          fill="none"
          style={{ transition: 'stroke-dashoffset 450ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono-num text-xl font-bold leading-none text-[#F4F3EF]">{score}</span>
        <span className="text-[9px] uppercase tracking-widest text-[#9A9CA3] mt-0.5">ready</span>
      </div>
    </div>
  );
}

export function PainSlider({
  label,
  hint,
  value,
  onChange
}: {
  label: string;
  hint?: string;
  value: number;
  onChange: (v: number) => void;
}) {
  const color = painColor(value);
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-2">
        <div>
          <span className="text-sm font-medium text-[#F4F3EF]">{label}</span>
          {hint && <span className="ml-2 text-xs text-[#646770]">{hint}</span>}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] font-medium" style={{ color }}>
            {painLabel(value)}
          </span>
          <span className="font-mono-num text-sm font-bold text-[#F4F3EF] w-9 text-right">{value}/10</span>
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={10}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="stride-slider"
        style={
          {
            '--slider-color': color,
            background: `linear-gradient(to right, ${color} ${value * 10}%, #22262E ${value * 10}%)`
          } as React.CSSProperties
        }
      />
    </div>
  );
}
