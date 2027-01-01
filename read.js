'use strict';
/* Read the fight. Every moment was looked at frame by frame (about 0.1 to 0.3 s apart). Times are seconds in the official ONE Championship video.
   a start, g the sign first shows, h first contact, s who strikes first (L/R), w H hand / G leg, x where they stand, c their shorts [left, right], t where a kick lands. */
const FILM = 'IEt5yM9wv_g';
const SHORTS = { Blue: '#6f97c2', Red: '#c0636b', White: '#e6ece9', Black: '#3b494b', Yellow: '#d2ae57', Purple: '#9480bd', Green: '#62a07b', Pink: '#cf7fa0', Grey: '#98a5a6', 'Dark hair': '#4a3d38', 'Red hair': '#b5704a' };
const id = h => 'f' + Math.round(h * 100);
/* A strike comes. Touch the man who starts it. */
const H = (f, a, g, h, s, w, x, c, sign, next, t) => ({ id: id(h), k: 'live', f, a, g, h, s, w, x, c, sign, next, t });
/* Nothing comes. Keep your hand still. */
const Q = (f, a, b, c, x) => ({ id: 'q' + Math.round(a * 100), k: 'quiet', f, a, h: b, c, x });
/* One man attacks. What does the other do? Blocks (B) or hits back (C). by = who attacks, who = who answers */
const D = (f, a, h, by, who, does, d, sign, next) => ({ id: 'd' + Math.round(h * 100), k: 'def', f, a, h, by, who, does, d, sign, next });
const MOMENTS = [
  H(51, 67, 67.6, 67.95, 'L', 'G', [.33, .55], ['White', 'Red'], 'His arm swings back first.', 'Arm swings back: the leg follows on that side.', 'h'),
  H(52, 115.6, 116.6, 117, 'L', 'G', [.24, .48], ['Pink', 'White'], 'He dips, then springs in with the knee.', 'A sudden dip close by means a knee. Frame or step back.'),
  H(1, 146.7, 147.85, 148.25, 'R', 'H', [.40, .62], ['Blue', 'Red'], 'One more step and he is in range.', 'When he takes the last step, move or hit first.'),
  H(53, 164.7, 165.25, 165.5, 'R', 'H', [.22, .65], ['Blue', 'Black'], 'His weight goes to the front foot.', 'Weight forward: the long punch is coming.'),
  H(54, 262.75, 263.75, 264, 'L', 'H', [.28, .68], ['White', 'Green'], 'He bends his knees and drops low.', 'He goes low to come in. Be ready to step back.'),
  H(6, 482, 483.8, 484.15, 'R', 'H', [.38, .58], ['Yellow', 'Black'], 'A long quiet, then a step in.', 'A quiet man who suddenly steps is about to punch.'),
  H(9, 539.8, 540.55, 541, 'L', 'G', [.35, .60], ['Purple', 'Black'], 'His arm drops and his hip turns.', 'Arm drops, hip turns: guard your head.', 'h'),
  H(11, 614.35, 614.95, 615.35, 'R', 'G', [.42, .66], ['Black', 'Purple'], 'The same leg loads again.', 'After one kick, be ready for the same one.', 'b'),
  H(12, 644.9, 646, 646.45, 'L', 'G', [.35, .60], ['Black', 'Yellow'], 'A small step to the side opens his hip.', 'A small step to the side often means a kick.'),
  H(55, 729.65, 730.3, 730.65, 'R', 'G', [.28, .72], ['Blue', 'Purple'], 'He leans back and the knee rises.', 'He leans back: the leg is coming, not the hand.'),
  H(55, 742.25, 742.75, 743.1, 'R', 'G', [.45, .62], ['Blue', 'Purple'], 'The knee lifts before the kick opens.', 'Knee up close by: bring your guard high.', 'h'),
  H(56, 875.9, 876.75, 877.1, 'L', 'G', [.42, .62], ['Pink', 'White'], 'He waits, then steps up into the knee.', 'Long wait at close range: watch for the knee.'),
  H(18, 1227.5, 1229, 1229.4, 'R', 'G', [.35, .60], ['Red', 'White'], 'His hand lifts the guard first.', 'Hand high, kick low. Keep your elbow down.', 'b'),
  H(19, 1313.5, 1314.2, 1314.8, 'R', 'H', [.30, .62], ['Blue', 'Green'], 'The front hand touches. The real punch follows.', 'When he touches your guard, the other hand is next.'),
  H(57, 1365, 1365.9, 1366.2, 'L', 'G', [.40, .62], ['White', 'Yellow'], 'He stands still, then the hip turns.', 'Hands stay busy in front while the kick goes high.', 'h'),
  H(22, 1433.1, 1434.5, 1435.1, 'R', 'H', [.35, .62], ['White', 'Yellow'], 'He steps in behind a long front hand.', 'Look past the front hand, at the back shoulder.'),
  H(23, 1459.1, 1460.1, 1460.5, 'R', 'G', [.32, .65], ['Red', 'White'], 'His body leans away from the kick.', 'He leans back: watch your front leg.', 'l'),
  H(58, 1590.65, 1591.3, 1591.5, 'L', 'H', [.28, .52], ['Purple', 'White'], 'His head goes down as he jumps in.', 'Head drops and he comes in: step off to the side.'),
  H(58, 1603.9, 1604.75, 1605.1, 'L', 'G', [.38, .60], ['Grey', 'Purple'], 'Back near the ropes, he kicks to make room.', 'A man with no space will kick or push.'),
  H(27, 1739.9, 1740.65, 1740.8, 'L', 'H', [.34, .60], ['Purple', 'Red'], 'The front hand goes out to measure.', 'After a measuring hand, expect the step and the punch.'),
  H(28, 1775.1, 1776.75, 1777.2, 'L', 'G', [.40, .62], ['Red', 'White'], 'He pushes off and leans away.', 'When he pushes you off, step back or block low.', 'b'),
  H(30, 1912.5, 1913.2, 1914.05, 'R', 'H', [.35, .52], ['Black', 'White'], 'The first punch turns his body for the next.', 'Left, then right. Expect the other hand.'),
  H(59, 2081.4, 2082, 2082.3, 'L', 'H', [.33, .74], ['White', 'Black'], 'He backs up to the ropes, then jumps out.', 'Ropes behind a man can throw him at you.'),
  H(32, 2111.6, 2113.15, 2113.6, 'L', 'G', [.38, .58], ['Black', 'White'], 'He leans back and the knee comes up.', 'Knee up means a kick. Move, or bring an elbow down.', 'b'),
  H(34, 2149.85, 2150.6, 2150.85, 'L', 'H', [.38, .66], ['Black', 'Red'], 'He turns his shoulder in first.', 'The shoulder is the signal. The glove is late news.'),
  H(34, 2155.6, 2156.45, 2156.75, 'L', 'H', [.25, .68], ['Black', 'Red'], 'He drops his weight, then goes.', 'He sinks a little before he comes in. That is your time.'),
  H(60, 2295.1, 2295.65, 2295.95, 'R', 'H', [.33, .72], ['Dark hair', 'Red hair'], 'He runs in with his hands already up.', 'Fast steps from far away: meet him or turn off.'),
  H(61, 2556.95, 2557.55, 2557.85, 'R', 'H', [.33, .64], ['Black', 'Red'], 'The distance closes in one step.', 'The step is the start of the punch.'),
  H(62, 2679.85, 2680.75, 2681, 'L', 'H', [.25, .68], ['Black', 'White'], 'Head low, then a big step in.', 'Head goes down: the punch comes from below your eyes.'),
  H(62, 2681.6, 2682.05, 2682.4, 'L', 'G', [.38, .62], ['Black', 'White'], 'The hands reach out. The leg follows.', 'Busy hands often hide a kick.'),
  H(63, 2823.5, 2824.15, 2824.4, 'R', 'H', [.23, .48], ['White', 'Red'], 'He walks in, chest first.', 'He walks you down: move before he sets his feet.'),
  H(63, 2825.25, 2826.05, 2826.3, 'R', 'H', [.30, .58], ['White', 'Red'], 'The other man has run out of room.', 'Feel the ropes? Turn out before the next punch.'),
  H(64, 2888, 2889, 2889.3, 'R', 'G', [.28, .70], ['Red', 'Black'], 'His shoulder pulls back and the hip opens.', 'Shoulder pulls back: cover your ribs.', 'b'),
  H(65, 2982.2, 2982.9, 2983.15, 'R', 'H', [.45, .66], ['White', 'Red'], 'He lifts the elbow before he throws.', 'Elbow comes up first. Cover and turn.'),
  H(66, 3089.75, 3090.3, 3090.6, 'R', 'G', [.35, .74], ['Black', 'Red'], 'Near the ropes, the knee rises straight up.', 'Knee straight up: a push kick is coming.', 'b'),
  H(67, 3128.95, 3129.5, 3129.7, 'R', 'H', [.20, .67], ['Red', 'Black'], 'He has the other man on the ropes.', 'On the ropes, step to the side first.'),

  Q(68, 347.55, 349.55, ['White', 'Yellow'], [.34, .62]),
  Q(56, 874, 875.1, ['Pink', 'White'], [.42, .60]),
  Q(69, 903.95, 904.95, ['White', 'Red'], [.34, .54]),
  Q(18, 1226.75, 1228, ['Red', 'White'], [.34, .70]),
  Q(58, 1578.05, 1578.95, ['Black', 'Purple'], [.33, .68]),
  Q(70, 1713.55, 1714.65, ['Green', 'Blue'], [.38, .70]),
  Q(27, 1739, 1740.5, ['Purple', 'Red'], [.32, .62]),
  Q(34, 2154.95, 2156.25, ['Black', 'Red'], [.25, .70]),
  Q(38, 2377.6, 2378.6, ['Red', 'White'], [.25, .62]),
  Q(71, 2807.6, 2808.6, ['Yellow', 'Red'], [.32, .52]),
  Q(64, 2886.95, 2888.45, ['Red', 'Black'], [.20, .72]),

  D(8, 527.7, 528.95, 'Purple', 'Red', 'punches', 'C', 'Purple is still close. His hands are out.', 'Cover, then hit back at once.'),
  D(10, 560, 561.3, 'Purple', 'White', 'reaches', 'C', 'White stays on both feet.', 'His reach is your opening.'),
  D(14, 697.6, 699.6, 'Purple', 'White', 'reaches', 'C', 'A reaching arm is not a guarding arm.', 'When his hand leaves his chin, go over it.'),
  D(20, 1349.6, 1351.7, 'Yellow', 'White', 'kicks', 'C', 'On one leg you cannot step away.', 'His kick is your moment to step in.'),
  D(23, 1460.7, 1462.05, 'Red', 'White', 'punches', 'C', 'Red leaves his chin open.', 'The best time to hit is right after he does.'),
  D(29, 1819.6, 1820.65, 'Black', 'White', 'reaches', 'C', 'The long arm pulls Black forward.', 'A long reach means a short way to his chin.'),
  D(37, 2333.5, 2335.35, 'Blue', 'Purple', 'swings wide', 'C', 'The straight way is shorter.', 'When he swings wide, go through the middle.'),
  D(38, 2380.5, 2381.8, 'White', 'Red', 'reaches', 'C', 'Red takes his head off the line.', 'Slip and hit together.'),
  D(9, 539.8, 541, 'Purple', 'Black', 'kicks', 'B', 'The arm drop gave Black time.', 'You see the hip, you get your arms up.'),
  D(27, 1736, 1738.4, 'Red', 'Purple', 'kicks', 'B', 'Purple saw the arm swing back.', 'Arm swings back: close your side.'),
  D(27, 1739.9, 1741.75, 'Purple', 'Red', 'steps in and punches', 'B', 'The measuring hand warned Red.', 'A good block is the start. The next one is coming.'),
];
const cap = s => s[0].toUpperCase() + s.slice(1);
/* What you have seen and missed so far, from your own saved sessions. */
const readLog = () => { const l = {}; for (const s of S.sessions) for (const g of s.games || []) if (g.g === 'fight') for (const [i, q, ok] of g.seen || []) { const e = l[i + q] ||= { last: 0, ok: 1 }; e.last = s.ts; e.ok = ok; } return l; };
/* Today's fifteen: 8 strikes, 3 where nothing comes, 2 kicks to place, 2 defences.
   What you missed comes back first, then what you have not seen, then what you saw longest ago. The order is mixed, so you can never know what is next. */
const todaysScenes = () => {
  const log = readLog(), out = [], f = {}, seed = new Date().getDate();
  const take = (q, l, n) => {
    const r = l.map((m, i) => ({ m, q, e: log[m.id + q], i: (i * 7 + seed) % l.length })).sort((a, b) => (a.e && !a.e.ok ? 0 : 1) - (b.e && !b.e.ok ? 0 : 1) || (a.e?.last || 0) - (b.e?.last || 0) || a.i - b.i);
    for (const strict of [1, 0]) for (const s of r) { if (n < 1) return; if (out.includes(s) || out.some(o => Math.abs(o.m.h - s.m.h) < 1.3) || strict && (f[s.m.f] || 0) >= (q === 'quiet' ? 2 : 1)) continue; f[s.m.f] = (f[s.m.f] || 0) + 1; s.back = !!s.e && !s.e.ok; out.push(s); n--; }
  };
  const block = MOMENTS.filter(m => m.d === 'B'), hit = MOMENTS.filter(m => m.d === 'C');
  take('def', block, 1); take('def', hit, 1); take('where', MOMENTS.filter(m => m.t && m.t !== 'b'), 1); take('where', MOMENTS.filter(m => m.t), 1); take('quiet', MOMENTS.filter(m => m.k === 'quiet'), 3); take('live', MOMENTS.filter(m => m.k === 'live'), 8);
  /* mixed, but it starts with a live strike and never gives two of the other kinds in a row */
  for (let i = 0; i < 400; i++) { shuffle(out); if (out[0].q === 'live' && out.every((s, k) => !k || s.q === 'live' || s.q !== out[k - 1].q)) break; }
  return out;
};

/* The official YouTube player. It is never covered: between moments the whole player is put away.
   It does not react to touch, because a touch is what brings up YouTube's own pause button. */
const TV = (() => {
  const T = { p: null, state: -1, err: 0, rate: 1, since: 0 }; let ready = null, c0 = -1, w0 = 0;
  T.load = () => ready ||= new Promise((ok, no) => { if (window.YT?.Player) return ok(); window.onYouTubeIframeAPIReady = ok; const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => { ready = null; no(new Error('tv')); }; document.head.append(s); setTimeout(() => window.YT?.Player || (ready = null, no(new Error('tv'))), 12000); });
  T.open = async (id, start) => {
    await T.load(); T.state = -1; T.err = 0; T.close(); $('#tv').hidden = false; const h = document.createElement('div'); $('#tv').append(h);
    await new Promise((ok, no) => {
      T.p = new YT.Player(h, { videoId: id, width: '100%', height: '100%', host: 'https://www.youtube.com', playerVars: { start: Math.max(0, Math.floor(start)), autoplay: 1, mute: 1, playsinline: 1, controls: 0, disablekb: 1, fs: 0, rel: 0, iv_load_policy: 3, cc_load_policy: 0, origin: location.origin },
        events: { onReady: () => { T.p.mute(); T.p.playVideo(); ok(); }, onStateChange: e => { T.state = e.data; if (e.data === 1 && !T.since) T.since = performance.now(); }, onError: e => { T.err = e.data || 1; ok(); } } }); setTimeout(() => no(new Error('tv')), 15000);
    });
  };
  /* Film time now. The player reports in steps, so the gap is filled with our own clock. */
  T.now = () => { const c = T.p.getCurrentTime(), w = performance.now(); if (c !== c0) { c0 = c; w0 = w; } return T.state === 1 ? c + Math.min(.3, (w - w0) / 1000) * T.rate : c; };
  T.speed = r => { T.rate = r; try { T.p.setPlaybackRate(r); } catch (e) { } };
  T.go = t => { T.p.seekTo(Math.max(0, t), true); if (T.state !== 1) T.p.playVideo(); };
  /* Get the first fight ready, out of sight, while the game is being explained. Never while another game is timed. */
  T.warm = () => T.opening ||= T.open(FILM, (T.list = todaysScenes())[0].m.a - 5).catch(() => { }).finally(() => { T.opening = null; });
  T.show = on => { $('#tv').classList.toggle('on', on); $('#quit').classList.toggle('away', on); };
  T.close = () => { try { T.p?.destroy(); } catch (e) { } T.p = null; c0 = -1; T.since = 0; $('#tv').innerHTML = ''; T.show(false); };
  return T;
})();


Games.fight = async () => {
  const A = Arena, c = A.c, tv = $('#tv'), pre = $('#pre'), say = $('#say'), pads = $('#pads'), tall = A.H > A.W, LEAD = 1.5;
  const list = TV.list || todaysScenes(), N = list.length; TV.list = null;
  const until = async (f, ms) => { const t0 = await A.frame(); for (let t = t0; !f(); t = await A.frame()) if (t - t0 > ms) return false; return true; };
  /* One screen that never changes: picture, one line, pads. */
  const padH = tall ? Math.min(190, A.H * .2) : Math.min(132, A.H * .17), lineH = tall ? 168 : 104, side = tall ? 14 : 24, top = tall ? Math.max(70, A.H * .1) : 20;
  const w = Math.min(A.W - (tall ? 0 : 48), (A.H - top - lineH - padH - 24) * 16 / 9), h = w * 9 / 16, x0 = (A.W - w) / 2, y0 = top, pw = tall ? A.W - 2 * side : Math.max(w, 640), px = (A.W - pw) / 2, py = tall ? y0 + h + lineH : A.H - padH - 24;
  for (const e of [tv, pre]) Object.assign(e.style, { left: x0 + 'px', top: y0 + 'px', width: w + 'px', height: h + 'px' });
  Object.assign(say.style, { left: px + 'px', top: y0 + h + 'px', width: pw + 'px', height: py - y0 - h + 'px' });
  Object.assign(pads.style, { left: px + 'px', top: py + 'px', width: pw + 'px', height: padH + 'px' });
  const base = i => { A.prog = i / N; A.base(); c.beginPath(); c.roundRect(x0, y0, w, h, tall ? 0 : 18); c.fillStyle = '#131c1d'; c.fill(); };
  const put = (e, html) => { if (e.dataset.h === html) return; e.dataset.h = html; e.innerHTML = html; e.hidden = !html; };
  const line = (big, small = '') => put(say, big ? `<div><h2>${big}</h2>${small ? `<p>${small}</p>` : ''}</div>` : '');
  const setPads = l => { put(pads, l.map(p => `<div${p.c ? ` style="--k:${p.c}"` : ''}>${p.c ? '<i></i>' : ''}${p.n}</div>`).join('')); pads.className = ''; };
  const lit = (good, mine = -1) => [...pads.children].forEach((e, i) => { e.className = i === good ? 'good' : i === mine ? 'mine' : good >= 0 || mine >= 0 ? 'dim' : ''; });
  const jump = async (t, lead = LEAD) => { TV.go(t - lead); if (!await until(() => { const n = TV.state === 1 ? TV.now() : -9; return n >= t - lead - .6 && n < t + 1.6; }, 20000)) throw new Error('tv'); if (!await until(() => TV.now() >= t, 20000)) throw new Error('tv'); };
  const reach = async t => { if (!await until(() => TV.now() >= t, 20000)) throw new Error('tv'); };

  const old = vals('fight').slice(-3).map(x => x.v), early = Math.min(.6, .3 + .1 * old.filter(x => x >= 12).length); // three good days in a row: the stopped clips end earlier
  let n = 0, right = 0; const leads = [], seen = [], tally = { live: [0, 0], quiet: [0, 0], where: [0, 0], def: [0, 0] };
  tv.hidden = false; for (const e of [say, pre, pads]) { e.hidden = true; e.dataset.h = ''; }
  try {
    base(0); put(pre, '<p>Getting the fights ready</p>'); line('Touch the one who strikes first', 'Touch the fighter, or his pad below. If nobody strikes, do not touch.');
    if (TV.opening) await TV.opening; if (!TV.p || TV.err) await TV.open(FILM, list[0].m.a - 5); const t0 = performance.now();
    const ok = await until(() => { if (!TV.err && performance.now() - t0 > 7000 && !tv.classList.contains('tap')) { put(pre, ''); TV.show(true); tv.classList.add('tap'); line('Touch the picture once to start it'); } return TV.err || TV.state === 1 && TV.p.getCurrentTime() > .3; }, 45000);
    if (!ok || TV.err) { const e = new Error('tv'); e.code = TV.err; throw e; }
    const from = tv.classList.contains('tap') ? performance.now() : Math.max(TV.since, t0 - 1200); tv.classList.remove('tap'); TV.show(false);
    await until(() => performance.now() - from > 3200, 4000); // the player shows its own title at first. Wait, out of sight, until it is gone
    for (const s of list) {
      const { m, q } = s, live = q === 'live' || q === 'quiet', col = x => SHORTS[x], mid = m.x ? x0 + w * (m.x[0] + m.x[1]) / 2 : 0, atk = m.c && m.s && m.c[m.s === 'L' ? 0 : 1];
      const P = live ? m.c.map(x => ({ n: x, c: col(x) })) : q === 'def' ? [{ n: 'Block' }, { n: 'Hit back' }] : [{ n: 'Head' }, { n: 'Body' }, { n: 'Leg' }];
      const good = q === 'quiet' ? -1 : q === 'live' ? (m.s === 'L' ? 0 : 1) : q === 'def' ? 'BC'.indexOf(m.d) : 'hbl'.indexOf(m.t);
      const ask = live ? 'Who strikes first?' : q === 'def' ? `${m.by} ${m.does}. What does ${m.who} do?` : `${atk} kicks. Where?`;
      base(n); put(pre, ''); setPads(P); line(ask, s.back ? 'You missed this one last time' : ''); TV.speed(1);
      await jump(m.a); A.clear();
      const end = q === 'live' ? m.h + .75 : q === 'quiet' ? m.h : m.h - Math.min(early, m.h - m.a - .6); let k = null, mine = -1, at = null, t1 = 0;
      const hitPad = k => k.y >= py - 14 ? Math.max(0, Math.min(P.length - 1, Math.floor((k.x - px) / pw * P.length))) : live ? (k.x < mid ? 0 : 1) : -1;
      TV.show(true); t1 = await A.frame();
      if (live) {
        A.cue = { live: 1, film: q === 'live' ? m.h : null, pads: P.map((_, i) => [px + pw * (i + .5) / P.length, py + padH / 2]), good, t0: t1 };
        if (!await until(() => { if (!k && (k = A.take('d'))) { mine = hitPad(k); at = TV.now() - (performance.now() - k.t + A.lag) / 1000; lit(-1, mine); } return TV.now() >= end; }, 20000)) throw new Error('tv');
        A.cue = null; TV.show(false);
      } else {
        await reach(end); TV.show(false); A.clear(); pads.className = 'now'; t1 = await A.frame(); base(n); put(pre, '<p>Now</p>');
        A.cue = { pads: P.map((_, i) => [px + pw * (i + .5) / P.length, py + padH / 2]), good, t0: t1 };
        for (let t = t1; t - t1 < 3000; t = await A.frame()) { k = A.take('d'); if (!k) continue; mine = hitPad(k); if (mine >= 0) break; }
        A.cue = null; pads.className = ''; put(pre, '');
      }
      const soon = q === 'live' && at != null && at < m.g - .25, late = q === 'live' && at != null && at > m.h + .6, yes = q === 'quiet' ? !k : mine === good && !soon && !late;
      n++; seen.push([m.id, q, yes ? 1 : 0]); tally[q][1]++; if (yes) { right++; tally[q][0]++; if (q === 'live') leads.push(m.h - at); }
      base(n); lit(good, mine);
      if (q === 'quiet') { line(yes ? 'Right. Nothing came.' : 'Nothing came.', yes ? '' : 'Wait until the body really moves.'); await A.hold(1500); continue; }
      const off = at == null ? '' : Math.abs(m.h - at) < .05 ? ' right as it landed' : ` ${Math.abs(m.h - at).toFixed(1)} s ${at < m.h ? 'before' : 'after'} it landed`;
      const told = q === 'live' ? (soon ? 'Too soon. ' : !k ? 'Missed. ' : yes ? 'Yes,' + off + '.' : late ? 'Too late. ' : 'No. ') + (yes ? '' : `It was ${atk}.`) : (yes ? 'Yes. ' : mine < 0 ? 'Too slow. ' : 'No. ') + (q === 'def' ? `${m.who} ${m.d === 'B' ? 'blocks' : 'hits back'}.` : `To the ${{ h: 'head', b: 'body', l: 'leg' }[m.t]}.`);
      /* the same moment, slowly, with the one thing to look for */
      line(told, m.sign); await jump(m.h - .95, 1); TV.speed(.5); TV.show(true); await reach(m.h + .35); TV.show(false); TV.speed(1);
      line(m.sign, `<b>Next time:</b> ${m.next}`); A.clear(); A.cue = { rest: 1, t0: performance.now() };
      const r0 = await A.frame(); for (let t = r0; t - r0 < 4200; t = await A.frame()) if (A.take('d') && t - r0 > 300) break; A.cue = null;
    }
    const L = med(leads), weak = Object.keys(tally).sort((p, q) => tally[p][0] / tally[p][1] - tally[q][0] / tally[q][1])[0], sure = tally.live[0] >= 5 && tally.quiet[0] >= 2;
    return pack(right, { rts: [], n: N, acc: right / N, seen, cut: early, why: sure && L != null ? `When you were right, you touched ${Math.abs(L) < .05 ? 'just as it landed' : `about ${Math.abs(L).toFixed(1)} s ${L > 0 ? 'before' : 'after'} it landed`}.` : 'Your timing shows here once you have 5 strikes right and wait when nothing comes.',
      tip: right === N ? '' : { live: '<b>Work on: who strikes first.</b> Look at shoulders and hips, not at the gloves.', quiet: '<b>Work on: patience.</b> You touch when nothing comes. Wait for the body to move.', where: '<b>Work on: where the kick goes.</b> A hip that turns over goes high. A lean back goes low or to the body.', def: '<b>Work on: defence.</b> Ask yourself: is he balanced enough to hit back?' }[weak] + ' What you missed comes back next time.',
      sub: [['Who strikes first', 'live'], ['Waiting when nothing comes', 'quiet'], ['Where the kick goes', 'where'], ['Defence', 'def']].map(x => [x[0], `${tally[x[1]][0]} of ${tally[x[1]][1]}`, '']) });
  } finally { tv.classList.remove('tap'); TV.close(); tv.hidden = say.hidden = pre.hidden = pads.hidden = true; }
};
