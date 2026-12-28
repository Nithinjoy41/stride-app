import type {
  Checkin,
  Exercise,
  FootballDrill,
  HealthPayload,
  Profile,
  ProgressPayload,
  SessionRecord,
  TodayPayload
} from '../types';

const STORAGE_KEY = 'stride_api_base_url';

export function getDefaultApiUrl(): string {
  // If running in a browser served from localhost or a LAN IP, reuse that hostname on port 4000
  if (typeof window !== 'undefined' && window.location.hostname) {
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1' || /^\d+\.\d+\.\d+\.\d+$/.test(host)) {
      return `http://${host}:4000`;
    }
  }
  return 'http://localhost:4000';
}

export function getApiBaseUrl(): string {
  if (typeof window !== 'undefined') {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && saved.trim()) return saved.replace(/\/+$/, '');
  }
  return getDefaultApiUrl();
}

export function setApiBaseUrl(url: string): string {
  const cleaned = url.trim().replace(/\/+$/, '');
  if (typeof window !== 'undefined') {
    if (!cleaned) {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, cleaned);
    }
  }
  return getApiBaseUrl();
}

async function request<T>(path: string, init?: RequestInit, overrideBase?: string): Promise<T> {
  const base = (overrideBase ?? getApiBaseUrl()).replace(/\/+$/, '');
  const res = await fetch(`${base}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {})
    }
  });
  if (!res.ok) {
    const msg = await res.text().catch(() => '');
    throw new Error(msg || `API error ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  health: (overrideBase?: string) => request<HealthPayload>('/api/health', undefined, overrideBase),
  getProfile: () => request<Profile>('/api/profile'),
  updateProfile: (data: Partial<Profile>) =>
    request<Profile>('/api/profile', { method: 'PUT', body: JSON.stringify(data) }),
  getTodayPlan: (duration?: number) =>
    request<TodayPayload>(duration ? `/api/plan/today?duration=${duration}` : '/api/plan/today'),
  saveCheckin: (payload: Omit<Checkin, 'id' | 'created_at'>) =>
    request<{ checkin: Checkin; plan: TodayPayload['plan'] }>('/api/checkins', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  getExercises: (area?: string) =>
    request<Exercise[]>(area && area !== 'all' ? `/api/exercises?area=${encodeURIComponent(area)}` : '/api/exercises'),
  getDrills: (category?: string) =>
    request<{ readiness: TodayPayload['plan']['readiness']; hasCheckedInToday: boolean; drills: FootballDrill[] }>(
      category && category !== 'All' ? `/api/drills?category=${encodeURIComponent(category)}` : '/api/drills'
    ),
  logSession: (payload: {
    type: 'rehab' | 'football' | 'mixed';
    title: string;
    duration_min: number;
    completed_items: number;
    total_items: number;
    avg_effort?: number;
    pain_response?: 'better' | 'same' | 'worse';
    notes?: string;
    details?: unknown[];
  }) => request<SessionRecord>('/api/sessions', { method: 'POST', body: JSON.stringify(payload) }),
  getProgress: () => request<ProgressPayload>('/api/progress'),
  exportData: () => request<unknown>('/api/export'),
  resetLogs: () => request<{ ok: boolean }>('/api/reset-logs', { method: 'POST' })
};
