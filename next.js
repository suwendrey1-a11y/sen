'use strict';
/* What next: a build-up, then the picture stops as the last action starts. Five answers.
   The set is made from the date, so each day has its own 15. A second go on the same day gives a new set. */
const NEXT = ['Left punch', 'Right punch', 'Left kick', 'Right kick', 'Feint'];
const seeded = str => { let h = 1779033703 ^ str.length; for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return () => { h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const todaysSet = (n = 15, day = new Date()) => {
  const key = day.toDateString(), go = S.sessions.filter(s => new Date(s.ts).toDateString() === key).flatMap(s => s.games || []).filter(r => r.g === 'next').length, r = seeded(key + '#' + go);
  const one = a => a[r() * a.length | 0], ends = [...Array(n)].map((_, i) => i % 5); for (let i = n; i > 1;) { const j = r() * i-- | 0;[ends[i], ends[j]] = [ends[j], ends[i]]; }
  const seen = new Set(), out = [];
  for (const end of ends) for (let tries = 0; ; tries++) {
    const lead = [...Array(1 + (r() * 3 | 0))].map(() => one(['f0', 'f1', 'f2', 'f3', 'p0', 'p1', 'in', 'out', 'side'])), w = end < 4 ? end : r() * 4 | 0, sig = lead.join() + w + end;
    if (seen.has(sig) && tries < 50) continue; seen.add(sig); out.push({ lead, end, w, sp: .9 + r() * .3, cut: 180 + r() * 70, gaps: lead.map(() => 140 + r() * 360), sig }); break;
  }
  return out;
};

Games.next = async (N = 15) => {
  const A = Arena, s = Math.min(A.H * .5, A.W * .78), cx = A.cx, cy = A.H * .5 + s * .04, r = 8 * A.u, gap = Math.min(s * .62, A.W / 2 - r - A.u);
  const Z = [[cx - gap, cy - s * .36], [cx + gap, cy - s * .36], [cx - gap, cy + s * .24], [cx + gap, cy + s * .24], [cx, A.H - 10 * A.u]];
  const label = (i, on, txt) => { const [x, y] = Z[i]; on ? A.disc(x, y, r, WHITE) : A.ring(x, y, r); const w = (txt || NEXT[i]).split(' '); w.forEach((q, j) => A.text(q, x, y + (j - (w.length - 1) / 2) * 3.4 * A.u, 2.9, on ? BG : WHITE)); };
  const scene = (lit = -1, txt) => { A.base(); NEXT.forEach((_, i) => label(i, i === lit, i === lit && txt)); };
  const ease = x => x * x * (3 - 2 * x), rts = []; let wrong = 0, bad = 0, n = 0, bit = 0; const list = todaysSet(N);
  for (const q of list) {
    A.prog = n / list.length; let k = 1, x = 0;
    const draw = (w, ms, fake, sc = k, dx = x) => { scene(); fighter(A.c, cx + dx * s, cy, s * sc, w, ms, 0, fake); };
    const move = (ms, f) => A.hold(ms, dt => f(Math.min(1, dt / ms)));
    await A.hold(500, () => draw(0, 0, false));
    for (let i = 0; i < q.lead.length; i++) {
      const a = q.lead[i], w = +a[1] || 0;
      if (a[0] === 'f') await move(440 / q.sp, p => draw(w, 230 * (p < .5 ? p * 2 : 2 - p * 2), true));
      else if (a[0] === 'p') { await move(520 / q.sp, p => draw(w, 520 * p, false)); await move(400 / q.sp, p => draw(w, 520 * (1 - p), false)); }
      else { const k0 = k, x0 = x, k1 = a === 'in' ? 1.06 : a === 'out' ? .95 : k, x1 = a === 'side' ? (x0 > 0 ? -.05 : .05) : x; await move(320 / q.sp, p => draw(0, 0, false, k0 + (k1 - k0) * ease(p), x0 + (x1 - x0) * ease(p))); k = k1; x = x1; }
      await A.hold(q.gaps[i], () => draw(0, 0, false));
    }
    const fake = q.end === 4, t0 = await A.frame(); let t = t0, jit = false, early = null; A.clear();
    while (t - t0 < q.cut) { draw(q.w, (t - t0) * q.sp, fake); t = await A.frame(); if (A.dt > A.period * 2.2) jit = true; if (early = A.take('d')) break; }
    const a = early ? { k: early, rt: early.t - t0 - q.cut - A.lag } : await A.answer(() => { scene(); A.text('What next?', cx, cy - s * .1, 6); }, 2500, { x: Z[q.end][0], y: Z[q.end][1] });
    if (jit) bad++;
    n++; const g = a.k ? near(a.k, Z).i : -1, ok = g === q.end; if (ok) rts.push(Math.max(1, a.rt)); else { wrong++; if (fake) bit++; }
    const why = !ok && !a.k ? 'Too slow' : fake ? 'Hips stayed still: a feint' : q.w < 2 ? 'Hips and shoulder turned: a real punch' : 'Hips shifted, knee came up: a real kick';
    await A.hold(ok ? 1000 : 1500, dt => { scene(q.end, ok ? 'Yes' : 'This one'); fighter(A.c, cx + x * s, cy, s * k, q.w, fake ? 230 * Math.max(0, dt < 230 ? dt / 230 : 2 - dt / 230) : Math.min(520, dt), 0, fake); A.text(why, cx, 5 * A.u, 3.2); });
  }
  const m = med(rts), acc = (n - wrong) / n;
  return pack(rts.length >= 4 ? m / acc : null, { rts, n, bad: 0, acc, why: rts.length >= 4 ? '' : 'Too few right calls to measure. Watch the hips and take your time.', sub: [['Right calls', (n - wrong) + ' of ' + n, ''], ['Decision time', R(m), 'ms'], ['Feints you bit on', bit + ' of ' + list.filter(q => q.end === 4).length, '']] });
};
