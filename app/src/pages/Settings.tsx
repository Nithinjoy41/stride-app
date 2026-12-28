import React, { useState } from 'react';
import { Database, Check, Download, Trash2 } from 'lucide-react';
import { api } from '../api/client';
import type { HealthPayload, Profile } from '../types';

interface Props {
  profile: Profile | null;
  health: HealthPayload | null;
  onChanged: () => Promise<void>;
}

export function Settings({ profile, onChanged }: Props) {
  const [name, setName] = useState(profile?.name ?? 'Nithi');
  const [savingName, setSavingName] = useState(false);

  const saveProfile = async () => {
    setSavingName(true);
    try {
      await api.updateProfile({ name });
      await onChanged();
    } finally {
      setSavingName(false);
    }
  };

  const exportJson = async () => {
    const data = await api.exportData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `stride-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const resetLogs = async () => {
    if (!window.confirm('Clear all check-ins and session logs from this browser?')) return;
    await api.resetLogs();
    await onChanged();
  };

  return (
    <div className="space-y-6 pb-8 max-w-2xl">
      <div>
        <p className="text-[11px] font-mono-num uppercase tracking-[0.18em] text-[#9A9CA3]">Configuration</p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#F4F3EF] mt-1">Settings</h1>
      </div>

      {/* Standalone Storage Info */}
      <div className="rounded-2xl bg-[#131519] border border-white/[0.08] p-5 space-y-2">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#4CE0B3]/12 border border-[#4CE0B3]/25 flex items-center justify-center shrink-0">
            <Database className="w-4 h-4 text-[#4CE0B3]" />
          </div>
          <div>
            <h2 className="font-display text-base font-semibold text-[#F4F3EF]">Standalone Offline Mode</h2>
            <p className="text-xs text-[#9A9CA3] mt-0.5 leading-relaxed">
              No backend required. All check-ins, workouts, and progress history are stored privately right in this
              device&rsquo;s browser storage.
            </p>
          </div>
        </div>
      </div>

      {/* Profile */}
      <div className="rounded-2xl bg-[#131519] border border-white/[0.08] p-5 space-y-3">
        <h2 className="font-display text-base font-semibold text-[#F4F3EF]">Profile</h2>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 px-3 py-2.5 rounded-xl bg-[#0B0C0E] border border-white/[0.08] text-sm text-[#F4F3EF] focus:outline-none focus:border-[#C8F542]/60"
          />
          <button
            onClick={saveProfile}
            disabled={savingName}
            className="px-4 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-sm font-medium text-[#F4F3EF] flex items-center justify-center gap-1.5 transition"
          >
            <Check className="w-4 h-4" />
            Save
          </button>
        </div>
      </div>

      {/* Data Management */}
      <div className="rounded-2xl bg-[#131519] border border-white/[0.08] p-5 space-y-3">
        <h2 className="font-display text-base font-semibold text-[#F4F3EF]">Local Data</h2>
        <p className="text-xs text-[#9A9CA3]">
          Export a JSON backup anytime or clear your logged check-ins and sessions.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            onClick={exportJson}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.07] hover:bg-white/[0.12] text-xs font-semibold text-[#F4F3EF] transition"
          >
            <Download className="w-3.5 h-3.5" />
            Export JSON Backup
          </button>
          <button
            onClick={resetLogs}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F26D6D]/10 hover:bg-[#F26D6D]/20 border border-[#F26D6D]/25 text-xs font-semibold text-[#F26D6D] transition"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Reset Logs
          </button>
        </div>
      </div>
    </div>
  );
}
