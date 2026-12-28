export type BodyArea = 'apt' | 'hip' | 'groin' | 'hamstring';

export interface Checkin {
  id?: number;
  date: string;
  apt_pain: number;
  hip_pain: number;
  groin_pain: number;
  hamstring_pain: number;
  energy: number;
  time_budget: 15 | 25 | 40;
  notes: string;
  created_at?: string;
}

export interface Readiness {
  score: number;
  status: 'green' | 'amber' | 'red';
  label: string;
  headline: string;
  maxPain: number;
  avgPain: number;
  painMap: Record<BodyArea, number>;
}

export interface SwappedFrom {
  id: string;
  title: string;
  reason: string;
}

export interface Exercise {
  id: string;
  title: string;
  area: BodyArea | 'core';
  phase: 'reset' | 'isometric' | 'strength' | 'mobility';
  difficulty: 'gentle' | 'moderate' | 'progressive';
  sets: number;
  reps: string;
  duration_sec: number | null;
  rest_sec: number;
  tempo: string | null;
  equipment: string;
  summary: string;
  cues: string[];
  safety_note: string;
  pain_ceiling: number;
  tags: string[];
  swapped_from?: SwappedFrom | null;
}

export interface TailoredPlan {
  title: string;
  subtitle: string;
  budget_min: number;
  estimated_min: number;
  readiness: Readiness;
  exercises: Exercise[];
}

export interface DrillSafety {
  status: 'cleared' | 'modify' | 'rest';
  label: string;
  reasons: string[];
  recommended_swap: { id: string; title: string; category: string } | null;
}

export interface FootballDrill {
  id: string;
  title: string;
  category: 'Ball Mastery' | 'First Touch' | 'Passing' | 'Agility' | 'Finishing';
  duration_min: number;
  intensity: 'low' | 'medium' | 'high';
  space: string;
  equipment: string;
  summary: string;
  steps: string[];
  coaching_cues: string[];
  risk_profile: Record<BodyArea, number>;
  sets: number;
  work_sec: number;
  rest_sec: number;
  safe_swap_id: string | null;
  safety: DrillSafety;
}

export interface TodayPayload {
  today: string;
  hasCheckedInToday: boolean;
  checkin: Checkin | null;
  plan: TailoredPlan;
  recommendedDrill: FootballDrill | null;
}

export interface SessionRecord {
  id: number;
  date: string;
  type: 'rehab' | 'football' | 'mixed';
  title: string;
  duration_min: number;
  completed_items: number;
  total_items: number;
  avg_effort: number | null;
  pain_response: 'better' | 'same' | 'worse' | null;
  notes: string;
  created_at: string;
}

export interface ProgressPayload {
  streak: number;
  totalSessions: number;
  totalMinutes: number;
  rehabSessions: number;
  footballSessions: number;
  weekDays: Array<{
    date: string;
    label: string;
    active: boolean;
    rehabCount: number;
    footballCount: number;
    minutes: number;
  }>;
  deltas: Record<BodyArea, number>;
  checkins: Checkin[];
  sessions: SessionRecord[];
}

export interface Profile {
  id: number;
  name: string;
  goal: string;
  primary_focus: BodyArea[];
  preferred_duration: number;
  updated_at: string;
}

export interface RunnerQueueItem {
  id: string;
  title: string;
  kind: 'rehab' | 'football';
  subtitle: string;
  sets: number;
  repsLabel: string;
  durationSec: number | null;
  restSec: number;
  cues: string[];
  safetyNote: string;
}

export interface HealthPayload {
  ok: boolean;
  service: string;
  version: string;
  today: string;
  dbPath: string;
  lanUrls: string[];
}
