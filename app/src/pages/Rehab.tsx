import React, { useMemo, useState } from 'react';
import { Play, ShieldAlert, X } from 'lucide-react';
import type { Exercise, RunnerQueueItem } from '../types';
import { AreaBadge } from '../components/ui';
import { ExerciseVisual } from '../components/ExerciseVisual';
import { exerciseToQueue } from './Today';

interface Props {
  exercises: Exercise[];
  onStartExercise: (items: RunnerQueueItem[], title: string, type: 'rehab') => void;
}

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'apt', label: 'APT / Back' },
  { id: 'hip', label: 'Hip' },
  { id: 'groin', label: 'Groin' },
  { id: 'hamstring', label: 'Hamstring' }
];

export function Rehab({ exercises, onStartExercise }: Props) {
  const [area, setArea] = useState('all');
  const [selected, setSelected] = useState<Exercise | null>(null);

  const filtered = useMemo(
    () => (area === 'all' ? exercises : exercises.filter((e) => e.area === area)),
    [exercises, area]
  );

  return (
    <div className="space-y-6 pb-8">
      <div>
        <p className="text-[11px] font-mono-num uppercase tracking-[0.18em] text-[#9A9CA3]">Targeted Library</p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#F4F3EF] mt-1">Rehab & Mobility</h1>
        <p className="text-sm text-[#9A9CA3] mt-1 max-w-2xl">
          Evidence-based movements focused on correcting anterior pelvic tilt, unlocking hip rotation, and building calm
          tendon strength in the groin and hamstrings.
        </p>
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setArea(f.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
              area === f.id
                ? 'bg-[#C8F542] text-[#0B0C0E] border-[#C8F542]'
                : 'bg-[#131519] text-[#9A9CA3] border-white/[0.08] hover:text-[#F4F3EF] hover:border-white/[0.16]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filtered.map((ex) => (
          <div
            key={ex.id}
            onClick={() => setSelected(ex)}
            className="group cursor-pointer rounded-2xl bg-[#131519] hover:bg-[#171A20] border border-white/[0.08] hover:border-white/[0.15] p-5 transition flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <AreaBadge area={ex.area} />
                <span className="text-[10px] font-mono-num uppercase tracking-wider text-[#646770]">
                  {ex.phase} · {ex.difficulty}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-[#F4F3EF] group-hover:text-white">{ex.title}</h3>
              <ExerciseVisual id={ex.id} title={ex.title} kind="rehab" compact />
              <p className="text-xs text-[#9A9CA3] leading-relaxed">{ex.summary}</p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
              <span className="font-mono-num text-xs text-[#D6D6D2]">
                {ex.sets} × {ex.reps}
                <span className="text-[#646770]"> · {ex.equipment}</span>
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onStartExercise([exerciseToQueue(ex)], ex.title, 'rehab');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-[#C8F542] text-xs font-semibold text-[#F4F3EF] hover:text-[#0B0C0E] transition"
              >
                <Play className="w-3 h-3 fill-current" />
                Run
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Exercise Detail Drawer/Modal */}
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
                  <AreaBadge area={selected.area} />
                  <span className="text-[10px] font-mono-num uppercase tracking-wider text-[#9A9CA3]">
                    {selected.phase} · {selected.sets} × {selected.reps}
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
              <ExerciseVisual id={selected.id} title={selected.title} kind="rehab" />
              <p className="text-sm text-[#D6D6D2] leading-relaxed">{selected.summary}</p>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-[#0B0C0E] border border-white/[0.06] p-2.5">
                  <div className="text-[10px] uppercase tracking-wider text-[#646770]">Sets</div>
                  <div className="font-mono-num text-sm font-bold text-[#F4F3EF] mt-0.5">{selected.sets}</div>
                </div>
                <div className="rounded-xl bg-[#0B0C0E] border border-white/[0.06] p-2.5">
                  <div className="text-[10px] uppercase tracking-wider text-[#646770]">Rest</div>
                  <div className="font-mono-num text-sm font-bold text-[#F4F3EF] mt-0.5">{selected.rest_sec}s</div>
                </div>
                <div className="rounded-xl bg-[#0B0C0E] border border-white/[0.06] p-2.5">
                  <div className="text-[10px] uppercase tracking-wider text-[#646770]">Pain Max</div>
                  <div className="font-mono-num text-sm font-bold text-[#C8F542] mt-0.5">
                    {selected.pain_ceiling}/10
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono-num uppercase tracking-widest text-[#9A9CA3] mb-2.5">Form Cues</h3>
                <ul className="space-y-2">
                  {selected.cues.map((c, i) => (
                    <li key={i} className="flex gap-3 text-sm text-[#D6D6D2] leading-relaxed">
                      <span className="font-mono-num text-xs text-[#C8F542] mt-0.5">{i + 1}.</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-[#F4B942]/[0.07] border border-[#F4B942]/20 p-3.5 flex gap-2.5 text-xs text-[#F4DFAA] leading-relaxed">
                <ShieldAlert className="w-4 h-4 text-[#F4B942] shrink-0 mt-0.5" />
                <span>{selected.safety_note}</span>
              </div>
            </div>

            <div className="px-5 py-4 border-t border-white/[0.08] bg-[#0F1115]">
              <button
                onClick={() => {
                  const ex = selected;
                  setSelected(null);
                  onStartExercise([exerciseToQueue(ex)], ex.title, 'rehab');
                }}
                className="w-full py-3 rounded-xl bg-[#C8F542] hover:bg-[#d2f95f] text-[#0B0C0E] font-semibold text-sm flex items-center justify-center gap-2 transition"
              >
                <Play className="w-4 h-4 fill-current" />
                Start Guided Timer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
