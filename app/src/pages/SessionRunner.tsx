import React, { useEffect, useRef, useState } from 'react';
import { X, Play, Pause, SkipForward, CheckCircle2, ShieldCheck, RotateCcw } from 'lucide-react';
import type { RunnerQueueItem } from '../types';
import { ExerciseVisual } from '../components/ExerciseVisual';

interface Props {
  title: string;
  type: 'rehab' | 'football';
  items: RunnerQueueItem[];
  onClose: () => void;
  onComplete: (summary: {
    type: 'rehab' | 'football';
    title: string;
    duration_min: number;
    completed_items: number;
    total_items: number;
    avg_effort: number;
    pain_response: 'better' | 'same' | 'worse';
    notes: string;
  }) => Promise<void>;
}

function fmtTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function SessionRunner({ title, type, items, onClose, onComplete }: Props) {
  const [index, setIndex] = useState(0);
  const [setNum, setSetNum] = useState(1);
  const [phase, setPhase] = useState<'work' | 'rest' | 'done'>('work');
  const [remaining, setRemaining] = useState<number | null>(items[0]?.durationSec ?? null);
  const [running, setRunning] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);

  // Summary form
  const [effort, setEffort] = useState(6);
  const [painResp, setPainResp] = useState<'better' | 'same' | 'worse'>('better');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const startedAtRef = useRef(Date.now());
  const current = items[index];

  useEffect(() => {
    if (!running || remaining === null || phase === 'done') return;
    if (remaining <= 0) {
      setRunning(false);
      return;
    }
    const id = window.setInterval(() => {
      setRemaining((prev) => (prev !== null ? Math.max(0, prev - 1) : null));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, remaining, phase]);

  // Auto-advance out of rest when rest hits 0
  useEffect(() => {
    if (phase === 'rest' && remaining === 0) {
      setPhase('work');
      setRemaining(current?.durationSec ?? null);
      setRunning(false);
    }
  }, [phase, remaining, current]);

  const advanceSet = () => {
    if (!current) return;
    setRunning(false);
    if (setNum < current.sets) {
      setSetNum((s) => s + 1);
      setPhase('rest');
      setRemaining(current.restSec || 40);
      setRunning(true);
    } else {
      const nextCompleted = completedCount + 1;
      setCompletedCount(nextCompleted);
      if (index + 1 < items.length) {
        const nextItem = items[index + 1];
        setIndex(index + 1);
        setSetNum(1);
        setPhase('work');
        setRemaining(nextItem.durationSec ?? null);
      } else {
        setPhase('done');
      }
    }
  };

  const skipExercise = () => {
    setRunning(false);
    if (index + 1 < items.length) {
      const nextItem = items[index + 1];
      setIndex(index + 1);
      setSetNum(1);
      setPhase('work');
      setRemaining(nextItem.durationSec ?? null);
    } else {
      setPhase('done');
    }
  };

  const resetTimer = () => {
    setRunning(false);
    if (phase === 'rest') {
      setRemaining(current?.restSec ?? 40);
    } else {
      setRemaining(current?.durationSec ?? null);
    }
  };

  const finishAndSave = async () => {
    setSaving(true);
    try {
      const elapsedMin = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 60000));
      await onComplete({
        type,
        title,
        duration_min: elapsedMin,
        completed_items: completedCount,
        total_items: items.length,
        avg_effort: effort,
        pain_response: painResp,
        notes
      });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  const overallPct = Math.round(((index + (phase === 'done' ? 1 : 0)) / Math.max(1, items.length)) * 100);

  return (
    <div className="fixed inset-0 z-50 bg-[#0B0C0E] flex flex-col safe-top safe-bottom">
      {/* Top Bar */}
      <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[10px] font-mono-num uppercase tracking-[0.18em] text-[#C8F542]">{type} session</p>
          <h2 className="font-display text-base font-semibold text-[#F4F3EF] truncate">{title}</h2>
        </div>
        <button
          onClick={onClose}
          className="w-9 h-9 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-[#9A9CA3] hover:text-white shrink-0"
          aria-label="Exit session"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Linear Progress */}
      <div className="h-1 bg-white/[0.06] w-full">
        <div className="h-full bg-[#C8F542] transition-all duration-300" style={{ width: `${overallPct}%` }} />
      </div>

      {phase === 'done' ? (
        <div className="flex-1 overflow-y-auto px-5 py-8 flex items-center justify-center">
          <div className="w-full max-w-md space-y-6">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-[#C8F542]/12 border border-[#C8F542]/30 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7 text-[#C8F542]" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#F4F3EF]">Session Complete</h3>
              <p className="text-sm text-[#9A9CA3]">
                {completedCount} of {items.length} completed. Log how your body responded.
              </p>
            </div>

            <div className="rounded-2xl bg-[#131519] border border-white/[0.08] p-5 space-y-5">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-[#F4F3EF]">How did pain feel after?</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {([
                    { id: 'better', label: 'Better', color: '#4CE0B3' },
                    { id: 'same', label: 'Same', color: '#C8F542' },
                    { id: 'worse', label: 'Worse', color: '#F26D6D' }
                  ] as const).map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setPainResp(opt.id)}
                      className={`py-2.5 rounded-xl text-xs font-semibold border transition ${
                        painResp === opt.id
                          ? 'bg-white/[0.1] border-white/25 text-[#F4F3EF]'
                          : 'bg-[#0B0C0E] border-white/[0.06] text-[#9A9CA3]'
                      }`}
                      style={painResp === opt.id ? { color: opt.color, borderColor: `${opt.color}55` } : undefined}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[#F4F3EF]">Effort (RPE)</span>
                  <span className="font-mono-num text-xs font-bold text-[#C8F542]">{effort}/10</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={effort}
                  onChange={(e) => setEffort(Number(e.target.value))}
                  className="stride-slider"
                  style={
                    {
                      '--slider-color': '#C8F542',
                      background: `linear-gradient(to right, #C8F542 ${(effort - 1) * 11.1}%, #22262E ${(effort - 1) * 11.1}%)`
                    } as React.CSSProperties
                  }
                />
              </div>

              <div>
                <label className="block text-xs text-[#9A9CA3] mb-1.5">Notes (optional)</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Weak-foot touches felt sharper"
                  className="w-full px-3 py-2.5 rounded-xl bg-[#0B0C0E] border border-white/[0.08] text-sm text-[#F4F3EF] placeholder:text-[#52555E] focus:outline-none focus:border-[#C8F542]/60"
                />
              </div>
            </div>

            <button
              onClick={finishAndSave}
              disabled={saving}
              className="w-full py-3.5 rounded-xl bg-[#C8F542] hover:bg-[#d2f95f] text-[#0B0C0E] font-semibold text-sm transition disabled:opacity-60"
            >
              {saving ? 'Saving to local DB…' : 'Save Session'}
            </button>
          </div>
        </div>
      ) : (
        current && (
          <div className="flex-1 overflow-y-auto px-5 py-6 flex flex-col items-center justify-between max-w-2xl mx-auto w-full gap-6">
            {/* Step header */}
            <div className="w-full text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-xs font-mono-num text-[#9A9CA3]">
                <span>
                  {index + 1} / {items.length}
                </span>
                <span>·</span>
                <span className={phase === 'rest' ? 'text-[#4CE0B3]' : 'text-[#C8F542]'}>
                  {phase === 'rest' ? 'REST' : `SET ${setNum} OF ${current.sets}`}
                </span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F3EF]">
                {phase === 'rest' ? 'Recover & Breathe' : current.title}
              </h1>
              <p className="text-sm text-[#9A9CA3]">
                {phase === 'rest' ? `Next: Set ${setNum} — ${current.title}` : current.subtitle}
              </p>
              <div className="pt-2 max-w-sm mx-auto">
                <ExerciseVisual id={current.id} title={current.title} kind={current.kind} compact />
              </div>
            </div>

            {/* Big Timer / Rep display */}
            <div className="flex flex-col items-center gap-4 my-2">
              {remaining !== null ? (
                <div
                  className={`font-mono-num text-7xl sm:text-8xl font-bold tracking-tight tabular-nums ${
                    phase === 'rest' ? 'text-[#4CE0B3]' : 'text-[#F4F3EF]'
                  }`}
                >
                  {fmtTime(remaining)}
                </div>
              ) : (
                <div className="text-center">
                  <div className="font-mono-num text-5xl sm:text-6xl font-bold text-[#F4F3EF]">{current.repsLabel}</div>
                  <p className="text-xs uppercase tracking-widest text-[#646770] mt-2">Controlled reps</p>
                </div>
              )}

              {remaining !== null && (
                <div className="flex items-center gap-3">
                  <button
                    onClick={resetTimer}
                    className="w-11 h-11 rounded-full bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-[#9A9CA3] transition"
                    title="Reset timer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setRunning((r) => !r)}
                    className="px-7 py-3 rounded-full bg-[#C8F542] hover:bg-[#d2f95f] text-[#0B0C0E] font-semibold text-sm flex items-center gap-2 transition"
                  >
                    {running ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                    {running ? 'Pause' : remaining === 0 ? 'Done' : 'Start Timer'}
                  </button>
                </div>
              )}
            </div>

            {/* Cues Card */}
            <div className="w-full rounded-2xl bg-[#131519] border border-white/[0.08] p-4 space-y-3">
              <div className="space-y-1.5">
                {current.cues.slice(0, 4).map((cue, i) => (
                  <div key={i} className="flex gap-2.5 text-xs sm:text-sm text-[#D6D6D2] leading-relaxed">
                    <span className="font-mono-num text-[#C8F542] text-xs mt-0.5">{i + 1}.</span>
                    <span>{cue}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2.5 border-t border-white/[0.06] flex items-start gap-2 text-[11px] text-[#9A9CA3]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#4CE0B3] shrink-0 mt-0.5" />
                <span>{current.safetyNote}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="w-full flex items-center gap-3">
              <button
                onClick={skipExercise}
                className="px-4 py-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-sm font-medium text-[#9A9CA3] hover:text-white flex items-center gap-1.5 transition"
              >
                <SkipForward className="w-4 h-4" />
                Skip
              </button>
              <button
                onClick={advanceSet}
                className="flex-1 py-3.5 rounded-xl bg-[#F4F3EF] hover:bg-white text-[#0B0C0E] font-semibold text-sm transition"
              >
                {phase === 'rest'
                  ? 'Start Next Set Now'
                  : setNum < current.sets
                  ? `Complete Set ${setNum}`
                  : index + 1 < items.length
                  ? 'Complete & Next'
                  : 'Finish Session'}
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
}
