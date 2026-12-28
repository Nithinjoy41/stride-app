import express from 'express';
import cors from 'cors';
import os from 'node:os';
import { db, dbPath, initSchema, safeJsonParse, todayIso } from './db.js';
import { seedDatabase } from './seed.js';
import { buildTailoredPlan, computeReadiness, evaluateDrillSafety, hydrateDrill, hydrateExercise } from './engine.js';

initSchema();
seedDatabase();

const app = express();
const PORT = Number(process.env.PORT || 4000);

app.use(cors({ origin: true, credentials: false }));
app.use(express.json({ limit: '1mb' }));

function getLatestCheckin() {
  const today = db.prepare('SELECT * FROM checkins WHERE date = ?').get(todayIso());
  if (today) return today;
  return db.prepare('SELECT * FROM checkins ORDER BY date DESC LIMIT 1').get() || null;
}

function getAllExercises() {
  return db.prepare('SELECT * FROM exercises').all().map(hydrateExercise);
}

function getAllDrills() {
  return db.prepare('SELECT * FROM football_drills').all().map(hydrateDrill);
}

function getLanAddresses() {
  const nets = os.networkInterfaces();
  const ips = [];
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === 'IPv4' && !net.internal) ips.push(net.address);
    }
  }
  return ips;
}

// Health / Connection check (used by Settings in both web & APK)
app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    service: 'stride-backend',
    version: '1.0.0',
    today: todayIso(),
    dbPath,
    lanUrls: getLanAddresses().map((ip) => `http://${ip}:${PORT}`)
  });
});

// Profile
app.get('/api/profile', (req, res) => {
  const row = db.prepare('SELECT * FROM profile WHERE id = 1').get();
  res.json({
    ...row,
    primary_focus: safeJsonParse(row.primary_focus, ['apt', 'hip', 'groin', 'hamstring'])
  });
});

app.put('/api/profile', (req, res) => {
  const { name, goal, primary_focus, preferred_duration } = req.body || {};
  const existing = db.prepare('SELECT * FROM profile WHERE id = 1').get();
  const updatedAt = new Date().toISOString();
  db.prepare(`
    UPDATE profile SET name = ?, goal = ?, primary_focus = ?, preferred_duration = ?, updated_at = ?
    WHERE id = 1
  `).run(
    name ?? existing.name,
    goal ?? existing.goal,
    JSON.stringify(primary_focus ?? safeJsonParse(existing.primary_focus, ['apt', 'hip', 'groin', 'hamstring'])),
    Number(preferred_duration ?? existing.preferred_duration),
    updatedAt
  );
  const row = db.prepare('SELECT * FROM profile WHERE id = 1').get();
  res.json({ ...row, primary_focus: safeJsonParse(row.primary_focus, []) });
});

// Check-ins
app.get('/api/checkins', (req, res) => {
  const limit = Math.min(90, Number(req.query.limit || 30));
  const rows = db.prepare('SELECT * FROM checkins ORDER BY date DESC LIMIT ?').all(limit);
  res.json(rows.reverse());
});

app.get('/api/checkins/today', (req, res) => {
  const row = db.prepare('SELECT * FROM checkins WHERE date = ?').get(todayIso());
  const latest = row || getLatestCheckin();
  res.json({
    hasCheckedInToday: Boolean(row),
    today: todayIso(),
    checkin: latest,
    readiness: computeReadiness(latest)
  });
});

app.post('/api/checkins', (req, res) => {
  const body = req.body || {};
  const date = body.date || todayIso();
  const clamp = (v, min = 0, max = 10) => Math.max(min, Math.min(max, Math.round(Number(v ?? 0))));
  const apt = clamp(body.apt_pain);
  const hip = clamp(body.hip_pain);
  const groin = clamp(body.groin_pain);
  const ham = clamp(body.hamstring_pain);
  const energy = clamp(body.energy ?? 7, 1, 10);
  const timeBudget = [15, 25, 40].includes(Number(body.time_budget)) ? Number(body.time_budget) : 25;
  const notes = String(body.notes || '').slice(0, 500);

  db.prepare(`
    INSERT INTO checkins (date, apt_pain, hip_pain, groin_pain, hamstring_pain, energy, time_budget, notes, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(date) DO UPDATE SET
      apt_pain = excluded.apt_pain,
      hip_pain = excluded.hip_pain,
      groin_pain = excluded.groin_pain,
      hamstring_pain = excluded.hamstring_pain,
      energy = excluded.energy,
      time_budget = excluded.time_budget,
      notes = excluded.notes
  `).run(date, apt, hip, groin, ham, energy, timeBudget, notes, new Date().toISOString());

  const saved = db.prepare('SELECT * FROM checkins WHERE date = ?').get(date);
  const exercises = getAllExercises();
  const drills = getAllDrills();
  const drillsById = new Map(drills.map((d) => [d.id, d]));

  res.json({
    checkin: saved,
    plan: buildTailoredPlan(exercises, saved),
    footballPreview: drills.map((d) => evaluateDrillSafety(d, saved, drillsById))
  });
});

// Tailored daily plan
app.get('/api/plan/today', (req, res) => {
  const duration = req.query.duration ? Number(req.query.duration) : undefined;
  const checkin = getLatestCheckin();
  const hasToday = Boolean(db.prepare('SELECT id FROM checkins WHERE date = ?').get(todayIso()));
  const exercises = getAllExercises();
  const plan = buildTailoredPlan(exercises, checkin, duration);
  const drills = getAllDrills();
  const drillsById = new Map(drills.map((d) => [d.id, d]));
  const evaluatedDrills = drills.map((d) => evaluateDrillSafety(d, checkin, drillsById));
  const clearedDrills = evaluatedDrills.filter((d) => d.safety.status === 'cleared');

  res.json({
    today: todayIso(),
    hasCheckedInToday: hasToday,
    checkin,
    plan,
    recommendedDrill: clearedDrills[0] || evaluatedDrills[0] || null
  });
});

// Exercises library
app.get('/api/exercises', (req, res) => {
  const { area } = req.query;
  const all = getAllExercises();
  const filtered = area && area !== 'all' ? all.filter((e) => e.area === area) : all;
  res.json(filtered);
});

// Football drills with dynamic pain-safety flags
app.get('/api/drills', (req, res) => {
  const { category } = req.query;
  const checkin = getLatestCheckin();
  const all = getAllDrills();
  const byId = new Map(all.map((d) => [d.id, d]));
  let evaluated = all.map((d) => evaluateDrillSafety(d, checkin, byId));
  if (category && category !== 'All') {
    evaluated = evaluated.filter((d) => d.category === category);
  }
  res.json({
    readiness: computeReadiness(checkin),
    hasCheckedInToday: Boolean(db.prepare('SELECT id FROM checkins WHERE date = ?').get(todayIso())),
    drills: evaluated
  });
});

// Sessions log
app.get('/api/sessions', (req, res) => {
  const limit = Math.min(100, Number(req.query.limit || 40));
  const rows = db.prepare('SELECT * FROM sessions ORDER BY date DESC, id DESC LIMIT ?').all(limit);
  res.json(rows.map((r) => ({ ...r, details: safeJsonParse(r.details, []) })));
});

app.post('/api/sessions', (req, res) => {
  const b = req.body || {};
  const date = b.date || todayIso();
  const type = ['rehab', 'football', 'mixed'].includes(b.type) ? b.type : 'rehab';
  const title = String(b.title || 'Training Session').slice(0, 120);
  const durationMin = Math.max(1, Math.round(Number(b.duration_min || 15)));
  const completedItems = Math.max(0, Math.round(Number(b.completed_items || 0)));
  const totalItems = Math.max(completedItems, Math.round(Number(b.total_items || completedItems || 1)));
  const avgEffort = b.avg_effort ? Math.max(1, Math.min(10, Math.round(Number(b.avg_effort)))) : null;
  const painResponse = ['better', 'same', 'worse'].includes(b.pain_response) ? b.pain_response : 'same';
  const notes = String(b.notes || '').slice(0, 500);
  const details = JSON.stringify(Array.isArray(b.details) ? b.details : []);

  const info = db.prepare(`
    INSERT INTO sessions (date, type, title, duration_min, completed_items, total_items, avg_effort, pain_response, notes, details, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(date, type, title, durationMin, completedItems, totalItems, avgEffort, painResponse, notes, details, new Date().toISOString());

  const created = db.prepare('SELECT * FROM sessions WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json({ ...created, details: safeJsonParse(created.details, []) });
});

// Progress summary
app.get('/api/progress', (req, res) => {
  const checkins = db.prepare('SELECT * FROM checkins ORDER BY date ASC LIMIT 60').all();
  const sessions = db.prepare('SELECT * FROM sessions ORDER BY date DESC, id DESC LIMIT 60').all()
    .map((r) => ({ ...r, details: safeJsonParse(r.details, []) }));

  // Compute current streak (consecutive days with a check-in or session ending today or yesterday)
  const activeDates = new Set([
    ...checkins.map((c) => c.date),
    ...sessions.map((s) => s.date)
  ]);

  let streak = 0;
  const cursor = new Date();
  const todayStr = todayIso();
  if (!activeDates.has(todayStr)) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (true) {
    const iso = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}-${String(cursor.getDate()).padStart(2, '0')}`;
    if (!activeDates.has(iso)) break;
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }

  // Last 7 days bar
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

  // Pain deltas (first vs latest)
  const first = checkins[0];
  const latest = checkins[checkins.length - 1];
  const deltas = first && latest ? {
    apt: latest.apt_pain - first.apt_pain,
    hip: latest.hip_pain - first.hip_pain,
    groin: latest.groin_pain - first.groin_pain,
    hamstring: latest.hamstring_pain - first.hamstring_pain
  } : { apt: 0, hip: 0, groin: 0, hamstring: 0 };

  res.json({
    streak,
    totalSessions: sessions.length,
    totalMinutes: sessions.reduce((sum, s) => sum + s.duration_min, 0),
    rehabSessions: sessions.filter((s) => s.type === 'rehab').length,
    footballSessions: sessions.filter((s) => s.type === 'football').length,
    weekDays,
    deltas,
    checkins,
    sessions: sessions.slice(0, 20)
  });
});

// Export all local data as JSON
app.get('/api/export', (req, res) => {
  res.json({
    exportedAt: new Date().toISOString(),
    profile: db.prepare('SELECT * FROM profile WHERE id = 1').get(),
    checkins: db.prepare('SELECT * FROM checkins ORDER BY date ASC').all(),
    sessions: db.prepare('SELECT * FROM sessions ORDER BY date ASC').all()
  });
});

// Clear logs (keeps exercise & football catalogs intact)
app.post('/api/reset-logs', (req, res) => {
  db.exec('DELETE FROM checkins; DELETE FROM sessions;');
  res.json({ ok: true });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n  STRIDE Backend running on:`);
  console.log(`  → Local:   http://localhost:${PORT}`);
  for (const ip of getLanAddresses()) {
    console.log(`  → Network: http://${ip}:${PORT}  (use this in your Android APK)`);
  }
  console.log(`  → SQLite:  ${dbPath}\n`);
});
