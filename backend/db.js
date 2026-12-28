import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, 'data');
fs.mkdirSync(dataDir, { recursive: true });

export const dbPath = path.join(dataDir, 'stride.db');
export const db = new DatabaseSync(dbPath);

export function initSchema() {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS exercises (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      area TEXT NOT NULL,            -- 'apt' | 'hip' | 'groin' | 'hamstring' | 'core'
      phase TEXT NOT NULL,           -- 'reset' | 'isometric' | 'strength' | 'mobility'
      difficulty TEXT NOT NULL,      -- 'gentle' | 'moderate' | 'progressive'
      sets INTEGER NOT NULL,
      reps TEXT NOT NULL,
      duration_sec INTEGER,          -- hold or timed set duration in seconds (null if rep-based)
      rest_sec INTEGER NOT NULL DEFAULT 45,
      tempo TEXT,
      equipment TEXT NOT NULL DEFAULT 'Bodyweight',
      summary TEXT NOT NULL,
      cues TEXT NOT NULL,            -- JSON array
      safety_note TEXT NOT NULL,
      pain_ceiling INTEGER NOT NULL DEFAULT 3,
      avoid_if_area TEXT,            -- JSON array of areas where high pain swaps this out
      avoid_threshold INTEGER DEFAULT 5,
      alternative_id TEXT,
      tags TEXT NOT NULL DEFAULT '[]' -- JSON array
    );

    CREATE TABLE IF NOT EXISTS football_drills (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      category TEXT NOT NULL,        -- 'Ball Mastery' | 'First Touch' | 'Passing' | 'Agility' | 'Finishing'
      duration_min INTEGER NOT NULL,
      intensity TEXT NOT NULL,       -- 'low' | 'medium' | 'high'
      space TEXT NOT NULL,           -- 'Small (3x3m)' | 'Wall + 5m' | 'Medium (10x10m)' | 'Pitch'
      equipment TEXT NOT NULL,
      summary TEXT NOT NULL,
      steps TEXT NOT NULL,           -- JSON array
      coaching_cues TEXT NOT NULL,   -- JSON array
      risk_profile TEXT NOT NULL,    -- JSON object: { apt: 0-2, hip: 0-2, groin: 0-2, hamstring: 0-2 }
      sets INTEGER NOT NULL DEFAULT 3,
      work_sec INTEGER NOT NULL DEFAULT 60,
      rest_sec INTEGER NOT NULL DEFAULT 45,
      safe_swap_id TEXT
    );

    CREATE TABLE IF NOT EXISTS checkins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL UNIQUE,     -- YYYY-MM-DD
      apt_pain INTEGER NOT NULL,     -- 0-10 lower back / APT tension
      hip_pain INTEGER NOT NULL,     -- 0-10 hip stiffness/pain
      groin_pain INTEGER NOT NULL,   -- 0-10 groin/adductor pain
      hamstring_pain INTEGER NOT NULL, -- 0-10 hamstring pain
      energy INTEGER NOT NULL DEFAULT 7, -- 1-10
      time_budget INTEGER NOT NULL DEFAULT 25, -- 15 | 25 | 40
      notes TEXT DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      type TEXT NOT NULL,            -- 'rehab' | 'football' | 'mixed'
      title TEXT NOT NULL,
      duration_min INTEGER NOT NULL,
      completed_items INTEGER NOT NULL,
      total_items INTEGER NOT NULL,
      avg_effort INTEGER,            -- 1-10
      pain_response TEXT,            -- 'better' | 'same' | 'worse'
      notes TEXT DEFAULT '',
      details TEXT DEFAULT '[]',     -- JSON array of per-exercise logs
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS profile (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      name TEXT NOT NULL DEFAULT 'Player',
      goal TEXT NOT NULL DEFAULT 'Fix APT, eliminate hip/groin/hamstring pain, sharpen football fundamentals',
      primary_focus TEXT NOT NULL DEFAULT '["apt","hip","groin","hamstring"]',
      preferred_duration INTEGER NOT NULL DEFAULT 25,
      updated_at TEXT NOT NULL
    );
  `);
}

export function safeJsonParse(str, fallback) {
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

export function todayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
