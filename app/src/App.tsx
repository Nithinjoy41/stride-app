import React, { useCallback, useEffect, useState } from 'react';
import { Home, HeartPulse, Trophy, LineChart, Settings as SettingsIcon, RefreshCw } from 'lucide-react';
import { api, getApiBaseUrl } from './api/client';
import type {
  Checkin,
  Exercise,
  FootballDrill,
  HealthPayload,
  Profile,
  ProgressPayload,
  RunnerQueueItem,
  TodayPayload
} from './types';
import { BrandMark } from './components/ui';
import { CheckinModal } from './components/CheckinModal';
import { Today } from './pages/Today';
import { Rehab } from './pages/Rehab';
import { Football } from './pages/Football';
import { Progress } from './pages/Progress';
import { Settings } from './pages/Settings';
import { SessionRunner } from './pages/SessionRunner';

type Tab = 'today' | 'rehab' | 'football' | 'progress' | 'settings';

export function App() {
  const [tab, setTab] = useState<Tab>('today');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [health, setHealth] = useState<HealthPayload | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [todayData, setTodayData] = useState<TodayPayload | null>(null);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [drills, setDrills] = useState<FootballDrill[]>([]);
  const [progress, setProgress] = useState<ProgressPayload | null>(null);

  const [checkinOpen, setCheckinOpen] = useState(false);
  const [runner, setRunner] = useState<{ title: string; type: 'rehab' | 'football'; items: RunnerQueueItem[] } | null>(
    null
  );

  const loadAll = useCallback(async (durationOverride?: number) => {
    setError(null);
    try {
      const [h, p, td, ex, dr, prog] = await Promise.all([
        api.health(),
        api.getProfile(),
        api.getTodayPlan(durationOverride),
        api.getExercises(),
        api.getDrills(),
        api.getProgress()
      ]);
      setHealth(h);
      setProfile(p);
      setTodayData(td);
      setExercises(ex);
      setDrills(dr.drills);
      setProgress(prog);
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : `Could not connect to STRIDE backend at ${getApiBaseUrl()}. Make sure the local backend is running.`
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleSaveCheckin = async (payload: Omit<Checkin, 'id' | 'created_at'>) => {
    await api.saveCheckin(payload);
    await loadAll();
  };

  const handleCompleteSession = async (summary: {
    type: 'rehab' | 'football';
    title: string;
    duration_min: number;
    completed_items: number;
    total_items: number;
    avg_effort: number;
    pain_response: 'better' | 'same' | 'worse';
    notes: string;
  }) => {
    await api.logSession(summary);
    await loadAll();
  };

  const navItems: Array<{ id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'today', label: 'Today', icon: Home },
    { id: 'rehab', label: 'Rehab', icon: HeartPulse },
    { id: 'football', label: 'Football', icon: Trophy },
    { id: 'progress', label: 'Progress', icon: LineChart }
  ];

  return (
    <div className="min-h-screen bg-[#0B0C0E] text-[#F4F3EF] flex flex-col lg:flex-row">
      {/* Desktop Left Rail */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-white/[0.07] bg-[#0D0E11] px-4 py-6 justify-between">
        <div className="space-y-8">
          <div className="flex items-center gap-2.5 px-2">
            <BrandMark className="w-7 h-7" />
            <div>
              <div className="font-display font-bold text-base tracking-tight leading-none">STRIDE</div>
              <div className="text-[10px] font-mono-num uppercase tracking-[0.14em] text-[#646770] mt-1">
                Rehab · Football
              </div>
            </div>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                    active
                      ? 'bg-[#C8F542]/12 text-[#C8F542] border border-[#C8F542]/20'
                      : 'text-[#9A9CA3] hover:text-[#F4F3EF] hover:bg-white/[0.04] border border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2">
          <button
            onClick={() => setTab('settings')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
              tab === 'settings'
                ? 'bg-white/[0.08] text-[#F4F3EF]'
                : 'text-[#9A9CA3] hover:text-[#F4F3EF] hover:bg-white/[0.04]'
            }`}
          >
            <SettingsIcon className="w-4 h-4" />
            Settings
          </button>

          <div className="px-3 py-2.5 rounded-xl bg-[#131519] border border-white/[0.06] flex items-center gap-2.5">
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${health ? 'bg-[#4CE0B3]' : 'bg-[#F26D6D]'}`}
            />
            <div className="min-w-0">
              <div className="text-[11px] font-medium text-[#D6D6D2] truncate">
                {health ? 'Local API · Online' : 'Local API · Offline'}
              </div>
              <div className="text-[10px] font-mono-num text-[#646770] truncate">{getApiBaseUrl()}</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="lg:hidden sticky top-0 z-30 safe-top bg-[#0B0C0E]/90 backdrop-blur-md border-b border-white/[0.07] px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BrandMark className="w-6 h-6" />
          <span className="font-display font-bold text-sm tracking-tight">STRIDE</span>
        </div>
        <button
          onClick={() => setTab('settings')}
          className={`w-8 h-8 rounded-lg flex items-center justify-center transition ${
            tab === 'settings' ? 'bg-white/[0.12] text-[#C8F542]' : 'text-[#9A9CA3] hover:bg-white/[0.06]'
          }`}
          aria-label="Settings"
        >
          <SettingsIcon className="w-4 h-4" />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 lg:pl-64 pb-24 lg:pb-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 pt-6 lg:pt-9">
          {loading ? (
            <div className="py-24 flex flex-col items-center gap-3 text-sm text-[#9A9CA3]">
              <RefreshCw className="w-5 h-5 animate-spin text-[#C8F542]" />
              Connecting to local STRIDE backend…
            </div>
          ) : error && tab !== 'settings' ? (
            <div className="rounded-2xl bg-[#131519] border border-[#F26D6D]/25 p-6 space-y-4">
              <div>
                <h2 className="font-display text-lg font-bold text-[#F4F3EF]">Backend Unreachable</h2>
                <p className="text-sm text-[#9A9CA3] mt-1">{error}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    setLoading(true);
                    loadAll();
                  }}
                  className="px-4 py-2 rounded-xl bg-[#C8F542] text-[#0B0C0E] font-semibold text-xs"
                >
                  Retry Connection
                </button>
                <button
                  onClick={() => setTab('settings')}
                  className="px-4 py-2 rounded-xl bg-white/[0.08] text-[#F4F3EF] font-semibold text-xs"
                >
                  Configure Backend URL
                </button>
              </div>
            </div>
          ) : (
            <>
              {tab === 'today' && todayData && (
                <Today
                  data={todayData}
                  userName={profile?.name || 'Player'}
                  onOpenCheckin={() => setCheckinOpen(true)}
                  onChangeDuration={(m) => loadAll(m)}
                  onStartPlan={(items, title, type) => setRunner({ items, title, type })}
                  onGoFootball={() => setTab('football')}
                />
              )}
              {tab === 'rehab' && (
                <Rehab
                  exercises={exercises}
                  onStartExercise={(items, title, type) => setRunner({ items, title, type })}
                />
              )}
              {tab === 'football' && todayData && (
                <Football
                  drills={drills}
                  readiness={todayData.plan.readiness}
                  onStartDrill={(items, title, type) => setRunner({ items, title, type })}
                />
              )}
              {tab === 'progress' && progress && <Progress data={progress} />}
              {tab === 'settings' && (
                <Settings profile={profile} health={health} onChanged={() => loadAll()} />
              )}
            </>
          )}
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 safe-bottom bg-[#0D0E11]/95 backdrop-blur-md border-t border-white/[0.08] px-2 pt-2">
        <div className="grid grid-cols-4 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`flex flex-col items-center gap-1 py-1.5 rounded-xl transition ${
                  active ? 'text-[#C8F542]' : 'text-[#646770]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Modals */}
      {checkinOpen && todayData && (
        <CheckinModal
          initial={todayData.checkin}
          today={todayData.today}
          onClose={() => setCheckinOpen(false)}
          onSubmit={handleSaveCheckin}
        />
      )}

      {runner && (
        <SessionRunner
          title={runner.title}
          type={runner.type}
          items={runner.items}
          onClose={() => setRunner(null)}
          onComplete={handleCompleteSession}
        />
      )}
    </div>
  );
}

export default App;
