import React from 'react';
import { Play, SlidersHorizontal, ArrowRight, ShieldCheck, RefreshCw, Clock, CircleDot } from 'lucide-react';
import type { BodyArea, Exercise, FootballDrill, RunnerQueueItem, TodayPayload } from '../types';
import { AREA_META, AreaBadge, ReadinessRing, SafetyPill, painColor } from '../components/ui';

interface Props {
  data: TodayPayload;
  userName: string;
  onOpenCheckin: () => void;
  onChangeDuration: (min: 15 | 25 | 40) => void;
  onStartPlan: (items: RunnerQueueItem[], title: string, type: 'rehab' | 'football') => void;
  onGoFootball: () => void;
}

export function exerciseToQueue(ex: Exercise): RunnerQueueItem {
  return {
    id: ex.id,
    title: ex.title,
    kind: 'rehab',
    subtitle: `${AREA_META[ex.area]?.label ?? ex.area} · ${ex.phase}`,
    sets: ex.sets,
    repsLabel: ex.reps,
    durationSec: ex.duration_sec,
    restSec: ex.rest_sec,
    cues: ex.cues,
    safetyNote: ex.safety_note
  };
}

export function drillToQueue(drill: FootballDrill): RunnerQueueItem {
  return {
    id: drill.id,
    title: drill.title,
    kind: 'football',
    subtitle: `${drill.category} · ${drill.space}`,
    sets: drill.sets,
    repsLabel: `${drill.work_sec}s work`,
    durationSec: drill.work_sec,
    restSec: drill.rest_sec,
    cues: [...drill.steps, ...drill.coaching_cues.slice(0, 2)],
    safetyNote: drill.safety.reasons[0] || 'Keep technique crisp and stop for any sharp groin or hamstring pain.'
  };
}

export function Today({ data, userName, onOpenCheckin, onChangeDuration, onStartPlan, onGoFootball }: Props) {
  const { plan, readiness } = { plan: data.plan, readiness: data.plan.readiness };
  const areas: BodyArea[] = ['apt', 'hip', 'groin', 'hamstring'];

  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-mono-num uppercase tracking-[0.18em] text-[#9A9CA3]">{formattedDate}</p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#F4F3EF] mt-1">
            Hey {userName}.
          </h1>
        </div>
        <button
          onClick={onOpenCheckin}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/[0.12] bg-[#131519] hover:bg-[#191C22] text-sm font-medium text-[#F4F3EF] transition self-start sm:self-auto"
        >
          <SlidersHorizontal className="w-4 h-4 text-[#C8F542]" />
          {data.hasCheckedInToday ? 'Update Check-In' : 'Log Today’s Pain'}
        </button>
      </div>

      {/* Readiness Card */}
      <div className="rounded-2xl bg-[#131519] border border-white/[0.08] p-5">
        <div className="flex items-start gap-5">
          <ReadinessRing score={readiness.score} status={readiness.status} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span
                className="text-[10px] font-mono-num uppercase tracking-[0.16em] font-semibold px-2 py-0.5 rounded-md border"
                style={{
                  color: readiness.status === 'green' ? '#C8F542' : readiness.status === 'amber' ? '#F4B942' : '#F26D6D',
                  borderColor:
                    readiness.status === 'green'
                      ? 'rgba(200,245,66,0.28)'
                      : readiness.status === 'amber'
                      ? 'rgba(244,185,66,0.28)'
                      : 'rgba(242,109,109,0.28)',
                  backgroundColor:
                    readiness.status === 'green'
                      ? 'rgba(200,245,66,0.08)'
                      : readiness.status === 'amber'
                      ? 'rgba(244,185,66,0.08)'
                      : 'rgba(242,109,109,0.08)'
                }}
              >
                {readiness.label}
              </span>
              {!data.hasCheckedInToday && (
                <span className="text-[11px] text-[#9A9CA3]">Using last check-in</span>
              )}
            </div>
            <p className="text-sm text-[#D6D6D2] leading-relaxed">{readiness.headline}</p>
          </div>
        </div>

        {/* 4 Area Mini Telemetry */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-5 pt-4 border-t border-white/[0.07]">
          {areas.map((area) => {
            const val = readiness.painMap[area];
            const c = painColor(val);
            return (
              <div key={area} className="rounded-xl bg-[#0E1013] border border-white/[0.06] px-3 py-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono-num uppercase tracking-wider text-[#9A9CA3]">
                    {AREA_META[area].short}
                  </span>
                  <span className="font-mono-num text-sm font-bold" style={{ color: c }}>
                    {val}
                    <span className="text-[10px] text-[#646770] font-normal">/10</span>
                  </span>
                </div>
                <div className="mt-2 h-1 rounded-full bg-white/[0.07] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${Math.max(4, val * 10)}%`, backgroundColor: c }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tailored Session */}
      <div className="rounded-2xl bg-[#131519] border border-white/[0.08] overflow-hidden">
        <div className="p-5 border-b border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-mono-num uppercase tracking-[0.18em] text-[#C8F542] font-semibold">
              Tailored Rehab Plan
            </p>
            <h2 className="font-display text-xl font-bold text-[#F4F3EF] mt-0.5">{plan.title}</h2>
            <div className="flex items-center gap-3 mt-1.5 text-xs text-[#9A9CA3]">
              <span className="inline-flex items-center gap-1 font-mono-num">
                <Clock className="w-3.5 h-3.5" />~{plan.estimated_min} min
              </span>
              <span className="inline-flex items-center gap-1 font-mono-num">
                <CircleDot className="w-3.5 h-3.5" />
                {plan.exercises.length} movements
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <div className="flex p-0.5 rounded-lg bg-[#0B0C0E] border border-white/[0.08]">
              {([15, 25, 40] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => onChangeDuration(m)}
                  className={`px-2.5 py-1 rounded-md text-xs font-mono-num font-semibold transition ${
                    plan.budget_min === m ? 'bg-white/[0.12] text-[#F4F3EF]' : 'text-[#646770] hover:text-[#9A9CA3]'
                  }`}
                >
                  {m}m
                </button>
              ))}
            </div>
            <button
              onClick={() => onStartPlan(plan.exercises.map(exerciseToQueue), plan.title, 'rehab')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C8F542] hover:bg-[#d2f95f] active:scale-[0.98] text-[#0B0C0E] font-semibold text-sm transition"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Start
            </button>
          </div>
        </div>

        <div className="divide-y divide-white/[0.06]">
          {plan.exercises.map((ex, idx) => (
            <div
              key={ex.id}
              className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-white/[0.02] transition"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="font-mono-num text-xs text-[#646770] w-5 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-medium text-[#F4F3EF] truncate">{ex.title}</p>
                    {ex.swapped_from && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono-num text-[#F4B942] bg-[#F4B942]/10 border border-[#F4B942]/20 px-1.5 py-0.5 rounded">
                        <RefreshCw className="w-2.5 h-2.5" />
                        Swapped for safety
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <AreaBadge area={ex.area} />
                    <span className="text-xs text-[#9A9CA3] font-mono-num">
                      {ex.sets} × {ex.reps}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onStartPlan([exerciseToQueue(ex)], ex.title, 'rehab')}
                className="w-8 h-8 rounded-lg bg-white/[0.04] hover:bg-[#C8F542] text-[#9A9CA3] hover:text-[#0B0C0E] flex items-center justify-center transition shrink-0"
                title="Run this exercise"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
              </button>
            </div>
          ))}
        </div>

        <div className="px-5 py-3 bg-[#0F1115] border-t border-white/[0.06] flex items-center gap-2 text-xs text-[#9A9CA3]">
          <ShieldCheck className="w-4 h-4 text-[#4CE0B3] shrink-0" />
          <span>Rule of thumb: keep rehab discomfort at or below 3/10, and stop on any sharp groin or hamstring pull.</span>
        </div>
      </div>

      {/* Football Pick */}
      {data.recommendedDrill && (
        <div className="rounded-2xl bg-[#131519] border border-white/[0.08] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono-num uppercase tracking-[0.18em] text-[#9A9CA3]">
                Safe Football Add-On
              </span>
              <SafetyPill status={data.recommendedDrill.safety.status} label={data.recommendedDrill.safety.label} />
            </div>
            <h3 className="font-display text-lg font-semibold text-[#F4F3EF]">{data.recommendedDrill.title}</h3>
            <p className="text-xs text-[#9A9CA3] max-w-xl">
              {data.recommendedDrill.category} · {data.recommendedDrill.duration_min} min · {data.recommendedDrill.space}
            </p>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
            <button
              onClick={() =>
                onStartPlan([drillToQueue(data.recommendedDrill!)], data.recommendedDrill!.title, 'football')
              }
              className="px-3.5 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-sm font-medium text-[#F4F3EF] transition"
            >
              Run Drill
            </button>
            <button
              onClick={onGoFootball}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-[#9A9CA3] hover:text-[#F4F3EF] transition"
            >
              All Drills
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
