import React, { useMemo } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Flame, Activity, Clock, TrendingDown } from 'lucide-react';
import type { BodyArea, ProgressPayload } from '../types';
import { AREA_META } from '../components/ui';

interface Props {
  data: ProgressPayload;
}

export function Progress({ data }: Props) {
  const chartData = useMemo(
    () =>
      data.checkins.map((c) => ({
        date: c.date.slice(5),
        APT: c.apt_pain,
        Hip: c.hip_pain,
        Groin: c.groin_pain,
        Hamstring: c.hamstring_pain
      })),
    [data.checkins]
  );

  const areas: BodyArea[] = ['apt', 'hip', 'groin', 'hamstring'];

  return (
    <div className="space-y-6 pb-8">
      <div>
        <p className="text-[11px] font-mono-num uppercase tracking-[0.18em] text-[#9A9CA3]">Local Telemetry</p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#F4F3EF] mt-1">Progress</h1>
      </div>

      {/* Stat Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-2xl bg-[#131519] border border-white/[0.08] p-4">
          <div className="flex items-center justify-between text-[#9A9CA3] text-xs">
            <span>Streak</span>
            <Flame className="w-4 h-4 text-[#C8F542]" />
          </div>
          <div className="font-mono-num text-2xl font-bold text-[#F4F3EF] mt-2">
            {data.streak}
            <span className="text-xs font-normal text-[#646770] ml-1">days</span>
          </div>
        </div>
        <div className="rounded-2xl bg-[#131519] border border-white/[0.08] p-4">
          <div className="flex items-center justify-between text-[#9A9CA3] text-xs">
            <span>Sessions</span>
            <Activity className="w-4 h-4 text-[#4CE0B3]" />
          </div>
          <div className="font-mono-num text-2xl font-bold text-[#F4F3EF] mt-2">{data.totalSessions}</div>
        </div>
        <div className="rounded-2xl bg-[#131519] border border-white/[0.08] p-4">
          <div className="flex items-center justify-between text-[#9A9CA3] text-xs">
            <span>Minutes</span>
            <Clock className="w-4 h-4 text-[#F4B942]" />
          </div>
          <div className="font-mono-num text-2xl font-bold text-[#F4F3EF] mt-2">{data.totalMinutes}</div>
        </div>
        <div className="rounded-2xl bg-[#131519] border border-white/[0.08] p-4">
          <div className="flex items-center justify-between text-[#9A9CA3] text-xs">
            <span>Split</span>
            <TrendingDown className="w-4 h-4 text-[#94A3B8]" />
          </div>
          <div className="font-mono-num text-sm font-bold text-[#F4F3EF] mt-3">
            {data.rehabSessions}R <span className="text-[#646770]">/</span> {data.footballSessions}F
          </div>
        </div>
      </div>

      {/* 7-Day Activity Strip */}
      <div className="rounded-2xl bg-[#131519] border border-white/[0.08] p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-base font-semibold text-[#F4F3EF]">Last 7 Days</h2>
          <span className="text-xs text-[#646770] font-mono-num">Consistency</span>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {data.weekDays.map((day) => (
            <div key={day.date} className="flex flex-col items-center gap-2">
              <div
                className={`w-full h-11 rounded-xl border flex flex-col items-center justify-center transition ${
                  day.active
                    ? 'bg-[#C8F542]/15 border-[#C8F542]/40 text-[#C8F542]'
                    : 'bg-[#0B0C0E] border-white/[0.06] text-[#646770]'
                }`}
              >
                <span className="font-mono-num text-xs font-bold">{day.minutes > 0 ? `${day.minutes}m` : day.active ? '✓' : '·'}</span>
              </div>
              <span className="text-[10px] font-mono-num uppercase text-[#9A9CA3]">{day.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Pain Trend Chart */}
      <div className="rounded-2xl bg-[#131519] border border-white/[0.08] p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-semibold text-[#F4F3EF]">Pain Trend (0–10)</h2>
            <p className="text-xs text-[#9A9CA3]">Lower is better across check-ins.</p>
          </div>
          <div className="flex flex-wrap gap-3 text-[11px] font-mono-num">
            {areas.map((a) => {
              const d = data.deltas[a];
              return (
                <span key={a} className="inline-flex items-center gap-1.5 text-[#D6D6D2]">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: AREA_META[a].color }} />
                  {AREA_META[a].short}
                  <span className={d < 0 ? 'text-[#4CE0B3]' : d > 0 ? 'text-[#F26D6D]' : 'text-[#646770]'}>
                    {d > 0 ? `+${d}` : d}
                  </span>
                </span>
              );
            })}
          </div>
        </div>

        <div className="h-64 w-full">
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="date" stroke="#646770" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis domain={[0, 10]} stroke="#646770" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0E1013',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: 12,
                    fontSize: 12,
                    color: '#F4F3EF'
                  }}
                />
                <Line type="monotone" dataKey="APT" stroke="#C8F542" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Hip" stroke="#4CE0B3" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Groin" stroke="#F4B942" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Hamstring" stroke="#94A3B8" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-sm text-[#646770]">
              Log your first check-in to start tracking trends.
            </div>
          )}
        </div>
      </div>

      {/* Recent Sessions */}
      <div className="rounded-2xl bg-[#131519] border border-white/[0.08] overflow-hidden">
        <div className="px-5 py-4 border-b border-white/[0.07]">
          <h2 className="font-display text-base font-semibold text-[#F4F3EF]">Recent Sessions</h2>
        </div>
        {data.sessions.length === 0 ? (
          <div className="px-5 py-8 text-center text-sm text-[#646770]">No sessions logged yet.</div>
        ) : (
          <div className="divide-y divide-white/[0.06]">
            {data.sessions.map((s) => (
              <div key={s.id} className="px-5 py-3.5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-mono-num uppercase tracking-wider px-1.5 py-0.5 rounded border ${
                        s.type === 'football'
                          ? 'text-[#4CE0B3] border-[#4CE0B3]/25 bg-[#4CE0B3]/10'
                          : 'text-[#C8F542] border-[#C8F542]/25 bg-[#C8F542]/10'
                      }`}
                    >
                      {s.type}
                    </span>
                    <p className="text-sm font-medium text-[#F4F3EF] truncate">{s.title}</p>
                  </div>
                  {s.notes && <p className="text-xs text-[#9A9CA3] mt-1 truncate">{s.notes}</p>}
                </div>
                <div className="text-right shrink-0">
                  <div className="font-mono-num text-xs font-semibold text-[#D6D6D2]">{s.duration_min} min</div>
                  <div className="font-mono-num text-[10px] text-[#646770] mt-0.5">{s.date}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
