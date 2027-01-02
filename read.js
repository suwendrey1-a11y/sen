'use strict';
/* Read the fight. Every clip comes from another fight on the list, at a random moment, so no two rounds are the same.
   Most clips were never marked by anyone: the app stops the clip, you call it, then you look again slowly and say what came first.
   Two clips a round come from moments that were marked frame by frame, so there the app gives the answer itself. */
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
  ['hr8uCSxdOnU', 'Donye Andriessen vs Emmanuel Cardenas', 'IFP 5'], ['WBWOreoSIbg', 'Emanuel Cardenas vs Marco Mohr', 'IFP 4 semi-final']
];
const FILM = 'IEt5yM9wv_g';
const SHORTS = { Blue: '#6f97c2', Red: '#c0636b', White: '#e6ece9', Black: '#3b494b', Yellow: '#d2ae57', Purple: '#9480bd', Green: '#62a07b', Pink: '#cf7fa0', Grey: '#98a5a6', 'Dark hair': '#4a3d38', 'Red hair': '#b5704a' };
/* a start, h first contact, s who strikes first (L/R), w H hand / G leg */
const H = (f, a, g, h, s, w, x, c, sign, next) => ({ a, h, s, w, c, sign, next });
const KNOWN = [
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
];
const used = () => local.get('used', {});
/* Ten clips: the fights you have seen least come first, in a new order every time. */
const todaysClips = (n = 10) => {
  const u = used(), gone = local.get('blocked', []), mix = shuffle([...BANK]).filter(f => !gone.includes(f[0])).sort((a, b) => (u[a[0]] || 0) - (u[b[0]] || 0)).map(f => ({ id: f[0], name: f[1], ev: f[2] }));
  const k = shuffle([...KNOWN]).sort((a, b) => (u['k' + a.h] || 0) - (u['k' + b.h] || 0)).slice(0, 2).map(m => ({ id: FILM, name: `${m.c[0]} vs ${m.c[1]}`, ev: 'ONE Friday Fights', m, at: m.a - 6 }));
  const list = [...mix.slice(0, n - 2), ...k], first = list.shift(); // never start with a marked one
  return Object.assign([first, ...shuffle(list)], { spare: mix.slice(n - 2) });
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
  /* Next fight in the same player. */
  T.swap = async (id, start) => { if (!T.p || T.dead) return T.open(id, start); T.state = -1; T.err = 0; T.since = 0; c0 = -1; T.p.loadVideoById({ videoId: id, startSeconds: Math.max(0, Math.floor(start)) }); T.p.mute(); };
  /* Get the first fight ready, out of sight, while the game is being explained. */
  T.warm = () => { T.list = todaysClips(); return T.opening ||= T.open(T.list[0].id, T.list[0].at ?? 60).catch(() => { }).finally(() => { T.opening = null; }); };
  T.show = on => { $('#tv').classList.toggle('on', on); $('#quit').classList.toggle('away', on); };
  T.close = () => { try { T.p?.destroy(); } catch (e) { } T.p = null; c0 = -1; T.since = 0; $('#tv').innerHTML = ''; T.show(false); };
  return T;
})();


Games.clip = async (N = 10) => {
  const A = Arena, c = A.c, tv = $('#tv'), pre = $('#pre'), say = $('#say'), pads = $('#pads'), tall = A.H > A.W, PRE = 1, TIME = 2500;
  const list = TV.list || todaysClips(), spare = list.spare || []; TV.list = null;
  const until = async (f, ms) => { const t0 = await A.frame(); for (let t = t0; !f(); t = await A.frame()) if (t - t0 > ms) return false; return true; };
  /* One screen that never changes: what to do on top, the picture, your five answers. */
  const headH = tall ? 118 : 92, padH = tall ? Math.min(290, A.H * .3) : Math.min(196, A.H * .25), side = tall ? 12 : 24, top = tall ? Math.max(62, (A.H - headH - padH - 14 - A.W * 9 / 16) * .45) : 8;
  const w = Math.min(A.W - (tall ? 0 : 48), (A.H - top - headH - padH - 36) * 16 / 9), h = w * 9 / 16, x0 = (A.W - w) / 2, y0 = top + headH + 8, pw = tall ? A.W - 2 * side : Math.max(w, 680), px = (A.W - pw) / 2, py = y0 + h + 14;
  const put = (e, o) => Object.assign(e.style, Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v + 'px'])));
  for (const e of [tv, pre]) put(e, { left: x0, top: y0, width: w, height: h });
  put(say, { left: px, top, width: pw, height: headH }); put(pads, { left: px, top: py, width: pw, height: padH });
  const base = i => { A.prog = i / N; A.base(); c.beginPath(); c.roundRect(x0, y0, w, h, tall ? 0 : 16); c.fillStyle = '#0a0d0c'; c.fill(); };
  const html = (e, x) => { if (e.dataset.h === x) return; e.dataset.h = x; e.innerHTML = x; e.hidden = !x; };
  /* mode: wait (nothing to do), watch, now (choose, the clock runs), ask (say what came first, no clock) */
  const step = (mode, big, small = '') => { html(say, `<div><h2>${big}</h2><p>${small || '&nbsp;'}</p></div>${mode === 'now' ? `<i style="animation-duration:${TIME}ms"></i>` : ''}`); say.className = pads.className = mode; };
  const ID = ['Left hand', 'Left kick', 'Right hand', 'Right kick', 'Nothing'];
  html(pads, '<section><b>Left fighter</b><div>Hand</div><div>Kick</div></section><section><b>Right fighter</b><div>Hand</div><div>Kick</div></section><div class="none">No strike, or no fighting here</div>');
  const P = $$('div', pads), lit = (good = -1, mine = -1) => P.forEach((e, i) => { e.classList.toggle('good', i === good); e.classList.toggle('mine', i === mine && i !== good); });
  const at = k => P.findIndex(e => { const r = e.getBoundingClientRect(); return k.x >= r.left - 6 && k.x <= r.right + 6 && k.y >= r.top - 6 && k.y <= r.bottom + 6; });
  const touch = async (max, last) => { A.clear(); const t0 = await A.frame(); A.cue = { clip: last === 5 ? 'ask' : 'now', pads: P.map(e => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }), t0 }; try { for (let t = t0; t - t0 < max; t = await A.frame()) { const k = A.take('d'); if (!k) continue; const i = at(k); if (i >= 0 && i < last) return { i, rt: k.t - t0 - A.lag }; } return null; } finally { A.cue = null; } };
  const reach = async (t, ms = 20000) => { if (!await until(() => TV.err || TV.now() >= t, ms) || TV.err) throw new Error('clip'); };
  const jump = async (t, lead = PRE) => { TV.go(t - lead); if (!await until(() => { const n = TV.state === 1 ? TV.now() : -9; return TV.err || n >= t - lead - .7 && n < t + 1.5; }, 15000) || TV.err) throw new Error('clip'); await reach(t); };

  let n = 0, right = 0, man = 0, late = 0, skip = 0, fails = 0, err = 0; const rts = [], vids = [], bad = [];
  tv.hidden = false; say.dataset.h = pre.dataset.h = ''; say.hidden = pre.hidden = true; lit();
  const close = f => { const u = used(), k = f.m ? 'k' + f.m.h : f.id; u[k] = (u[k] || 0) + 1; local.put('used', u); vids.push(f.id); };
  try {
    for (let i = 0; n < N && list.length; i++) {
      const f = list.shift(); base(n); lit(); html(pre, `<div class="next"><small>Fight ${n + 1} of ${N}</small><b>${esc(f.name)}</b><span>${esc(f.ev)}</span></div>`);
      step('wait', 'Get ready', 'Watch both fighters. The clip will stop.');
      try {
        /* 1. load, out of sight, until the player has put its own title away */
        if (i) await TV.swap(f.id, f.at ?? 60); else { if (TV.opening) await TV.opening; if (!TV.p) await TV.open(f.id, f.at ?? 60); }
        const t0 = performance.now(), plays = () => TV.err || TV.state === 1 && TV.p.getCurrentTime() > .2;
        if (!await until(plays, 7000)) { html(pre, ''); TV.show(true); tv.classList.add('tap'); step('wait', 'Touch the picture to start it', 'Your phone wants one touch first. Low Power Mode off helps.'); const ok = await until(plays, 25000); tv.classList.remove('tap'); TV.show(false); if (!ok) throw new Error('clip'); }
        if (TV.err) throw new Error('clip');
        const len = TV.p.getDuration() || 300, m = f.m, T = m ? m.h - .35 : len * rnd(.14, .88), from = m ? m.a : T - rnd(2.2, 4.2);
        TV.speed(1); await until(() => performance.now() - TV.since > 2600, 4000); step('wait', 'Get ready', 'Starting now'); await jump(from); fails = 0;
        /* 2. watch */
        html(pre, ''); step('watch', 'Watch', 'Who is going to strike, and with what?'); TV.show(true); await reach(T); TV.show(false);
        /* 3. choose, with the clock running */
        base(n); html(pre, '<div class="q">?</div>'); step('now', 'Choose now', 'What comes next?'); if (A.audio()?.state === 'running') A.tone(740, 90, .25);
        const a = await touch(TIME, 4); if (a && a.rt < FAST) { await A.say('Too soon'); list.push(f); continue; }
        lit(-1, a ? a.i : -1); html(pre, '');
        /* 4. look again, slowly */
        step('watch', a ? `You said: ${ID[a.i].toLowerCase()}` : 'Too late', 'Look again, slowly. What comes first?'); await jump(T - .4); TV.speed(.5); base(n); TV.show(true); await reach(T + (m ? .75 : 1.7)); TV.show(false); TV.speed(1); base(n);
        /* 5. the answer: from the app where it knows, from you where only your eyes know */
        let g = m ? (m.s === 'R' ? 2 : 0) + (m.w === 'G' ? 1 : 0) : -1;
        if (!m) { step('ask', 'What came first?', 'Touch what you saw. Take your time.'); const b = await touch(20000, 5); g = b ? b.i : 4; }
        close(f); if (g === 4) { skip++; if (skip <= 8 && spare.length) list.push(spare.shift()); if (skip > 8) n++; step('wait', 'No strike there', 'It does not count. You get another one.'); await A.hold(900); continue; }
        n++; const yes = a && a.i === g; if (!a) late++; else { rts.push(a.rt); if (yes) right++; if (a.i >> 1 === g >> 1) man++; }
        lit(g, a ? a.i : -1); step(yes ? 'yes' : 'wait', yes ? 'Right call' : a ? a.i >> 1 === g >> 1 ? 'Right fighter, other weapon' : 'Not this time' : 'Too late', m ? `${m.sign} ${m.next}` : `It was the ${ID[g].toLowerCase()}.`);
        await A.hold(m ? 4200 : 1500);
      } catch (e) {
        if (e.message !== 'clip') { if (e.message !== 'tv') throw e; }
        TV.show(false); err = TV.err || err; if ([100, 101, 150].includes(TV.err)) bad.push(f.id); if (++fails >= 4) { const z = new Error('tv'); z.code = err; throw z; }
        if (spare.length) list.push(spare.shift()); if (!TV.p) await TV.open(list[0].id, list[0].at ?? 60).catch(() => { });
      }
    }
    if (bad.length) local.put('blocked', [...new Set([...local.get('blocked', []), ...bad])]); // only after a round that worked, so a bad connection blocks nothing
    const seenN = Object.keys(used()).filter(k => BANK.some(f => f[0] === k)).length;
    return pack(n ? right / n * N : null, { rts, n, acc: n ? right / n : 0, vids, why: '', tip: !n || right === n ? '' : man > right ? '<b>Work on: hand or kick.</b> You see who starts. Now look at the hips: a kick turns the hip first.' : '<b>Work on: who starts.</b> Rest your eyes on the chest, not on the gloves.',
      sub: [['Right fighter', `${man} of ${n}`, ''], ['Time to choose', rts.length ? R(med(rts)) : null, 'ms'], ['Too late', late, ''], ['Fights you have seen', `${seenN} of ${BANK.length}`, '']] });
  } finally { tv.classList.remove('tap'); TV.close(); tv.hidden = say.hidden = pre.hidden = pads.hidden = true; pads.dataset.h = ''; }
};
