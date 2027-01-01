'use strict';
/* Read the fight. Every moment below was looked at frame by frame (about 0.1 s apart).
   [fight, start, hit, side L/R, weapon H hand / G leg, x of left fighter, x of right fighter, what gave it away, where a kick lands h/b/l, defence B block / C hits back / M moves away]
   Times are seconds in the official ONE Championship video. */
const FILM = 'IEt5yM9wv_g';
const SIGN = { H: 'The shoulder and hip turn before the glove moves. Look there, not at the hands.', G: 'The hip opens and the weight goes to one leg before the foot leaves the floor.' };
const MOMENTS = [
  [1, 146.7, 148.25, 'R', 'H', .40, .62, 'He closes the distance step by step. One more step and he is in range.'],
  [2, 267.3, 268.95, 'R', 'H', .42, .56],
  [3, 354.2, 356.55, 'R', 'H', .55, .70, 'After the clinch breaks, he punches first. The danger is right after you let go.'],
  [4, 391.2, 392.65, 'L', 'H', .45, .62, 'The other man is stuck on the ropes. With no way back, the next punch lands.'],
  [5, 447.2, 448.85, 'L', 'H', .45, .60, 'He works in the corner and keeps his feet set. Set feet mean he will keep punching.'],
  [6, 482.0, 484.15, 'R', 'H', .38, .58, 'Long quiet, then a step in. The step is your signal.'],
  [7, 511.2, 512.5, 'L', 'H', .45, .68, 'He already landed one. The second comes while the other is still covering up.'],
  [8, 527.8, 528.95, 'L', 'H', .45, .60],
  [9, 540.0, 541.0, 'L', 'G', .35, .60, 'His arm drops and his hip turns over. That swing is a high kick.', 'h', 'B'],
  [10, 560.0, 561.3, 'R', 'H', .45, .62, 'Both punch. The one who stays balanced lands.', '', 'C'],
  [11, 612.6, 614.85, 'R', 'G', .42, .70, 'He puts a hand in the face first. The kick comes behind it.', 'h', 'B'],
  [11, 614.3, 615.35, 'R', 'G', .42, .66, 'The same leg again, straight after the first. After one kick, expect one more.', 'b'],
  [11, 615.5, 616.1, 'L', 'H', .45, .62, 'The kicker lands on one leg with his back to the ropes. That is the time to punch.'],
  [12, 644.9, 646.45, 'L', 'G', .35, .60, 'A small step to the side, then the hip comes through.'],
  [13, 663.3, 665.0, 'R', 'H', .30, .50, 'The other man sits in the corner. Nothing stops the next punch.'],
  [14, 697.6, 699.6, 'L', 'H', .35, .60, 'He lets the other reach first and answers over the top.', '', 'C'],
  [15, 761.9, 763.9, 'R', 'H', .48, .62],
  [16, 829.9, 831.85, 'L', 'H', .45, .68, 'The other man leans forward after his own attack. His head comes to the punch.'],
  [17, 850.1, 852.1, 'R', 'G', .28, .55, 'Back on the ropes he lifts the knee straight up. That is a push kick to make room.', 'b'],
  [17, 852.3, 853.35, 'L', 'H', .45, .58, 'The push kick is over and the leg comes down. Now he steps back in.'],
  [18, 1226.4, 1229.4, 'R', 'G', .35, .60, 'His hand lifts the guard. The kick goes under it.', 'b'],
  [19, 1313.4, 1314.8, 'R', 'H', .30, .62, 'The long lead hand only touches the guard. The real punch follows.'],
  [20, 1349.6, 1351.7, 'R', 'H', .45, .68, 'One leg in the air means the other man cannot move. Step in and punch.', '', 'C'],
  [21, 1379.5, 1380.85, 'L', 'H', .42, .60, 'He waits behind a straight arm until the head comes down.'],
  [22, 1433.1, 1435.1, 'R', 'H', .35, .62, 'He steps in behind a long lead hand.'],
  [22, 1436.4, 1438.35, 'L', 'H', .42, .58, 'They trade up close. The shorter punch gets there first.'],
  [23, 1459.1, 1460.5, 'R', 'G', .32, .65, 'Long arm in front, body leaning away. The low kick comes out of that lean.', 'l'],
  [23, 1460.7, 1462.05, 'R', 'H', .42, .60, 'The other man punches first and leaves his chin open. The answer comes at once.', '', 'C'],
  [24, 1621.8, 1623.55, 'R', 'G', .38, .55, 'Too close to punch. The leg comes up instead.', 'b'],
  [25, 1699.8, 1701.5, 'L', 'H', .45, .58, 'Both stand still and trade. The tighter guard wins.'],
  [26, 1715.1, 1716.0, 'L', 'H', .50, .62, 'The other man is in the corner. He has nowhere to go.'],
  [27, 1736.0, 1738.4, 'R', 'G', .35, .60, 'He reaches with one hand and swings the other arm back. That swing loads the kick.', 'b', 'B'],
  [27, 1739.4, 1741.75, 'L', 'H', .38, .65, 'He measures with the lead hand, then steps in with it.', '', 'B'],
  [27, 1741.9, 1743.25, 'L', 'H', .45, .58, 'He takes one and gives one back straight away. Do not admire your own punch.'],
  [28, 1775.1, 1777.2, 'L', 'G', .40, .62, 'He pushes off, leans away and kicks on the way out.', 'b', 'M'],
];
const NAMES = { 9: 'Korpai vs Jaopuenyai', 11: 'Isannuea vs Focus', 12: 'Jurai Ishii vs Har Ling Om', 17: 'Klarob vs Babak Haghi', 18: 'Aslamjon Ortikov vs Petsukumvit', 19: 'Prajanchai vs Joseph Lasiri', 20: 'Nueaphet vs Okuwaki', 22: 'Yodlekpet vs Donking', 23: 'Nahyan Mohammed vs Adam', 24: 'Asadula Imangazaliev vs Nong-O', 27: 'Nico Carrillo vs Nong-O' };
/* Every moment gives an attack question. Some also give a shot or a defence question. */
const SCENES = MOMENTS.flatMap(m => [{ m, q: 'who' }, ...(m[8] ? [{ m, q: 'where' }] : []), ...(m[9] ? [{ m, q: 'def' }] : [])]);
const seeded = str => { let h = 1779033703 ^ str.length; for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; };
/* 15 a day, each from another fight: 3 shot, 3 defence, 9 attack. The same date gives the same set. */
const daySet = (day, n, avoid) => {
  const r = seeded('reakshon' + day.toDateString()), mix = a => a.map(x => [r() + (avoid.includes(x) ? 1 : 0), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]), used = new Set(), out = [];
  const take = (a, k) => { for (const s of mix(a)) { if (k < 1) break; if (used.has(s.m[0])) continue; used.add(s.m[0]); out.push(s); k--; } };
  const of = q => SCENES.filter(s => s.q === q); take(of('def'), 3); take(of('where'), 3); take(of('who').filter(s => s.m[4] === 'G'), 2); take(of('who'), n - out.length);
  return out.map(x => [r(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
};
const todaysScenes = (day = new Date(), n = 15) => { let prev = [], d = new Date(day); d.setDate(d.getDate() - 6); for (let i = 0; i < 7; i++) { prev = daySet(d, n, prev); d.setDate(d.getDate() + 1); } return prev; };

/* The official YouTube player. It is never covered: between moments the whole player is put away. */
const TV = (() => {
  const T = { p: null, state: -1, err: 0, rate: 1, since: 0 }; let ready = null, c0 = -1, w0 = 0;
  T.load = () => ready ||= new Promise((ok, no) => { if (window.YT?.Player) return ok(); window.onYouTubeIframeAPIReady = ok; const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => { ready = null; no(new Error('tv')); }; document.head.append(s); setTimeout(() => window.YT?.Player || (ready = null, no(new Error('tv'))), 12000); });
  T.open = async (id, start) => {
    await T.load(); T.state = -1; T.err = 0; T.close(); $('#tv').hidden = false; const h = document.createElement('div'); $('#tv').append(h);
    await new Promise((ok, no) => { T.p = new YT.Player(h, { videoId: id, width: '100%', height: '100%', host: 'https://www.youtube.com', playerVars: { start: Math.max(0, Math.floor(start)), autoplay: 1, mute: 1, playsinline: 1, controls: 0, disablekb: 1, fs: 0, rel: 0, iv_load_policy: 3, cc_load_policy: 0, origin: location.origin }, events: { onReady: () => { T.p.mute(); T.p.playVideo(); ok(); }, onStateChange: e => { T.state = e.data; if (e.data === 1 && !T.since) T.since = performance.now(); }, onError: e => { T.err = e.data || 1; ok(); } } }); setTimeout(() => no(new Error('tv')), 15000); });
  };
  /* Film time now. The player reports in steps, so the gap is filled with our own clock. */
  T.now = () => { const c = T.p.getCurrentTime(), w = performance.now(); if (c !== c0) { c0 = c; w0 = w; } return T.state === 1 ? c + Math.min(.3, (w - w0) / 1000) * T.rate : c; };
  T.speed = r => { T.rate = r; try { T.p.setPlaybackRate(r); } catch (e) { } };
  T.go = t => { T.p.seekTo(Math.max(0, t), true); if (T.state !== 1) T.p.playVideo(); };
  /* Get the first fight ready, out of sight, while the game is being explained. Never while another game is timed. */
  T.warm = () => T.opening ||= T.open(FILM, todaysScenes()[0].m[1] - 5).catch(() => { }).finally(() => { T.opening = null; });
  T.show = on => { $('#tv').classList.toggle('on', on); };
  T.close = () => { try { T.p?.destroy(); } catch (e) { } T.p = null; c0 = -1; T.since = 0; $('#tv').innerHTML = ''; T.show(false); };
  return T;
})();

Games.read = async (N = 15) => {
  const A = Arena, c = A.c, tv = $('#tv'), tall = A.H > A.W;
  const again = S.sessions.filter(s => new Date(s.ts).toDateString() === new Date().toDateString()).flatMap(s => s.games || []).filter(r => r.g === 'read').length;
  const list = todaysScenes().slice(0, N); if (again) shuffle(list);
  const until = async (f, ms) => { const t0 = await A.frame(); for (let t = t0; !f(); t = await A.frame()) if (t - t0 > ms) return false; return true; };
  const top = tall ? 15 * A.u : 11 * A.u, foot = tall ? 42 * A.u : 17 * A.u, w = Math.min(A.W - (tall ? 0 : 6 * A.u), (A.H - top - foot) * 16 / 9), h = w * 9 / 16, x0 = (A.W - w) / 2, y0 = tall ? Math.max(top, (A.H - h - foot) / 2) : top, yt = y0 + h;
  Object.assign(tv.style, { left: x0 + 'px', top: y0 + 'px', width: w + 'px', height: h + 'px' });
  const wrap = (s, y, size, f = WHITE, wide = A.W - 10 * A.u) => { c.font = `500 ${size * A.u}px "Red Hat Text", system-ui, sans-serif`; c.fillStyle = f; c.textAlign = 'center'; c.textBaseline = 'middle'; const l = []; let r = ''; for (const q of s.split(' ')) { if (r && c.measureText(r + ' ' + q).width > Math.min(wide, 120 * A.u)) { l.push(r); r = q; } else r = r ? r + ' ' + q : q; } l.push(r); l.forEach((q, i) => c.fillText(q, A.cx, y + i * size * 1.4 * A.u)); };
  const box = (x, y, bw, bh, r, fill, line) => { c.beginPath(); c.roundRect(x, y, bw, bh, r); if (fill) { c.fillStyle = fill; c.fill(); } if (line) { c.strokeStyle = line; c.lineWidth = .3 * A.u; c.stroke(); } };
  const tx = tall ? 4.6 : 3.4, sm = tall ? 3.9 : 2.7;
  const base = (i, head, say, fr = true) => { A.prog = i / N; A.base(); A.text(head, A.cx, y0 - (tall ? 7 : 5) * A.u, tall ? 5.6 : 4.2); if (fr) box(x0, y0, w, h, tall ? 0 : 2 * A.u, '#121a1b', null); if (say) wrap(say, yt + 6 * A.u, tx, WHITE); };
  /* The spots light up where the fighters stood. Wide enough for a fast fingertip. */
  const spots = s => {
    const [, , , , , xl, xr] = s.m, r = Math.min(h * .15, 10 * A.u);
    if (s.q === 'def') return ['Block', 'Hit back', 'Move away'].map((n, i) => ({ n, x: x0 + w * (.2 + .3 * i), y: y0 + h * .5, r: r * 1.15 }));
    if (s.q === 'where') { const x = s.m[3] === 'L' ? xr : xl; return ['Head', 'Body', 'Leg'].map((n, i) => ({ n, x: x0 + w * x, y: y0 + h * (.19 + .31 * i), r })); }
    const gap = Math.max(.36, xr - xl), m = Math.min(.68, Math.max(.32, (xl + xr) / 2)), a = m - gap / 2, b = m + gap / 2;
    return [['Hand', a, .33], ['Leg', a, .73], ['Hand', b, .33], ['Leg', b, .73]].map(q => ({ n: q[0], x: x0 + w * q[1], y: y0 + h * q[2], r }));
  };
  const key = s => s.q === 'def' ? 'BCM'.indexOf(s.m[9]) : s.q === 'where' ? 'hbl'.indexOf(s.m[8]) : (s.m[3] === 'R' ? 2 : 0) + (s.m[4] === 'G' ? 1 : 0);
  const draw = (P, lit = -1, mine = -1, glow = 1) => P.forEach((p, i) => {
    const on = i === lit; c.globalAlpha = lit >= 0 && !on && i !== mine ? .35 : 1;
    if (!on) { const g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 1.35); g.addColorStop(0, 'rgba(157,191,174,.26)'); g.addColorStop(1, 'rgba(157,191,174,0)'); c.fillStyle = g; c.beginPath(); c.arc(p.x, p.y, p.r * 1.35 * glow, 0, 7); c.fill(); }
    A.disc(p.x, p.y, p.r, on ? WHITE : '#263536'); A.ring(p.x, p.y, p.r, on ? WHITE : ACC, .35); A.text(p.n, p.x, p.y, (p.n.length > 6 ? .30 : .38) * p.r / A.u, on ? BG : WHITE); c.globalAlpha = 1;
  });
  const ASK = s => s.q === 'def' ? `What does the ${(s.m[9] === 'C' ? s.m[3] === 'R' : s.m[3] === 'L') ? 'right' : 'left'} fighter do?` : s.q === 'where' ? 'Where does the kick go?' : 'Who strikes, and with what?';
  const TOLD = s => { const who = s.m[3] === 'L' ? 'Left fighter' : 'Right fighter'; return s.q === 'def' ? { B: 'He blocks.', C: 'He hits back.', M: 'He moves away.' }[s.m[9]] : s.q === 'where' ? { h: 'Kick to the head.', b: 'Kick to the body.', l: 'Kick to the leg.' }[s.m[8]] : `${who}, ${s.m[4] === 'H' ? 'hand' : 'leg'}.`; };
  tv.hidden = false; let lead = .3, run = 0, n = 0, right = 0, late = 0; const leads = [], rts = [], tally = { who: [0, 0], where: [0, 0], def: [0, 0] };
  try {
    base(0, 'Getting the fights ready', 'You will see 15 short moments. Each one cuts out just before it happens. Then touch the right spot.');
    if (TV.opening) await TV.opening; if (!TV.p || TV.err) await TV.open(FILM, list[0].m[1] - 5); const t0 = performance.now();
    const ok = await until(() => { if (!TV.err && performance.now() - t0 > 7000 && !tv.classList.contains('on')) { TV.show(true); base(0, 'If it does not start, touch the picture', ''); } return TV.err || TV.state === 1 && TV.p.getCurrentTime() > .3; }, 45000);
    if (!ok || TV.err) { const e = new Error('tv'); e.code = TV.err; throw e; }
    if (tv.classList.contains('on')) { TV.show(false); base(0, 'Getting ready', ''); }
    await until(() => performance.now() - TV.since > 3200, 4000); // the player shows its title at first. Wait, out of sight, until it is gone
    for (const s of list) {
      const [f, a, hit] = s.m, L = Math.min(lead, hit - a - .6), cut = hit - L, P = spots(s), good = key(s);
      base(n, `${n + 1} of ${N}`, ASK(s)); TV.speed(1); TV.go(a - .5);
      if (!await until(() => TV.state === 1 && TV.now() >= a - .05 && TV.now() < cut, 20000)) throw new Error('tv');
      TV.show(true); if (!await until(() => TV.now() >= cut, 20000)) throw new Error('tv');
      TV.show(false); A.clear(); const q0 = await A.frame(); base(n, ASK(s), ''); draw(P); A.cue = { box: P.map(p => [p.x, p.y]), good, t0: q0 };
      let k = null, pickd = -1; for (let t = q0; t - q0 < 3000; t = await A.frame()) { k = A.take('d'); if (!k) continue; pickd = P.findIndex(p => Math.hypot(k.x - p.x, k.y - p.y) < p.r * 1.25); if (pickd >= 0) break; }
      A.cue = null; const rt = pickd >= 0 ? k.t - q0 - A.lag : null, yes = pickd === good; n++; leads.push(L * 1000); tally[s.q][1]++;
      if (yes) { right++; rts.push(rt); tally[s.q][0]++; } else if (pickd < 0) late++;
      if (yes) { if (++run === 2) { run = 0; lead = Math.min(.7, lead + .08); } } else { run = 0; lead = Math.max(.1, lead - .08); }
      /* show what really happened, at half speed, with the sign that gave it away */
      const told = (yes ? 'Yes. ' : pickd < 0 ? 'Too late. ' : 'No. ') + TOLD(s);
      TV.speed(.5); TV.go(hit - 1.1); const s0 = await A.frame();
      base(n, told, s.m[7] || SIGN[s.m[4]]); draw(P, good, pickd); await until(() => performance.now() - s0 > 900 && TV.state === 1 && TV.now() >= hit - .95 && TV.now() < hit + .3, 8000);
      base(n, told, s.m[7] || SIGN[s.m[4]]); if (NAMES[f]) wrap(NAMES[f], A.H - 5 * A.u, sm, MUTE); TV.show(true); await until(() => TV.now() >= hit + .5, 6000); TV.show(false);
      base(n, told, s.m[7] || SIGN[s.m[4]]); await A.hold(500);
    }
    const v = mean(leads.slice(-8)), acc = right / n, part = q => `${tally[q][0]} of ${tally[q][1]}`, weak = Object.keys(tally).filter(q => tally[q][1]).sort((x, y) => tally[x][0] / tally[x][1] - tally[y][0] / tally[y][1])[0];
    return pack(acc >= .3 ? v : null, { rts, n, acc, why: acc >= .3 ? '' : 'Too few right calls to measure. That is normal at first. Watch hips and shoulders and go again.', sub: [['Attack', part('who'), ''], ['Shot selection', part('where'), ''], ['Defence', part('def'), ''], ['Decision time', R(med(rts)), 'ms'], ['Too late', late, ''], ['Work on next', acc === 1 ? 'Nothing missed' : { who: 'Seeing who starts', where: 'Where kicks go', def: 'Defence' }[weak], '']] });
  } finally { TV.close(); tv.hidden = true; }
};
