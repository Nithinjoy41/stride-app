import type {
  BodyArea,
  Checkin,
  Exercise,
  FootballDrill,
  HealthPayload,
  Profile,
  ProgressPayload,
  Readiness,
  SessionRecord,
  TailoredPlan,
  TodayPayload
} from '../types';
import { EXERCISES, FOOTBALL_DRILLS } from './localData';

const STORE_KEY = 'stride_standalone_db_v1';

type RawExercise = Omit<Exercise, 'swapped_from'> & {
  avoid_if_area?: string[];
  avoid_threshold?: number;
  alternative_id?: string | null;
};

type RawDrill = Omit<FootballDrill, 'safety'>;

interface LocalDB {
  profile: Profile;
  checkins: Checkin[];
  sessions: SessionRecord[];
  nextCheckinId: number;
  nextSessionId: number;
}

function todayIso(): string {
  const dt = new Date();
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

function dateOffsetIso(offsetDays: number): { iso: string; createdAt: string } {
  const dt = new Date();
  dt.setDate(dt.getDate() + offsetDays);
  const iso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  return { iso, createdAt: dt.toISOString() };
}

function createInitialDb(): LocalDB {
  const history = [
    { offset: -6, apt: 6, hip: 6, groin: 5, ham: 5, energy: 6, budget: 25 as const, notes: 'Stiff after sitting most of the day.' },
    { offset: -5, apt: 5, hip: 5, groin: 5, ham: 4, energy: 7, budget: 25 as const, notes: '90/90 breathing helped back ease off.' },
    { offset: -4, apt: 5, hip: 4, groin: 4, ham: 4, energy: 7, budget: 25 as const, notes: 'Light ball mastery only, groin felt stable.' },
    { offset: -3, apt: 4, hip: 4, groin: 3, ham: 4, energy: 8, budget: 25 as const, notes: 'Glute bridges clicking nicely.' },
    { offset: -2, apt: 4, hip: 3, groin: 4, ham: 3, energy: 7, budget: 15 as const, notes: 'Short morning reset.' },
    { offset: -1, apt: 3, hip: 3, groin: 3, ham: 3, energy: 8, budget: 25 as const, notes: 'Best morning so far—ready for controlled touch work.' }
  ];

  const checkins: Checkin[] = history.map((h, i) => {
    const { iso, createdAt } = dateOffsetIso(h.offset);
    return {
      id: i + 1,
      date: iso,
      apt_pain: h.apt,
      hip_pain: h.hip,
      groin_pain: h.groin,
      hamstring_pain: h.ham,
      energy: h.energy,
      time_budget: h.budget,
      notes: h.notes,
      created_at: createdAt
    };
  });

  const sampleSessions = [
    { offset: -5, type: 'rehab' as const, title: 'Pelvic Reset & Tendon Calm', dur: 22, comp: 5, tot: 5, rpe: 5, resp: 'better' as const, note: 'Lower back felt much looser afterward.' },
    { offset: -4, type: 'football' as const, title: 'Sole Roll & Wall Touch', dur: 18, comp: 2, tot: 2, rpe: 5, resp: 'same' as const, note: 'Clean weak-foot contacts.' },
    { offset: -3, type: 'rehab' as const, title: 'APT & Hip Stability Flow', dur: 26, comp: 6, tot: 6, rpe: 6, resp: 'better' as const, note: 'Solid glute engagement.' },
    { offset: -1, type: 'football' as const, title: 'Controlled First Touch Session', dur: 20, comp: 2, tot: 2, rpe: 6, resp: 'better' as const, note: 'Zero groin pull.' }
  ];

  const sessions: SessionRecord[] = sampleSessions.map((s, i) => {
    const { iso, createdAt } = dateOffsetIso(s.offset);
    return {
      id: i + 1,
      date: iso,
      type: s.type,
      title: s.title,
      duration_min: s.dur,
      completed_items: s.comp,
      total_items: s.tot,
      avg_effort: s.rpe,
      pain_response: s.resp,
      notes: s.note,
      created_at: createdAt
    };
  });

  return {
    profile: {
      id: 1,
      name: 'Nithi',
      goal: 'Fix anterior pelvic tilt, calm hip/groin/hamstring pain, and sharpen football touch.',
      primary_focus: ['apt', 'hip', 'groin', 'hamstring'],
      preferred_duration: 25,
      updated_at: new Date().toISOString()
    },
    checkins,
    sessions,
    nextCheckinId: checkins.length + 1,
    nextSessionId: sessions.length + 1
  };
}

function loadDb(): LocalDB {
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw) as LocalDB;
  } catch {
    // Fall through to fresh DB
  }
  const initial = createInitialDb();
  saveDb(initial);
  return initial;
}

function saveDb(db: LocalDB): void {
  window.localStorage.setItem(STORE_KEY, JSON.stringify(db));
}

function getLatestCheckin(db: LocalDB): Checkin | null {
  const today = db.checkins.find((c) => c.date === todayIso());
  if (today) return today;
  if (db.checkins.length === 0) return null;
  return [...db.checkins].sort((a, b) => b.date.localeCompare(a.date))[0];
}

function getPainMap(checkin: Checkin | null): Record<BodyArea, number> {
  if (!checkin) return { apt: 4, hip: 4, groin: 4, hamstring: 4 };
  return {
    apt: checkin.apt_pain,
    hip: checkin.hip_pain,
    groin: checkin.groin_pain,
    hamstring: checkin.hamstring_pain
  };
}

function computeReadiness(checkin: Checkin | null): Readiness {
  const p = getPainMap(checkin);
  const maxPain = Math.max(p.apt, p.hip, p.groin, p.hamstring);
  const avgPain = (p.apt + p.hip + p.groin + p.hamstring) / 4;
  const energy = checkin?.energy ?? 7;

  const rawScore = Math.round(
    Math.max(15, Math.min(100, 100 - avgPain * 9 - Math.max(0, maxPain - 5) * 4 + (energy - 5) * 2))
  );

  let status: Readiness['status'] = 'green';
  let label = 'Ready to build';
  let headline = 'Pain is low. Controlled rehab plus technical football work are cleared today.';

  if (maxPain >= 7) {
    status = 'red';
    label = 'Calm & protect';
    headline = 'One or more areas are elevated. Today prioritizes gentle resets and pain-calming isometrics.';
  } else if (maxPain >= 5 || avgPain >= 4.2) {
    status = 'amber';
    label = 'Modified load';
    headline = 'Mild-to-moderate irritability detected. High-lever drills are swapped for safer alternatives.';
  }

  return { score: rawScore, status, label, headline, maxPain, avgPain: Number(avgPain.toFixed(1)), painMap: p };
}

function evaluateDrillSafety(drill: RawDrill, checkin: Checkin | null, drillsById: Map<string, RawDrill>): FootballDrill {
  const p = getPainMap(checkin);
  const risk = drill.risk_profile;

  let status: 'cleared' | 'modify' | 'rest' = 'cleared';
  const reasons: string[] = [];

  for (const area of ['apt', 'hip', 'groin', 'hamstring'] as BodyArea[]) {
    const r = risk[area] ?? 0;
    const pain = p[area] ?? 0;
    const prettyArea = area === 'apt' ? 'lower back/APT' : area;

    if (r >= 2 && pain >= 5) {
      status = 'rest';
      reasons.push(`High ${prettyArea} demand while ${prettyArea} is ${pain}/10.`);
    } else if (r >= 2 && pain >= 3) {
      if (status !== 'rest') status = 'modify';
      reasons.push(`Cap effort at 65–75% to protect ${prettyArea} (${pain}/10).`);
    } else if (r >= 1 && pain >= 6) {
      if (status !== 'rest') status = 'modify';
      reasons.push(`Keep range shorter & tempo calmer for ${prettyArea} (${pain}/10).`);
    }
  }

  const swapDrill = status !== 'cleared' && drill.safe_swap_id ? drillsById.get(drill.safe_swap_id) : null;

  return {
    ...drill,
    safety: {
      status,
      label: status === 'cleared' ? 'Cleared' : status === 'modify' ? 'Modify' : 'Rest today',
      reasons,
      recommended_swap: swapDrill ? { id: swapDrill.id, title: swapDrill.title, category: swapDrill.category } : null
    }
  };
}

function buildTailoredPlan(exercises: RawExercise[], checkin: Checkin | null, timeBudgetOverride?: number): TailoredPlan {
  const byId = new Map(exercises.map((e) => [e.id, e]));
  const p = getPainMap(checkin);
  const budget = timeBudgetOverride || checkin?.time_budget || 25;
  const readiness = computeReadiness(checkin);

  const resolveExercise = (id: string): Exercise | null => {
    let ex = byId.get(id);
    if (!ex) return null;
    let swappedFrom: Exercise['swapped_from'] = null;
    const avoidAreas = ex.avoid_if_area || [];
    for (const area of avoidAreas) {
      const key = area as BodyArea;
      if ((p[key] ?? 0) >= (ex.avoid_threshold ?? 5) && ex.alternative_id && byId.has(ex.alternative_id)) {
        swappedFrom = {
          id: ex.id,
          title: ex.title,
          reason: `${area === 'apt' ? 'APT/back' : area} pain at ${p[key]}/10`
        };
        ex = byId.get(ex.alternative_id);
        break;
      }
    }
    if (!ex) return null;
    return { ...ex, swapped_from: swappedFrom };
  };

  const pickedIds = ['90-90-breathing'];
  if (p.apt >= 5 || p.hip >= 5) pickedIds.push('half-kneeling-hip-flexor');
  pickedIds.push('dead-bug-ppt', 'posterior-tilt-bridge');

  if (p.groin >= 5) pickedIds.push('ball-squeeze-isometric');
  else if (p.groin >= 3) pickedIds.push('long-lever-squeeze');
  else pickedIds.push('short-lever-copenhagen');

  if (p.hamstring >= 5) pickedIds.push('supine-heel-dig-iso', 'gentle-nerve-glide');
  else if (p.hamstring >= 3) pickedIds.push('long-lever-bridge');
  else pickedIds.push('b-stance-rdl-bw');

  if (budget >= 25) pickedIds.push('90-90-hip-switches', 'side-lying-hip-abd');
  if (budget >= 40) pickedIds.push('gentle-nerve-glide', 'ball-squeeze-isometric');

  const seen = new Set<string>();
  const plan: Exercise[] = [];
  for (const id of pickedIds) {
    const resolved = resolveExercise(id);
    if (!resolved || seen.has(resolved.id)) continue;
    seen.add(resolved.id);
    plan.push(resolved);
  }

  const maxItems = budget <= 15 ? 4 : budget <= 25 ? 6 : 8;
  const finalPlan = plan.slice(0, maxItems);

  const estimatedMin = Math.max(
    10,
    Math.round(
      finalPlan.reduce((sum, ex) => sum + ex.sets * ((ex.duration_sec || 35) + (ex.rest_sec || 40)), 0) / 60
    )
  );

  const sortedAreas = (Object.entries(p) as Array<[BodyArea, number]>).sort((a, b) => b[1] - a[1]);
  const topArea = sortedAreas[0][0];
  const areaLabels: Record<BodyArea, string> = {
    apt: 'Pelvic Tilt & Core Reset',
    hip: 'Hip Unlock & Stability',
    groin: 'Groin Tendon Calm & Load',
    hamstring: 'Hamstring Care & Posterior Chain'
  };

  return {
    title: readiness.status === 'red' ? `Gentle ${areaLabels[topArea]}` : areaLabels[topArea],
    subtitle: readiness.headline,
    budget_min: budget,
    estimated_min: estimatedMin,
    readiness,
    exercises: finalPlan
  };
}

export const localStore = {
  health(): HealthPayload {
    return {
      ok: true,
      service: 'stride-local-storage',
      version: '1.0.0',
      today: todayIso(),
      dbPath: 'Browser localStorage (offline-ready)',
      lanUrls: []
    };
  },

  getProfile(): Profile {
    return loadDb().profile;
  },

  updateProfile(data: Partial<Profile>): Profile {
    const db = loadDb();
    db.profile = {
      ...db.profile,
      ...data,
      updated_at: new Date().toISOString()
    };
    saveDb(db);
    return db.profile;
  },

  getTodayPlan(duration?: number): TodayPayload {
    const db = loadDb();
    const today = todayIso();
    const hasCheckedInToday = db.checkins.some((c) => c.date === today);
    const checkin = getLatestCheckin(db);
    const plan = buildTailoredPlan(EXERCISES as RawExercise[], checkin, duration);
    const drillsRaw = FOOTBALL_DRILLS as RawDrill[];
    const byId = new Map(drillsRaw.map((d) => [d.id, d]));
    const evaluatedDrills = drillsRaw.map((d) => evaluateDrillSafety(d, checkin, byId));
    const cleared = evaluatedDrills.filter((d) => d.safety.status === 'cleared');

    return {
      today,
      hasCheckedInToday,
      checkin,
      plan,
      recommendedDrill: cleared[0] || evaluatedDrills[0] || null
    };
  },

  saveCheckin(payload: Omit<Checkin, 'id' | 'created_at'>): { checkin: Checkin; plan: TailoredPlan } {
    const db = loadDb();
    const clamp = (v: number, min = 0, max = 10) => Math.max(min, Math.min(max, Math.round(Number(v ?? 0))));
    const date = payload.date || todayIso();
    const timeBudget = [15, 25, 40].includes(Number(payload.time_budget))
      ? (Number(payload.time_budget) as 15 | 25 | 40)
      : 25;

    const existingIdx = db.checkins.findIndex((c) => c.date === date);
    const record: Checkin = {
      id: existingIdx >= 0 ? db.checkins[existingIdx].id : db.nextCheckinId++,
      date,
      apt_pain: clamp(payload.apt_pain),
      hip_pain: clamp(payload.hip_pain),
      groin_pain: clamp(payload.groin_pain),
      hamstring_pain: clamp(payload.hamstring_pain),
      energy: clamp(payload.energy ?? 7, 1, 10),
      time_budget: timeBudget,
      notes: String(payload.notes || '').slice(0, 500),
      created_at: new Date().toISOString()
    };

    if (existingIdx >= 0) db.checkins[existingIdx] = record;
    else db.checkins.push(record);
    saveDb(db);

    return {
      checkin: record,
      plan: buildTailoredPlan(EXERCISES as RawExercise[], record)
    };
  },

  getExercises(area?: string): Exercise[] {
    const all = EXERCISES as RawExercise[];
    return area && area !== 'all' ? all.filter((e) => e.area === area) : all;
  },

  getDrills(category?: string): { readiness: Readiness; hasCheckedInToday: boolean; drills: FootballDrill[] } {
    const db = loadDb();
    const checkin = getLatestCheckin(db);
    const drillsRaw = FOOTBALL_DRILLS as RawDrill[];
    const byId = new Map(drillsRaw.map((d) => [d.id, d]));
    let evaluated = drillsRaw.map((d) => evaluateDrillSafety(d, checkin, byId));
    if (category && category !== 'All') {
      evaluated = evaluated.filter((d) => d.category === category);
    }
    return {
      readiness: computeReadiness(checkin),
      hasCheckedInToday: db.checkins.some((c) => c.date === todayIso()),
      drills: evaluated
    };
  },

  logSession(payload: {
    type: 'rehab' | 'football' | 'mixed';
    title: string;
    duration_min: number;
    completed_items: number;
    total_items: number;
    avg_effort?: number;
    pain_response?: 'better' | 'same' | 'worse';
    notes?: string;
    details?: unknown[];
  }): SessionRecord {
    const db = loadDb();
    const record: SessionRecord = {
      id: db.nextSessionId++,
      date: todayIso(),
      type: payload.type,
      title: String(payload.title || 'Training Session').slice(0, 120),
      duration_min: Math.max(1, Math.round(Number(payload.duration_min || 15))),
      completed_items: Math.max(0, Math.round(Number(payload.completed_items || 0))),
      total_items: Math.max(payload.completed_items, Math.round(Number(payload.total_items || payload.completed_items || 1))),
      avg_effort: payload.avg_effort ? Math.max(1, Math.min(10, Math.round(Number(payload.avg_effort)))) : null,
      pain_response: payload.pain_response ?? 'same',
      notes: String(payload.notes || '').slice(0, 500),
      created_at: new Date().toISOString()
    };
    db.sessions.push(record);
    saveDb(db);
    return record;
  },

  getProgress(): ProgressPayload {
    const db = loadDb();
    const checkins = [...db.checkins].sort((a, b) => a.date.localeCompare(b.date)).slice(-60);
    const sessions = [...db.sessions]
      .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id)
      .slice(0, 60);

    const activeDates = new Set([
      ...checkins.map((c) => c.date),
      ...sessions.map((s) => s.date)
    ]);

    let streak = 0;
    const cursor = new Date();
    const todayStr = todayIso();
    if (!activeDates.has(todayStr)) cursor.setDate(cursor.getDate() - 1);
    while (true) {
      const iso = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}-${String(cursor.getDate()).padStart(2, '0')}`;
      if (!activeDates.has(iso)) break;
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }

    const weekDays = [];
    for (let i = 6; i >= 0; i--) {
      const dt = new Date();
      dt.setDate(dt.getDate() - i);
      const iso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
      const daySessions = sessions.filter((s) => s.date === iso);
      weekDays.push({
        date: iso,
        label: dt.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 2),
        active: activeDates.has(iso),
        rehabCount: daySessions.filter((s) => s.type === 'rehab').length,
        footballCount: daySessions.filter((s) => s.type === 'football').length,
        minutes: daySessions.reduce((sum, s) => sum + s.duration_min, 0)
      });
    }

    const first = checkins[0];
    const latest = checkins[checkins.length - 1];
    const deltas =
      first && latest
        ? {
            apt: latest.apt_pain - first.apt_pain,
            hip: latest.hip_pain - first.hip_pain,
            groin: latest.groin_pain - first.groin_pain,
            hamstring: latest.hamstring_pain - first.hamstring_pain
          }
        : { apt: 0, hip: 0, groin: 0, hamstring: 0 };

    return {
      streak,
      totalSessions: sessions.length,
      totalMinutes: sessions.reduce((sum, s) => sum + s.duration_min, 0),
      rehabSessions: sessions.filter((s) => s.type === 'rehab').length,
      footballSessions: sessions.filter((s) => s.type === 'football').length,
      weekDays,
      deltas,
      checkins,
      sessions: sessions.slice(0, 20)
    };
  },

  exportData() {
    const db = loadDb();
    return {
      exportedAt: new Date().toISOString(),
      profile: db.profile,
      checkins: db.checkins,
      sessions: db.sessions
    };
  },

  resetLogs(): { ok: boolean } {
    const db = loadDb();
    db.checkins = [];
    db.sessions = [];
    saveDb(db);
    return { ok: true };
  }
};
