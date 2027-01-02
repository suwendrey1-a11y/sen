'use strict';
/* Timing engine.
   Signal time  = timestamp of the animation frame that draws the signal.
   Touch time   = the event's own timestamp, not the time our code got round to it.
   Hidden delay = Arena.lag (touch sensor + display), subtracted from every reading.
   Trials where the screen dropped a frame at the signal are thrown away and repeated. */
const Arena = (() => {
  const cv = document.getElementById('arena'), c = cv.getContext('2d', { alpha: false });
  const A = { lag: 58, period: 16.7, cue: null, on: false, W: 0, H: 0, u: 0, cx: 0, cy: 0, prog: 0, fast: false };
  let waiters = [], taps = [], last = 0, raf = 0, ac = null, wake = null;

  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    A.W = innerWidth; A.H = innerHeight; A.u = Math.min(A.W, A.H) / 100; A.cx = A.W / 2; A.cy = A.H / 2;
    cv.width = A.W * d; cv.height = A.H * d; c.setTransform(d, 0, 0, d, 0, 0);
    A.bg = c.createRadialGradient(A.cx, A.cy, 0, A.cx, A.cy, Math.hypot(A.W, A.H) / 2); A.bg.addColorStop(0, '#141918'); A.bg.addColorStop(1, '#101413');
  };
  const loop = ts => {
    raf = requestAnimationFrame(loop);
    A.dt = last ? ts - last : A.period; last = ts;
    const w = waiters; waiters = [];
    for (const r of w) r[0](ts);
  };
  const stamp = e => { const n = performance.now(); return e.timeStamp > 0 && n - e.timeStamp >= -1 && n - e.timeStamp < 400 ? e.timeStamp : n; };
  const push = (k, e) => { e.preventDefault(); if (A.on) taps.push({ k, t: stamp(e), x: e.clientX, y: e.clientY, id: e.pointerId }); };
  cv.addEventListener('pointerdown', e => push('d', e), { passive: false });
  cv.addEventListener('pointerup', e => push('u', e), { passive: false });
  cv.addEventListener('pointercancel', e => push('u', e), { passive: false });
  cv.addEventListener('touchstart', e => e.preventDefault(), { passive: false });
  cv.addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('resize', () => A.on && Math.abs(innerWidth - A.W) + Math.abs(innerHeight - A.H) > 100 && A.stop('resized'));
  document.addEventListener('visibilitychange', () => document.hidden && A.on && A.stop('hidden'));

  A.c = c;
  A.frame = () => new Promise((ok, no) => waiters.push([ok, no]));
  A.take = k => { const i = taps.findIndex(t => t.k === k); return i < 0 ? null : taps.splice(i, 1)[0]; };
  A.clear = () => { taps.length = 0; };
  A.stop = why => { const w = waiters; waiters = []; A.on = false; for (const r of w) r[1](new Error(why)); };
  A.audio = () => { if (!ac) { const K = window.AudioContext || window.webkitAudioContext; if (K) ac = new K({ latencyHint: 'interactive' }); } if (ac && ac.state !== 'running') ac.resume(); return ac; };
  /* Plays a tone and returns the moment it leaves the speaker. */
  A.tone = (f = 1000, ms = 70, vol = .6) => {
    const when = ac.currentTime + .04, o = ac.createOscillator(), g = ac.createGain();
    o.frequency.value = f; g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(vol, when + .002);
    g.gain.setValueAtTime(vol, when + ms / 1000); g.gain.linearRampToValueAtTime(0, when + ms / 1000 + .01);
    o.connect(g).connect(ac.destination); o.start(when); o.stop(when + ms / 1000 + .02);
    const simple = performance.now() + (when - ac.currentTime + (ac.outputLatency || ac.baseLatency || 0)) * 1000;
    try { const s = ac.getOutputTimestamp(); if (s.performanceTime > 0 && s.contextTime > 0) { const p = s.performanceTime + (when - s.contextTime) * 1000; if (Math.abs(p - simple) < 250) return p; } } catch (e) { }
    return simple;
  };
  let measuring = Promise.resolve();
  A.measure = (n = 90) => measuring = measure(n); // a game waits for a running check
  const measure = async n => { // refresh rate and steadiness
    const own = !raf; if (own) raf = requestAnimationFrame(loop);
    const d = []; for (let i = 0; i < n; i++) { await A.frame(); if (i > 10) d.push(A.dt); }
    if (own) { cancelAnimationFrame(raf); raf = 0; last = 0; }
    A.period = med(d); return { hz: Math.round(1000 / A.period), steady: d.filter(x => x < A.period * 1.5).length / d.length };
  };
  A.run = async (game) => {
    await measuring;
    cv.parentNode.hidden = false; size(); A.on = true; A.prog = 0; A.clear(); last = 0;
    if (!raf) raf = requestAnimationFrame(loop);
    try { wake = await navigator.wakeLock?.request('screen'); } catch (e) { }
    try {
      /* one slow breath: the ring closes, then the game starts */
      if (!A.fast) await A.hold(2200, t => { const p = Math.min(1, t / 2000), e = p * p * (3 - 2 * p); A.base(); A.ring(A.cx, A.cy, 15 * A.u, '#262e2b', .7); c.beginPath(); c.arc(A.cx, A.cy, 15 * A.u, -Math.PI / 2, -Math.PI / 2 + e * Math.PI * 2); c.strokeStyle = ACC; c.lineCap = 'round'; c.lineWidth = .7 * A.u; c.stroke(); c.lineCap = 'butt'; A.text('Ready', A.cx, A.cy, 5); });
      return await game();
    } finally {
      A.on = false; A.cue = null; cancelAnimationFrame(raf); raf = 0; cv.parentNode.hidden = true;
      try { wake?.release(); } catch (e) { }
    }
  };

  /* drawing */
  A.base = () => { c.fillStyle = A.bg; c.fillRect(0, 0, A.W, A.H); c.fillStyle = ACC; c.fillRect(0, 0, A.W * A.prog, 3); };
  A.disc = (x, y, r, f) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = f; c.fill(); };
  A.ring = (x, y, r, s = '#5d6864', w = .45) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.strokeStyle = s; c.lineWidth = w * A.u; c.stroke(); };
  A.sq = (x, y, r, f) => { c.fillStyle = f; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
  A.text = (s, x, y, size, f = WHITE) => { c.fillStyle = f; c.font = `500 ${size * A.u}px Kaku, system-ui, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y); };

  /* Wait. Returns the first touch, if one comes too soon. */
  A.hold = async (ms, draw) => {
    if (A.fast && ms > 60) ms = Math.max(60, ms * A.fast);
    A.clear(); const t0 = await A.frame(); draw && draw(0);
    for (let t = t0; t - t0 < ms;) { t = await A.frame(); if (draw && draw.length) draw(t - t0); const k = A.take('d'); if (k) return k; }
    return null;
  };
  /* Show a signal and time the answer. */
  A.answer = async (draw, max = 1500, cue = null) => {
    const t0 = await A.frame(); draw(0); A.cue = { ...cue, t0 };
    let jit = performance.now() - t0 > A.period * 1.2, n = 0;
    for (; ;) {
      const t = await A.frame();
      if (!n++ && t - t0 > A.period * 1.7) jit = true;
      if (draw.length) draw(t - t0);
      const k = A.take('d');
      if (k) { A.cue = null; return { t0, k, rt: k.t - t0 - A.lag, jit }; }
      if (t - t0 > max) { A.cue = null; return { t0, k: null, rt: null, jit }; }
    }
  };
  A.say = async (s, f = WHITE, ms = 380) => { await A.hold(ms, () => { A.base(); A.text(s, A.cx, A.cy, 9, f); }); };
  return A;
})();

/* Night sea, sand, low sun. */
const BG = '#101413', WHITE = '#f1f0eb', ACC = '#dcc6a2', MUTE = '#97a09b';
const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
const shuffle = a => { for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const med = a => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
const sd = a => { if (a.length < 2) return null; const m = mean(a); return Math.sqrt(a.reduce((s, x) => s + (x - m) * (x - m), 0) / (a.length - 1)); };
/* Waiting time that gives nothing away: the signal is about as likely at any moment. */
const fore = () => 1000 + Math.min(-Math.log(1 - Math.random()) * 800, 2600);
const FAST = 100; // below this a touch is a guess, the limit sprinting uses for false starts
const near = (k, pts) => { let b = 0, d = 1e9; pts.forEach((p, i) => { const q = Math.hypot(k.x - p[0], k.y - p[1]); if (q < d) { d = q; b = i; } }); return { i: b, d }; };
const R = Math.round;
const pack = (v, o) => ({ v: v == null || !isFinite(v) ? null : R(v * 10) / 10, acc: 1, sub: [], rts: [], n: 0, bad: 0, ...o, rts: (o.rts || []).map(R) });

const Games = {
  async spark(N = 16) {
    const A = Arena, r = 17 * A.u, rts = []; let early = 0, bad = 0;
    const idle = () => { A.base(); A.ring(A.cx, A.cy, r); };
    while (rts.length < N && early + bad < N) {
      A.prog = rts.length / N;
      if (await A.hold(fore(), idle)) { early++; await A.say('Too soon'); continue; }
      const a = await A.answer(() => { idle(); A.disc(A.cx, A.cy, r, WHITE); }, 1500, { x: A.cx, y: A.cy });
      if (a.jit) { bad++; continue; }
      if (!a.k) { rts.push(1500); continue; }
      if (a.rt < FAST) { early++; await A.say('Too soon'); continue; }
      rts.push(a.rt); await A.say(R(a.rt) + ' ms');
    }
    return pack(med(rts), { rts, n: N, bad, acc: N / (N + early), sub: [['Fastest', R(Math.min(...rts)), 'ms'], ['Spread', R(sd(rts)), 'ms'], ['Too soon', early, '']] });
  },

  async gates(n2 = 10, n4 = 30) {
    const A = Arena, dx = Math.min(A.W * .34, 46 * A.u), dy = 29 * A.u, r = 12 * A.u;
    const P = [[A.cx - dx, A.cy - dy], [A.cx + dx, A.cy - dy], [A.cx - dx, A.cy + dy], [A.cx + dx, A.cy + dy]];
    const out = { 2: [], 4: [] }; let wrong = 0, early = 0, bad = 0, total = 0;
    for (const [k, N] of [[2, n2], [4, n4]]) {
      const pts = P.slice(0, k), idle = () => { A.base(); pts.forEach(p => A.ring(p[0], p[1], r)); };
      for (let i = 0, g = 0; i < N && g < N * 2; g++) {
        A.prog = (i + (k === 4 ? n2 : 0)) / (n2 + n4);
        if (await A.hold(rnd(700, 1900), idle)) { early++; await A.say('Too soon'); continue; }
        const w = Math.random() * k | 0, a = await A.answer(() => { idle(); A.disc(pts[w][0], pts[w][1], r, WHITE); }, 1500, { x: pts[w][0], y: pts[w][1] });
        if (a.jit) { bad++; continue; }
        if (a.k && a.rt < FAST) { early++; await A.say('Too soon'); continue; }
        i++; total++;
        if (a.k && near(a.k, pts).i === w) out[k].push(a.rt); else { wrong++; await A.say(a.k ? 'Wrong gate' : 'Missed'); }
      }
    }
    const acc = (total - wrong) / total, m4 = med(out[4]), m2 = med(out[2]);
    return pack(m4 / acc, { rts: out[4], n: total, bad, acc, sub: [['Four gates', R(m4), 'ms'], ['Two gates', R(m2), 'ms'], ['Price of choice', R(m4 - m2), 'ms'], ['Too soon', early, '']] });
  },

  async palus(N = 30) {
    const A = Arena, c = A.c, r = 7.5 * A.u, H = [A.cx, A.cy + 40 * A.u], hr = 9 * A.u;
    const P = [[0, -33], [-24, -14], [24, -14], [-20, 12], [20, 12]].map(p => [A.cx + p[0] * A.u, A.cy + p[1] * A.u]);
    const rt = [], mt = [], tot = [], off = []; let wrong = 0, early = 0, bad = 0, last = -1, split = null;
    const scene = (lit, down) => {
      A.base(); c.strokeStyle = '#3a4440'; c.lineWidth = .35 * A.u; c.strokeRect(A.cx - 3 * A.u, A.cy - 24 * A.u, 6 * A.u, 50 * A.u);
      P.forEach((p, i) => i === lit ? A.disc(p[0], p[1], r, WHITE) : (A.disc(p[0], p[1], r, BG), A.ring(p[0], p[1], r)));
      A.ring(H[0], H[1], hr, ACC, down ? 1.6 : .45); A.text(down ? '' : 'Guard', H[0], H[1], 3.8);
      /* The last strike in two parts. Gone as soon as the finger is down, so nothing distracts from the signal. */
      if (!down && split) [['Reaction', -28], ['Hand speed', 28]].forEach(([n, x], j) => { A.text(split[j] + ' ms', H[0] + x * A.u, H[1] - 2 * A.u, 5, ACC); A.text(n, H[0] + x * A.u, H[1] + 3.4 * A.u, 3, MUTE); });
    };
    for (let i = 0, g = 0; i < N && g < N * 2; g++) {
      A.prog = i / N; A.clear(); scene(-1, 0); A.cue = { down: 1, x: H[0], y: H[1], t0: 0 }; let k = null;
      for (; ;) { await A.frame(); k = A.take('d'); if (k && Math.hypot(k.x - H[0], k.y - H[1]) < hr * 1.5) break; }
      A.cue = null; scene(-1, 1); const t1 = await A.frame(), wait = A.fast ? 80 : fore(); let t = t1, soon = false;
      while (t - t1 < wait) { t = await A.frame(); if (A.take('u')) { soon = true; break; } }
      if (soon) { early++; await A.say('Too soon'); continue; }
      let w; do w = Math.random() * 5 | 0; while (w === last); last = w; A.clear();
      const t0 = await A.frame(); scene(w, 1); A.cue = { strike: 1, x: P[w][0], y: P[w][1], t0 }; const jit = performance.now() - t0 > A.period * 1.2;
      let up = null, hit = null; t = t0;
      while (t - t0 < 1800 && !hit) { t = await A.frame(); if (!up) { up = A.take('u'); } hit = A.take('d'); }
      A.cue = null; split = null; if (jit) { bad++; continue; }
      if (up && up.t - t0 - A.lag < FAST) { early++; await A.say('Too soon'); continue; }
      i++; const n = hit && near(hit, P);
      if (!up || !hit || n.i !== w || n.d > r * 1.8) { wrong++; await A.say('Missed', WHITE, 300); continue; }
      rt.push(up.t - t0 - A.lag); mt.push(hit.t - up.t); tot.push(hit.t - t0 - A.lag); off.push(n.d / r); split = [R(rt.at(-1)), R(mt.at(-1))];
    }
    const acc = (N - wrong) / N;
    return pack(med(tot) / acc, { rts: tot, n: N, bad, acc, part: rt.length ? [R(med(rt)), R(med(mt))] : null, sub: [['Too soon', early, '']] });
  },

  async last(ms = 180000) {
    const A = Arena, rts = [], at = []; let early = 0, bad = 0; const t0 = await A.frame(); let t = t0;
    const idle = () => { A.base(); A.ring(A.cx, A.cy, 12 * A.u); };
    while (t - t0 < ms) {
      A.prog = (t - t0) / ms;
      if (await A.hold(rnd(1000, 4000), idle)) { early++; await A.say('Too soon'); t = await A.frame(); continue; }
      const a = await A.answer(() => { idle(); A.disc(A.cx, A.cy, 12 * A.u, WHITE); }, 3000, { x: A.cx, y: A.cy }); t = await A.frame();
      if (a.jit) { bad++; continue; } if (a.k && a.rt < FAST) { early++; await A.say('Too soon'); continue; }
      rts.push(a.k ? a.rt : 3000); at.push((a.t0 - t0) / ms); if (a.k) await A.say(R(a.rt) + ' ms', WHITE, 450);
    }
    const sp = a => a.length ? 1000 / mean(a.map(x => 1000 / x)) : null, f = sp(rts.filter((_, i) => at[i] < 1 / 3)), e = sp(rts.filter((_, i) => at[i] >= 2 / 3)), lapse = rts.filter(x => x >= 355).length;
    return pack(sp(rts), { rts, n: rts.length, bad, acc: rts.length ? (rts.length - lapse) / (rts.length + early) : 0, sub: [['Lapses (355 ms or slower)', lapse, ''], ['First minute', R(f), 'ms'], ['Last minute', R(e), 'ms'], ['Too soon', early, '']] });
  },
};

