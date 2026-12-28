import React, { useState } from 'react';
import { Server, Check, Download, Trash2, Wifi } from 'lucide-react';
import { api, getApiBaseUrl, setApiBaseUrl } from '../api/client';
import type { HealthPayload, Profile } from '../types';

interface Props {
  profile: Profile | null;
  health: HealthPayload | null;
  onChanged: () => Promise<void>;
}

export function Settings({ profile, health, onChanged }: Props) {
  const [urlInput, setUrlInput] = useState(getApiBaseUrl());
  const [testState, setTestState] = useState<'idle' | 'testing' | 'ok' | 'err'>('idle');
  const [testMsg, setTestMsg] = useState('');
  const [name, setName] = useState(profile?.name ?? 'Nithi');
  const [savingName, setSavingName] = useState(false);

  const testAndSaveUrl = async () => {
    setTestState('testing');
    setTestMsg('');
    try {
      const start = performance.now();
      const res = await api.health(urlInput);
      const ms = Math.round(performance.now() - start);
      setApiBaseUrl(urlInput);
      setTestState('ok');
      setTestMsg(`Connected to ${res.service} v${res.version} in ${ms}ms`);
      await onChanged();
    } catch (e) {
      setTestState('err');
      setTestMsg(e instanceof Error ? e.message : 'Unable to reach backend URL');
    }
  };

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
    if (!window.confirm('Clear all check-ins and session logs from the local database?')) return;
    await api.resetLogs();
    await onChanged();
  };

  return (
    <div className="space-y-6 pb-8 max-w-2xl">
      <div>
        <p className="text-[11px] font-mono-num uppercase tracking-[0.18em] text-[#9A9CA3]">Configuration</p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#F4F3EF] mt-1">Settings</h1>
      </div>

      {/* Shared Backend Connection */}
      <div className="rounded-2xl bg-[#131519] border border-white/[0.08] p-5 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#C8F542]/12 border border-[#C8F542]/25 flex items-center justify-center shrink-0">
            <Server className="w-4 h-4 text-[#C8F542]" />
          </div>
          <div>
            <h2 className="font-display text-base font-semibold text-[#F4F3EF]">Shared Local Backend</h2>
            <p className="text-xs text-[#9A9CA3] mt-0.5 leading-relaxed">
              Both the local web app and Android APK sync to this exact same SQLite API server.
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-xs text-[#9A9CA3]">Backend API URL</label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="http://localhost:4000"
              className="flex-1 px-3 py-2.5 rounded-xl bg-[#0B0C0E] border border-white/[0.08] font-mono-num text-sm text-[#F4F3EF] focus:outline-none focus:border-[#C8F542]/60"
            />
            <button
              onClick={testAndSaveUrl}
              className="px-4 py-2.5 rounded-xl bg-[#C8F542] hover:bg-[#d2f95f] text-[#0B0C0E] font-semibold text-xs flex items-center justify-center gap-1.5 transition shrink-0"
            >
              <Wifi className="w-3.5 h-3.5" />
              {testState === 'testing' ? 'Testing…' : 'Test & Save'}
            </button>
          </div>
          {testMsg && (
            <p className={`text-xs font-mono-num ${testState === 'ok' ? 'text-[#4CE0B3]' : 'text-[#F26D6D]'}`}>
              {testMsg}
            </p>
          )}
        </div>

        {health?.lanUrls && health.lanUrls.length > 0 && (
          <div className="rounded-xl bg-[#0B0C0E] border border-white/[0.06] p-3.5 space-y-1.5">
            <p className="text-[10px] font-mono-num uppercase tracking-widest text-[#646770]">
              Use on Android Phone / APK (same Wi-Fi)
            </p>
            {health.lanUrls.map((u) => (
              <div key={u} className="font-mono-num text-xs text-[#4CE0B3]">
                {u}
              </div>
            ))}
            <p className="text-[11px] text-[#646770] pt-1">Android Emulator shortcut: http://10.0.2.2:4000</p>
          </div>
        )}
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
          All check-ins and sessions live strictly on your machine inside SQLite. Nothing leaves your local network.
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
