import React, { useMemo, useState } from 'react';
import { Play, MapPin, Clock, AlertTriangle, RefreshCw, X } from 'lucide-react';
import type { FootballDrill, Readiness, RunnerQueueItem } from '../types';
import { SafetyPill } from '../components/ui';
import { ExerciseVisual } from '../components/ExerciseVisual';
import { drillToQueue } from './Today';

interface Props {
  drills: FootballDrill[];
  readiness: Readiness;
  onStartDrill: (items: RunnerQueueItem[], title: string, type: 'football') => void;
}

const CATEGORIES = ['All', 'Ball Mastery', 'First Touch', 'Passing', 'Agility', 'Finishing'];

export function Football({ drills, readiness, onStartDrill }: Props) {
  const [cat, setCat] = useState('All');
  const [selected, setSelected] = useState<FootballDrill | null>(null);

  const filtered = useMemo(
    () => (cat === 'All' ? drills : drills.filter((d) => d.category === cat)),
    [drills, cat]
  );

  const clearedCount = drills.filter((d) => d.safety.status === 'cleared').length;

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-mono-num uppercase tracking-[0.18em] text-[#9A9CA3]">
            Pain-Aware Skill Training
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#F4F3EF] mt-1">Football Lab</h1>
          <p className="text-sm text-[#9A9CA3] mt-1 max-w-xl">
            Every drill is checked against your latest APT, hip, groin, and hamstring scores so you can improve without
            re-aggravating an injury.
          </p>
        </div>
        <div className="rounded-xl bg-[#131519] border border-white/[0.08] px-3.5 py-2 text-xs self-start sm:self-auto">
          <span className="font-mono-num font-bold text-[#4CE0B3]">{clearedCount}</span>
          <span className="text-[#9A9CA3]"> / {drills.length} drills fully cleared today</span>
        </div>
      </div>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
              cat === c
                ? 'bg-[#C8F542] text-[#0B0C0E] border-[#C8F542]'
                : 'bg-[#131519] text-[#9A9CA3] border-white/[0.08] hover:text-[#F4F3EF] hover:border-white/[0.16]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Readiness context strip */}
      {readiness.maxPain >= 5 && (
        <div className="rounded-xl bg-[#F4B942]/[0.07] border border-[#F4B942]/20 px-4 py-3 flex items-start gap-3 text-xs text-[#F4DFAA]">
          <AlertTriangle className="w-4 h-4 text-[#F4B942] shrink-0 mt-0.5" />
          <span>
            High-load cutting and full-power striking drills are automatically flagged today based on your pain check-in.
            Technical ball mastery &amp; wall passing remain safe options.
          </span>
        </div>
      )}

      {/* Drills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filtered.map((drill) => {
          const isRest = drill.safety.status === 'rest';
          return (
            <div
              key={drill.id}
              onClick={() => setSelected(drill)}
              className={`cursor-pointer rounded-2xl border p-5 transition flex flex-col justify-between gap-4 ${
                isRest
                  ? 'bg-[#111216] border-[#F26D6D]/20 hover:border-[#F26D6D]/35 opacity-85'
                  : 'bg-[#131519] border-white/[0.08] hover:border-white/[0.16] hover:bg-[#171A20]'
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono-num uppercase tracking-wider text-[#9A9CA3]">
                    {drill.category} · {drill.intensity}
                  </span>
                  <SafetyPill status={drill.safety.status} label={drill.safety.label} />
                </div>

                <h3 className="font-display text-lg font-semibold text-[#F4F3EF]">{drill.title}</h3>
                <ExerciseVisual id={drill.id} title={drill.title} kind="football" compact />
                <p className="text-xs text-[#9A9CA3] leading-relaxed">{drill.summary}</p>

                {drill.safety.reasons.length > 0 && (
                  <p className="text-[11px] text-[#F4B942] leading-snug pt-0.5">{drill.safety.reasons[0]}</p>
                )}

                {drill.safety.recommended_swap && (
                  <div className="inline-flex items-center gap-1.5 text-[11px] text-[#4CE0B3] bg-[#4CE0B3]/[0.07] border border-[#4CE0B3]/20 px-2 py-1 rounded-md">
                    <RefreshCw className="w-3 h-3" />
                    Safer swap: {drill.safety.recommended_swap.title}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
                <div className="flex items-center gap-3 text-xs text-[#9A9CA3] font-mono-num">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {drill.duration_min}m
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {drill.space}
                  </span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onStartDrill([drillToQueue(drill)], drill.title, 'football');
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    isRest
                      ? 'bg-white/[0.05] text-[#9A9CA3] hover:text-white'
                      : 'bg-white/[0.07] hover:bg-[#C8F542] text-[#F4F3EF] hover:text-[#0B0C0E]'
                  }`}
                >
                  <Play className="w-3 h-3 fill-current" />
                  {isRest ? 'Override' : 'Start'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Drill Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-xs p-0 sm:p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg bg-[#131519] border border-white/10 rounded-t-2xl sm:rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-white/[0.08] flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <SafetyPill status={selected.safety.status} label={selected.safety.label} />
                  <span className="text-[10px] font-mono-num uppercase tracking-wider text-[#9A9CA3]">
                    {selected.category} · {selected.sets} × {selected.work_sec}s
                  </span>
                </div>
                <h2 className="font-display text-xl font-bold text-[#F4F3EF]">{selected.title}</h2>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="w-8 h-8 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-[#9A9CA3]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-5 max-h-[70vh] overflow-y-auto">
              <ExerciseVisual id={selected.id} title={selected.title} kind="football" />
              <p className="text-sm text-[#D6D6D2] leading-relaxed">{selected.summary}</p>

              <div className="flex flex-wrap gap-2 text-xs text-[#9A9CA3]">
                <span className="px-2.5 py-1 rounded-md bg-[#0B0C0E] border border-white/[0.06]">
                  Space: {selected.space}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#0B0C0E] border border-white/[0.06]">
                  Gear: {selected.equipment}
                </span>
              </div>

              <div>
                <h3 className="text-xs font-mono-num uppercase tracking-widest text-[#9A9CA3] mb-2.5">Drill Structure</h3>
                <ol className="space-y-2">
                  {selected.steps.map((s, i) => (
                    <li key={i} className="flex gap-3 text-sm text-[#D6D6D2] leading-relaxed">
                      <span className="font-mono-num text-xs text-[#C8F542] mt-0.5">{i + 1}.</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h3 className="text-xs font-mono-num uppercase tracking-widest text-[#9A9CA3] mb-2">Coaching Cues</h3>
                <ul className="space-y-1.5">
                  {selected.coaching_cues.map((c, i) => (
                    <li key={i} className="text-xs text-[#9A9CA3] leading-relaxed">
                      — {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-5 py-4 border-t border-white/[0.08] bg-[#0F1115] flex gap-2">
              {selected.safety.recommended_swap && (
                <button
                  onClick={() => {
                    const swap = drills.find((d) => d.id === selected.safety.recommended_swap!.id);
                    if (swap) {
                      setSelected(null);
                      onStartDrill([drillToQueue(swap)], swap.title, 'football');
                    }
                  }}
                  className="flex-1 py-3 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] text-[#4CE0B3] font-semibold text-sm transition"
                >
                  Use Safer Swap
                </button>
              )}
              <button
                onClick={() => {
                  const d = selected;
                  setSelected(null);
                  onStartDrill([drillToQueue(d)], d.title, 'football');
                }}
                className="flex-1 py-3 rounded-xl bg-[#C8F542] hover:bg-[#d2f95f] text-[#0B0C0E] font-semibold text-sm flex items-center justify-center gap-2 transition"
              >
                <Play className="w-4 h-4 fill-current" />
                Start Drill Timer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
