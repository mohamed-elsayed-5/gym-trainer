/* ===========================
   MIDO'S GYM PLAN — app.js v2
   Weight Logging + WhatsApp Report
=========================== */

'use strict';

/* =========================================
   DATA
========================================= */
const DAYS = [
  {
    name: 'PUSH DAY', day: 'SUN', focus: 'Chest · Shoulders · Triceps', color: '#e8001d',
    warmup: [
      { name: 'Treadmill Walk',        detail: '3 min · Brisk pace 5–6 km/h' },
      { name: 'Arm Circles',           detail: '30 sec forward + 30 sec back' },
      { name: 'Shoulder Dislocations', detail: '10 reps with resistance band' },
      { name: 'Chest Opener Stretch',  detail: '10 reps dynamic' },
      { name: 'Inchworm',              detail: '5 reps slow and controlled' },
      { name: 'Band Pull-Aparts',      detail: '15 reps · Activate rear delts' }
    ],
    workout: [
      { name: 'Flat Barbell Bench Press',       note: 'Compound — chest focus',          sets: '4×8–10', rest: '90s',  rpe: 'RPE 8',       priority: false },
      { name: 'Overhead Press (Barbell or DB)', note: 'Compound — front & mid delts',    sets: '4×8–10', rest: '90s',  rpe: 'RPE 8',       priority: false },
      { name: 'Incline Dumbbell Press',         note: 'Upper chest + front delt',        sets: '3×10–12',rest: '75s',  rpe: 'RPE 7',       priority: false },
      { name: 'Lateral Raises (Dumbbell)',      note: 'Priority — mid delts',            sets: '4×12–15',rest: '60s',  rpe: 'Controlled',  priority: true  },
      { name: 'Cable Lateral Raises',           note: 'Extra shoulder width',            sets: '3×15',   rest: '60s',  rpe: 'Light',       priority: true  },
      { name: 'Tricep Pushdown (Cable)',        note: 'Rope attachment',                 sets: '3×12–15',rest: '60s',  rpe: 'Squeeze',     priority: false },
      { name: 'Overhead Tricep Extension (DB)', note: 'Long head focus',                 sets: '3×12',   rest: '60s',  rpe: 'Full ROM',    priority: false }
    ],
    cardio: [
      { name: 'Treadmill Intervals', detail: '5 min: 1 min fast (8–9 km/h) + 1 min walk × 3 rounds' },
      { name: 'Stationary Bike',     detail: '10 min steady · Moderate resistance · HR 130–150 bpm' }
    ],
    cooldown: [
      { name: 'Cross-Body Shoulder Stretch', detail: '30 sec each side' },
      { name: 'Chest Doorway Stretch',       detail: '30 sec × 2 sets' },
      { name: 'Tricep Overhead Stretch',     detail: '30 sec each arm' },
      { name: 'Neck Side Tilt',             detail: '20 sec each side' },
      { name: "Child's Pose",               detail: '45 sec — decompress spine' },
      { name: 'Deep Breathing',             detail: '1 min — bring heart rate down' }
    ]
  },
  {
    name: 'PULL DAY', day: 'MON', focus: 'Back · Biceps · Rear Delts', color: '#0066ff',
    warmup: [
      { name: 'Rowing Machine',         detail: '3 min light · Activate back' },
      { name: 'Cat-Cow Stretch',        detail: '10 reps slow' },
      { name: 'Band Pull-Aparts',       detail: '15 reps · Rear delt activation' },
      { name: 'Hip Hinges (Bodyweight)',detail: '10 reps · RDL pattern' },
      { name: 'Dead Hangs',             detail: '2 × 20 sec · Decompress spine' },
      { name: 'Wrist Circles',          detail: '15 reps each direction' }
    ],
    workout: [
      { name: 'Deadlift or Romanian Deadlift', note: 'Compound — full posterior chain', sets: '4×6–8',   rest: '2min', rpe: 'RPE 8',        priority: false },
      { name: 'Lat Pulldown (Wide Grip)',       note: 'Lat width',                      sets: '4×10–12', rest: '90s',  rpe: 'Full stretch', priority: false },
      { name: 'Seated Cable Row',               note: 'Mid-back thickness',             sets: '3×10–12', rest: '75s',  rpe: 'Squeeze',      priority: false },
      { name: 'Face Pulls (Cable)',             note: 'Priority — rear delts & rotator', sets: '4×15–20',rest: '60s',  rpe: 'High elbows',  priority: true  },
      { name: 'Barbell or DB Curl',             note: 'Bicep mass builder',             sets: '4×10–12', rest: '75s',  rpe: 'No swing',     priority: true  },
      { name: 'Hammer Curl (Dumbbell)',         note: 'Brachialis & forearm',           sets: '3×12',    rest: '60s',  rpe: 'Neutral grip', priority: true  },
      { name: 'Incline Dumbbell Curl',          note: 'Long head stretch',              sets: '3×12',    rest: '60s',  rpe: 'Slow eccentric',priority: true }
    ],
    cardio: [
      { name: 'Rowing Machine',          detail: '10 min steady · 22–24 strokes/min · Moderate pace' },
      { name: 'Jump Rope or Elliptical', detail: '5 min · Keep heart rate at 130–145 bpm' }
    ],
    cooldown: [
      { name: 'Lat Stretch (Hanging or Wall)', detail: '30 sec each side' },
      { name: 'Bicep Wall Stretch',            detail: '30 sec each arm' },
      { name: 'Cobra Pose',                    detail: '40 sec — open chest and lats' },
      { name: 'Thread-the-Needle',             detail: '30 sec each side — thoracic rotation' },
      { name: 'Forearm / Wrist Stretch',       detail: '20 sec each side' },
      { name: 'Deep Breathing',                detail: '1 min relaxation' }
    ]
  },
  {
    name: 'LEGS + SHOULDERS', day: 'WED', focus: 'Quads · Glutes · Hamstrings · Delts', color: '#8b2be2',
    warmup: [
      { name: 'Stationary Bike',           detail: '3 min easy · Get blood flowing' },
      { name: 'Leg Swings (Front/Back)',   detail: '15 reps each leg' },
      { name: 'Leg Swings (Side to Side)', detail: '15 reps each leg' },
      { name: 'Bodyweight Squats',         detail: '15 reps deep · Hip warm-up' },
      { name: 'Hip Circles',               detail: '10 reps each direction' },
      { name: 'Shoulder Band Warm-Up',     detail: 'Pull-aparts + dislocations 10 each' }
    ],
    workout: [
      { name: 'Barbell Back Squat',        note: 'Compound — quads, glutes, core', sets: '4×8–10', rest: '2min', rpe: 'RPE 8',       priority: false },
      { name: 'Leg Press',                 note: 'Quad emphasis',                  sets: '3×12',   rest: '90s',  rpe: 'Full ROM',    priority: false },
      { name: 'Romanian Deadlift (DB)',    note: 'Hamstring & glute focus',        sets: '3×10–12',rest: '90s',  rpe: 'Slow down',   priority: false },
      { name: 'Dumbbell Shoulder Press',   note: 'Seated — front & mid delts',    sets: '4×10',   rest: '75s',  rpe: 'RPE 7',       priority: true  },
      { name: 'Lateral Raises (Superset)', note: 'DB + Cable drop set',            sets: '3×15+12',rest: '60s',  rpe: 'Superset',    priority: true  },
      { name: 'Leg Curl (Machine)',        note: 'Hamstring isolation',            sets: '3×12–15',rest: '60s',  rpe: 'Squeeze peak',priority: false },
      { name: 'Calf Raises (Standing)',    note: 'Gastrocnemius focus',            sets: '4×15–20',rest: '45s',  rpe: 'Slow & hold', priority: false }
    ],
    cardio: [
      { name: 'Elliptical Machine', detail: '10 min steady · Low impact — legs already worked hard' },
      { name: 'Stationary Bike',    detail: '5 min easy cool-down pace · HR 120–135 bpm' }
    ],
    cooldown: [
      { name: 'Standing Quad Stretch',      detail: '40 sec each leg' },
      { name: 'Pigeon Pose (Hip Flexor)',   detail: '40 sec each side' },
      { name: 'Seated Hamstring Stretch',   detail: '40 sec each leg' },
      { name: 'Butterfly Stretch',          detail: '45 sec — inner thighs' },
      { name: 'Cross-Body Shoulder Stretch',detail: '30 sec each arm' },
      { name: 'Calf Stretch (Wall)',        detail: '30 sec each leg' }
    ]
  },
  {
    name: 'ARMS + SHOULDERS', day: 'FRI', focus: '⭐ Priority Aesthetic Day', color: '#f5c518',
    warmup: [
      { name: 'Treadmill Walk',               detail: '3 min brisk · General warm-up' },
      { name: 'Arm Circles',                  detail: '30 sec forward + 30 sec back' },
      { name: 'Shoulder Dislocations (Band)', detail: '12 reps — full mobility' },
      { name: 'Band Pull-Aparts',             detail: '15 reps — rear delt activation' },
      { name: 'Light DB Curls (50%)',         detail: '15 reps — wake up biceps' },
      { name: 'Tricep Pushdown (Light)',      detail: '15 reps — elbow warm-up' }
    ],
    workout: [
      { name: 'Arnold Press (Dumbbell)',              note: 'All 3 delt heads',            sets: '4×10–12', rest: '90s',  rpe: 'Full rotation', priority: true  },
      { name: 'Lateral Raises (DB)',                  note: 'Mid delt — shoulder width',   sets: '4×15',    rest: '60s',  rpe: 'Controlled',    priority: true  },
      { name: 'Rear Delt Fly (Machine or DB)',        note: 'Rear delt & posture',         sets: '3×15',    rest: '60s',  rpe: 'Squeeze back',  priority: true  },
      { name: 'EZ Bar Curl',                          note: 'Bicep thickness',             sets: '4×10–12', rest: '75s',  rpe: 'No cheat',      priority: true  },
      { name: 'Cable Concentration Curl',             note: 'Bicep peak isolation',        sets: '3×12–15', rest: '60s',  rpe: 'Mind-muscle',   priority: true  },
      { name: 'Skull Crushers (EZ Bar)',              note: 'Tricep mass',                 sets: '4×10–12', rest: '75s',  rpe: 'Controlled',    priority: true  },
      { name: 'Cable Tricep Pushdown (Straight Bar)', note: 'Finish — full contraction',   sets: '3×15',    rest: '60s',  rpe: 'Lock out',      priority: true  },
      { name: 'Upright Row (Cable or BB)',            note: 'Traps + mid delt',            sets: '3×12',    rest: '60s',  rpe: 'Elbows high',   priority: false }
    ],
    cardio: [
      { name: 'Treadmill Intervals',         detail: '8 min: 45 sec fast (8 km/h) + 75 sec walk × 4 rounds' },
      { name: 'Rowing Machine or Elliptical',detail: '7 min steady · Wind down · HR 125–140 bpm' }
    ],
    cooldown: [
      { name: 'Cross-Body Shoulder Stretch', detail: '40 sec each arm' },
      { name: 'Overhead Tricep Stretch',     detail: '30 sec each arm' },
      { name: 'Bicep Wall Stretch',          detail: '30 sec each arm' },
      { name: 'Neck Rolls (Slow)',           detail: '5 reps each direction' },
      { name: 'Doorway Chest Opener',        detail: '40 sec — open front delts' },
      { name: 'Deep Breathing + Body Scan',  detail: '1 min — full relaxation' }
    ]
  }
];

/* =========================================
   STATE
========================================= */
let currentDay        = null;
let currentSection    = 'warmup';
let doneExercises     = {};   // { dayIndex: Set<exIndex> }
let weightLog         = {};   // { dayIndex: { exIndex: kg } }
let currentExIdx      = null;
let sessionStartTime  = null;

// Timer state
let timerInterval  = null;
let timerSeconds   = 90;
let timerTotal     = 90;
let timerRunning   = false;

/* =========================================
   AUDIO
========================================= */
const AudioCtx = window.AudioContext || window.webkitAudioContext;
function beep(freq = 880, dur = 0.15, vol = 0.3) {
  if (!AudioCtx) return;
  try {
    const ctx  = new AudioCtx();
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.start(ctx.currentTime); osc.stop(ctx.currentTime + dur);
  } catch(e) {}
}
function doneSound() {
  beep(660, .12); setTimeout(() => beep(880, .12), 150); setTimeout(() => beep(1100, .25), 300);
}

/* =========================================
   HELPERS
========================================= */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const s = document.getElementById(id);
  if (s) s.classList.add('active');
}
function fmt(s) {
  const m = Math.floor(s / 60), sec = s % 60;
  return m + ':' + String(sec).padStart(2,'0');
}
function toast(msg, type = '') {
  let el = document.getElementById('_toast');
  if (!el) { el = document.createElement('div'); el.id = '_toast'; el.className = 'toast'; document.body.appendChild(el); }
  el.textContent = msg;
  el.className = 'toast' + (type ? ' ' + type : '');
  void el.offsetWidth; el.classList.add('show');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 2200);
}

/* =========================================
   APP
========================================= */
const App = {

  /* ── NAVIGATION ── */
  goHome()      { App.stopTimer(); showScreen('screen-home'); },
  showSchedule(){ App.stopTimer(); showScreen('screen-schedule'); },

  openDay(dayIndex) {
    currentDay       = dayIndex;
    currentSection   = 'warmup';
    sessionStartTime = Date.now();
    if (!doneExercises[dayIndex]) doneExercises[dayIndex] = new Set();
    if (!weightLog[dayIndex])     weightLog[dayIndex] = {};

    const day = DAYS[dayIndex];
    document.getElementById('day-title').textContent = day.name;
    document.getElementById('day-tag').textContent   = day.day;

    document.querySelectorAll('.stab').forEach(t => t.classList.remove('active'));
    document.querySelector('.stab[data-section="warmup"]').classList.add('active');

    document.getElementById('rest-bar').style.display = 'none';
    App._render(dayIndex, 'warmup');
    showScreen('screen-day');
  },

  switchSection(section) {
    currentSection = section;
    document.querySelectorAll('.stab').forEach(t => t.classList.remove('active'));
    document.querySelector(`.stab[data-section="${section}"]`).classList.add('active');
    App._render(currentDay, section);
  },

  /* ── RENDER ── */
  _render(dayIndex, section) {
    const day       = DAYS[dayIndex];
    const container = document.getElementById('day-content');
    container.innerHTML = '';

    // Time chips header
    const chips = document.createElement('div');
    chips.className = 'time-chips';
    chips.innerHTML = `
      <div class="time-chip">⏱ Warm-up <strong>10min</strong></div>
      <div class="time-chip">🏋️ Workout <strong>55min</strong></div>
      <div class="time-chip">🏃 Cardio <strong>15min</strong></div>
      <div class="time-chip">🧘 Cool-down <strong>10min</strong></div>`;
    container.appendChild(chips);

    const panel = document.createElement('div');
    panel.className = 'section-panel visible';

    if      (section === 'warmup')   panel.innerHTML = App._warmupHTML(day);
    else if (section === 'workout')  panel.innerHTML = App._workoutHTML(day, dayIndex);
    else if (section === 'cardio')   panel.innerHTML = App._cardioHTML(day);
    else if (section === 'cooldown') panel.innerHTML = App._cooldownHTML(day);

    container.appendChild(panel);

    if (section === 'workout') {
      panel.querySelectorAll('.ex-card').forEach((card, i) => {
        card.addEventListener('click', () => App.openExModal(dayIndex, i));
      });
      // Finish banner click
      const banner = panel.querySelector('.finish-banner');
      if (banner) banner.addEventListener('click', App.showReport);
    }
  },

  _warmupHTML(day) {
    return `
      <div class="panel-header">
        <span class="panel-icon">🔥</span>
        <div><div class="panel-title">WARM-UP</div><div class="panel-subtitle">10 MIN · DYNAMIC STRETCHING</div></div>
      </div>
      <div class="wu-grid">
        ${day.warmup.map(w => `
          <div class="wu-card">
            <div class="wu-card-name">${w.name}</div>
            <div class="wu-card-detail">${w.detail}</div>
          </div>`).join('')}
      </div>`;
  },

  _workoutHTML(day, dayIndex) {
    const done  = doneExercises[dayIndex] || new Set();
    const wlog  = weightLog[dayIndex] || {};
    const total = day.workout.length;
    const doneCount = done.size;
    const allDone   = doneCount === total;

    const rows = day.workout.map((ex, i) => {
      const isDone    = done.has(i);
      const hasWeight = wlog[i] != null;
      const weightStr = hasWeight ? wlog[i] + ' kg' : '';
      return `
        <div class="ex-card${ex.priority ? ' priority' : ''}${isDone ? ' done' : ''}${hasWeight ? ' has-weight' : ''}" data-index="${i}">
          <div class="ex-card-left">
            <div class="ex-card-name">${ex.name}${ex.priority ? '<span class="priority-star">★</span>' : ''}</div>
            <div class="ex-card-note">${ex.note}</div>
            <div class="ex-card-weight">⚖️ ${weightStr}</div>
          </div>
          <div class="ex-card-right">
            <div class="sets-badge">${ex.sets}</div>
            <div class="rpe-badge">${ex.rpe}</div>
            <div class="done-check">✓</div>
          </div>
        </div>`;
    }).join('');

    return `
      <div class="panel-header">
        <span class="panel-icon">🏋️</span>
        <div><div class="panel-title">WORKOUT</div><div class="panel-subtitle">55 MIN · TAP TO LOG WEIGHT & MARK DONE</div></div>
      </div>
      <div class="progress-header">
        <span class="progress-count" id="prog-count">${doneCount}/${total} DONE</span>
        <div class="progress-bar-bg"><div class="progress-bar-fill" id="prog-bar" style="width:${(doneCount/total)*100}%"></div></div>
      </div>
      <div class="ex-list">${rows}</div>
      <div class="finish-banner${allDone ? ' visible' : ''}" id="finish-banner">
        <div class="finish-banner-icon">🎉</div>
        <div class="finish-banner-title">ALL DONE! TAP FOR REPORT</div>
        <div class="finish-banner-sub">VIEW SUMMARY & SEND TO WHATSAPP</div>
      </div>`;
  },

  _cardioHTML(day) {
    return `
      <div class="panel-header">
        <span class="panel-icon">🏃</span>
        <div><div class="panel-title">CARDIO</div><div class="panel-subtitle">15 MIN · KEEP MOVING</div></div>
      </div>
      <div class="cardio-list">
        ${day.cardio.map(c => `
          <div class="cardio-card">
            <div class="cardio-name">${c.name}</div>
            <div class="cardio-detail">${c.detail}</div>
          </div>`).join('')}
      </div>`;
  },

  _cooldownHTML(day) {
    return `
      <div class="panel-header">
        <span class="panel-icon">🧘</span>
        <div><div class="panel-title">COOL-DOWN</div><div class="panel-subtitle">10 MIN · STATIC STRETCHING</div></div>
      </div>
      <div class="stretch-grid">
        ${day.cooldown.map(s => `
          <div class="stretch-card">
            <div class="stretch-name">${s.name}</div>
            <div class="stretch-detail">${s.detail}</div>
          </div>`).join('')}
      </div>`;
  },

  _updateProgress(dayIndex) {
    const done  = doneExercises[dayIndex] || new Set();
    const total = DAYS[dayIndex].workout.length;
    const bar   = document.getElementById('prog-bar');
    const count = document.getElementById('prog-count');
    if (bar)   bar.style.width = (done.size / total * 100) + '%';
    if (count) count.textContent = `${done.size}/${total} DONE`;

    // Show/hide finish banner
    const banner = document.getElementById('finish-banner');
    if (banner) {
      if (done.size === total) banner.classList.add('visible');
      else banner.classList.remove('visible');
    }
  },

  /* ── EXERCISE MODAL ── */
  openExModal(dayIndex, exIndex) {
    const ex     = DAYS[dayIndex].workout[exIndex];
    const done   = (doneExercises[dayIndex] || new Set()).has(exIndex);
    const wlog   = weightLog[dayIndex] || {};
    currentExIdx = exIndex;

    document.getElementById('ex-modal-name').textContent = ex.name;
    document.getElementById('ex-modal-note').textContent = ex.note;

    document.getElementById('ex-modal-details').innerHTML = `
      <div class="ex-detail-row">
        <span class="ex-detail-label">SETS × REPS</span>
        <span class="ex-detail-val">${ex.sets}</span>
      </div>
      <div class="ex-detail-row">
        <span class="ex-detail-label">REST TIME</span>
        <span class="ex-detail-val">${ex.rest}</span>
      </div>
      <div class="ex-detail-row">
        <span class="ex-detail-label">INTENSITY</span>
        <span class="ex-detail-val">${ex.rpe}</span>
      </div>`;

    // Restore weight
    const weightInput = document.getElementById('weight-input');
    weightInput.value = wlog[exIndex] != null ? wlog[exIndex] : '';

    const doneBtn = document.getElementById('ex-done-btn');
    if (done) { doneBtn.textContent = '✓ DONE'; doneBtn.classList.add('marked'); }
    else       { doneBtn.textContent = '✓ MARK DONE'; doneBtn.classList.remove('marked'); }

    document.getElementById('exercise-modal').classList.remove('hidden');

    // Auto-focus weight input (slight delay for modal animation)
    setTimeout(() => weightInput.focus(), 250);
  },

  closeExModal() {
    // Save weight before closing
    App._saveWeight();
    document.getElementById('exercise-modal').classList.add('hidden');
    currentExIdx = null;
  },

  _saveWeight() {
    if (currentExIdx === null || currentDay === null) return;
    const val = parseFloat(document.getElementById('weight-input').value);
    if (!weightLog[currentDay]) weightLog[currentDay] = {};
    if (!isNaN(val) && val > 0) {
      weightLog[currentDay][currentExIdx] = val;
    } else {
      delete weightLog[currentDay][currentExIdx];
    }
    // Refresh card if workout visible
    if (currentSection === 'workout') {
      App._render(currentDay, 'workout');
      setTimeout(() => {
        document.querySelectorAll('.ex-card').forEach((card, i) => {
          card.addEventListener('click', () => App.openExModal(currentDay, i));
        });
        const banner = document.getElementById('finish-banner');
        if (banner) banner.addEventListener('click', App.showReport);
        App._updateProgress(currentDay);
      }, 0);
    }
  },

  adjustWeight(delta) {
    const input = document.getElementById('weight-input');
    const cur   = parseFloat(input.value) || 0;
    const next  = Math.max(0, Math.round((cur + delta) * 10) / 10);
    input.value = next;
  },

  setWeight(kg) {
    document.getElementById('weight-input').value = kg;
  },

  markExerciseDone() {
    if (currentExIdx === null) return;
    App._saveWeight();
    if (!doneExercises[currentDay]) doneExercises[currentDay] = new Set();
    const done = doneExercises[currentDay];

    if (done.has(currentExIdx)) {
      done.delete(currentExIdx);
      toast('UNMARKED');
    } else {
      done.add(currentExIdx);
      beep(880, .12);
      toast('EXERCISE DONE ✓', 'green');
    }

    document.getElementById('exercise-modal').classList.add('hidden');
    currentExIdx = null;

    // Re-render workout
    App._render(currentDay, 'workout');
    setTimeout(() => {
      document.querySelectorAll('.ex-card').forEach((card, i) => {
        card.addEventListener('click', () => App.openExModal(currentDay, i));
      });
      const banner = document.getElementById('finish-banner');
      if (banner) banner.addEventListener('click', App.showReport);
      App._updateProgress(currentDay);
    }, 0);
  },

  startRestFromModal() {
    const ex = DAYS[currentDay].workout[currentExIdx];
    let secs = 90;
    if      (ex.rest === '2min') secs = 120;
    else if (ex.rest === '90s')  secs = 90;
    else if (ex.rest === '75s')  secs = 75;
    else if (ex.rest === '60s')  secs = 60;
    else if (ex.rest === '45s')  secs = 45;
    App.closeExModal();
    App.openTimerWith(secs);
  },

  /* ── TIMER ── */
  toggleTimer() {
    const overlay = document.getElementById('timer-overlay');
    overlay.classList.toggle('hidden');
  },

  openTimerWith(secs) {
    timerSeconds = secs; timerTotal = secs; timerRunning = false;
    App._timerUI();
    document.getElementById('timer-overlay').classList.remove('hidden');
    document.querySelectorAll('.timer-presets button').forEach(btn => btn.classList.remove('active'));
    const map = {45:'45s',60:'60s',90:'90s',120:'2m'};
    document.querySelectorAll('.timer-presets button').forEach(btn => {
      if (btn.textContent === (map[secs]||'')) btn.classList.add('active');
    });
  },

  closeTimer() { document.getElementById('timer-overlay').classList.add('hidden'); },

  setTimer(secs) {
    App.stopTimer(); timerSeconds = secs; timerTotal = secs; App._timerUI();
    document.querySelectorAll('.timer-presets button').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
  },

  toggleTimerPlay() { timerRunning ? App.pauseTimer() : App.startTimer(); },

  startTimer() {
    if (timerSeconds <= 0) { timerSeconds = timerTotal; }
    timerRunning = true; App._timerUI();
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      timerSeconds--;
      App._timerUI();
      if (timerSeconds <= 3 && timerSeconds > 0) beep(660, .1);
      if (timerSeconds <= 0) {
        App.stopTimer(); doneSound();
        document.querySelector('.ring-fill').style.stroke = '#00c97b';
        document.getElementById('timer-display').style.color = '#00c97b';
        document.getElementById('timer-main-btn').textContent = 'DONE ✓';
        document.getElementById('fab-timer').classList.remove('running');
        document.getElementById('fab-label').textContent = 'REST TIMER';
        toast('REST DONE — LIFT! 💪', 'green');
      }
    }, 1000);
    const fab = document.getElementById('fab-timer');
    fab.classList.add('running');
    clearInterval(App._fabInt);
    App._fabInt = setInterval(() => {
      if (timerRunning) document.getElementById('fab-label').textContent = fmt(timerSeconds);
    }, 1000);
  },

  pauseTimer() {
    timerRunning = false; clearInterval(timerInterval); App._timerUI();
    document.getElementById('fab-timer').classList.remove('running');
    document.getElementById('fab-label').textContent = 'PAUSED';
  },

  stopTimer() {
    timerRunning = false; clearInterval(timerInterval); clearInterval(App._fabInt);
    const fab = document.getElementById('fab-timer');
    if (fab) { fab.classList.remove('running'); document.getElementById('fab-label').textContent = 'REST TIMER'; }
  },

  resetTimer() {
    App.stopTimer(); timerSeconds = timerTotal;
    document.querySelector('.ring-fill').style.stroke = '';
    document.getElementById('timer-display').style.color = '';
    App._timerUI();
  },

  skipRest() { App.stopTimer(); document.getElementById('rest-bar').style.display = 'none'; },

  _timerUI() {
    const display  = document.getElementById('timer-display');
    const ring     = document.getElementById('ring-fill');
    const mainBtn  = document.getElementById('timer-main-btn');
    if (!display) return;
    display.textContent = fmt(timerSeconds);
    ring.style.strokeDashoffset = 326.7 * (1 - timerSeconds / timerTotal);
    const resumed = timerSeconds < timerTotal && timerSeconds > 0;
    mainBtn.textContent = timerRunning ? 'PAUSE' : resumed ? 'RESUME' : 'START';
    mainBtn.className   = 'timer-btn-main' + (timerRunning ? '' : resumed ? ' paused' : '');
  },

  /* ── REPORT ── */
  showReport() {
    const day    = DAYS[currentDay];
    const done   = doneExercises[currentDay] || new Set();
    const wlog   = weightLog[currentDay] || {};
    const total  = day.workout.length;
    const elapsed = sessionStartTime ? Math.round((Date.now() - sessionStartTime) / 60000) : 0;

    // Quick stats
    const weighedCount = Object.keys(wlog).length;
    document.getElementById('report-dayname').textContent = day.name;
    document.getElementById('report-stats-row').innerHTML = `
      <div class="r-stat"><div class="r-stat-val">${done.size}/${total}</div><div class="r-stat-label">EXERCISES</div></div>
      <div class="r-stat"><div class="r-stat-val">${elapsed}</div><div class="r-stat-label">MINUTES</div></div>
      <div class="r-stat"><div class="r-stat-val">${weighedCount}</div><div class="r-stat-label">WEIGHTS LOGGED</div></div>`;

    // Exercise rows
    const rows = day.workout.map((ex, i) => {
      const isDone    = done.has(i);
      const weight    = wlog[i];
      const hasWeight = weight != null;
      return `
        <div class="rp-row">
          <div class="rp-name">${isDone ? '✓' : '○'} ${ex.name}</div>
          <div class="rp-sets">${ex.sets}</div>
          ${hasWeight
            ? `<div class="rp-weight">${weight}kg</div>`
            : `<div class="rp-weight no-weight">${isDone ? '—' : 'skipped'}</div>`}
        </div>`;
    }).join('');

    document.getElementById('report-preview').innerHTML = `
      <div class="rp-header">EXERCISE · SETS · WEIGHT</div>
      ${rows}`;

    document.getElementById('report-modal').classList.remove('hidden');
  },

  closeReport() {
    document.getElementById('report-modal').classList.add('hidden');
  },

  sendWhatsApp() {
    const day    = DAYS[currentDay];
    const done   = doneExercises[currentDay] || new Set();
    const wlog   = weightLog[currentDay] || {};
    const elapsed = sessionStartTime ? Math.round((Date.now() - sessionStartTime) / 60000) : 0;

    const now  = new Date();
    const date = now.toLocaleDateString('en-GB', { weekday:'long', day:'numeric', month:'long', year:'numeric' });

    // Build WhatsApp message text
    let msg = '';
    msg += `🏋️ *WORKOUT LOG — ${day.name}*\n`;
    msg += `📅 ${date}\n`;
    msg += `⏱ Duration: ~${elapsed} min\n`;
    msg += `✅ ${done.size}/${day.workout.length} exercises completed\n`;
    msg += `\n`;

    msg += `*EXERCISES:*\n`;
    day.workout.forEach((ex, i) => {
      const isDone  = done.has(i);
      const weight  = wlog[i];
      const status  = isDone ? '✅' : '⬜';
      const wtText  = weight != null ? ` — *${weight} kg*` : '';
      msg += `${status} ${ex.name} _(${ex.sets})_${wtText}\n`;
    });

    msg += `\n`;
    msg += `💪 *Cardio:*\n`;
    day.cardio.forEach(c => { msg += `• ${c.name}: ${c.detail}\n`; });

    msg += `\n_Sent from Mido's Gym Plan 🔴_`;

    // wa.me link (opens WhatsApp with pre-filled message, no specific number)
    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/?text=${encoded}`, '_blank');
  }
};

/* =========================================
   INIT
========================================= */
document.addEventListener('DOMContentLoaded', () => {
  // Highlight today's day
  const gymMap = { 0: 0, 1: 1, 3: 2, 5: 3 }; // Sun=0, Mon=1, Wed=3, Fri=5
  const today  = new Date().getDay();
  const todayGym = gymMap[today];

  if (todayGym !== undefined) {
    const btn = document.getElementById('home-start-btn');
    if (btn) { btn.textContent = "TODAY'S WORKOUT →"; btn.onclick = () => App.openDay(todayGym); }
    // Highlight strip
    const gymStrips = document.querySelectorAll('.ws-day.gym');
    if (gymStrips[todayGym]) {
      gymStrips[todayGym].style.background = 'rgba(232,0,29,.35)';
      gymStrips[todayGym].style.borderColor = 'rgba(232,0,29,.7)';
    }
  }

  // Week strip clicks
  document.querySelectorAll('.ws-day.gym').forEach(el => {
    el.addEventListener('click', () => App.openDay(parseInt(el.dataset.day)));
  });

  // Close exercise modal on weight-input enter key
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const modal = document.getElementById('exercise-modal');
      if (!modal.classList.contains('hidden')) App.markExerciseDone();
    }
    if (e.key === 'Escape') {
      App.closeExModal();
      App.closeTimer();
      App.closeReport();
    }
  });
});
