'use strict';
/* Read the fight. Every moment was looked at frame by frame (about 0.1 s apart). Nothing is picked by chance.
   f fight, a start, h moment of contact (seconds in the official ONE Championship video), s side of the striker when the clip stops, w H hand / G leg,
   x where the two fighters stand, c their shorts [left, right], k the sign it teaches, t where a kick lands, d what the other man does: B block / C hits back / M moves away */
const FILM = 'IEt5yM9wv_g';
const SIGNS = {
  step: ['The step in', 'Nobody can punch you from far away. The step comes first.'],
  hand: ['The busy hand', 'A hand that only touches is there to hide the real shot.'],
  rope: ['No way out', 'With ropes behind you, the next shot always finds you.'],
  answer: ['The answer', 'Every attack opens the man who throws it.'],
  more: ['One more is coming', 'The first shot is rarely the last.'],
  body: ['The body turns first', 'Hip and shoulder move before the foot or the glove.'],
};
const SHORTS = { Blue: '#6f97c2', Red: '#c0636b', White: '#e6ece9', Black: '#3b494b', Yellow: '#d2ae57', Purple: '#9480bd', Green: '#62a07b', 'Blue-pink': '#8f8fc9', Blond: '#dccb98', 'Dark hair': '#4a3d38' };
const M = (f, a, h, s, w, x, c, k, sign, why, next, o = {}) => ({ id: 'm' + Math.round(h * 100), f, a, h, s, w, x, c, k, sign, why, next, ...o });
const MOMENTS = [
  M(1, 146.7, 148.25, 'R', 'H', [.40, .62], ['Blue', 'Red'], 'step', 'Red walks forward, step by step. One more step and he is in range.', 'Blue waits with the ropes close behind him.', 'When he takes the last step, move or hit first.'),
  M(6, 482, 484.15, 'R', 'H', [.38, .58], ['Yellow', 'Black'], 'step', 'A long quiet spell, then black steps in. The step is the signal.', 'Yellow stays where he is when the distance changes.', 'A quiet man who suddenly steps is about to punch.'),
  M(27, 1739.4, 1741.75, 'L', 'H', [.38, .65], ['Purple', 'Red'], 'step', 'Purple measures with his front hand, then steps in behind it.', 'The hand tells him the distance before he commits.', 'After a measuring hand, expect the step.', { d: 'B' }),
  M(24, 1621.8, 1623.55, 'R', 'G', [.38, .55], ['White', 'Red'], 'step', 'They end up too close to punch. The leg comes up instead.', 'Red uses what fits the distance.', 'Very close means knee or clinch, not a long punch.', { t: 'b' }),
  M(18, 1227.2, 1229.4, 'R', 'G', [.35, .60], ['Red', 'White'], 'hand', 'White lifts the guard with his hand. The kick goes under it.', 'Red is busy with the hand in front of his face.', 'Hand high, kick low. Keep your elbow down.', { t: 'b' }),
  M(19, 1313.5, 1314.8, 'R', 'H', [.30, .62], ['Blue', 'Green'], 'hand', 'The long front hand only touches the guard. The real punch follows.', 'The touch blocks the view and keeps blue still.', 'When he touches your guard, the other hand is next.'),
  M(21, 1379.5, 1380.85, 'L', 'H', [.42, .60], ['Black', 'Red'], 'hand', 'Black waits behind a straight arm until the head comes down.', 'The arm holds the distance, so he can choose the time.', 'Do not lean in on a straight arm.'),
  M(22, 1433.1, 1435.1, 'R', 'H', [.35, .62], ['White', 'Yellow'], 'hand', 'Yellow steps in behind a long front hand.', 'The long hand hides the punch behind it.', 'Look past the front hand, at the back shoulder.'),
  M(27, 1736, 1738.4, 'R', 'G', [.35, .60], ['Purple', 'Red'], 'hand', 'Red reaches with one hand and swings the other arm back. That swing loads the kick.', 'The reach keeps purple looking at the glove.', 'Arm swings back, leg comes through.', { t: 'b', d: 'B' }),
  M(4, 391.2, 392.65, 'L', 'H', [.45, .62], ['White', 'Red'], 'rope', 'Red is stuck on the ropes. White can choose his shot.', 'White stands in front of him, so red cannot step back.', 'Feel the ropes? Turn out before the next punch.'),
  M(5, 447.2, 448.85, 'L', 'H', [.45, .60], ['White', 'Blue-pink'], 'rope', 'White works in the corner with his feet set. Set feet mean he keeps punching.', 'The corner closes both ways out.', 'Count on three or four punches, not one.'),
  M(13, 663.3, 665, 'R', 'H', [.30, .50], ['Black', 'White'], 'rope', 'Black sits in the corner and only covers. Nothing stops the next punch.', 'White is balanced and has all the time he needs.', 'Covering buys one second. Use it to get out.'),
  M(34, 2160, 2161.65, 'L', 'H', [.38, .62], ['Black', 'Red'], 'rope', 'Red has his back to the ropes and stays there.', 'Black keeps the pressure on, so red never resets his feet.', 'After the first punch on the ropes, step to the side.'),
  M(36, 2214.5, 2216.35, 'L', 'H', [.33, .55], ['Purple', 'White'], 'rope', 'White covers by the ropes. Purple does not stop.', 'Nothing comes back, so purple can stay close.', 'One punch back is often enough to make him step away.'),
  M(8, 527.7, 528.95, 'L', 'H', [.45, .60], ['Red', 'Purple'], 'answer', 'Purple punches first. Red covers, then answers.', 'Purple is still close and his hands are away from his chin.', 'Cover, then hit back at once.', { d: 'C' }),
  M(10, 560, 561.3, 'R', 'H', [.45, .62], ['Purple', 'White'], 'answer', 'Purple reaches first. White stays balanced and lands.', 'A balanced man can hit while the other is reaching.', 'Stay on both feet. His reach is your opening.', { d: 'C' }),
  M(14, 697.6, 699.6, 'L', 'H', [.35, .60], ['White', 'Purple'], 'answer', 'White lets purple reach first and answers over the top.', 'A reaching arm is not a guarding arm.', 'When his hand leaves his chin, go over it.', { d: 'C' }),
  M(16, 829.9, 831.85, 'L', 'H', [.45, .68], ['Blue', 'Red'], 'answer', 'Red leans forward after his own attack. His head comes to the punch.', 'Blue does not have to reach. Red brings himself in range.', 'After you punch, bring your head back over your feet.'),
  M(20, 1349.6, 1351.7, 'R', 'H', [.45, .68], ['Yellow', 'White'], 'answer', 'Yellow has one leg in the air. White steps in and punches.', 'On one leg you cannot step, block well or hit hard.', 'His kick is your moment to step in.', { d: 'C' }),
  M(23, 1460.4, 1462.05, 'R', 'H', [.42, .60], ['Red', 'White'], 'answer', 'Red punches first and leaves his chin open. The answer comes at once.', 'White hits while red is still coming back from his own punch.', 'The best time to hit is right after he does.', { d: 'C' }),
  M(29, 1819.6, 1820.65, 'R', 'H', [.33, .55], ['Black', 'White'], 'answer', 'Black reaches with a long arm. White waits for it and answers.', 'The long arm pulls black forward, onto the punch.', 'A long reach means a short way back to his chin.', { d: 'C' }),
  M(37, 2333.5, 2335.35, 'L', 'H', [.45, .60], ['Purple', 'Blue'], 'answer', 'Blue swings wide. Purple stays inside and gets there first.', 'The straight way is shorter than the wide one.', 'When he swings wide, stay close and go through the middle.', { d: 'C' }),
  M(38, 2380.3, 2381.8, 'R', 'H', [.40, .58], ['White', 'Red'], 'answer', 'White reaches. Red takes his head off the line and hits back.', 'Red moves and punches in one go, not one after the other.', 'Slip and hit together.', { d: 'C' }),
  M(39, 2402.6, 2404.35, 'L', 'H', [.45, .60], ['Purple', 'White'], 'answer', 'White steps in close. Purple is already waiting.', 'White walks into the range purple has chosen.', 'Do not step in without a punch or a guard in front of you.'),
  M(2, 267.3, 268.95, 'R', 'H', [.42, .56], ['Green', 'White'], 'more', 'Green stays low behind his gloves and does not answer.', 'White keeps punching because nothing comes back.', 'Cover, then move or hit. Standing still brings one more.'),
  M(3, 354.2, 356.55, 'R', 'H', [.55, .70], ['Yellow', 'White'], 'more', 'They come out of the clinch. White punches first.', 'They are still in range, and one man acts sooner.', 'The danger is right after you let go. Guard up first.'),
  M(7, 511.2, 512.5, 'L', 'H', [.45, .68], ['Red', 'Purple'], 'more', 'Red has just landed one. The next comes while purple still covers up.', 'Purple is thinking about the last punch, not the next.', 'After one lands, expect another at once.'),
  M(11, 614.35, 615.35, 'R', 'G', [.42, .66], ['Black', 'Purple'], 'more', 'Purple kicks, and the same leg comes again.', 'The first kick worked, so he repeats it.', 'After one kick, be ready for the same one.', { t: 'b' }),
  M(11, 614.35, 616.1, 'L', 'H', [.45, .62], ['Black', 'Purple'], 'more', 'Purple comes down from his kicks with his back to the ropes. Black punches.', 'Purple lands on one leg and cannot step away.', 'The moment the kick is over is your moment.'),
  M(17, 851.5, 853.35, 'L', 'H', [.45, .58], ['Black', 'Purple'], 'more', 'The push kick is over and the leg comes down. Black steps straight back in.', 'A push kick makes room, but only for a moment.', 'After a push kick, move. Do not stand and watch.'),
  M(22, 1436.4, 1438.35, 'L', 'H', [.42, .58], ['White', 'Yellow'], 'more', 'They trade up close. The shorter punch gets there first.', 'A short punch has less way to go.', 'Close range: keep your punches short.'),
  M(25, 1699.8, 1701.5, 'L', 'H', [.45, .58], ['Green', 'Purple'], 'more', 'Both stand still and trade. The tighter guard wins.', 'Green keeps his chin covered while he punches.', 'If you trade, the other hand stays on your chin.'),
  M(27, 1741.4, 1743.25, 'L', 'H', [.45, .58], ['Purple', 'Red'], 'more', 'Purple keeps his front hand in red\'s face. The next one is already on its way.', 'Red is busy with the first hand.', 'Do not admire one good block. The next is coming.'),
  M(30, 1912.5, 1914.05, 'R', 'H', [.35, .52], ['Black', 'White'], 'more', 'White\'s first punch turns his body. The next comes from the other side.', 'Each punch loads the next one.', 'Left, then right. Expect the other hand.'),
  M(31, 1992.5, 1993.75, 'L', 'H', [.47, .58], ['Blond', 'Dark hair'], 'more', 'Blond stays close and keeps his hands working around the guard.', 'A guard covers the front. He keeps looking for the side.', 'When he works around your guard, step out of range.'),
  M(33, 2131.7, 2133, 'R', 'H', [.38, .56], ['White', 'Red'], 'more', 'Red stays in range after his first punches.', 'White is still in front of him and has not moved his feet.', 'After a trade, leave at an angle.'),
  M(9, 539.75, 541, 'L', 'G', [.35, .60], ['Purple', 'Black'], 'body', 'Purple drops his arm and his hip turns over. That swing is a high kick.', 'Black sees it and gets his arms up.', 'Arm drops, hip turns: guard your head.', { t: 'h', d: 'B' }),
  M(12, 644.9, 646.45, 'L', 'G', [.35, .60], ['Black', 'Yellow'], 'body', 'Black takes a small step to the side, then the hip comes through.', 'The side step opens his hip and makes room for the leg.', 'A small step to the side often means a kick.'),
  M(15, 761.9, 763.9, 'R', 'H', [.48, .62], ['Purple', 'White'], 'body', 'White turns his shoulder and hip before the glove moves.', 'The power comes from the floor, so the body has to go first.', 'Look at the shoulder. The glove is late news.'),
  M(17, 850.1, 852.1, 'R', 'G', [.28, .55], ['Black', 'Purple'], 'body', 'On the ropes, purple lifts his knee straight up. That is a push kick to make room.', 'He has no space, so he makes some.', 'Knee straight up means push. Knee out to the side means a round kick.', { t: 'b' }),
  M(23, 1459.1, 1460.5, 'R', 'G', [.32, .65], ['Red', 'White'], 'body', 'White has a long arm in front and his body leans away. The low kick comes out of that lean.', 'Leaning away keeps his head safe while he kicks.', 'He leans back: watch your front leg.', { t: 'l' }),
  M(28, 1775.1, 1777.2, 'L', 'G', [.40, .62], ['Red', 'White'], 'body', 'Red pushes off, leans away and kicks on the way out.', 'The push makes the space the kick needs.', 'When he pushes you off, step back or block low.', { t: 'b', d: 'M' }),
  M(32, 2111.6, 2113.6, 'L', 'G', [.38, .58], ['Black', 'White'], 'body', 'Black leans back and his knee comes up. Then the leg goes out.', 'White holds his gloves high and his body is open.', 'Knee up means a kick. Move, or bring an elbow down.', { t: 'b' }),
];
/* Each moment can ask up to three things. What a man does, where it goes, who starts. */
const asks = m => [...(m.d ? ['def'] : []), ...(m.t ? ['where'] : []), 'who'];
/* What you have seen and missed so far, from your own saved sessions. */
const readLog = () => { const l = {}; for (const s of S.sessions) for (const g of s.games || []) if (g.g === 'read') for (const [id, q, ok] of g.seen || []) { const e = l[id] ||= { n: 0, last: 0, ok: 1, q }; e.n++; e.last = s.ts; e.ok = ok; e.q = q; } return l; };
/* Today's fifteen. First what you missed last time, then what you have not seen, then what you saw longest ago.
   At most four of one sign and two of one fight, and never the same sign twice in a row: mixed practice beats one thing at a time. */
const todaysScenes = (n = 15) => {
  const log = readLog(), at = {}, rank = MOMENTS.map(m => ({ m, e: log[m.id], i: at[m.k] = (at[m.k] ?? -1) + 1 }));
  rank.sort((p, q) => (p.e && !p.e.ok ? 0 : 1) - (q.e && !q.e.ok ? 0 : 1) || (p.e?.last || 0) - (q.e?.last || 0) || p.i - q.i);
  const pickd = [], k = {}, f = {};
  for (const r of rank) { if (pickd.length === n) break; const { m } = r; if ((k[m.k] || 0) >= 4 || (f[m.f] || 0) >= 2) continue; k[m.k] = (k[m.k] || 0) + 1; f[m.f] = (f[m.f] || 0) + 1; pickd.push(r); }
  const out = [];
  while (pickd.length) { const left = {}; pickd.forEach(r => left[r.m.k] = (left[r.m.k] || 0) + 1); const l = out.at(-1), can = pickd.filter(r => r.m.k !== l?.m.k && r.m.f !== l?.m.f), go = (can.length ? can : pickd).reduce((a, b) => left[b.m.k] > left[a.m.k] ? b : a); pickd.splice(pickd.indexOf(go), 1); out.push(go); }
  return out.map(({ m, e }) => { const q = asks(m); return { m, back: !!e && !e.ok, q: e ? (e.ok ? q[(q.indexOf(e.q) + 1) % q.length] : e.q) : q[0] }; });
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
  T.warm = () => T.opening ||= T.open(FILM, todaysScenes()[0].m.a - 5).catch(() => { }).finally(() => { T.opening = null; });
  T.show = on => { $('#tv').classList.toggle('on', on); $('#quit').classList.toggle('away', on); };
  T.close = () => { try { T.p?.destroy(); } catch (e) { } T.p = null; c0 = -1; T.since = 0; $('#tv').innerHTML = ''; T.show(false); };
  return T;
})();

Games.read = async (N = 15) => {
  const A = Arena, c = A.c, tv = $('#tv'), pre = $('#pre'), say = $('#say'), tall = A.H > A.W, LEAD = 3;
  const list = todaysScenes(N);
  const until = async (f, ms) => { const t0 = await A.frame(); for (let t = t0; !f(); t = await A.frame()) if (t - t0 > ms) return false; return true; };
  /* one calm layout: picture on top, words under it, always in the same place */
  const top = tall ? Math.max(76, A.H * .13) : 30, foot = tall ? A.H * .4 : Math.max(272, A.H * .32), w = Math.min(A.W - (tall ? 0 : 48), (A.H - top - foot) * 16 / 9), h = w * 9 / 16, x0 = (A.W - w) / 2, y0 = top, yt = y0 + h;
  for (const e of [tv, pre]) Object.assign(e.style, { left: x0 + 'px', top: y0 + 'px', width: w + 'px', height: h + 'px' });
  const sw = Math.min(A.W - 40, 720); Object.assign(say.style, { left: (A.W - sw) / 2 + 'px', top: yt + (tall ? 26 : 18) + 'px', width: sw + 'px' });
  const base = i => { A.prog = i / N; A.base(); c.beginPath(); c.roundRect(x0, y0, w, h, tall ? 0 : 18); c.fillStyle = '#131c1d'; c.fill(); };
  const words = (e, html) => { if (e.dataset.h === html) return; e.dataset.h = html; e.innerHTML = html; e.hidden = !html; };
  const dot = n => `<i style="background:${SHORTS[n]}"></i>`, low = n => n.toLowerCase();
  const striker = m => m.c[m.s === 'L' ? 0 : 1], other = m => m.c[m.s === 'L' ? 1 : 0];
  const defender = m => m.d === 'C' ? striker(m) : other(m);
  const ASK = s => s.q === 'def' ? `What does ${low(defender(s.m))} do?` : s.q === 'where' ? `${striker(s.m)} kicks. Where does it go?` : 'Who strikes, and with what?';
  const TOLD = s => s.q === 'def' ? `${defender(s.m)} ${{ B: 'blocks', C: 'hits back', M: 'moves away' }[s.m.d]}.` : s.q === 'where' ? `${striker(s.m)} kicks ${{ h: 'to the head', b: 'to the body', l: 'to the leg' }[s.m.t]}.` : `${striker(s.m)}, with the ${s.m.w === 'H' ? 'hand' : 'leg'}.`;
  /* The spots light up where the fighters stood. Wide enough for a fast fingertip. The ring has the colour of his shorts. */
  const spots = s => {
    const [xl, xr] = s.m.x, r = Math.min(h * .155, 84);
    if (s.q === 'def') return ['Block', 'Hit back', 'Move'].map((n, i) => ({ n, c: defender(s.m), x: x0 + w * (.2 + .3 * i), y: y0 + h * .54, r: r * 1.15 }));
    if (s.q === 'where') { const x = s.m.s === 'L' ? xr : xl; return ['Head', 'Body', 'Leg'].map((n, i) => ({ n, c: other(s.m), x: x0 + w * x, y: y0 + h * (.19 + .31 * i), r: r * .92 })); }
    const gap = Math.max(.36, xr - xl), mid = Math.min(.68, Math.max(.32, (xl + xr) / 2)), a = mid - gap / 2, b = mid + gap / 2;
    return [['Hand', a, .41, 0], ['Leg', a, .79, 0], ['Hand', b, .41, 1], ['Leg', b, .79, 1]].map(q => ({ n: q[0], c: s.m.c[q[3]], x: x0 + w * q[1], y: y0 + h * q[2], r, top: q[2] < .5 }));
  };
  const key = s => s.q === 'def' ? 'BCM'.indexOf(s.m.d) : s.q === 'where' ? 'hbl'.indexOf(s.m.t) : (s.m.s === 'R' ? 2 : 0) + (s.m.w === 'G' ? 1 : 0);
  const draw = (P, lit = -1, mine = -1, al = 1) => P.forEach((p, i) => {
    const on = i === lit; c.globalAlpha = al * (lit >= 0 && !on ? (i === mine ? .6 : .28) : 1);
    A.disc(p.x, p.y, p.r, on ? WHITE : '#243334'); c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.strokeStyle = p.c === 'Black' ? '#71868a' : SHORTS[p.c]; c.lineWidth = 3; c.stroke();
    A.text(p.n, p.x, p.y, (p.n.length > 6 ? .30 : .38) * p.r / A.u, on ? BG : WHITE);
    if (p.top) A.text(p.c, p.x, y0 + h * .13, Math.min(.36 * p.r, 24) / A.u, lit >= 0 && !on ? MUTE : WHITE);
    c.globalAlpha = 1;
  });
  /* Jump in the film. True once it really plays there. */
  const jump = async t => { TV.go(t); if (!await until(() => { const n = TV.state === 1 ? TV.now() : -9; return n >= t - .6 && n < t + 1.6; }, 20000)) throw new Error('tv'); };
  const reach = async (t, ms = 20000) => { if (!await until(() => TV.now() >= t, ms)) throw new Error('tv'); };

  const before = vals('read').at(-1)?.v; let lead = before ? Math.min(.5, Math.max(.15, before / 1000 - .05)) : .3, run = 0, n = 0, right = 0, late = 0; const leads = [], rts = [], seen = [], tally = {};
  tv.hidden = false; say.hidden = pre.hidden = true; say.dataset.h = pre.dataset.h = '';
  try {
    base(0); words(pre, '<p>Getting the fights ready</p>');
    if (TV.opening) await TV.opening; if (!TV.p || TV.err) await TV.open(FILM, list[0].m.a - 5); const t0 = performance.now();
    const ok = await until(() => { if (!TV.err && performance.now() - t0 > 7000 && !tv.classList.contains('tap')) { words(pre, ''); TV.show(true); tv.classList.add('tap'); words(say, '<h2>Touch the picture once to start it</h2>'); } return TV.err || TV.state === 1 && TV.p.getCurrentTime() > .3; }, 45000);
    if (!ok || TV.err) { const e = new Error('tv'); e.code = TV.err; throw e; }
    const tapped = tv.classList.contains('tap'); tv.classList.remove('tap'); TV.show(false); words(say, '');
    await until(() => performance.now() - Math.max(TV.since, tapped ? performance.now() - 1 : 0) > 3200, tapped ? 3200 : 4000); // the player shows its own title at first. Wait, out of sight, until it is gone
    for (const s of list) {
      const m = s.m, L = Math.max(.1, Math.min(lead, m.h - m.a - .6)), cut = m.h - L, P = spots(s), good = key(s);
      /* 1. who is who, and the question */
      base(n); words(say, `<p class="of">${n + 1} of ${N}${s.back ? '. You missed this one last time' : ''}</p><h2>${ASK(s)}</h2>`);
      words(pre, `<div class="vs">${m.c.map(x => `<span>${dot(x)}${x}</span>`).join('<em>against</em>')}</div>`);
      TV.speed(1); await jump(m.a - LEAD); await reach(m.a); if (TV.now() >= cut) await jump(m.a);
      /* 2. the clip, up to just before contact */
      words(pre, ''); TV.show(true); await reach(cut); TV.show(false);
      /* 3. your call */
      A.clear(); const q0 = await A.frame(); base(n); draw(P);
      A.cue = { box: P.map(p => [p.x, p.y]), good, t0: q0 }; let k = null, pickd = -1;
      for (let t = q0; t - q0 < 3000; t = await A.frame()) { k = A.take('d'); if (!k) continue; pickd = P.findIndex(p => Math.hypot(k.x - p.x, k.y - p.y) < p.r * 1.25); if (pickd >= 0) break; }
      A.cue = null; const rt = pickd >= 0 ? k.t - q0 - A.lag : null, yes = pickd === good, T = tally[m.k] ||= [0, 0];
      n++; leads.push(L * 1000); seen.push([m.id, s.q, yes ? 1 : 0]); T[1]++; if (yes) { right++; rts.push(rt); T[0]++; } else if (pickd < 0) late++;
      if (yes) { if (++run === 2) { run = 0; lead = Math.min(.7, lead + .08); } } else { run = 0; lead = Math.max(.1, lead - .08); }
      /* 4. what it was, and the sign that gave it away. Then the same moment at half speed */
      const head = `<p class="of">${yes ? 'Right' : pickd < 0 ? 'Too late' : 'Not this time'}</p><h2>${TOLD(s)}</h2><dl><dt>The sign</dt><dd>${m.sign}</dd>`;
      base(n); draw(P, good, pickd); words(say, head + '</dl>');
      await jump(m.h - 1.2 - LEAD); await reach(m.h - 1.2); TV.speed(.5); base(n); TV.show(true); await reach(m.h + .5, 8000); TV.show(false); TV.speed(1);
      /* 5. why, and what comes next. You go on when you are ready */
      base(n); draw(P, good, pickd); words(say, head + `<dt>Why it worked</dt><dd>${m.why}</dd><dt>What comes next</dt><dd>${m.next}</dd></dl><p class="of on">Touch to go on</p>`);
      A.clear(); const r0 = await A.frame(); A.cue = { next: 1, x: A.cx, y: A.H - 20, t0: r0 };
      for (let t = r0; ; t = await A.frame()) { const q = A.take('d'); if (q && t - r0 > 350) break; } A.cue = null;
    }
    const v = mean(leads.slice(-8)), acc = right / n, weak = Object.keys(tally).sort((p, q) => tally[p][0] / tally[p][1] - tally[q][0] / tally[q][1])[0];
    return pack(acc >= .3 ? v : null, { rts, n, acc, seen, why: acc >= .3 ? '' : 'Too few right calls to measure. That is normal at first. Watch hips and shoulders and go again.', tip: acc === 1 ? '' : `<b>Work on: ${low(SIGNS[weak][0])}.</b> ${SIGNS[weak][1]} The moments you missed come back next time.`,
      sub: [...Object.keys(SIGNS).filter(q => tally[q]).map(q => [SIGNS[q][0], `${tally[q][0]} of ${tally[q][1]}`, '']), ['Decision time', rts.length ? R(med(rts)) : null, 'ms'], ...(late ? [['Too late', late, '']] : [])] });
  } finally { tv.classList.remove('tap'); TV.close(); tv.hidden = say.hidden = pre.hidden = true; }
};
