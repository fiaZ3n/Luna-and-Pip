/* Luna's and Pip's voices. voices.mp3 holds every line the site knows, one after another; CLIPS says where each one starts and how long it is (seconds).
   A line somebody writes in the studio has no recording, so the browser's own voice reads it. */
const CLIPS = {
  "luna:oh no visitors": [0.3, 1.98],
  "pip:i invited them": [2.58, 0.87],
  "luna:of course you did": [3.75, 1.43],
  "pip:they look nice": [5.48, 0.97],
  "luna:they look close": [6.75, 1.07],
  "luna:this part is about me": [8.12, 1.85],
  "luna:who approved this": [10.27, 1.61],
  "luna:ill wait in here": [12.18, 1.01],
  "pip:finally my section": [13.49, 1.73],
  "pip:take notes": [15.52, 0.67],
  "pip:best part is over": [16.49, 2.21],
  "luna:please dont touch the piles": [19.0, 1.65],
  "pip:theyre load bearing": [20.95, 0.99],
  "luna:it has a system": [22.24, 1.19],
  "luna:are you scanning me": [23.73, 2.37],
  "luna:stop scanning me": [26.4, 1.35],
  "luna:people can write to me now": [28.05, 1.57],
  "pip:i set it up": [29.92, 0.73],
  "luna:fine one message": [30.95, 1.87],
  "luna:did you lock it behind you": [33.12, 1.19],
  "pip:my office": [34.61, 0.79],
  "luna:people everywhere": [35.7, 1.57],
  "luna:ill make it tomorrow": [37.57, 3.13],
  "luna:home base": [41.0, 0.85],
  "luna:what are you typing": [42.15, 1.37],
  "luna:press send ill be hiding": [43.82, 2.11],
  "luna:tell them im a chair": [46.23, 1.01],
  "pip:told you": [47.54, 1.29],
  "luna:it worked on my machine": [49.13, 2.59],
  "luna:its empty i love it": [52.02, 1.33],
  "pip:good choice": [53.65, 0.63],
  "luna:this is my happy face": [54.58, 1.53],
  "luna:youre still here": [56.41, 1.53],
  "luna:is everyone looking": [58.24, 0.95],
  "luna:fine that was funny": [59.49, 2.09],
  "luna:it compiled first try": [61.88, 1.51],
  "luna:you read my commit messages": [63.69, 1.77],
  "luna:reply all again": [65.76, 2.57],
  "luna:yes i tried restarting it": [68.63, 1.71],
  "luna:i told a waiter you too": [70.64, 1.83],
  "luna:nobodys home": [72.77, 1.57],
  "luna:five more semesters": [74.64, 3.11],
  "luna:he divided by zero": [78.05, 2.55],
  "luna:why is it working": [80.9, 0.99],
  "luna:ill refactor everything": [82.19, 1.37],
  "pip:im correct": [83.86, 0.77],
  "pip:oh": [84.93, 0.3],
  "pip:updating do not unplug": [85.53, 1.75],
  "pip:low battery act normal": [87.58, 1.73],
  "luna:this room has a system": [89.61, 1.21],
  "pip:it crashed": [91.12, 0.85],
  "luna:nobody asked you": [92.27, 1.23],
  "luna:everything has its place": [93.8, 2.25],
  "luna:was that a knock": [96.35, 1.27],
  "pip:i ordered friends": [97.92, 1.05],
  "luna:what friends": [99.27, 1.4],
  "fx:knock": [100.97, 0.9]
};
const VOICE = (() => {
  const key = (who, text) => who + ':' + text.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const synth = self.speechSynthesis, store = v => { try { if (v === undefined) return localStorage.getItem('luna-sound'); localStorage.setItem('luna-sound', v); } catch { return null; } };
  let ctx = null, gain = null, clip = null, until = 0, file = null, buf = null, live = null, waking = false;
  const V = { on: store() !== 'off', heard: false, ready: () => {} };
  const load = () => file ||= fetch('voices.mp3?v=c8704ded').then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).catch(() => { file = null; return null; });
  /* the browser's own voices, for lines nobody recorded */
  const pick = who => { const all = (synth?.getVoices() || []).filter(v => /^en/i.test(v.lang)), want = who === 'luna' ? /samantha|karen|moira|serena|aria|jenny|sonia|libby|zira|female/i : /daniel|guy|ryan|alex|david|aaron|male/i; return all.find(v => want.test(v.name) && !(who === 'pip' && /female/i.test(v.name))) || all[0] || null; };
  V.stop = () => { if (clip) { try { clip.stop(); } catch {} clip = null; } until = 0; if (live) { live = null; synth.cancel(); } };
  V.busy = () => !!live && performance.now() < live.end || !!clip && ctx.currentTime < until;
  /* returns how long it will take, or nothing when the voices are off */
  V.say = (who, text, rate = 1) => {
    V.stop(); if (!V.on || !V.heard) return null; const c = CLIPS[key(who, text)];
    if (c && buf) { clip = ctx.createBufferSource(); clip.buffer = buf; clip.playbackRate.value = rate; clip.connect(gain); clip.start(0, Math.max(0, c[0] - .02), c[1] + .1); until = ctx.currentTime + c[1] / rate; return { secs: c[1] / rate }; }
    if (!synth) return null; const u = new SpeechSynthesisUtterance(text), me = live = { end: performance.now() + 1500 + text.length * 130 / rate }, v = pick(who); if (v) u.voice = v; u.lang = v?.lang || 'en-US'; u.pitch = who === 'luna' ? 1.12 : .72; u.rate = .96 * rate; u.onend = u.onerror = () => { if (live === me) live = null; }; synth.speak(u); return { secs: text.length * .07 / rate, live: true };
  };
  /* the voices are on from the start. Most browsers still keep a page silent until the first tap or key, so this tries at once and again on that tap */
  const wake = async () => {
    if (V.heard || waking || !V.on) return; waking = true;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; const C = self.AudioContext || self.webkitAudioContext; ctx ||= new C(); gain ||= (g => (g.gain.value = 1, g.connect(ctx.destination), g))(ctx.createGain()); await Promise.race([ctx.resume(), new Promise(r => setTimeout(r, 600))]); if (ctx.state !== 'running') { waking = false; return; } const b = buf ? null : await load(); if (b) buf = await ctx.decodeAudioData(b.slice(0)); V.heard = true; if (V.knock) { V.knock = false; const c = CLIPS['fx:knock'], k = ctx.createBufferSource(); k.buffer = buf; k.connect(gain); k.start(0, c[0] - .01, c[1] + .1); setTimeout(() => V.ready(), 1050); } else V.ready(); } catch {}
    waking = false;
  };
  /* the theme under the episode: a 32 second loop (theme.mp3 has a second to spare at each end), well below the voices and lower still while somebody talks */
  let tune = null, tbuf = null, tgain = null, asked = false, level = -1;
  const fade = (v, s) => { if (v === level || !tgain) return; level = v; tgain.gain.cancelScheduledValues(ctx.currentTime); tgain.gain.setTargetAtTime(v, ctx.currentTime, s); };
  V.music = want => {
    if (!want || !V.on || !V.heard) { fade(0, .18); return; }
    if (!tbuf) { if (!asked) { asked = true; fetch('theme.mp3?v=45f0e281').then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => ctx.decodeAudioData(b)).then(b => { tbuf = b; }).catch(() => {}); } return; }
    if (!tune) { tgain = ctx.createGain(); tgain.gain.value = 0; tgain.connect(ctx.destination); tune = ctx.createBufferSource(); tune.buffer = tbuf; tune.loop = true; tune.loopStart = .5; tune.loopEnd = 32.5; tune.connect(tgain); tune.start(0, 1); }
    fade(V.busy() ? .14 : .24, V.busy() ? .08 : .3);
  };
  V.set = on => { V.on = on; store(on ? 'on' : 'off'); if (!on) { V.stop(); V.music(false); } else if (V.heard) V.ready(); else wake(); };
  for (const e of ['pointerup', 'keydown', 'touchend']) addEventListener(e, ev => { if (!ev.target.closest?.('#snd,#hear,#gate')) wake(); }, { passive: true });
  addEventListener('visibilitychange', () => { if (document.hidden) { V.stop(); V.music(false); } });
  addEventListener('load', () => { load(); setTimeout(wake, 300); });
  return V;
})();
