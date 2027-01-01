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
      for (const n of A.fast ? [] : ['3', '2', '1']) await A.hold(650, () => { A.base(); A.text(n, A.cx, A.cy, 18); });
      return await game();
    } finally {
      A.on = false; A.cue = null; cancelAnimationFrame(raf); raf = 0; cv.parentNode.hidden = true;
      try { wake?.release(); } catch (e) { }
    }
  };

  /* drawing */
  A.base = () => { c.fillStyle = BG; c.fillRect(0, 0, A.W, A.H); c.fillStyle = WHITE; c.fillRect(0, 0, A.W * A.prog, 6); };
  A.disc = (x, y, r, f) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = f; c.fill(); };
  A.ring = (x, y, r, s = WHITE, w = .45) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.strokeStyle = s; c.lineWidth = w * A.u; c.stroke(); };
  A.sq = (x, y, r, f) => { c.fillStyle = f; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
  A.text = (s, x, y, size, f = WHITE) => { c.fillStyle = f; c.font = `700 ${size * A.u}px Archivo, system-ui, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y); };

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

/* Two colours only, here and in the page. */
const BG = '#1435c4', WHITE = '#ffffff';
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

  async tell(N = 40) {
    const A = Arena, s = Math.min(A.H * .62, A.W * .8), cx = A.cx, cy = A.cy + s * .04;
    const Z = [[cx - s * .46, cy - s * .36], [cx + s * .46, cy - s * .36], [cx - s * .46, cy + s * .26], [cx + s * .46, cy + s * .26]];
    let lv = 360, run = 0, dir = 0, wrong = 0, bad = 0; const rev = [], lvls = [], rts = [];
    const zones = () => Z.forEach(z => A.ring(z[0], z[1], 7 * A.u));
    for (let i = 0, g = 0; i < N && g < N * 2; g++) {
      A.prog = i / N; const w = Math.random() * 4 | 0;
      await A.hold(rnd(700, 1500), () => { A.base(); zones(); fighter(A.c, cx, cy, s, w, 0); });
      // the move, cut off after lv ms
      let k = null, jit = false; const t0 = await A.frame(); let t = t0;
      A.clear();
      while (t - t0 < lv - 4) { A.base(); zones(); fighter(A.c, cx, cy, s, w, t - t0); t = await A.frame(); if (A.dt > A.period * 2.2) jit = true; if (k = A.take('d')) break; }
      const a = k ? { k, rt: k.t - t0 - A.lag - lv } : await A.answer(() => { A.base(); zones(); A.text('Where?', cx, cy - s * .05, 7); }, 2500, { x: Z[w][0], y: Z[w][1] });
      if (jit) { bad++; continue; }
      i++; const ok = a.k && near(a.k, Z).i === w; lvls.push(lv); if (ok) rts.push(a.rt); else wrong++;
      const step = rev.length < 4 ? 50 : 17; let d = 0;
      if (ok) { if (++run === 2) { run = 0; d = -1; } } else { run = 0; d = 1; }
      if (d) { if (dir && d !== dir) rev.push(lv); dir = d; lv = Math.max(50, Math.min(520, lv + d * step)); }
      // full replay: the feedback that occlusion training relies on
      await A.hold(760, dt => { A.base(); zones(); A.disc(Z[w][0], Z[w][1], 7 * A.u, WHITE); A.text(ok ? 'Yes' : 'Here', Z[w][0], Z[w][1], ok ? 4.5 : 4, BG); fighter(A.c, cx, cy, s, w, dt); });
    }
    const v = rev.length >= 4 ? mean(rev.slice(-6)) : mean(lvls.slice(-10));
    return pack(v, { rts, n: N, bad, acc: (N - wrong) / N, sub: [['Shortest look shown', R(Math.min(...lvls)), 'ms'], ['Read correctly', (N - wrong) + ' of ' + N, ''], ['Decision after the cut', R(med(rts)), 'ms']] });
  },

  async palus(N = 30) {
    const A = Arena, c = A.c, r = 7.5 * A.u, H = [A.cx, A.cy + 40 * A.u], hr = 9 * A.u;
    const P = [[0, -33], [-24, -14], [24, -14], [-20, 12], [20, 12]].map(p => [A.cx + p[0] * A.u, A.cy + p[1] * A.u]);
    const rt = [], mt = [], tot = [], off = []; let wrong = 0, early = 0, bad = 0, last = -1;
    const scene = (lit, down) => {
      A.base(); c.strokeStyle = WHITE; c.lineWidth = .45 * A.u; c.strokeRect(A.cx - 3 * A.u, A.cy - 24 * A.u, 6 * A.u, 50 * A.u);
      P.forEach((p, i) => i === lit ? A.disc(p[0], p[1], r, WHITE) : (A.disc(p[0], p[1], r, BG), A.ring(p[0], p[1], r)));
      A.ring(H[0], H[1], hr, WHITE, down ? 1.6 : .45); A.text(down ? '' : 'Guard', H[0], H[1], 3.8);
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
      A.cue = null; if (jit) { bad++; continue; }
      if (up && up.t - t0 - A.lag < FAST) { early++; await A.say('Too soon'); continue; }
      i++; const n = hit && near(hit, P);
      if (!up || !hit || n.i !== w || n.d > r * 1.8) { wrong++; await A.say('Missed', WHITE, 300); continue; }
      rt.push(up.t - t0 - A.lag); mt.push(hit.t - up.t); tot.push(hit.t - t0 - A.lag); off.push(n.d / r);
    }
    const acc = (N - wrong) / N;
    return pack(med(tot) / acc, { rts: tot, n: N, bad, acc, sub: [['Reaction (hand leaves guard)', R(med(rt)), 'ms'], ['Movement (guard to target)', R(med(mt)), 'ms'], ['On target', (N - wrong) + ' of ' + N, '']] });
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

/* The opponent, facing you. Hips and shoulders move first, the limb last, as in a real strike. */
const GUARD = { head: [0, -.655], ls: [-.125, -.47], rs: [.125, -.47], le: [-.2, -.31], re: [.2, -.3], lh: [-.075, -.5], rh: [.085, -.475], lp: [-.074, 0], rp: [.074, 0], lk: [-.125, .24], rk: [.125, .24], lf: [-.16, .5], rf: [.165, .5] };
const HAND = { head: [.045, -.64], ls: [-.07, -.5], rs: [.165, -.45], le: [-.13, -.4], lh: [-.03, -.33], lp: [-.035, .005], rp: [.1, 0], lk: [-.115, .235] };
const KICK = { head: [.1, -.615], ls: [-.035, -.47], rs: [.195, -.42], le: [-.17, -.27], lh: [-.15, -.4], lp: [-.05, -.035], rp: [.075, .01], lk: [-.23, -.06], lf: [-.31, -.2] };
const WHEN = { head: [0, 280], ls: [0, 280], rs: [0, 280], lp: [0, 240], rp: [0, 240], le: [90, 380], re: [90, 380], lk: [80, 340], rk: [80, 340], lh: [190, 500], rh: [190, 500], lf: [180, 520], rf: [180, 520] };
const flip = k => k === 'head' ? k : (k[0] === 'l' ? 'r' : 'l') + k[1];
/* fake: the hand or foot twitches, but hips and shoulders do not commit. */
function fighter(c, cx, cy, s, w, ms, breathe = 0, fake = false) {
  const to = w < 2 ? HAND : KICK, m = w % 2, e = k => { if (fake) { const far = k[1] === 'h' || k[1] === 'f', mid = k[1] === 'e' || k[1] === 'k', q = Math.max(0, Math.min(1, ms / 230)); return k === 'head' ? 0 : (far ? .3 : mid ? .22 : 0) * q * q * (3 - 2 * q); } const [a, b] = WHEN[k], x = Math.max(0, Math.min(1, (ms - a) / (b - a))); return x * x * (3 - 2 * x); };
  const J = k => { const T = to[m ? flip(k) : k], g = GUARD[k], q = T ? (m ? [-T[0], T[1]] : T) : g, z = e(k), up = /[pkf]$/.test(k) && k !== 'head' ? (k[1] === 'p' ? .5 : 0) : 1; return [cx + (g[0] + (q[0] - g[0]) * z) * s, cy + (g[1] + (q[1] - g[1]) * z + breathe * up) * s]; };
  const out = .016 * s, ink = () => { c.strokeStyle = BG; c.lineWidth = out * 2; c.stroke(); c.fillStyle = WHITE; c.fill(); };
  const seg = (a, r1, b, r2) => { const p = J(a), q = J(b), an = Math.atan2(q[1] - p[1], q[0] - p[0]); c.beginPath(); c.arc(p[0], p[1], r1 * s, an + Math.PI / 2, an - Math.PI / 2); c.arc(q[0], q[1], r2 * s, an - Math.PI / 2, an + Math.PI / 2); c.closePath(); ink(); };
  const ball = (p, rx, ry = rx, an = 0) => { c.beginPath(); c.ellipse(p[0], p[1], rx * s, ry * s, an, 0, 7); ink(); };
  const side = m ? 'r' : 'l', hit = k => k === side;
  const leg = q => { const k = hit(q) && w > 1, z = k ? e('lf') : 0, f = J(q + 'f'); seg(q + 'k', .047, q + 'f', .03 + z * .012); ball([f[0] + (q === 'l' ? -.012 : .012) * s * (1 - z), f[1] + .012 * s * (1 - z)], .05 + z * .022, .03 + z * .042); seg(q + 'p', .07, q + 'k', .05); };
  const arm = q => { const k = hit(q) && w < 2, z = k ? e('lh') : 0; seg(q + 's', .047, q + 'e', .038); seg(q + 'e', .038, q + 'h', .034 + z * .02); ball(J(q + 'h'), .058 + z * .05); };
  c.lineCap = c.lineJoin = 'round';
  const a = J('ls'), b = J('rs'), p = J('lp'), q = J('rp'), h = J('head'), mid = (u, v, t) => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t];
  const nk = mid(a, b, .5), W1 = mid(a, p, .72), W2 = mid(b, q, .72), pad = .05 * s;
  c.beginPath(); c.moveTo(nk[0] - .05 * s, nk[1] - .05 * s); c.quadraticCurveTo(a[0] - pad, a[1] - pad, a[0] - pad * 1.1, a[1] + .05 * s); c.quadraticCurveTo(W1[0] - pad * .6, W1[1] - .05 * s, W1[0] - pad * .25, W1[1]); c.quadraticCurveTo(p[0] - pad, p[1], p[0] - pad * 1.3, p[1] + .05 * s);
  c.quadraticCurveTo((p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + .1 * s, q[0] + pad * 1.3, q[1] + .05 * s); c.quadraticCurveTo(q[0] + pad, q[1], W2[0] + pad * .25, W2[1]); c.quadraticCurveTo(W2[0] + pad * .6, W2[1] - .05 * s, b[0] + pad * 1.1, b[1] + .05 * s); c.quadraticCurveTo(b[0] + pad, b[1] - pad, nk[0] + .05 * s, nk[1] - .05 * s); c.closePath(); ink();
  /* Drawing order never depends on the coming attack: at guard all four look exactly the same. */
  leg('l'); leg('r');
  c.beginPath(); c.moveTo(p[0] - .045 * s, p[1] - .085 * s); c.lineTo(q[0] + .045 * s, q[1] - .085 * s); c.strokeStyle = BG; c.lineWidth = .022 * s; c.stroke();
  const tilt = (h[0] - nk[0]) / s * 1.2; c.beginPath(); c.moveTo(nk[0], nk[1]); c.lineTo(h[0], h[1]); c.strokeStyle = WHITE; c.lineWidth = .075 * s; c.stroke();
  ball(h, .062, .08, tilt); c.beginPath(); c.moveTo(h[0] - .058 * s, h[1] - .024 * s); c.quadraticCurveTo(h[0], h[1] - .012 * s, h[0] + .058 * s, h[1] - .024 * s); c.strokeStyle = BG; c.lineWidth = .016 * s; c.stroke();
  for (const q of w < 2 && side === 'l' && ms > 200 ? ['r', 'l'] : ['l', 'r']) arm(q);
}
