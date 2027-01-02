'use strict';
/* Read the fight. Ten calls in two parts.
   Warm-up: four moments that were marked picture by picture, at half speed. The app knows the answer and shows the sign.
   Real fights: two fights from the list, at full speed. You call a strike before it lands, then look back slowly.
   One video is loaded per part, because YouTube can put an ad in front of every new video. */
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
/* The moments and fights you have seen least come first, so every fight on the list gets its turn. */
const todaysClips = () => {
  const u = used(), gone = local.get('blocked', []);
  return {
    warm: shuffle(KNOWN.filter(m => m.h - .35 - m.a >= .6)).sort((a, b) => (u['k' + a.h] || 0) - (u['k' + b.h] || 0)).slice(0, 4).sort((a, b) => a.h - b.h),
    fights: shuffle([...BANK]).filter(f => !gone.includes(f[0])).sort((a, b) => (u[a[0]] || 0) - (u[b[0]] || 0)).map(f => ({ id: f[0], name: f[1], ev: f[2] })),
  };
};

/* The official YouTube player. It is never covered: between moments the whole player is put away.
   While a video loads it is in plain sight and can be touched, because YouTube may show an ad there first.
   During a clip it does not react to touch, because a touch is what brings up YouTube's own pause button. */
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
  T.show = on => { $('#tv').classList.toggle('on', on); $('#quit').classList.toggle('away', on); };
  T.close = () => { try { T.p?.destroy(); } catch (e) { } T.p = null; c0 = -1; T.since = 0; $('#tv').innerHTML = ''; T.show(false); };
  return T;
})();


const LESSON = '<div class="lesson"><b>What to look for</b><p><b>Kick or knee:</b> the hip turns, the knee lifts, or he leans back.</p><p><b>Punch:</b> his weight goes forward, or he steps in.</p><p>Rest your eyes on the chest, not on the gloves.</p></div>';
Games.clip = async (WARM = 4, CALLS = 3, FIGHTS = 2) => {
  const A = Arena, c = A.c, tv = $('#tv'), pre = $('#pre'), say = $('#say'), pads = $('#pads'), tall = A.H > A.W, TIME = 4000, N = WARM + CALLS * FIGHTS, { warm, fights } = todaysClips();
  const until = async (f, ms) => { const t0 = await A.frame(); for (let t = t0; !f(); t = await A.frame()) if (t - t0 > ms) return false; return true; };
  /* One screen that never changes: what to do on top, the picture, your answers. */
  const headH = tall ? 118 : 92, padH = tall ? Math.min(290, A.H * .3) : Math.min(196, A.H * .25), side = tall ? 12 : 24, top = tall ? Math.max(62, (A.H - headH - padH - 14 - A.W * 9 / 16) * .45) : 8;
  const w = Math.min(A.W - (tall ? 0 : 48), (A.H - top - headH - padH - 36) * 16 / 9), h = w * 9 / 16, x0 = (A.W - w) / 2, y0 = top + headH + 8, pw = tall ? A.W - 2 * side : Math.max(w, 680), px = (A.W - pw) / 2, py = y0 + h + 14;
  const put = (e, o) => Object.assign(e.style, Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v + 'px'])));
  for (const e of [tv, pre]) put(e, { left: x0, top: y0, width: w, height: h });
  put(say, { left: px, top, width: pw, height: headH }); put(pads, { left: px, top: py, width: pw, height: padH });
  let n = 0, right = 0, man = 0, easy = 0, live = 0, liveN = 0, err = 0; const rts = [], vids = [], bad = [];
  const base = () => { A.prog = n / N; A.base(); c.beginPath(); c.roundRect(x0, y0, w, h, tall ? 0 : 16); c.fillStyle = '#0a0d0c'; c.fill(); };
  const html = (e, x) => { if (e.dataset.h === x) return; e.dataset.h = x; e.innerHTML = x; e.hidden = !x; };
  /* mode: wait (nothing to do), watch, now (choose, the clock runs), live (touch any time), ask (no clock) */
  const step = (mode, big, small = '') => { html(say, `<div><h2>${big}</h2><p>${small || '&nbsp;'}</p></div>${mode === 'now' ? `<i style="animation-duration:${TIME}ms"></i>` : ''}`); say.className = pads.className = mode; };
  const ID = ['left hand', 'left kick', 'right hand', 'right kick'];
  let P = []; const names = (l, r, none = '') => { html(pads, `<section><b>${l}</b><div>Hand</div><div>Kick</div></section><section><b>${r}</b><div>Hand</div><div>Kick</div></section><div class="none">${none}</div>`); P = $$('div', pads); };
  const lit = (good = -1, mine = -1) => P.forEach((e, i) => { e.classList.toggle('good', i === good); e.classList.toggle('mine', i === mine && i !== good); });
  const at = k => P.findIndex(e => { const r = e.getBoundingClientRect(); return k.x >= r.left - 6 && k.x <= r.right + 6 && k.y >= r.top - 6 && k.y <= r.bottom + 6; });
  const cue = kind => { A.cue = { clip: kind, pads: P.map(e => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }), t0: performance.now() }; };
  const touch = async (kind, max, last) => { A.clear(); const t0 = await A.frame(); cue(kind); try { for (let t = t0; t - t0 < max; t = await A.frame()) { const k = A.take('d'); if (!k) continue; const i = at(k); if (i >= 0 && i < last) return { i, rt: k.t - t0 - A.lag }; } return null; } finally { A.cue = null; } };
  const fail = () => { err = TV.err || err; return new Error('clip'); };
  /* If YouTube stops for an ad or for loading, the player comes into sight instead of leaving you with a black box. */
  const stalled = async (f, ms) => {
    if (await until(() => TV.err || f(), 1800) && !TV.err) return; if (TV.err) throw fail();
    step('wait', 'One moment', 'YouTube is loading or showing an ad.'); tv.classList.add('tap'); TV.show(true);
    const ok = await until(() => TV.err || f(), ms); tv.classList.remove('tap'); TV.show(false); if (!ok || TV.err) throw fail();
  };
  const reach = async t => { if (!await until(() => TV.err || TV.now() >= t, 25000) || TV.err) throw fail(); };
  const jump = async (t, lead = .8) => { const from = Math.max(0, t - lead); TV.speed(1); TV.go(from); const t0 = performance.now(); await stalled(() => performance.now() - t0 > 120 && TV.state === 1 && TV.now() >= from - .7 && TV.now() < t + 1.5, 45000); await reach(t); };
  /* Load a video in plain sight. The lesson fills the waiting time. */
  const load = async (id, start, title, swap) => {
    base(); html(pre, ''); html(pads, LESSON); step('wait', title, 'Loading. YouTube may show an ad first: press Skip when you can.');
    tv.classList.add('tap'); TV.show(true); $('#quit').classList.remove('away');
    try {
      if (TV.p) await TV.swap(id, start(300)); else await TV.open(id, start(300));
      if (!await until(() => TV.err || TV.state === 1 && TV.p.getCurrentTime() > .2, swap ? 40000 : 60000) || TV.err) throw fail();
    } catch (e) { if (e.message === 'tv') throw fail(); throw e; } finally { tv.classList.remove('tap'); TV.show(false); }
    await until(() => performance.now() - TV.since > 2600, 4000); // YouTube's own title goes away first
  };
  const close = k => { const u = used(); u[k] = (u[k] || 0) + 1; local.put('used', u); };
  tv.hidden = false; say.dataset.h = pre.dataset.h = pads.dataset.h = ''; say.hidden = pre.hidden = true;
  try {
    /* ---- part 1: the app knows the answer ---- */
    try {
      await load(FILM, () => Math.max(0, warm[0].a - 4), 'Part 1. Slow warm-up');
      for (const m of warm) {
        const T = m.h - .35, g = (m.s === 'R' ? 2 : 0) + (m.w === 'G' ? 1 : 0), side = i => `${i ? 'Right' : 'Left'}, ${/hair/.test(m.c[i]) ? m.c[i].toLowerCase() : m.c[i].toLowerCase() + ' shorts'}`;
        base(); names(side(0), side(1)); lit(); html(pre, `<div class="next"><small>Warm-up ${n + 1} of ${WARM}, half speed</small><b>${side(0).split(', ')[1]} against ${side(1).split(', ')[1]}</b><span>The picture stops just before one of them strikes.</span></div>`);
        step('wait', 'Get ready', 'Who strikes first, and with what?'); await A.hold(1700); await jump(m.a); TV.speed(.5); html(pre, ''); step('watch', 'Watch', 'Who strikes first, and with what?'); TV.show(true); await reach(T); TV.show(false);
        base(); html(pre, '<div class="q">?</div>'); step('now', 'Choose now', 'Who strikes first, and with what?'); if (A.audio()?.state === 'running') A.tone(740, 90, .25);
        const a = await touch('now', TIME, 4), yes = a?.i === g; n++; if (a) { rts.push(a.rt); if (a.i >> 1 === g >> 1) man++; } if (yes) { right++; easy++; }
        /* the answer, with the sign, while you see it again */
        html(pre, ''); base(); lit(g, a ? a.i : -1); await jump(m.a); TV.speed(.5); lit(g, a ? a.i : -1); step(yes ? 'yes' : 'wait', `${yes ? 'Correct' : a ? 'It was' : 'Too late. It was'}${yes ? ': ' : ' the '}${ID[g]}`, `The sign: ${m.sign}`); TV.show(true); await reach(m.h + .75); TV.show(false); TV.speed(1);
        close('k' + m.h); html(pre, `<div class="next"><small>Remember</small><b>${m.next}</b></div>`); await A.hold(3200);
      }
      vids.push(FILM);
    } catch (e) { if (e.message !== 'clip') throw e; TV.show(false); }
    /* ---- part 2: full speed, your call ---- */
    for (let f = 0, tries = 0; f < FIGHTS && fights.length; ) {
      const F = fights.shift(); let calls = 0;
      try {
        await load(F.id, d => d * .3, `Part 2. ${esc(F.name)}`, true); tries = 0;
        const len = TV.p.getDuration() || 300; let pos = len * rnd(.25, .6);
        names('Left on the screen', 'Right on the screen', 'No fighting here? Touch to skip ahead');
        html(pre, `<div class="next"><small>Fight ${f + 1} of ${FIGHTS}, full speed</small><b>${esc(F.name)}</b><span>See a strike coming? Touch it before it lands.</span></div>`); base(); step('wait', 'Get ready', `You make ${CALLS} calls in this fight.`); await A.hold(3000);
        while (calls < CALLS) {
          if (pos > len * .93) pos = len * rnd(.2, .5);
          base(); lit(); names('Left on the screen', 'Right on the screen', 'No fighting here? Touch to skip ahead'); await jump(pos); html(pre, ''); step('live', 'Call the next strike', `Touch it before it lands. Call ${calls + 1} of ${CALLS}.`); TV.show(true); $('#quit').classList.remove('away'); await A.frame(); A.clear(); cue('live');
          let k = null, i = -1, halt = 0; const t0 = performance.now();
          while (i < 0) {
            const t = await A.frame(); if (TV.err) throw fail(); k = A.take('d'); if (k) i = at(k);
            if (TV.state !== 1) { halt = halt || t; if (t - halt > 1500) tv.classList.add('tap'); if (t - halt > 45000) throw fail(); } else { halt = 0; tv.classList.remove('tap'); }
            if (i < 0 && performance.now() - t0 > 40000) i = 4;
          }
          A.cue = null; tv.classList.remove('tap'); const tc = TV.now() - Math.max(0, performance.now() - k?.t || 0) / 1000;
          if (i === 4) { TV.show(false); pos = tc + 20; step('wait', 'Skipping ahead', 'To another part of this fight.'); continue; }
          /* let it happen, then look back slowly, with your call marked in time */
          lit(-1, i); step('watch', `You called: ${ID[i]}`, 'Watch what happens.'); await reach(tc + .9); TV.show(false); base(); step('wait', `You called: ${ID[i]}`, 'Now slowly.'); await jump(Math.max(0, tc - .8)); TV.speed(.5); step('watch', 'Look again, slowly', 'Your call comes soon.'); TV.show(true); await reach(tc); step('yes', 'You called it here', `${ID[i][0].toUpperCase() + ID[i].slice(1)}. What comes now?`); await reach(tc + 1.3); TV.show(false); TV.speed(1); base();
          names('Left on the screen', 'Right on the screen', 'No strike, or it had already landed'); lit(-1, i); html(pre, '<div class="next"><small>Be honest</small><b>What came right after your call?</b></div>'); step('ask', 'What came after your call?', 'Touch what you saw. No hurry.');
          const b = await touch('ask', 30000, 5), g = b ? b.i : 4, yes = g === i; n++; calls++; liveN++; if (yes) { right++; live++; } if (g < 4 && g >> 1 === i >> 1) man++;
          lit(g < 4 ? g : -1, i); html(pre, ''); step(yes ? 'yes' : 'wait', yes ? 'You saw it coming' : g === 4 ? 'Too early or too late' : g >> 1 === i >> 1 ? 'Correct fighter, other strike' : 'It was the other fighter', yes ? 'You called it before it landed.' : g === 4 ? 'Wait for a clear sign: hip, knee, or weight going forward.' : g >> 1 === i >> 1 ? 'Look at the hip. A kick turns it first.' : 'Keep your eyes between the two fighters.'); base(); await A.hold(2200); pos = tc + 1.3;
        }
        f++; close(F.id); vids.push(F.id);
      } catch (e) {
        if (e.message !== 'clip') throw e; TV.show(false); TV.speed(1); if ([100, 101, 150].includes(TV.err)) bad.push(F.id);
        if (calls) { f++; close(F.id); } else if (++tries >= 3) break;
        step('wait', 'This fight does not load', 'Trying another one.'); base(); await A.hold(900);
      }
    }
    if (!n) { const z = new Error('tv'); z.code = err; throw z; }
    if (bad.length) local.put('blocked', [...new Set([...local.get('blocked', []), ...bad])]); // only after a round that worked, so a bad connection blocks nothing
    const seenN = Object.keys(used()).filter(k => BANK.some(f => f[0] === k)).length;
    return pack(right / n * 10, { rts, n, acc: right / n, vids, why: '', tip: right === n ? '' : man > right ? '<b>Work on: hand or kick.</b> You see who starts. Now look at the hips: a kick turns the hip first.' : '<b>Work on: who starts.</b> Rest your eyes on the chest, not on the gloves.',
      sub: [['Slow warm-up', `${easy} of ${n - liveN}`, ''], ['Real fights', `${live} of ${liveN}`, ''], ['Saw who would strike', `${man} of ${n}`, ''], ['Fights you have seen', `${seenN} of ${BANK.length}`, '']] });
  } finally { tv.classList.remove('tap'); TV.close(); tv.hidden = say.hidden = pre.hidden = pads.hidden = true; pads.dataset.h = ''; }
};
