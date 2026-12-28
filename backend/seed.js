import { db, todayIso } from './db.js';

export const EXERCISES = [
  // --- RESET / BREATHING / APT ---
  {
    id: '90-90-breathing',
    title: '90/90 Diaphragmatic Pelvic Reset',
    area: 'apt',
    phase: 'reset',
    difficulty: 'gentle',
    sets: 2,
    reps: '5 slow breaths',
    duration_sec: 45,
    rest_sec: 20,
    tempo: '4s in · 6s out',
    equipment: 'Mat + chair/wall',
    summary: 'Teaches your ribcage to stack over your pelvis and relaxes overactive lower back and hip flexors.',
    cues: [
      'Feet flat on a wall or chair with knees and hips at 90°.',
      'Gently press heels down to feel light hamstring engagement and tilt tailbone off the floor.',
      'Exhale fully through pursed lips so lower ribs drop down—do not crunch your neck.',
      'Hold that gentle posterior tuck quietly as you inhale into your back ribs.'
    ],
    safety_note: 'Zero pain expected. Keep heel pressure light (20–30%) if hamstrings are tender.',
    pain_ceiling: 2,
    avoid_if_area: [],
    avoid_threshold: 10,
    alternative_id: null,
    tags: ['apt', 'breathing', 'daily', 'warmup']
  },
  {
    id: 'dead-bug-ppt',
    title: 'Dead Bug (Posterior Tilt Lock)',
    area: 'apt',
    phase: 'strength',
    difficulty: 'gentle',
    sets: 3,
    reps: '8 / side',
    duration_sec: null,
    rest_sec: 45,
    tempo: '3s out · 1s hold',
    equipment: 'Mat',
    summary: 'Builds deep anterior core strength to hold your pelvis out of excessive anterior tilt during movement.',
    cues: [
      'Flatten your lower back gently into the floor before moving any limb.',
      'Exhale as opposite heel glides forward—only go as far as your lower back stays glued down.',
      'If hips pop or back arches, shorten the range immediately.',
      'Keep chin softly tucked and shoulders relaxed.'
    ],
    safety_note: 'Stop the rep the moment your lower back lifts off the mat.',
    pain_ceiling: 3,
    avoid_if_area: ['hip'],
    avoid_threshold: 8,
    alternative_id: 'heel-slide-core',
    tags: ['apt', 'core', 'stability']
  },
  {
    id: 'heel-slide-core',
    title: 'Supine Heel Slides (PPT Control)',
    area: 'apt',
    phase: 'reset',
    difficulty: 'gentle',
    sets: 2,
    reps: '8 / side',
    duration_sec: null,
    rest_sec: 30,
    tempo: 'Slow 3s slide',
    equipment: 'Mat',
    summary: 'Ultra-gentle anterior pelvic tilt control alternative when hips or groin feel irritable.',
    cues: [
      'Maintain a soft posterior pelvic tilt with both knees bent.',
      'Lightly slide one heel away along the floor without letting the pelvis roll forward.',
      'Pull back slowly on the exhale.'
    ],
    safety_note: 'Safe even on high-pain days. Keep movement smooth and unloaded.',
    pain_ceiling: 2,
    avoid_if_area: [],
    avoid_threshold: 10,
    alternative_id: null,
    tags: ['apt', 'core', 'gentle']
  },
  {
    id: 'posterior-tilt-bridge',
    title: 'PPT Glute Bridge Hold',
    area: 'apt',
    phase: 'strength',
    difficulty: 'gentle',
    sets: 3,
    reps: '30s hold',
    duration_sec: 30,
    rest_sec: 45,
    tempo: 'Isometric hold',
    equipment: 'Mat',
    summary: 'Wakes up underactive glutes—the primary counterweight to anterior pelvic tilt—without loading the lower back.',
    cues: [
      'Scoop tailbone up FIRST so your lower back flattens before lifting.',
      'Drive through your mid-foot/heels and only lift until ribs-hips-knees form a straight line.',
      'Squeeze glutes hard; do NOT hyperextend your lumbar spine.',
      'If hamstrings cramp, bring feet slightly closer to your hips.'
    ],
    safety_note: 'Hamstrings should assist, not dominate. Adjust foot distance until glutes do 80% of the work.',
    pain_ceiling: 3,
    avoid_if_area: ['hamstring'],
    avoid_threshold: 7,
    alternative_id: 'prone-glute-squeeze',
    tags: ['apt', 'glutes', 'hamstring-friendly']
  },
  {
    id: 'prone-glute-squeeze',
    title: 'Prone Isometric Glute Squeeze',
    area: 'apt',
    phase: 'isometric',
    difficulty: 'gentle',
    sets: 3,
    reps: '10 × 5s holds',
    duration_sec: 50,
    rest_sec: 30,
    tempo: '5s squeeze · 2s relax',
    equipment: 'Mat',
    summary: 'Pure glute activation with zero hamstring or groin strain—ideal when posterior chain pain is elevated.',
    cues: [
      'Lie face down with a small pillow under your lower belly to flatten the spine.',
      'Gently squeeze both glutes without lifting legs or arching the lower back.',
      'Hold 5 calm seconds while breathing normally.'
    ],
    safety_note: 'Keep legs resting on the floor to avoid back extension.',
    pain_ceiling: 2,
    avoid_if_area: [],
    avoid_threshold: 10,
    alternative_id: null,
    tags: ['apt', 'glutes', 'isometric']
  },

  // --- HIP MOBILITY & STABILITY ---
  {
    id: 'half-kneeling-hip-flexor',
    title: 'Half-Kneeling Hip Flexor Unlock',
    area: 'hip',
    phase: 'mobility',
    difficulty: 'gentle',
    sets: 2,
    reps: '40s / side',
    duration_sec: 40,
    rest_sec: 20,
    tempo: 'Calm static + glute lock',
    equipment: 'Cushion / folded mat',
    summary: 'Releases tight hip flexors that pull the pelvis forward into APT—without jamming the lower back.',
    cues: [
      'Kneel tall with back knee cushioned. Tuck tailbone under hard like a scared dog.',
      'Squeeze the glute of the back leg to 60% effort.',
      'Shift forward just 2–3 cm until you feel a clean stretch in front of the hip.',
      'Do NOT arch your lower back to go deeper—less range with a locked pelvis wins.'
    ],
    safety_note: 'Avoid deep lunging if it pinches the front of the hip or pulls the groin.',
    pain_ceiling: 3,
    avoid_if_area: ['groin'],
    avoid_threshold: 7,
    alternative_id: 'couch-stretch-light',
    tags: ['hip', 'apt', 'mobility']
  },
  {
    id: 'couch-stretch-light',
    title: 'Standing Split-Stance Hip Opener',
    area: 'hip',
    phase: 'mobility',
    difficulty: 'gentle',
    sets: 2,
    reps: '30s / side',
    duration_sec: 30,
    rest_sec: 20,
    tempo: 'Gentle breathe',
    equipment: 'Bodyweight',
    summary: 'Standing alternative that decompresses the front of the hip without kneeling pressure on the groin.',
    cues: [
      'Take a modest staggered stance holding a wall or chair for balance.',
      'Softly bend the back knee, tuck pelvis under, squeeze back glute.',
      'Stay tall through the crown of your head and breathe slowly.'
    ],
    safety_note: 'Gentle alternative for high hip or groin sensitivity.',
    pain_ceiling: 2,
    avoid_if_area: [],
    avoid_threshold: 10,
    alternative_id: null,
    tags: ['hip', 'apt', 'standing']
  },
  {
    id: '90-90-hip-switches',
    title: '90/90 Controlled Hip Switches',
    area: 'hip',
    phase: 'mobility',
    difficulty: 'moderate',
    sets: 2,
    reps: '6 slow switches / side',
    duration_sec: null,
    rest_sec: 35,
    tempo: '4s transition',
    equipment: 'Mat',
    summary: 'Restores hip internal and external rotation—essential for footballers and relieving anterior hip pinching.',
    cues: [
      'Sit tall (hands lightly behind you for support if hips feel stiff).',
      'Slowly rotate both knees across to the opposite side without slumping.',
      'Pause for 2 seconds at the end range and breathe.'
    ],
    safety_note: 'Stop before any sharp pinch in the front hip or inner groin.',
    pain_ceiling: 3,
    avoid_if_area: ['groin'],
    avoid_threshold: 6,
    alternative_id: 'supine-hip-ir',
    tags: ['hip', 'rotation', 'football-prep']
  },
  {
    id: 'supine-hip-ir',
    title: 'Supine Hip Internal Rotation Drops',
    area: 'hip',
    phase: 'mobility',
    difficulty: 'gentle',
    sets: 2,
    reps: '8 slow drops / side',
    duration_sec: null,
    rest_sec: 25,
    tempo: 'Controlled 3s',
    equipment: 'Mat',
    summary: 'Unloaded hip rotation drill that improves ball-striking hip mobility without stressing the groin.',
    cues: [
      'Lie on your back with feet wider than hip-width, knees bent.',
      'Let one knee drop gently inward toward the midline while keeping the pelvis steady.',
      'Stay strictly in a pain-free arc.'
    ],
    safety_note: 'Ideal substitute when seated 90/90s feel pinchy or tight.',
    pain_ceiling: 2,
    avoid_if_area: [],
    avoid_threshold: 10,
    alternative_id: null,
    tags: ['hip', 'gentle', 'mobility']
  },
  {
    id: 'side-lying-hip-abd',
    title: 'Wall-Backed Side-Lying Hip Abduction',
    area: 'hip',
    phase: 'strength',
    difficulty: 'moderate',
    sets: 3,
    reps: '12 / side',
    duration_sec: null,
    rest_sec: 40,
    tempo: '2s up · 1s hold · 3s down',
    equipment: 'Mat + wall',
    summary: 'Strengthens glute medius to stabilize the pelvis during cutting, single-leg stance, and running.',
    cues: [
      'Lie against a wall with heel, glutes, and upper back touching.',
      'Turn top toes slightly down and lead lift with your heel sliding slightly back.',
      'Keep waist long—do not hike your hip up.'
    ],
    safety_note: 'Should burn cleanly in the side of the glute, never in the groin or lower back.',
    pain_ceiling: 3,
    avoid_if_area: [],
    avoid_threshold: 10,
    alternative_id: null,
    tags: ['hip', 'glute-med', 'stability']
  },

  // --- GROIN / ADDUCTOR REHAB ---
  {
    id: 'ball-squeeze-isometric',
    title: 'Bent-Knee Isometric Adductor Squeeze',
    area: 'groin',
    phase: 'isometric',
    difficulty: 'gentle',
    sets: 4,
    reps: '30s hold',
    duration_sec: 30,
    rest_sec: 45,
    tempo: 'Steady 60% squeeze',
    equipment: 'Football / rolled towel',
    summary: 'Gold-standard calm loading for irritable groins. Uses isometric tension to reduce pain and build tendon tolerance.',
    cues: [
      'Lie on your back, knees bent at 90°, place a football or firm pillow between knees.',
      'Squeeze smoothly to a pain-free 5–6/10 effort (no sudden spiking).',
      'Maintain a gentle posterior pelvic tilt and calm breathing.'
    ],
    safety_note: 'Pain during squeeze must stay ≤ 3/10 and settle within 24 hours.',
    pain_ceiling: 3,
    avoid_if_area: [],
    avoid_threshold: 10,
    alternative_id: null,
    tags: ['groin', 'isometric', 'tendon-care']
  },
  {
    id: 'long-lever-squeeze',
    title: 'Straight-Leg Adductor Isometric',
    area: 'groin',
    phase: 'isometric',
    difficulty: 'moderate',
    sets: 3,
    reps: '30s hold',
    duration_sec: 30,
    rest_sec: 45,
    tempo: 'Controlled 65% squeeze',
    equipment: 'Football / pillow',
    summary: 'Progresses groin tendon loading with a longer lever while keeping the pelvis completely stable.',
    cues: [
      'Legs extended straight with a football between ankles or calves.',
      'Press lower back lightly toward the floor before squeezing.',
      'Ramp tension up over 3 seconds, hold steady, ramp down smoothly.'
    ],
    safety_note: 'If groin pain is ≥ 5/10 today, step back to the bent-knee squeeze.',
    pain_ceiling: 3,
    avoid_if_area: ['groin'],
    avoid_threshold: 5,
    alternative_id: 'ball-squeeze-isometric',
    tags: ['groin', 'isometric', 'progression']
  },
  {
    id: 'short-lever-copenhagen',
    title: 'Short-Lever Copenhagen Plank Hold',
    area: 'groin',
    phase: 'strength',
    difficulty: 'progressive',
    sets: 3,
    reps: '20s / side',
    duration_sec: 20,
    rest_sec: 60,
    tempo: 'Isometric side hold',
    equipment: 'Bench / couch',
    summary: 'One of the best evidence-based exercises to protect footballers from groin strains once acute pain calms down.',
    cues: [
      'Rest top knee (NOT ankle) on a couch or low bench for reduced lever load.',
      'Lift hips into a clean straight line—ribs down, glutes lightly on.',
      'Bottom knee can lightly hover or touch for balance if building up.'
    ],
    safety_note: 'Only perform when groin pain is ≤ 3/10. Stop immediately for sharp inner-thigh pain.',
    pain_ceiling: 2,
    avoid_if_area: ['groin'],
    avoid_threshold: 4,
    alternative_id: 'ball-squeeze-isometric',
    tags: ['groin', 'strength', 'football-shield']
  },

  // --- HAMSTRING REHAB ---
  {
    id: 'supine-heel-dig-iso',
    title: 'Supine Isometric Heel Dig',
    area: 'hamstring',
    phase: 'isometric',
    difficulty: 'gentle',
    sets: 4,
    reps: '30s / side',
    duration_sec: 30,
    rest_sec: 45,
    tempo: 'Steady 60% dig',
    equipment: 'Mat / low bench',
    summary: 'Safe analgesic hamstring loading to calm pain and wake up the tendon without lengthening strain.',
    cues: [
      'Lie on your back with working heel resting on a low step, couch, or floor (knee ~30–45° bent).',
      'Gently drive your heel straight down and pull slightly toward your glute.',
      'Keep your opposite leg relaxed and hips heavy on the mat.'
    ],
    safety_note: 'Safe even when hamstrings are sore. Adjust effort so pain stays ≤ 3/10.',
    pain_ceiling: 3,
    avoid_if_area: [],
    avoid_threshold: 10,
    alternative_id: null,
    tags: ['hamstring', 'isometric', 'pain-relief']
  },
  {
    id: 'long-lever-bridge',
    title: 'Long-Lever Glute-Ham Bridge',
    area: 'hamstring',
    phase: 'strength',
    difficulty: 'moderate',
    sets: 3,
    reps: '25s hold',
    duration_sec: 25,
    rest_sec: 55,
    tempo: 'Isometric hold',
    equipment: 'Mat',
    summary: 'Bridges the gap between gentle heel digs and full running loads with controlled posterior-chain tension.',
    cues: [
      'Place heels slightly farther away than a regular bridge (knees ~120° angle).',
      'Tuck tailbone gently first, then lift hips just 5–10 cm off the mat.',
      'Feel steady tension in hamstrings and glutes—no lumbar arching.'
    ],
    safety_note: 'If hamstring pain is ≥ 5/10 today, swap to Supine Isometric Heel Dig.',
    pain_ceiling: 3,
    avoid_if_area: ['hamstring'],
    avoid_threshold: 5,
    alternative_id: 'supine-heel-dig-iso',
    tags: ['hamstring', 'strength', 'football-shield']
  },
  {
    id: 'b-stance-rdl-bw',
    title: 'Kickstand Hip Hinge (APT Control)',
    area: 'hamstring',
    phase: 'strength',
    difficulty: 'moderate',
    sets: 3,
    reps: '10 / side',
    duration_sec: null,
    rest_sec: 45,
    tempo: '3s down · 1s pause · 1s up',
    equipment: 'Bodyweight (or light DB)',
    summary: 'Teaches pure hip hinging with eccentric hamstring strength while breaking the habit of lower-back arching.',
    cues: [
      'Back foot on toes like a kickstand; 80% weight on the front mid-foot.',
      'Keep ribs stacked over pelvis and slide hips straight back.',
      'Stop when you feel a crisp hamstring stretch—stand tall by squeezing glutes.'
    ],
    safety_note: 'Never round or over-arch the spine. Shorten depth if hamstring pulls above 3/10.',
    pain_ceiling: 3,
    avoid_if_area: ['hamstring'],
    avoid_threshold: 6,
    alternative_id: 'supine-heel-dig-iso',
    tags: ['hamstring', 'apt', 'eccentric']
  },
  {
    id: 'gentle-nerve-glide',
    title: 'Supine Hamstring Nerve Glide',
    area: 'hamstring',
    phase: 'mobility',
    difficulty: 'gentle',
    sets: 2,
    reps: '10 smooth reps / side',
    duration_sec: null,
    rest_sec: 25,
    tempo: 'Slow rhythmic pump',
    equipment: 'Mat',
    summary: 'Relieves that stubborn "tight hamstring" feeling often amplified by APT and sciatic nerve tension.',
    cues: [
      'Hold behind your thigh with knee bent at 90°.',
      'Gently extend knee until you feel light tension (NOT a hard stretch).',
      'As you lower, flex toes toward you; avoid holding deep painful stretches.'
    ],
    safety_note: 'Never push into tingling, numbness, or sharp pulling behind the knee.',
    pain_ceiling: 2,
    avoid_if_area: [],
    avoid_threshold: 10,
    alternative_id: null,
    tags: ['hamstring', 'mobility', 'gentle']
  }
];

export const FOOTBALL_DRILLS = [
  {
    id: 'sole-roll-rhythm',
    title: 'Sole Roll & Inside-Touch Flow',
    category: 'Ball Mastery',
    duration_min: 8,
    intensity: 'low',
    space: 'Small (3x3m)',
    equipment: '1 Football',
    summary: 'Builds close-control confidence, soft ankle rhythm, and weight shifting without sudden groin cuts.',
    steps: [
      'Set 1: Alternate gentle sole taps (toe touches) at 70% tempo with soft knees.',
      'Set 2: Sole roll across body → stop with inside of opposite foot, repeat cleanly.',
      'Set 3: Keep head up every 3 touches and call out colors/objects in front of you.'
    ],
    coaching_cues: [
      'Stay tall with slight forward lean from ankles, not arched lower back.',
      'Keep movements narrow so the groin stays comfortable.',
      'Focus on clean touch noise—almost silent contacts.'
    ],
    risk_profile: { apt: 0, hip: 0, groin: 0, hamstring: 0 },
    sets: 3,
    work_sec: 60,
    rest_sec: 35,
    safe_swap_id: null
  },
  {
    id: 'wall-one-touch-rhythm',
    title: 'Wall Passing & Directional First Touch',
    category: 'First Touch',
    duration_min: 10,
    intensity: 'low',
    space: 'Wall + 5m',
    equipment: '1 Football + Wall',
    summary: 'Dramatically improves match composure by training a crisp cushioned first touch out of your feet.',
    steps: [
      'Stand 3–4 m from a wall. Pass firm with inside of right foot.',
      'Receive with inside of right foot across body (open angle) or gently back to left.',
      'Switch to weak-foot dominant sets for equal two-footed development.'
    ],
    coaching_cues: [
      'Check over your shoulder before the ball arrives.',
      'Pass through the middle of the ball—keep ankles locked, hip calm.',
      'Use light weight transfer rather than violent leg swings.'
    ],
    risk_profile: { apt: 0, hip: 1, groin: 1, hamstring: 0 },
    sets: 4,
    work_sec: 60,
    rest_sec: 40,
    safe_swap_id: 'sole-roll-rhythm'
  },
  {
    id: 'two-touch-scan',
    title: 'Receive, Scan & Escape Touch',
    category: 'First Touch',
    duration_min: 10,
    intensity: 'medium',
    space: 'Wall + 6m',
    equipment: '1 Football + Wall + 2 cones',
    summary: 'Simulates receiving under pressure—building scanning habits and sharp controlled exits.',
    steps: [
      'Place two cones 1.5 m left and right of you as escape gates.',
      'Firm pass into wall → scan left/right while ball travels.',
      'Take first touch cleanly through one gate, reset calmly, repeat alternating feet.'
    ],
    coaching_cues: [
      'Hips slightly open before receiving so you reduce forced groin twisting.',
      'Keep your exit stride short and punchy—no over-striding.'
    ],
    risk_profile: { apt: 0, hip: 1, groin: 1, hamstring: 1 },
    sets: 3,
    work_sec: 75,
    rest_sec: 45,
    safe_swap_id: 'wall-one-touch-rhythm'
  },
  {
    id: 'cone-weave-controlled',
    title: 'Tight Cone Weave (Controlled Tempo)',
    category: 'Ball Mastery',
    duration_min: 9,
    intensity: 'medium',
    space: 'Medium (10x10m)',
    equipment: '1 Football + 5 cones',
    summary: 'Develops quick feet and inside-outside ball manipulation at 70–80% speed.',
    steps: [
      'Line up 5 cones spaced 1.2 m apart.',
      'Weave using only right foot (inside/outside), jog gently back.',
      'Repeat left foot only, then alternating both feet with head up.'
    ],
    coaching_cues: [
      'Keep center of gravity low via knees and hips, ribs stacked.',
      'Short steps protect the hamstrings and groin far better than lunging.'
    ],
    risk_profile: { apt: 0, hip: 1, groin: 1, hamstring: 1 },
    sets: 4,
    work_sec: 45,
    rest_sec: 45,
    safe_swap_id: 'sole-roll-rhythm'
  },
  {
    id: 'pass-tempo-diamond',
    title: 'Triangle Wall Passing & Check-In',
    category: 'Passing',
    duration_min: 12,
    intensity: 'medium',
    space: 'Wall + 8m',
    equipment: '1 Football + 3 cones + Wall',
    summary: 'Builds passing weight accuracy and rhythm moving off the ball without max sprinting.',
    steps: [
      'Set a small triangle 5 m from the wall.',
      'Pass firm → lightly shuffle to the next cone → receive on the half-turn.',
      'Keep pace crisp and rhythmic (around RPE 6/10).'
    ],
    coaching_cues: [
      'Plant foot points straight to target; smooth follow-through.',
      'Stay light on the balls of your feet between passes.'
    ],
    risk_profile: { apt: 0, hip: 1, groin: 1, hamstring: 1 },
    sets: 4,
    work_sec: 60,
    rest_sec: 45,
    safe_swap_id: 'wall-one-touch-rhythm'
  },
  {
    id: 'lateral-cut-agility',
    title: 'Deceleration & Lateral Cut Drill',
    category: 'Agility',
    duration_min: 10,
    intensity: 'high',
    space: 'Medium (10x10m)',
    equipment: '4 cones',
    summary: 'Trains braking mechanics and sharp lateral change of direction for real match agility.',
    steps: [
      'Run at 75–85% effort to center cone, decelerate smoothly over 3 steps.',
      'Plant and cut 45° left or right toward outer gate.',
      'Walk back for full recovery before next rep.'
    ],
    coaching_cues: [
      'Load your glutes on the brake—do not collapse your knee inward.',
      'Never perform at max speed if groin or hamstring feels tight.'
    ],
    risk_profile: { apt: 1, hip: 2, groin: 2, hamstring: 2 },
    sets: 4,
    work_sec: 40,
    rest_sec: 60,
    safe_swap_id: 'cone-weave-controlled'
  },
  {
    id: 'cut-and-strike',
    title: 'Inside Cut & Driven Finish',
    category: 'Finishing',
    duration_min: 12,
    intensity: 'high',
    space: 'Pitch / Goal',
    equipment: '1–3 Footballs + Goal/Wall',
    summary: 'Sharpens composure cutting inside off the wing and striking cleanly toward the corners.',
    steps: [
      'Approach a cone at moderate pace, sharp inside cut across.',
      'Take one settling touch out in front and strike cleanly with laces/instep.',
      'Focus on technique and placement over 100% power.'
    ],
    coaching_cues: [
      'Follow through across your body smoothly—avoid ripping the groin.',
      'Respect your hamstring state: drop to placed inside-foot finishes if tight.'
    ],
    risk_profile: { apt: 1, hip: 2, groin: 2, hamstring: 2 },
    sets: 3,
    work_sec: 60,
    rest_sec: 60,
    safe_swap_id: 'wall-one-touch-rhythm'
  },
  {
    id: 'placed-curlers',
    title: 'Placed Corner Finishing (Low Power)',
    category: 'Finishing',
    duration_min: 10,
    intensity: 'medium',
    space: 'Pitch / Wall',
    equipment: '1 Football + Target',
    summary: 'Develops surgical corner placement using smooth inside-foot technique and lower hip/groin load.',
    steps: [
      'Set two target cones inside the corners (or tape marks on a wall).',
      'One soft touch ahead → wrap inside of foot smoothly toward the target.',
      'Alternate left and right foot for 8 quality reps per set.'
    ],
    coaching_cues: [
      'Aim for 65% power and 95% accuracy.',
      'Keep your standing knee soft and chest slightly over the ball.'
    ],
    risk_profile: { apt: 0, hip: 1, groin: 1, hamstring: 1 },
    sets: 3,
    work_sec: 60,
    rest_sec: 45,
    safe_swap_id: 'wall-one-touch-rhythm'
  }
];

export function seedDatabase() {
  const existingEx = db.prepare('SELECT COUNT(*) as c FROM exercises').get().c;
  if (existingEx === 0) {
    const stmt = db.prepare(`
      INSERT INTO exercises (
        id, title, area, phase, difficulty, sets, reps, duration_sec, rest_sec,
        tempo, equipment, summary, cues, safety_note, pain_ceiling, avoid_if_area,
        avoid_threshold, alternative_id, tags
      ) VALUES (
        @id, @title, @area, @phase, @difficulty, @sets, @reps, @duration_sec, @rest_sec,
        @tempo, @equipment, @summary, @cues, @safety_note, @pain_ceiling, @avoid_if_area,
        @avoid_threshold, @alternative_id, @tags
      )
    `);
    for (const ex of EXERCISES) {
      stmt.run({
        ...ex,
        cues: JSON.stringify(ex.cues),
        avoid_if_area: JSON.stringify(ex.avoid_if_area),
        tags: JSON.stringify(ex.tags)
      });
    }
  }

  const existingDrills = db.prepare('SELECT COUNT(*) as c FROM football_drills').get().c;
  if (existingDrills === 0) {
    const stmt = db.prepare(`
      INSERT INTO football_drills (
        id, title, category, duration_min, intensity, space, equipment, summary,
        steps, coaching_cues, risk_profile, sets, work_sec, rest_sec, safe_swap_id
      ) VALUES (
        @id, @title, @category, @duration_min, @intensity, @space, @equipment, @summary,
        @steps, @coaching_cues, @risk_profile, @sets, @work_sec, @rest_sec, @safe_swap_id
      )
    `);
    for (const d of FOOTBALL_DRILLS) {
      stmt.run({
        ...d,
        steps: JSON.stringify(d.steps),
        coaching_cues: JSON.stringify(d.coaching_cues),
        risk_profile: JSON.stringify(d.risk_profile)
      });
    }
  }

  const profileCount = db.prepare('SELECT COUNT(*) as c FROM profile').get().c;
  if (profileCount === 0) {
    db.prepare(`
      INSERT INTO profile (id, name, goal, primary_focus, preferred_duration, updated_at)
      VALUES (1, 'Nithi', 'Fix anterior pelvic tilt, calm hip/groin/hamstring pain, and sharpen football touch.', '["apt","hip","groin","hamstring"]', 25, ?)
    `).run(new Date().toISOString());
  }

  // Seed a realistic 7-day baseline history so Progress charts feel alive immediately
  const checkinCount = db.prepare('SELECT COUNT(*) as c FROM checkins').get().c;
  if (checkinCount === 0) {
    const now = new Date();
    const history = [
      { offset: -6, apt: 6, hip: 6, groin: 5, ham: 5, energy: 6, budget: 25, notes: 'Stiff after sitting most of the day.' },
      { offset: -5, apt: 5, hip: 5, groin: 5, ham: 4, energy: 7, budget: 25, notes: '90/90 breathing helped back ease off.' },
      { offset: -4, apt: 5, hip: 4, groin: 4, ham: 4, energy: 7, budget: 25, notes: 'Light ball mastery only, groin felt stable.' },
      { offset: -3, apt: 4, hip: 4, groin: 3, ham: 4, energy: 8, budget: 25, notes: 'Glute bridges clicking nicely.' },
      { offset: -2, apt: 4, hip: 3, groin: 4, ham: 3, energy: 7, budget: 15, notes: 'Short morning reset.' },
      { offset: -1, apt: 3, hip: 3, groin: 3, ham: 3, energy: 8, budget: 25, notes: 'Best morning so far—ready for controlled touch work.' }
    ];
    const insertCheckin = db.prepare(`
      INSERT OR IGNORE INTO checkins (date, apt_pain, hip_pain, groin_pain, hamstring_pain, energy, time_budget, notes, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const h of history) {
      const dt = new Date(now);
      dt.setDate(now.getDate() + h.offset);
      const iso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
      insertCheckin.run(iso, h.apt, h.hip, h.groin, h.ham, h.energy, h.budget, h.notes, dt.toISOString());
    }

    const insertSession = db.prepare(`
      INSERT INTO sessions (date, type, title, duration_min, completed_items, total_items, avg_effort, pain_response, notes, details, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, '[]', ?)
    `);
    const sampleSessions = [
      { offset: -5, type: 'rehab', title: 'Pelvic Reset & Tendon Calm', dur: 22, comp: 5, tot: 5, rpe: 5, resp: 'better', note: 'Lower back felt much looser afterward.' },
      { offset: -4, type: 'football', title: 'Sole Roll & Wall Touch', dur: 18, comp: 2, tot: 2, rpe: 5, resp: 'same', note: 'Clean weak-foot contacts.' },
      { offset: -3, type: 'rehab', title: 'APT & Hip Stability Flow', dur: 26, comp: 6, tot: 6, rpe: 6, resp: 'better', note: 'Solid glute engagement.' },
      { offset: -1, type: 'football', title: 'Controlled First Touch Session', dur: 20, comp: 2, tot: 2, rpe: 6, resp: 'better', note: 'Zero groin pull.' }
    ];
    for (const s of sampleSessions) {
      const dt = new Date(now);
      dt.setDate(now.getDate() + s.offset);
      const iso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
      insertSession.run(iso, s.type, s.title, s.dur, s.comp, s.tot, s.rpe, s.resp, s.note, dt.toISOString());
    }
  }
}
