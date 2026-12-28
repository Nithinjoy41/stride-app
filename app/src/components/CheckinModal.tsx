import React, { useState } from 'react';
import { X, Check } from 'lucide-react';
import type { Checkin } from '../types';
import { PainSlider } from './ui';

interface Props {
  initial?: Checkin | null;
  today: string;
  onClose: () => void;
  onSubmit: (payload: Omit<Checkin, 'id' | 'created_at'>) => Promise<void>;
}

export function CheckinModal({ initial, today, onClose, onSubmit }: Props) {
  const [apt, setApt] = useState(initial?.apt_pain ?? 4);
  const [hip, setHip] = useState(initial?.hip_pain ?? 4);
  const [groin, setGroin] = useState(initial?.groin_pain ?? 4);
  const [ham, setHam] = useState(initial?.hamstring_pain ?? 4);
  const [energy, setEnergy] = useState(initial?.energy ?? 7);
  const [budget, setBudget] = useState<15 | 25 | 40>((initial?.time_budget as 15 | 25 | 40) ?? 25);
  const [notes, setNotes] = useState(initial?.notes ?? '');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSubmit({
        date: today,
        apt_pain: apt,
        hip_pain: hip,
        groin_pain: groin,
        hamstring_pain: ham,
        energy,
        time_budget: budget,
        notes
      });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-xs p-0 sm:p-4">
      <div className="w-full max-w-lg bg-[#131519] border border-white/10 rounded-t-2xl sm:rounded-2xl overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08]">
          <div>
            <p className="text-[11px] font-mono-num uppercase tracking-widest text-[#9A9CA3]">Daily Check-In</p>
            <h2 className="font-display text-lg font-semibold text-[#F4F3EF]">How does your body feel?</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] flex items-center justify-center text-[#9A9CA3] hover:text-white transition"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5 max-h-[75vh] overflow-y-auto">
          <p className="text-xs text-[#9A9CA3] leading-relaxed">
            Rate current tightness or pain from 0 (none) to 10 (severe). Today&apos;s rehab session and football drill
            safety badges adapt immediately.
          </p>

          <div className="space-y-4">
            <PainSlider label="Lower Back / APT" hint="arch tension" value={apt} onChange={setApt} />
            <PainSlider label="Hips" hint="stiffness / pinch" value={hip} onChange={setHip} />
            <PainSlider label="Groin / Adductors" hint="inner thigh" value={groin} onChange={setGroin} />
            <PainSlider label="Hamstrings" hint="back of thigh" value={ham} onChange={setHam} />
          </div>

          <div className="pt-2 border-t border-white/[0.08] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#F4F3EF]">Time available</span>
              <div className="flex gap-1.5">
                {([15, 25, 40] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setBudget(m)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono-num font-semibold border transition ${
                      budget === m
                        ? 'bg-[#C8F542] text-[#0B0C0E] border-[#C8F542]'
                        : 'bg-white/[0.04] text-[#9A9CA3] border-white/[0.08] hover:text-white'
                    }`}
                  >
                    {m} min
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#F4F3EF]">Energy</span>
                <span className="font-mono-num text-xs text-[#C8F542] font-semibold">{energy}/10</span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={energy}
                onChange={(e) => setEnergy(Number(e.target.value))}
                className="stride-slider"
                style={
                  {
                    '--slider-color': '#C8F542',
                    background: `linear-gradient(to right, #C8F542 ${(energy - 1) * 11.1}%, #22262E ${(energy - 1) * 11.1}%)`
                  } as React.CSSProperties
                }
              />
            </div>

            <div>
              <label className="block text-xs text-[#9A9CA3] mb-1.5">Quick note (optional)</label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Tight after desk work, played 5-a-side yesterday"
                className="w-full px-3 py-2.5 rounded-lg bg-[#0B0C0E] border border-white/[0.08] text-sm text-[#F4F3EF] placeholder:text-[#52555E] focus:outline-none focus:border-[#C8F542]/60"
              />
            </div>
          </div>
        </div>

        <div className="px-5 py-4 border-t border-white/[0.08] bg-[#0F1115]">
          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full py-3 rounded-xl bg-[#C8F542] hover:bg-[#d2f95f] active:scale-[0.99] text-[#0B0C0E] font-semibold text-sm flex items-center justify-center gap-2 transition disabled:opacity-60"
          >
            <Check className="w-4 h-4" />
            {saving ? 'Updating plan…' : 'Save Check-In & Adapt Today'}
          </button>
        </div>
      </div>
    </div>
  );
}
