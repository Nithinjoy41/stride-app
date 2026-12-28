import { safeJsonParse } from './db.js';

export function hydrateExercise(row) {
  if (!row) return null;
  return {
    ...row,
    cues: safeJsonParse(row.cues, []),
    avoid_if_area: safeJsonParse(row.avoid_if_area, []),
    tags: safeJsonParse(row.tags, [])
  };
}

export function hydrateDrill(row) {
  if (!row) return null;
  return {
    ...row,
    steps: safeJsonParse(row.steps, []),
    coaching_cues: safeJsonParse(row.coaching_cues, []),
    risk_profile: safeJsonParse(row.risk_profile, { apt: 0, hip: 0, groin: 0, hamstring: 0 })
  };
}

export function getPainMap(checkin) {
  if (!checkin) {
    return { apt: 4, hip: 4, groin: 4, hamstring: 4 };
  }
  return {
    apt: checkin.apt_pain,
    hip: checkin.hip_pain,
    groin: checkin.groin_pain,
    hamstring: checkin.hamstring_pain
  };
}

export function computeReadiness(checkin) {
  const p = getPainMap(checkin);
  const maxPain = Math.max(p.apt, p.hip, p.groin, p.hamstring);
  const avgPain = (p.apt + p.hip + p.groin + p.hamstring) / 4;
  const energy = checkin?.energy ?? 7;

  const rawScore = Math.round(
    Math.max(15, Math.min(100, 100 - avgPain * 9 - Math.max(0, maxPain - 5) * 4 + (energy - 5) * 2))
  );

  let status = 'green';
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

export function evaluateDrillSafety(drill, checkin, drillsById) {
  const p = getPainMap(checkin);
  const risk = drill.risk_profile;

  let status = 'cleared'; // 'cleared' | 'modify' | 'rest'
  const reasons = [];

  for (const area of ['apt', 'hip', 'groin', 'hamstring']) {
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

export function buildTailoredPlan(exercises, checkin, timeBudgetOverride) {
  const byId = new Map(exercises.map((e) => [e.id, e]));
  const p = getPainMap(checkin);
  const budget = timeBudgetOverride || checkin?.time_budget || 25;
  const readiness = computeReadiness(checkin);

  // Helper to resolve safe swaps automatically based on current pain
  const resolveExercise = (id) => {
    let ex = byId.get(id);
    if (!ex) return null;
    let swappedFrom = null;
    const avoidAreas = ex.avoid_if_area || [];
    for (const area of avoidAreas) {
      if ((p[area] ?? 0) >= (ex.avoid_threshold ?? 5) && ex.alternative_id && byId.has(ex.alternative_id)) {
        swappedFrom = { id: ex.id, title: ex.title, reason: `${area === 'apt' ? 'APT/back' : area} pain at ${p[area]}/10` };
        ex = byId.get(ex.alternative_id);
        break;
      }
    }
    return { ...ex, swapped_from: swappedFrom };
  };

  // Prioritize order by pain level so the most needy area always gets attention
  const pickedIds = ['90-90-breathing']; // Always start with pelvic tilt breathing reset

  // 1. APT / Core / Glute slot
  if (p.apt >= 5 || p.hip >= 5) {
    pickedIds.push('half-kneeling-hip-flexor');
  }
  pickedIds.push('dead-bug-ppt');
  pickedIds.push('posterior-tilt-bridge');

  // 2. Groin slot
  if (p.groin >= 5) {
    pickedIds.push('ball-squeeze-isometric');
  } else if (p.groin >= 3) {
    pickedIds.push('long-lever-squeeze');
  } else {
    pickedIds.push('short-lever-copenhagen');
  }

  // 3. Hamstring slot
  if (p.hamstring >= 5) {
    pickedIds.push('supine-heel-dig-iso');
    pickedIds.push('gentle-nerve-glide');
  } else if (p.hamstring >= 3) {
    pickedIds.push('long-lever-bridge');
  } else {
    pickedIds.push('b-stance-rdl-bw');
  }

  // 4. Extra hip rotation/stability for 25 or 40 min budgets
  if (budget >= 25) {
    pickedIds.push('90-90-hip-switches');
    pickedIds.push('side-lying-hip-abd');
  }
  if (budget >= 40) {
    pickedIds.push('gentle-nerve-glide');
    pickedIds.push('ball-squeeze-isometric');
  }

  // Deduplicate after swap resolution while preserving order
  const seen = new Set();
  const plan = [];
  for (const id of pickedIds) {
    const resolved = resolveExercise(id);
    if (!resolved || seen.has(resolved.id)) continue;
    seen.add(resolved.id);
    plan.push(resolved);
  }

  // Trim for 15 min express session
  const maxItems = budget <= 15 ? 4 : budget <= 25 ? 6 : 8;
  const finalPlan = plan.slice(0, maxItems);

  const estimatedMin = Math.max(
    10,
    Math.round(
      finalPlan.reduce((sum, ex) => {
        const setSec = (ex.duration_sec || 35) + (ex.rest_sec || 40);
        return sum + ex.sets * setSec;
      }, 0) / 60
    )
  );

  // Pick a concise focus label
  const sortedAreas = Object.entries(p).sort((a, b) => b[1] - a[1]);
  const topArea = sortedAreas[0][0];
  const areaLabels = {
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
