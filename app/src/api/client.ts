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
import { localStore } from './localStore';

export function getApiBaseUrl(): string {
  return 'local://browser-storage';
}

export function setApiBaseUrl(_url: string): string {
  return 'local://browser-storage';
}

export const api = {
  health: async (_overrideBase?: string): Promise<HealthPayload> => localStore.health(),
  getProfile: async (): Promise<Profile> => localStore.getProfile(),
  updateProfile: async (data: Partial<Profile>): Promise<Profile> => localStore.updateProfile(data),
  getTodayPlan: async (duration?: number): Promise<TodayPayload> => localStore.getTodayPlan(duration),
  saveCheckin: async (payload: Omit<Checkin, 'id' | 'created_at'>): Promise<{ checkin: Checkin; plan: TodayPayload['plan'] }> =>
    localStore.saveCheckin(payload),
  getExercises: async (area?: string): Promise<Exercise[]> => localStore.getExercises(area),
  getDrills: async (
    category?: string
  ): Promise<{ readiness: TodayPayload['plan']['readiness']; hasCheckedInToday: boolean; drills: FootballDrill[] }> =>
    localStore.getDrills(category),
  logSession: async (payload: {
    type: 'rehab' | 'football' | 'mixed';
    title: string;
    duration_min: number;
    completed_items: number;
    total_items: number;
    avg_effort?: number;
    pain_response?: 'better' | 'same' | 'worse';
    notes?: string;
    details?: unknown[];
  }): Promise<SessionRecord> => localStore.logSession(payload),
  getProgress: async (): Promise<ProgressPayload> => localStore.getProgress(),
  exportData: async () => localStore.exportData(),
  resetLogs: async (): Promise<{ ok: boolean }> => localStore.resetLogs()
};
