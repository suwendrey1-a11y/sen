'use strict';
/* Real fight: plays through YouTube's own player, beside the answers and never covered. Nothing is copied or stored.
   YouTube allowed every one of these to play on other sites on 1 January 2027. If one is blocked later, the app skips it and remembers. */
const BANK = [
  ['ibihom7ORy8', 'Shiro vs Koki Osaki', 'RISE Eldorado 2026'], ['9uszErwJTvI', 'Nadaka vs Songchainoi', 'ONE Samurai 1'], ['fY8VoyJSrs0', 'Tenshin vs Rodtang', 'RISE 125'],
  ['VOYP0TpBVy8', 'Shiro vs Koki Osaki, first fight', 'RISE World Series 2022'], ['2xSNn0r-ooI', 'Nadaka vs Ishikawa', 'RIZIN 31'], ['AyVOm4aMUJc', 'Tenshin vs Suakim', 'KNOCK OUT'],
  ['22DQQY374SA', 'Masahiko Suzuki vs Koki Osaki', 'RISE 174'], ['t-LtCZhE9Wo', 'Nadaka vs Petchnueng', 'RWS'], ['KspXkAV1Bjw', 'Tenshin vs Kyoji Horiguchi', 'RIZIN 13'],
  ['THeymwC_Rkw', 'Koki Osaki vs Ryunosuke Omori', 'RISE 181'], ['_W8B0QwnWYs', 'Nadaka vs Preawpraw', 'RWS Japan'], ['nmfn_hlM6CA', 'Tenshin vs Shiro', 'RISE 2019'],
  ['01TzZm9sbh4', 'Koki Osaki vs Ryoga Terayama', 'RISE 165'], ['rfFnlBpe38I', 'Nadaka vs Har Ling Om', 'ONE kickboxing'], ['u8HvscJX0Tc', 'Tenshin vs Yuta Murakoshi', 'RISE 105'],
  ['02iCk4urnzs', 'Koki Osaki vs Ryoga Terayama 2', 'RISE 168'], ['W8sO_DCbPUw', 'Nadaka vs Jomhod', 'RWS'], ['zi9_pEgzamE', 'Tenshin vs Yuta Murakoshi 2', 'RISE 2016'],
  ['49U_CiRQq7o', 'Koki Osaki vs Yugo Kato', 'RISE World Series 2023'], ['v19iTPQIZnI', 'Nadaka vs Bandasak', 'Super RIZIN'], ['vnm55ZMxOYw', 'Tenshin vs Suakim 2', 'RISE 2019'],
  ['zIm1imXdSn8', 'Koki Osaki vs Yugo Kato, first fight', 'No Kick No Life'], ['z7sXsPhGeyc', 'Nadaka vs Patakhin', 'RWS'], ['eZqAQrnZVb0', 'Tenshin vs Federico Roma', 'RISE 2019'],
  ['KU0wEWP6kX0', 'Seiki Ueyama vs Koki Osaki', 'RISE 2022'], ['Ar5DiQsZi5o', 'Nadaka vs Rungwittaya', 'RWS'], ['dghCDJEhX5Q', 'Tenshin vs Taiki Naito', 'RISE 2018'],
  ['LaBntxb0VLo', 'Koki Osaki vs Witthikorn', 'RISE 193'], ['Jq0BnRU6R9Q', 'Nadaka vs Rifdean Masdor', 'ONE Samurai 4'], ['MT3LN7wzqMc', 'Tenshin vs Taiki Naito, first fight', 'BLADE 2'],
  ['G6VOLw5ii3Q', 'Koki Osaki vs Djillali Kharroubi', 'RISE 191'], ['6CSYeqTFeFw', 'Nadaka vs Kevin Martinez', 'RWS'], ['INNDeyXzecs', 'Tenshin vs Manolis Kallistis', 'RISE 2016'],
  ['nRjj31UZRpg', 'Koki Osaki vs Keisuke Monguchi', 'RISE 2025'], ['vl5zS2L01YQ', 'Nadaka vs Bakchoei', 'Shoot Boxing'], ['8HzdJ3F-AYE', 'Tenshin vs Ignacio Capllonch', 'RISE 2017'],
  ['9CfBk--tE7o', 'Koki Osaki vs Yodbuadang', 'RISE 178'], ['ULs8_6L6bOM', 'Nadaka vs Chikai', 'RIZIN 29'], ['ALFCsCaEfzo', 'Tenshin vs Ryan Sheehan', 'RISE 2017'],
  ['oQ-64NxvYZU', 'Koki Osaki vs Tatsuto', 'RISE 156'], ['94Hl3R8ZzFQ', 'Nadaka vs Songchainoi, first fight', 'BOM'], ['IQRVEnwqors', 'Tenshin vs Yukinori Ogasawara', 'BLADE 2'],
  ['PoZmnl1so8Q', 'Koki Osaki vs Azusa Kaneko', 'RISE 2021'], ['Wk3J5_xZzdw', 'Nadaka vs Chokdee', 'BOM, 52 kg'], ['HMy0IYuzIXc', 'Tenshin vs Makoto Kushima', 'RISE 2014'],
  ['eKlxNgUyKCA', 'Koki Osaki vs Jin Mandokoro', 'RISE 2019'], ['DbCE8548IHQ', 'Nadaka vs Phetanuwat', 'WBC Diamond title fight'], ['Ml6oRCvqqqE', 'Tenshin vs Mike Alamos', 'RISE 2015'],
  ['YE7M5SCQ_HM', 'Koki Osaki vs Kyosuke', 'RISE 2021'], ['8mY2wrkfmEY', 'Nadaka vs Bohn Ponlek', 'BOM 49'], ['H8ckE8IQim0', 'Tenshin vs Amnat Ruenroeng', 'KNOCK OUT'],
  ['L955N4x6uBY', 'Petchsila vs Koki Osaki', 'RWS'], ['rHqi4g4hyy8', 'Nadaka vs Chondan', 'BOM'], ['qar4utWZXKs', 'Superbon vs Marat Grigorian', 'ONE title fight, 70 kg'],
  ['WT-n55kyjyA', 'Koki Osaki vs Chaitone', 'RWS'], ['kHuvvoAc1Yo', 'Nadaka vs Kuryu', 'BOM, 51 kg'], ['4HJzNciC4Og', 'Tenshin vs Wanchalong', 'KNOCK OUT'],
  ['XpkaCG8OQNM', 'Koki Osaki vs Tane Yoshiho', 'KNOCK OUT 2019'], ['Klg15Cbs5nc', 'Nadaka, ONE debut', 'ONE Friday Fights'], ['btpFNL_8NRw', 'Superbon vs Chingiz Allazov', 'ONE title fight, 70 kg'],
  ['kOd1m7lZ9b4', 'Koki Osaki vs Tane Yoshiho, first fight', 'KNOCK OUT'], ['Lz9N8MutJSI', 'Tenshin vs Yuta Hamamoto', 'RIZIN 2017'], ['oXY6tNB57wI', 'Nadaka vs Hamada Azmani', 'ONE'],
  ['kbTkCII399s', 'Koki Osaki vs Takumi Hamada', 'KNOCK OUT x REBELS'], ['8K2T6vM2j_0', 'Superbon vs Marat Grigorian 2', 'ONE title fight, 70 kg'], ['8_wIJU6pyVg', 'Tenshin vs Yusaku Nakamura', 'RIZIN 10'],
  ['xCAjuTCshuQ', 'Kaito Wor Wanchai vs Koki Osaki', 'BOM title final, 53.5 kg'], ['CUp5JKazoSY', 'Nadaka vs Yushin', 'RIZIN 22'], ['YYWu-p0qVz0', 'Superbon vs Tayfun Ozcan', 'ONE, 70 kg'],
  ['GcIcX4GI0Uc', 'Tenshin vs Fritz Biagtan', 'RIZIN 15'], ['M7UU74riCmE', 'Koki Osaki vs Sanchai', 'BOM'], ['uSfp13wwLYY', 'Nadaka vs Petchmalai', 'RIZIN 26'],
  ['56UwWipmsnA', 'Superbon vs Sitthichai', 'ONE, 70 kg'], ['slWpz88OMok', 'Tenshin vs Martin Blanco', 'RIZIN 16'], ['05cbKP1sEnM', 'Koki Osaki vs Koudai', 'Hoost Cup title fight'],
  ['bKHVGs6mBDY', 'Nadaka vs Choosap', 'RWS'], ['3QFizDkF4is', 'Petchpanomrung vs Kento Haraguchi', 'RISE, 65 kg'], ['ZEwlrIzOLeU', 'Chingiz Allazov vs Sitthichai', 'ONE Grand Prix final'],
  ['zigDeK0chMg', 'Daniel Rodriguez vs Rittewada', 'RWS'], ['6e2VviSZHpE', 'Littewada vs Yodpanomrung', 'CH7 title, 140 lb'], ['TouE6R9IvxY', 'Ahmad Chikh Mousa vs Karapiperis', 'IFP 5'],
  ['VVQwVmkA75Y', 'Aziz Kallah vs Tayfun Ozcan', 'Enfusion'], ['O0I8wy9wKE0', 'Buakaw vs Han Wenbao', 'RWS'], ['3C3931e3DIM', 'Samart vs Ballantine', 'Classic'],
  ['ie4mEicUrxA', 'Mohammed Boutasaa vs Han Wenbao', 'IFP 5'], ['GpqaTDgUvgo', 'Zouggary vs Verdonk', 'Enfusion title fight'], ['47RjyUGNOJQ', 'Yothin vs Chaila', 'RWS'],
  ['_IRyf7AS4e4', 'El Fanoui vs Abaji', 'IFP 5, 61 kg'], ['7nsu20_FQzk', 'Buakaw vs Nayanesh Ayman', 'RWS'], ['N6oCFv2VFIU', 'Enriko Kehl vs Ji Longteng', 'IFP 5'],
  ['M2hHlZ0e7y8', 'Samart vs Wang Jan Noy', 'Classic'], ['lOuwyiVCqnw', 'Chiabkard vs Narak', 'RWS'], ['Wq9Nb2ulyEI', 'Mongkutpetch vs Duangdawnoi', 'RWS'],
  ['vt7t4F9EKg0', 'Haggerty vs Wei Rui', 'ONE 171 title fight'], ['cFGyRUkA96I', 'Haggerty vs Hiroki Akimoto', 'ONE Samurai 4 title fight'], ['DiE9BnDDDv8', 'Rantaro vs Kakeru', 'RISE West 33'],
  ['LqJaANlplXo', 'Seiji Maruyama vs Yusei Hori', 'RISE West 33'], ['4NItZfPFT7U', 'Taichi Kikuchi vs Ginji', 'RISE West 33'], ['gnIoN9Cy57Y', 'Kaito Takao vs Makoto Miyamoto', 'RISE West 33'],
  ['jXLL7u5GCOA', 'Yuki Nakahara vs Shogo Hidaka', 'RISE West 33'], ['4kQbiJBC6Hs', 'Ryoya Ito vs Tsubasa', 'RISE 193'], ['6VoKJE8IwKY', 'Yuu vs Tomoya Aoki', 'RISE 144'],
  ['rnvo9KsMG6k', 'Kaipa vs Chankrit', 'RWS'], ['gOF5Eqn_CXY', 'Marie Ruumet vs Zaidania', 'RWS title fight'], ['NAwFrV2F_po', 'Marie Ruumet vs Desiree Wodicker', 'RWS'],
  ['hr8uCSxdOnU', 'Donye Andriessen vs Emmanuel Cardenas', 'IFP 5'], ['WBWOreoSIbg', 'Emanuel Cardenas vs Marco Mohr', 'IFP 4 semi-final'],
  
];
/* The bank plus whatever you added yourself on this iPad. */
const mine = () => local.get('fights', []);
const FIGHTS = { get all() { const gone = local.get('blocked', []); return [...BANK, ...mine()].filter(f => !gone.includes(f[0])); } };
const dayNo = (d = new Date()) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
let chosen = null; // a fight picked by hand in the Fights tab
/* Counted from the whole bank, so a blocked or added fight does not reshuffle the calendar. */
const todaysFight = (d, skip = 0) => { const ok = FIGHTS.all.map(f => f[0]), L = BANK.length; for (let k = 0, left = skip; k < L * 2; k++) { const f = BANK[(dayNo(d) + k) % L]; if (ok.includes(f[0]) && left-- <= 0) return f; } return BANK[0]; };
const upNext = (skip = 0) => chosen && !skip ? chosen : todaysFight(new Date(), chosen ? skip - 1 : skip);
/* Fifteen stops spread over the fight, different every day and every go, plus spares for breaks and replays. */
const stopsFor = (len, salt, n = 15) => { const r = seeded(salt), a = len * .1, b = len * .93, m = n * 2, w = (b - a) / m, all = [...Array(m)].map((_, i) => a + w * (i + .25 + r() * .5)), main = all.filter((_, i) => i % 2 === 0); return { main, spare: all.filter((_, i) => i % 2) }; };

const TV = (() => {
  const T = { p: null, state: -1, err: 0 }; let ready = null;
  T.load = () => ready ||= new Promise((ok, no) => { if (window.YT?.Player) return ok(); window.onYouTubeIframeAPIReady = ok; const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => { ready = null; no(new Error('tv')); }; document.head.append(s); setTimeout(() => window.YT?.Player || (ready = null, no(new Error('tv'))), 12000); });
  T.open = async id => {
    await T.load(); T.state = -1; T.err = 0; T.close(); const h = document.createElement('div'); $('#tv').append(h);
    await new Promise((ok, no) => { T.p = new YT.Player(h, { videoId: id, width: '100%', height: '100%', host: 'https://www.youtube.com', playerVars: { playsinline: 1, controls: 0, disablekb: 1, fs: 0, rel: 0, iv_load_policy: 3, origin: location.origin }, events: { onReady: () => { T.p.mute(); ok(); }, onStateChange: e => { T.state = e.data; }, onError: e => { T.err = e.data || 1; ok(); } } }); setTimeout(() => no(new Error('tv')), 15000); });
  };
  T.close = () => { try { T.p?.destroy(); } catch (e) { } T.p = null; $('#tv').innerHTML = ''; };
  return T;
})();

Games.fight = async (N = 15) => {
  const A = Arena, c = A.c, tv = $('#tv'), NAMES = ['Left punch', 'Left kick', 'Right punch', 'Right kick', 'Nothing'], go = S.sessions.filter(s => new Date(s.ts).toDateString() === new Date().toDateString()).flatMap(s => s.games || []).filter(r => r.g === 'fight').length;
  const until = async (f, ms) => { const t0 = await A.frame(); for (let t = t0; !f(); t = await A.frame()) if (t - t0 > ms) return false; return true; };
  /* picture on top, answers underneath */
  const pad = 2.5 * A.u, head = 11 * A.u, bh = Math.max(15 * A.u, Math.min(A.H * .2, 24 * A.u)), vh = Math.min((A.W - 2 * pad) * 9 / 16, A.H - head - bh - 4 * pad), vw = vh * 16 / 9, tall = A.H > A.W;
  Object.assign(tv.style, { left: (A.W - vw) / 2 + 'px', top: head + 'px', width: vw + 'px', height: vh + 'px' });
  const y0 = head + vh + 2 * pad, cols = tall ? 2 : 5, bw = (A.W - pad * (cols + 1)) / cols, rh = tall ? Math.min(20 * A.u, (A.H - y0 - 3 * pad) / 3) : A.H - y0 - pad;
  const order = tall ? [0, 2, 1, 3, 4] : [0, 1, 4, 2, 3]; // left fighter on the left, right fighter on the right
  const box = NAMES.map((_, i) => { const k = order.indexOf(i); return tall ? (k === 4 ? [pad, y0 + 2 * (rh + pad * .7), A.W - 2 * pad, rh] : [pad + (k % 2) * (bw + pad), y0 + (k >> 1) * (rh + pad * .7), bw, rh]) : [pad + k * (bw + pad), y0, bw, rh]; });
  const at = k => box.findIndex(b => k.x >= b[0] && k.x <= b[0] + b[2] && k.y >= b[1] && k.y <= b[1] + b[3]), noBox = [pad, 2 * A.u, 34 * A.u, 7.5 * A.u];
  const scene = (title, show = true, lit = -1, no = false) => {
    A.base(); if (no) { c.strokeStyle = WHITE; c.lineWidth = .4 * A.u; c.strokeRect(...noBox); A.text('No fighting here', noBox[0] + noBox[2] / 2, noBox[1] + noBox[3] / 2, 3); }
    A.text(title, no && tall ? A.W * .6 : A.cx, 6 * A.u, tall ? 4 : 5); if (!show) return;
    box.forEach((b, i) => { c.strokeStyle = c.fillStyle = WHITE; c.lineWidth = .45 * A.u; i === lit ? c.fillRect(...b) : c.strokeRect(...b); const w = NAMES[i].split(' '), f = Math.min(4.2, b[2] / A.u / 6.5); w.forEach((s, j) => A.text(s, b[0] + b[2] / 2, b[1] + b[3] / 2 + (j - (w.length - 1) / 2) * f * 1.15 * A.u, f, i === lit ? BG : WHITE)); });
  };
  const ask = async (ms, no) => { A.clear(); const t0 = await A.frame(); A.cue = { box: box.map(b => [b[0] + b[2] / 2, b[1] + b[3] / 2]), no, t0 }; for (let t = t0; t - t0 < ms; t = await A.frame()) { const k = A.take('d'); if (!k) continue; if (no && k.x < noBox[0] + noBox[2] && k.y < noBox[1] + noBox[3] + A.u) { A.cue = null; return { no: 1 }; } if (at(k) >= 0) { A.cue = null; return { i: at(k), rt: k.t - t0 - A.lag }; } } A.cue = null; return null; };
  tv.hidden = false; scene('Loading the fight', false); let f = null, len = 0;
  try {
    for (let s = 0, tries = 0; tries < 8 && !len; tries++) { f = upNext(s); await TV.open(f[0]); if (TV.err) { if ([100, 101, 150, 153].includes(TV.err)) { if (TV.err !== 153) local.put('blocked', [...new Set([...local.get('blocked', []), f[0]])]); } if (chosen && f[0] === chosen[0]) chosen = null; else s++; if (TV.err === 101 || TV.err === 150 || TV.err === 100) s = 0; continue; } tv.style.pointerEvents = 'auto'; TV.p.playVideo(); scene('If it does not start, touch the picture', false); if (await until(() => TV.err || (TV.state === 1 && TV.p.getCurrentTime() > .2), 45000) && !TV.err) len = TV.p.getDuration(); }
    if (!len) throw new Error('tv');
    const { main, spare } = stopsFor(len, new Date().toDateString() + f[0] + go, N), todo = [...main], rts = []; let n = 0, right = 0, late = 0, side = 0, skipped = 0;
    const playTo = async to => { tv.style.pointerEvents = 'auto'; TV.p.playVideo(); const ok = await until(() => TV.state === 1 && TV.p.getCurrentTime() >= to || TV.state === 0, 60000); TV.p.pauseVideo(); tv.style.pointerEvents = 'none'; return ok && TV.state !== 0; };
    while (todo.length && n < N) {
      const at0 = todo.shift(); A.prog = n / N; scene(`${f[1]}`, true); TV.p.seekTo(Math.max(0, at0 - 3.2), true); await until(() => Math.abs(TV.p.getCurrentTime() - at0 + 3.2) < 1.5, 15000);
      if (!await playTo(at0)) continue;
      scene('What comes next?', true, -1, true); const a = await ask(3500, true);
      if (a?.no) { skipped++; const q = spare.shift(); if (q) todo.push(q); continue; } if (!a) { late++; const q = spare.shift(); if (q) todo.push(q); await A.hold(600, () => scene('Too late')); continue; }
      if (a.rt < FAST) { const q = spare.shift(); if (q) todo.push(q); continue; }
      scene('Now watch', true, a.i); await playTo(at0 + 1.8);
      scene('What really came first?', true, -1, true); const b = await ask(12000, true); if (!b || b.no) { skipped++; const q = spare.shift(); if (q) todo.push(q); continue; }
      n++; rts.push(a.rt); if (b.i === a.i) right++; else if (b.i < 4 && a.i < 4 && b.i >> 1 === a.i >> 1) side++;
      await A.hold(800, () => scene(b.i === a.i ? 'Right call' : 'Not this time', true, b.i));
    }
    const m = med(rts), acc = n ? right / n : 0, ok = n >= 8 && right >= 2;
    return pack(ok ? m / acc : null, { rts, n, acc, video: f[0], why: ok ? '' : 'Too few right calls to measure. That is normal at first: real fighters are hard to read.', sub: [['Fight', f[1], ''], ['Right calls', right + ' of ' + n, ''], ['Right fighter, wrong weapon', side, ''], ['Decision time', R(m), 'ms'], ['Too late', late, ''], ['Skipped, no fighting', skipped, '']] });
  } finally { TV.close(); tv.hidden = true; chosen = null; }
};

/* ---------- the Fights page ---------- */
const ytId = t => (String(t).match(/(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live)\/)([\w-]{11})(?![\w-])/) || [])[1];
function fightsPage(q = '') {
  const seen = {}; S.sessions.forEach(s => (s.games || []).forEach(r => { if (r.video) seen[r.video] = (seen[r.video] || 0) + 1; })); const own = mine().map(f => f[0]), today = todaysFight(new Date())[0], all = FIGHTS.all;
  $('#fights').innerHTML = `<h1>Fights</h1><p class="lead">${all.length} full fights. A new one comes up by itself each day. Touch a fight to train on that one now.</p>
    <div class="row" style="margin:28px 0"><input id="fq" type="search" placeholder="Search a fighter or event" aria-label="Search" style="flex:1 1 260px"><input id="fu" placeholder="Paste a YouTube link to add a fight" aria-label="YouTube link" style="flex:1 1 300px"><button id="fa">Add</button></div><p id="fm" role="status"></p>
    <div class="rows" id="fl"><div class="r th"><span>Fight</span><span>Played</span><span></span></div>${all.map(f => `<button class="r" data-f="${esc(f[0])}"><span><b>${esc(f[1])}</b><br>${esc(f[2])}</span><span class="num">${seen[f[0]] || '–'}</span><span>${f[0] === today ? 'Today' : own.includes(f[0]) ? 'Added by you' : ''}</span></button>`).join('')}</div>`;
  const find = () => { const t = $('#fq').value.toLowerCase(); $$('#fl [data-f]').forEach(b => b.hidden = !b.textContent.toLowerCase().includes(t)); }; $('#fq').oninput = find; $('#fq').value = q; find();
  $$('#fl [data-f]').forEach(b => b.onclick = () => { chosen = all.find(f => f[0] === b.dataset.f); session(['fight'], 'single'); });
  $('#fa').onclick = () => { const id = ytId($('#fu').value.trim()), m = $('#fm'); if (!id) return m.textContent = 'That is not a link to one YouTube video.'; if (all.some(f => f[0] === id)) return m.textContent = 'That fight is already in your bank.'; local.put('blocked', local.get('blocked', []).filter(x => x !== id)); local.put('fights', [...mine(), [id, 'Fight ' + (mine().length + 1), 'Your link']]); fightsPage(); $('#fm').textContent = 'Added at the bottom of the list. If its channel blocks other apps, it will not play.'; };
}
