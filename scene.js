{
const $ = id => document.getElementById(id), still = matchMedia('(prefers-reduced-motion: reduce)');
let W = 720, H = 1280, OW = 1080, TOP = 90; const OH = 1920; // the balloons are laid out on a page 1920 units tall, whatever the screen
const gl = new T.WebGLRenderer({ canvas: $('gl'), antialias: false }); gl.setClearColor('#f7e09a'); gl.setSize(W, H, false);
const ov = $('ink').getContext('2d'), scene = new T.Scene(), cam = new T.PerspectiveCamera(30, W / H, 10, 9000), HALF = Math.tan(Math.PI / 12), room = makeRoom(scene);
/* cast: geometry is refilled every frame */
const actor = (order, x, y, z = 0) => { const pen = new Pen(40000), g = new T.BufferGeometry(), a = new T.BufferAttribute(new Float32Array(180000), 3), b = new T.BufferAttribute(new Float32Array(180000), 3); a.usage = b.usage = T.DynamicDrawUsage; g.setAttribute('position', a); g.setAttribute('color', b); const m = new T.Mesh(g, paint(2.6)); m.position.set(x, -y, z); m.renderOrder = order; m.frustumCulled = false; scene.add(m); return { x, y, z, pen, mesh: m, draw: f => { pen.n = 0; const r = f(pen), n = Math.min(pen.n * 3, 180000); a.array.set(pen.p.subarray(0, n)); b.array.set(pen.c.subarray(0, n)); a.updateRange.count = b.updateRange.count = n; a.needsUpdate = b.needsUpdate = true; g.setDrawRange(0, n / 3); return r; } }; };
const pipA = actor(4.5, 506, -260, -220), lunaA = actor(11, 0, 262);
const lens = (order, draw) => { const A = actor(order, 0, 0); return { place: (k, dx, dy, zoom) => { const m = A.mesh; m.visible = k > .004; if (!m.visible) return; A.draw(g => draw(g, time)); const D = 260, s = D * 2 * HALF / 960 * lerp(zoom, 1, k); m.quaternion.copy(cam.quaternion); m.scale.set(s * (W / H) / .5625, s, 1); m.position.set(dx * (1 - k) * s, -dy * (1 - k) * s, -D).applyQuaternion(cam.quaternion).add(cam.position); } }; };
const L_ = { visor: lens(32, LENS.visor), glasses: lens(32, LENS.glasses), pip: lens(30, LENS.pipBack), luna: lens(30, LENS.lunaBack) };
/* last pass: the smear of a whip pan, plus newsprint grain */
const rt = new T.WebGLRenderTarget(W, H, { samples: 4 }), U = { C: { value: rt.texture }, m: { value: new T.Vector2() }, z: { value: 0 }, s: BOIL.s }, fin = new T.Scene(), ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
fin.add(new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: U, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 v;uniform sampler2D C;uniform vec2 m;uniform float z,s;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 c=vec3(0.);float j=h(v*917.)-.5;for(int i=0;i<24;i++){float k=(float(i)+j)/23.-.5;c+=texture2D(C,v+m*k+(v-.5)*z*k).rgb;}c/=24.;c*=.965+.045*n(v*vec2(720.,1280.)*.55)+.02*n(v*vec2(90.,160.));gl_FragColor=vec4(c,1.);}` })));

const setFrame = (w, h, top) => { const d = devicePixelRatio || 1, k = Math.min(d, 1.5, Math.sqrt(1.7e6 / (w * h))), q = Math.min(d, 2, Math.sqrt(3e6 / (w * h))); W = Math.max(2, Math.round(w * k)); H = Math.max(2, Math.round(h * k)); TOP = top; OW = OH * w / h; gl.setSize(W, H, false); rt.setSize(W, H); cam.aspect = W / H; cam.updateProjectionMatrix(); $('ink').width = Math.round(w * q); $('ink').height = Math.round(h * q); ov.setTransform($('ink').height / OH, 0, 0, $('ink').height / OH, 0, 0); };

/* ---------- camera: one take, never a cut. Every number of a shot eases from wherever the last one left it. ---------- */
/* x, y, z: what it looks at. h: how much height fits in frame. yaw, pitch, roll: where it looks from. v*, o*: how far it is inside a POV or behind a shoulder. */
const DEG = Math.PI / 180, VIEW = { x: 166, y: -200, z: 0, h: 1640, yaw: 0, pitch: 0, roll: 0, vP: 0, vL: 0, oP: 0, oL: 0 };
const PLACE = { luna: [0, -112, 0, 940], pip: [506, -400, -220, 940], door: [1270, -350, 0, 1360], desk: [800, -230, 0, 1180], bed: [-900, -120, 0, 1250], window: [220, -600, 0, 1120] };
const spot = (w, d = 0) => { const p = PLACE[w]; return { x: p[0], y: p[1], z: p[2], h: p[3] + d }; }, isPip = w => w === 'pip';
/* a = seconds since the move began, t = clock, w = who or where */
const MOVES = {
  pan: { name: 'Pan', dur: 1.6, to: (a, t) => { const k = Math.sin(t * .42) * 112; return { x: 166 + k, yaw: -k / 3060 }; } },
  'whip pan': { name: 'Whip pan', dur: .5, to: (a, t, w) => { const p = spot(w, w === 'luna' || isPip(w) ? 60 : 0); p.x += Math.sin(t * .5) * 14; return p; } },
  'side track': { name: 'Side track', dur: 1.5, to: a => ({ x: 120 - Math.cos(a * .85) * 330, y: -170, h: 1330 }) },
  'curve track': { name: 'Curve track', dur: 1.5, to: (a, t, w) => ({ ...spot(w, 160), yaw: -Math.cos(a * .8) * 24 * DEG, pitch: 5 * DEG }) },
  ots: { name: 'Over the shoulder', dur: 1.2, to: (a, t, w) => isPip(w) ? { ...spot(w, 160), x: 446 + Math.sin(t * .5) * 8, y: -360, yaw: 6 * DEG, pitch: -5 * DEG, oL: 1 } : { ...spot('luna', 180), x: 66 + Math.sin(t * .5) * 8, y: -72, yaw: 10 * DEG, pitch: 9 * DEG, oP: 1 } },
  pov: { name: 'POV', dur: 1.2, to: (a, t, w) => isPip(w) ? { ...spot(w, 120), x: 506 + Math.sin(t * .7) * 6, y: -356 + Math.sin(t * 1.9) * 4, yaw: 8 * DEG, pitch: -8 * DEG, roll: Math.sin(t * .8) * .01, vL: 1 } : { ...spot('luna', 200), x: Math.sin(t * .4) * 16, y: -120, yaw: 14 * DEG, pitch: 13 * DEG, vP: 1 } },
  'crane out': { name: 'Crane out', dur: 2.8, to: a => ({ x: 130, y: -300, h: 2240 + a * 14, yaw: -7 * DEG, pitch: 17 * DEG }) },
  'zoom in': { name: 'Zoom in', dur: 1.3, to: (a, t, w) => { const p = spot(w); p.x += Math.sin(t * .5) * 10; return p; } },
  'zoom out': { name: 'Zoom out', dur: 1.7, to: (a, t) => ({ x: 150 + Math.sin(t * .3) * 250, y: -240, h: 2260 }) }
};
/* framing for the website: the subject moves aside for the text, whatever the screen */
const beside = (q, side, need) => { const A = W / H; if (A > .95) return { ...q, x: q.x - side * Math.min(.21, .10 + .08 * A) * q.h * A }; const h = Math.max(q.h, need / A) * 1.12; return { ...q, h, y: q.y + h * .15 }; };
const sway2 = (t, k) => Math.sin(t * .4) * k;
const SITE = {
  mail: t => W / H > .95 ? { ...beside({ x: 0, y: -110, z: 0, h: 1060 }, -1, 620), yaw: -6 * DEG + sway2(t, 4) * DEG } : { x: 70 + sway2(t, 20), y: W / H < .5 ? 190 : 232, h: 1780 }, /* on a phone she looks out over the top of the form */
  hero: t => { const A = W / H; return A > .95 ? { x: -.12 * 1560 * A + sway2(t, 46), y: -255, h: 1560, yaw: -sway2(t, 46) / 2900 } : { x: 190 + sway2(t, 60), y: -330, h: Math.max(1900, 900 / A) }; },
  luna: t => ({ ...beside({ x: 0, y: -120, z: 0, h: 1010 }, 1, 590), yaw: sway2(t, 5) * DEG }),
  pip: t => ({ ...beside({ x: 506, y: -390, z: -220, h: 1000 }, -1, 520), yaw: sway2(t, 5) * DEG }),
  visor: t => ({ ...beside({ x: 0, y: -110, z: 0, h: 1240 }, -1, 760), yaw: 12 * DEG, pitch: 12 * DEG, vP: 1 }),
  room: t => ({ ...beside({ x: 60 + sway2(t, 120), y: -270, z: 0, h: 2050 }, .7, 1100), yaw: -5 * DEG, pitch: 13 * DEG }),
  door: t => beside({ x: 1330, y: -380, z: 0, h: 1420 }, 1, 760), desk: t => beside({ x: 760, y: -260, z: -220, h: 1100 }, 1, 860),
  window: t => beside({ x: 250, y: -700, z: -420, h: 1150 }, 1, 700), bed: t => beside({ x: -1040, y: -160, z: -220, h: 1250 }, 1, 1000), rug: t => beside({ x: 0, y: -60, z: 0, h: 1200 }, 1, 640)
};
MOVES.site = { dur: 1.5, to: (a, t, w) => SITE[w](t) };
const NOSUB = new Set(['pan', 'side track', 'crane out', 'zoom out']), view = { ...VIEW, x: 178, y: -240, h: 2260 }, prev = { ...view }, shot = { move: 'pan', who: 'luna', from: { ...view }, t0: 0, dur: 2.6, dir: 1 };
const io = u => u < .5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2, whip = u => u < .5 ? 16 * u ** 5 : 1 - (-2 * u + 2) ** 5 / 2;
const shoot = (move, who) => { if (move === shot.move && (NOSUB.has(move) || who === shot.who)) return; Object.assign(shot, { move, who, from: { ...view }, t0: time, dur: MOVES[move].dur }); shot.dir = Math.sign((MOVES[move].to(0, time, who).x ?? VIEW.x) - view.x) || 1; if (who === 'door') knock = time + .5; if (move !== 'site') for (const b of $('cams').children) b.setAttribute('aria-pressed', b.dataset.c === move); };
const track = () => { const a = time - shot.t0, u = clamp(a / shot.dur), k = (shot.move === 'whip pan' ? whip : io)(u), to = { ...VIEW, ...MOVES[shot.move].to(a, time, shot.who) }, f = shot.from; if (shot.move === 'whip pan' && u >= 1) { const b = a - shot.dur; to.x += shot.dir * 30 * Math.exp(-6 * b) * Math.sin(15 * b); } for (const q in view) view[q] = q === 'h' ? Math.exp(lerp(Math.log(f.h), Math.log(to.h), k)) : lerp(f[q], to[q], k); };

/* ---------- acting: every number is on a spring ---------- */
const zero = o => Object.fromEntries(Object.keys(o).map(k => [k, 0])), cur = { ...REST }, vel = zero(REST), pc = { ...PREST }, pv = zero(PREST), FAST = new Set(['lL', 'lR', 'bL', 'bR', 'op', 'rd', 'mw', 'gx', 'gy']), sway = [0, 0], sv = [0, 0], gaze = [0, 0], gt = [0, 0];
const spring = (o, v, k, to, dt, s, d) => { v[k] += ((to - o[k]) * s - v[k] * d) * dt; o[k] += v[k] * dt; };
let mood = 'calm', pm = 'sure', time = 0, blink = -9, nb = 2.5, ng = 1, knock = -9, lines = [], at = 0, t0 = 0, auto = true, slow = false, mode = 'site', aside = null, anchor = { luna: { mouth: [0, 0], top: [0, -540] }, pip: { mouth: [0, 0], top: [0, -240] } };
const saying = () => mode === 'site' ? aside : auto ? lines[at] : null; // the site chats with visitors, the studio plays the script
const setMood = m => { for (const b of document.querySelectorAll('[data-m]')) b.setAttribute('aria-pressed', b.dataset.m === m); if (m === mood) return; mood = m; blink = time; vel.pitch -= 2.2; };
const VIS = { a: [.75, 0], e: [.42, 0], i: [.34, 0], o: [.62, .9], u: [.4, 1], w: [.35, 1], m: [0, 0], b: [0, 0], p: [0, 0], ' ': [.03, 0] }, CH = .058;
const pace = l => l.secs ? l.secs / l.text.length : CH; /* seconds a letter: the mouth keeps up with the voice */
const step = dt => { time += dt; const l = saying(), age = time - t0, talk = l && (age < l.text.length * pace(l) || l.live && VOICE.busy()), ch = talk ? VIS[l.text[Math.floor(age / pace(l)) % l.text.length].toLowerCase()] || [.2, 0] : null, tg = { ...REST, ...POSE[mood] };
  if (talk && l.who === 'luna') { tg.op = Math.max(tg.op * .4, ch[0] * .8); tg.rd = ch[1]; tg.pitch += Math.sin(time * 5.1) * .08; tg.yaw += Math.sin(time * 2.7) * .07; } tg.yaw += Math.sin(time * .7) * .05; tg.roll += Math.sin(time * .53) * .012;
  if (time > nb) { blink = time; nb = time + 2.2 + Math.random() * 3; } if (time > ng) { gt[0] = (Math.random() - .5) * (tg.shake > .5 ? 1 : .3); gt[1] = (Math.random() - .5) * .2; ng = time + (tg.shake > .5 ? .25 : 1) + Math.random() * (tg.shake > .5 ? .3 : 2); }
  const b = clamp(1 - Math.abs(time - blink - .08) / .08); for (const k in cur) spring(cur, vel, k, k === 'lL' || k === 'lR' ? Math.max(tg[k], b) : tg[k], dt, ...(FAST.has(k) ? [420, 34] : k[0] === 'h' ? [120, 17] : [95, 14]));
  for (const i of [0, 1]) { gaze[i] += (gt[i] - gaze[i]) * Math.min(1, dt * 22); spring(sway, sv, i, i ? -vel.pitch * 3 : -vel.yaw * 9 - vel.roll * 34, dt, 70, 7); }
  const pt = { ...PREST, ...PPOSE[pm] }; if (talk && l.who === 'pip') { pt.op = Math.max(pt.op * .5, ch[0]); pt.tilt += Math.sin(time * 6) * .05; } for (const k in pc) spring(pc, pv, k, pt[k], dt, 160, 15); track(); };

/* what Pip sees: a readout of Luna's real mood */
const hud = () => { const k = clamp((view.vP - .75) * 4); if (!k) return; const v = new T.Vector3(lunaA.x + anchor.luna.mouth[0], -(lunaA.y + anchor.luna.mouth[1] - 66), 0).project(cam), x = (v.x * .5 + .5) * OW, y = (.5 - v.y * .5) * OH, q = 300 * 1140 / view.h, c = 52; ov.save(); ov.globalAlpha = k; ov.strokeStyle = ov.fillStyle = '#4fd3dc'; ov.lineWidth = 8; ov.lineCap = 'round'; for (const a of [-1, 1]) for (const b of [-1, 1]) { ov.beginPath(); ov.moveTo(x + a * q, y + b * (q - c)); ov.lineTo(x + a * q, y + b * q); ov.lineTo(x + a * (q - c), y + b * q); ov.stroke(); }
  ov.font = '700 40px "Comic Neue","Comic Sans MS",sans-serif'; ov.textAlign = 'left'; ov.textBaseline = 'middle'; const rows = ['HUMAN: 1 (TOO MANY)', 'MOOD: ' + mood.replace('in-collar', 'turtle').toUpperCase(), 'SOCIAL BATTERY: ' + ({ laughing: 9, amused: 6, hiding: 0, sleepy: 1 }[mood] ?? 3) + '%'], w = Math.max(...rows.map(z => ov.measureText(z).width)) + 48; ov.globalAlpha = k * .82; ov.fillStyle = '#17131d'; ov.beginPath(); ov.roundRect(OW * .126, 1520, w, 186, 18); ov.fill(); ov.globalAlpha = k; ov.fillStyle = '#4fd3dc'; rows.forEach((z, i) => ov.fillText(z, OW * .126 + 24, 1556 + i * 57)); ov.restore(); };
/* speech balloon: floats just over the head of whoever is talking and travels with them; if they leave the frame it waits at the edge */
const balloon = l => { if (!l) return; ov.font = '700 56px "Comic Neue","Comic Sans MS",sans-serif'; ov.textAlign = 'center'; ov.textBaseline = 'middle'; const rows = []; let s = ''; for (const w of l.text.toUpperCase().split(' ')) { if (s && ov.measureText(s + ' ' + w).width > ({ 'zoom in': 560, 'whip pan': 520, ots: 480, pov: 480, 'curve track': 440 }[l.move] || 400)) { rows.push(s); s = w; } else s = s ? s + ' ' + w : w; } rows.push(s);
  const a = clamp((time - t0) / .16), pop = still.matches ? 1 : 1 + Math.sin(a * Math.PI) * .06 - (1 - a) * .3, w = Math.max(270, Math.max(...rows.map(r => ov.measureText(r).width)) + 104), h = rows.length * 64 + 60, A = l.who === 'pip' ? pipA : lunaA, q0 = anchor[l.who].top, v = new T.Vector3(A.x + q0[0], -(A.y + q0[1]), A.z).project(cam), mx = (v.x * .5 + .5) * OW, my = (.5 - v.y * .5) * OH, gap = 62, lean = l.who === 'pip' ? -1 : 1, cx = clamp(mx + lean * 64, w / 2 + 34, OW - 34 - w / 2), y = clamp(my - gap - 8 - h, Math.max(TOP, 150 * view.vP, 120 * view.vL), 1500), ty = y + h, off = mx < 20 || mx > OW - 20, sg = off ? Math.sign(mx - OW / 2) : Math.sign(mx - cx) || -lean, r = Math.min(62, h / 2), bc = clamp(mx - sg * 78, cx - w / 2 + r + 34, cx + w / 2 - r - 34), tipx = off ? bc + sg * 170 : clamp(mx, bc - 170, bc + 170), tipy = ty + clamp(my - 8 - ty, 50, 104), len = tipy - ty;
  ov.save(); ov.translate(cx, y + h / 2); ov.scale(pop, pop); ov.translate(-cx, -y - h / 2); ov.lineJoin = 'miter'; ov.miterLimit = 12; ov.lineWidth = 9; ov.strokeStyle = INK; ov.fillStyle = '#fffdf6'; ov.beginPath(); ov.moveTo(cx - w / 2 + r, y); ov.lineTo(cx + w / 2 - r, y + 3); ov.quadraticCurveTo(cx + w / 2, y, cx + w / 2, y + r); ov.lineTo(cx + w / 2, y + h - r); ov.quadraticCurveTo(cx + w / 2, y + h, cx + w / 2 - r, y + h); /* the pointer: a curved horn that ends in a sharp point on the speaker */ const F = bc - sg * 30, N = bc + sg * 26, far = [lerp(F, tipx, .34), ty + len * .86], near = [lerp(N, tipx, .22), ty + len * .60]; if (sg < 0) { ov.lineTo(F, ty - 1); ov.quadraticCurveTo(...far, tipx, tipy); ov.quadraticCurveTo(...near, N, ty - 1); } else { ov.lineTo(N, ty - 1); ov.quadraticCurveTo(...near, tipx, tipy); ov.quadraticCurveTo(...far, F, ty - 1); } ov.lineTo(cx - w / 2 + r, y + h - 2); ov.quadraticCurveTo(cx - w / 2, y + h, cx - w / 2, y + h - r); ov.lineTo(cx - w / 2, y + r); ov.quadraticCurveTo(cx - w / 2, y, cx - w / 2 + r, y); ov.closePath(); ov.fill(); ov.stroke(); ov.fillStyle = INK; rows.forEach((q, i) => ov.fillText(q, cx, y + 31 + 64 * (i + .5))); ov.restore(); };

const render = dt => { BOIL.s.value = Math.floor(time * 7) % 41; anchor.luna = lunaA.draw(g => drawLuna(g, cur, time, sway, gaze)); anchor.pip = pipA.draw(g => drawPip(g, pc, time));
  const kn = time - knock; room.door.position.x = kn > 0 && kn < 1.5 && kn % .5 < .22 ? Math.sin(time * 70) * 6 : 0;
  const D = view.h / 2 / HALF, cp = Math.cos(view.pitch), tx = view.x + Math.sin(time * 1.1) * 1.6, ty = -view.y + Math.sin(time * .9) * 1.6; cam.position.set(tx + D * Math.sin(view.yaw) * cp, ty + D * Math.sin(view.pitch), view.z + D * Math.cos(view.yaw) * cp); cam.lookAt(tx, ty, view.z); cam.rotateZ(view.roll); cam.updateMatrixWorld();
  lunaA.mesh.rotation.y = pipA.mesh.rotation.y = view.yaw * .55; lunaA.mesh.visible = view.vL < .92 && view.oL < .92; pipA.mesh.visible = view.vP < .92 && view.oP < .92;
  L_.visor.place(view.vP, 0, 0, 2.1); L_.glasses.place(view.vL, 0, 0, 2.3); L_.pip.place(view.oP, 420, 330, 1.25); L_.luna.place(view.oL, -460, 340, 1.25);
  const f = dt > 0 ? clamp(1 / 24 / dt, 0, 2) * .62 : 0; U.m.value.set(clamp((view.x - prev.x) / (view.h * W / H) * f, -.34, .34), clamp((prev.y - view.y) / view.h * f, -.12, .12)); if (U.m.value.length() < .006) U.m.value.set(0, 0); U.z.value = clamp((Math.log(prev.h) - Math.log(view.h)) * f * .7, -.12, .12); if (Math.abs(U.z.value) < .012) U.z.value = 0; Object.assign(prev, view);
  gl.setRenderTarget(rt); gl.render(scene, cam); gl.setRenderTarget(null); gl.render(fin, ortho); ov.clearRect(0, 0, OW, OH); hud(); balloon(saying()); };

/* ---------- script ---------- */
const speak = l => { const v = VOICE.say(l.who, l.text, slow && mode !== 'site' ? .6 : 1); l.secs = v ? v.secs * (slow && mode !== 'site' ? .3 : 1) : 0; l.live = !!v?.live; };
const dur = l => Math.max(1.35 + l.text.length * CH, l.secs ? l.secs + .7 : 0) + (l.move === 'whip pan' ? .25 : 0), go = i => { at = i; t0 = time; const l = lines[i]; if (!l) return; if (l.who === 'luna') { setMood(l.mood); if (pm !== 'sleepy') pm = 'sure'; } else pm = l.mood; shoot(l.move, l.place || l.who); if (mode !== 'site') speak(l); };
const parse = () => { const bad = [], ok = []; $('script').value.split('\n').forEach((s, i) => { if (!s.trim()) return; const m = s.match(/^\s*(luna|pip)\s+([\w-]+)\s*(?:\(\s*(pan|zoom in|zoom out|whip ?pan|side track(?:ing)?|curve track(?:ing)?|pov|ots|over the shoulder|crane ?out)\s*(\w*)\s*\))?\s*:\s*(.+)$/i), who = m?.[1].toLowerCase(), md = m?.[2].toLowerCase(), pl = m?.[4]?.toLowerCase(); if (m && Object.hasOwn(who === 'luna' ? POSE : PPOSE, md) && (!pl || PLACE[pl])) ok.push({ who, mood: md, move: (m[3] || 'pan').toLowerCase().replace('tracking', 'track').replace('whippan', 'whip pan').replace('craneout', 'crane out').replace('over the shoulder', 'ots'), place: pl, text: m[5].trim() }); else bad.push(i + 1); });
  $('msg').textContent = bad.length ? `Line ${bad.join(', ')} isn't readable yet. Use the form "luna nervous (zoom in): Hello."` : `${ok.length} lines, about ${Math.round(ok.reduce((a, l) => a + dur(l), 0))} seconds, no cuts.`; if (ok.length) { lines = ok; if (at >= ok.length) go(0); } };
const settle = () => { if (still.matches) { if (mode === 'site' && !aside && CHAT[scenes]) say(CHAT[scenes][0]); for (let i = 0; i < 160; i++) step(1 / 60); blink = -9; for (let i = 0; i < 20; i++) step(1 / 60); Object.assign(prev, view); render(0); } };
const setAuto = v => { auto = v; $('play').textContent = v ? 'Pause episode' : 'Play episode'; if (v) go(0); else VOICE.stop(); };
$('cams').innerHTML = Object.entries(MOVES).filter(([k]) => k !== 'site').map(([k, m]) => `<button type="button" data-c="${k}" aria-pressed="${k === 'pan'}">${m.name}</button>`).join('');
const chip = (k, a) => `<button type="button" data-${a}="${k}" aria-pressed="false">${(k[0].toUpperCase() + k.slice(1)).replace('In-collar', 'In collar')}</button>`;
$('moods').innerHTML = $('lunaMoods').innerHTML = Object.keys(POSE).map(k => chip(k, 'm')).join(''); $('pipMoods').innerHTML = Object.keys(PPOSE).map(k => chip(k, 'p')).join('');
const tour = ['pip', 'door', 'desk', 'window', 'bed', 'luna']; let ti = 0;
$('cams').onclick = e => { const c = e.target.dataset.c; if (!c) return; if (auto) setAuto(false); shoot(c, c === 'whip pan' ? tour[ti++ % tour.length] : shot.move === c && shot.who === 'luna' ? 'pip' : 'luna'); settle(); };
$('moods').onclick = e => { const m = e.target.dataset.m; if (!m) return; if (auto) setAuto(false); setMood(m); settle(); };
$('hair').onclick = e => { const h = e.target.dataset.h; if (!h) return; STYLE.hair = h; for (const b of $('hair').children) b.setAttribute('aria-pressed', b.dataset.h === h); keep(); if (still.matches) render(0); };
$('play').onclick = () => { setAuto(!auto); settle(); };
$('slow').onclick = () => { slow = !slow; $('slow').setAttribute('aria-pressed', slow); };
const keep = () => window.claude?.hot?.snapshot(() => ({ s: $('script').value, h: STYLE.hair, n: $('from').value, e: $('mail').value, t: $('note').value }));
$('script').oninput = () => { parse(); keep(); };
$('count').textContent = room.count.toLocaleString('en');

/* ---------- the website: one room, one camera, and the page scrolls through it ---------- */
const CHAT = {
  hero: [['luna', 'shocked', 'Oh no. Visitors.'], ['pip', 'happy', 'I invited them.'], ['luna', 'side-eye', 'Of course you did.'], ['pip', 'sure', 'They look nice.'], ['luna', 'hiding', 'They look close.']],
  luna: [['luna', 'flustered', 'This part is about me?'], ['luna', 'annoyed', 'Who approved this?'], ['luna', 'in-collar', "I'll wait in here."]],
  pip: [['pip', 'sure', 'Finally. My section.'], ['pip', 'happy', 'Take notes.'], ['pip', 'sleepy', 'Best part is over.']],
  room: [['luna', 'nervous', "Please don't touch the piles."], ['pip', 'sure', "They're load-bearing."], ['luna', 'eye-roll', 'It has a system.']],
  visor: [['luna', 'suspicious', 'Are you scanning me?'], ['luna', 'in-collar', 'Stop scanning me.']],
  mail: [['luna', 'shocked', 'People can write to me now?'], ['pip', 'happy', 'I set it up.'], ['luna', 'in-collar', 'Fine. One message.']],
  door: [['luna', 'shocked', 'Did you lock it behind you?']], desk: [['pip', 'sure', 'My office.']], window: [['luna', 'side-eye', 'People. Everywhere.']], bed: [['luna', 'sleepy', "I'll make it tomorrow."]], rug: [['luna', 'calm', 'Home base.']]
};
const QUOTE = { calm: 'This is my happy face.', 'side-eye': "You're still here.", nervous: 'Is everyone looking?', amused: 'Fine. That was funny.', smug: 'It compiled first try.', shocked: 'You read my commit messages?', annoyed: 'Reply all. Again.', 'eye-roll': 'Yes, I tried restarting it.', flustered: 'I told a waiter "you too."', 'in-collar': "Nobody's home.", hiding: "Tell them I'm a chair.", sleepy: 'Five more semesters.', laughing: 'He divided by zero!', sad: 'It worked on my machine.', suspicious: 'Why is it working?', scheming: "I'll refactor everything." };
const PQUOTE = { sure: "I'm correct.", oh: 'Oh.', happy: 'Told you.', sleepy: 'Updating. Do not unplug.', alarm: 'Low battery. Act normal.' };
const MAIL = { typing: ['luna', 'suspicious', 'What are you typing?'], long: ['luna', 'hiding', "Press send. I'll be hiding."], sent: ['luna', 'hiding', "Tell them I'm a chair."], after: ['pip', 'happy', 'Told you.'], failed: ['luna', 'sad', 'It worked on my machine.'], empty: ['luna', 'amused', "It's empty. I love it."], copy: ['pip', 'sure', 'Good choice.'] };
let scenes = 'hero', ci = 0, wait = 1.4, hold = false;
const setPip = m => { pm = m; for (const b of $('pipMoods').children) b.setAttribute('aria-pressed', b.dataset.p === m); };
const say = ([who, m, text]) => { aside = { who, mood: m, text, move: 'site' }; t0 = time; if (who === 'luna') { setMood(m); if (pm !== 'sleepy') setPip('sure'); } else setPip(m); speak(aside); };
const visit = k => { if (k === scenes && shot.move === 'site' && shot.who === k) return; VOICE.stop(); scenes = k; ci = 0; hold = false; aside = null; wait = time + 1.05; shoot('site', k); for (const b of document.querySelectorAll('[data-go]')) b.setAttribute('aria-pressed', b.dataset.go === k); const v = $('see'); v.setAttribute('aria-pressed', k === 'visor'); v.textContent = k === 'visor' ? 'Back to Pip' : 'See what Pip sees'; settle(); };
let gated = true; /* nobody talks until the visitor is in */
const chat = () => { if (hold || gated) return; const q = CHAT[scenes]; if (!aside ? time > wait : q.length > 1 && time - t0 > dur(aside) + 2.4 && !VOICE.busy()) { say(q[ci % q.length]); ci++; } };

/* the scene lives behind the page, and moves into the vertical stage when the episode is on screen */
const live = $('live'), stage = $('stage'), secs = [...document.querySelectorAll('[data-shot]')], keepView = {};
const snapshot = host => { const c = host.querySelector('.still'); c.width = W; c.height = H; const g = c.getContext('2d'); g.drawImage(gl.domElement, 0, 0); g.drawImage($('ink'), 0, 0, W, H); };
const fit = () => { const e = mode === 'site' ? live : stage, w = e.clientWidth, h = e.clientHeight; if (!w || !h) return; setFrame(w, h, mode === 'site' ? Math.max(90, 84 / h * OH) : 90); if (mode === 'site' && still.matches) settle(); else { Object.assign(prev, view); render(0); } };
const host = m => { if (m === mode) return; render(0); snapshot(mode === 'site' ? live : stage); if (mode === 'site') Object.assign(keepView, view); mode = m; (m === 'site' ? live : stage).append(gl.domElement, $('ink')); if (m === 'site') { Object.assign(view, keepView); aside = null; const k = scenes; scenes = ''; visit(k); } else { Object.assign(view, VIEW, { x: 178, y: -240, h: 2260 }); setAuto(true); } fit(); settle(); };
let shown = true; const look = () => { const vh = innerHeight, q = stage.getBoundingClientRect(), seen = Math.max(0, Math.min(vh, q.bottom) - Math.max(0, q.top)) / Math.min(vh, q.height), top = $('episode').getBoundingClientRect().top; host(seen > .45 || top <= 0 ? 'episode' : 'site'); shown = mode === 'site' || seen > 0; if (!shown) VOICE.stop();
  let best = secs[0]; for (const e of secs) if (e.getBoundingClientRect().top < vh * .55) best = e; const k = best.dataset.shot; for (const a of document.querySelectorAll('nav a')) a.getAttribute('href') === '#' + best.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); if (mode === 'site' && k !== 'episode' && k !== look.at) visit(k); if (k !== 'episode') look.at = k; };
addEventListener('scroll', look, { passive: true }); let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { fit(); look(); }, 80); });
$('lunaMoods').onclick = e => { const m = e.target.dataset.m; if (!m) return; if (shot.who !== 'luna') visit('luna'); hold = true; say(['luna', m, QUOTE[m]]); settle(); };
$('pipMoods').onclick = e => { const m = e.target.dataset.p; if (!m) return; if (shot.who !== 'pip') visit('pip'); hold = true; say(['pip', m, PQUOTE[m]]); settle(); };
$('see').onclick = () => visit(scenes === 'visor' ? 'pip' : 'visor');
$('tour').onclick = e => { const k = e.target.dataset.go; if (k) visit(k); };

/* ---------- write to Luna: her own Google script (BOX) turns the form into an email to TO. It only says "sent" when the script says so. ---------- */
const BOX = 'https://script.google.com/macros/s/AKfycbwDkwug0hT7pcqua5dLOMg9ekckAF3UWRzG1bUZDLOPKuLwtmTLz5-9sHAg9cO9RTOA/exec';
const TO = ['fiabot777', 'gmail.com'].join('@'), react = k => { if (mode !== 'site') return; if (scenes !== 'mail') visit('mail'); hold = false; ci = 0; say(MAIL[k]); settle(); };
$('addr').textContent = TO; let typed = 0, sending = false;
for (const id of ['from', 'mail']) $(id).oninput = () => keep();
$('note').oninput = () => { keep(); const n = $('note').value.trim().length; if (typed < 1 && n) { typed = 1; react('typing'); } else if (typed < 2 && n > 45) { typed = 2; react('long'); } };
const tell = (t, bad) => { $('sent').textContent = t; $('sent').classList.toggle('bad', !!bad); };
$('letter').onsubmit = async e => {
  e.preventDefault(); if (sending) return; const text = $('note').value.trim(), name = $('from').value.trim(), mail = $('mail');
  if (!text) { tell('Write something first. Even one word.', true); $('note').focus({ preventScroll: true }); react('empty'); return; }
  if (mail.value.trim() && !mail.checkValidity()) { tell('That email looks wrong. Fix it, or leave it empty.', true); mail.focus({ preventScroll: true }); return; }
  sending = true; $('send').disabled = true; $('send').textContent = 'Sending'; tell(''); const stop = new AbortController(), t = setTimeout(() => stop.abort(), 20000); let ok = false;
  /* plain text on purpose: anything else makes the browser ask the script for permission first, and Google's scripts can't answer that */
  try { const r = await fetch(BOX, { method: 'POST', signal: stop.signal, body: JSON.stringify({ name, email: mail.value.trim(), message: text, trap: $('trap').value }) }), j = await r.json(); ok = j.ok === true; } catch {}
  clearTimeout(t); sending = false; $('send').disabled = false; $('send').textContent = 'Send to Luna';
  if (!ok) { tell("That didn't go through. Your message is still here, so try again, or write to her address below.", true); react('failed'); return; }
  $('note').value = ''; typed = 0; keep(); tell(mail.value.trim() ? 'Sent. If Luna writes back, it goes to your email.' : 'Sent. Luna has your message.'); react('sent'); setTimeout(() => { if (mode === 'site' && scenes === 'mail' && aside?.text === MAIL.sent[2]) react('after'); }, 3600);
};
$('copy').onclick = async () => { let ok = false; try { await navigator.clipboard.writeText(TO); ok = true; } catch { const r = document.createRange(); r.selectNodeContents($('addr')); const z = getSelection(); z.removeAllRanges(); z.addRange(r); } $('sent').textContent = ok ? 'Address copied.' : 'The address is selected. Copy it from there.'; $('sent').classList.remove('bad'); react('copy'); };
/* ---------- voices: on by default, heard as soon as the browser allows it (usually the first tap), and the speaker button turns them off ---------- */
const again = () => { if (mode === 'site') { if (aside) { t0 = time; speak(aside); } } else if (auto) go(at); };
const sound = () => { const v = VOICE.on, h = VOICE.heard; $('snd').setAttribute('aria-pressed', v); $('hear').textContent = v && h ? 'Mute them' : 'Hear them talk'; };
/* the door: shown only when the browser is keeping the page silent and the visitor hasn't muted it before */
const inside = on => { for (const e of document.querySelectorAll('header,main,footer')) e.inert = !on; document.documentElement.style.overflow = on ? '' : 'hidden'; };
const enter = () => { if (!gated) return; gated = false; $('gate').classList.add('open'); inside(true); setTimeout(() => { $('gate').hidden = true; }, 360); sound(); if (mode !== 'site') { if (auto) go(0); return; } if (!aside || still.matches) { ci = 0; aside = null; wait = time; if (still.matches) { say(CHAT[scenes][0]); settle(); } } };
const door = () => { if (!gated) return; if (!VOICE.on || VOICE.heard) return enter(); $('gate').hidden = false; inside(false); $('knock').focus({ preventScroll: true }); };
$('knock').onclick = () => { knock = time; $('gate').classList.add('open'); VOICE.knock = true; VOICE.set(true); setTimeout(enter, 3500); };
$('quiet').onclick = () => { VOICE.set(false); enter(); };
$('gate').onkeydown = e => { if (e.key === 'Escape') $('quiet').click(); };
VOICE.ready = () => { sound(); if (gated) enter(); else again(); }; sound(); for (const id of ['snd', 'hear']) $(id).onclick = () => { VOICE.set(!(VOICE.on && VOICE.heard)); sound(); };
let last = 0; const tick = ms => { requestAnimationFrame(tick); const dt = Math.min(.05, (ms - last) / 1000); if (still.matches || dt < .012) return; last = ms; VOICE.music(shown && mode !== 'site' && auto); if (!shown) return; const k = slow && mode !== 'site' ? .3 : 1; for (let i = 0; i < 3; i++) step(dt * k / 3); if (mode === 'site') chat(); else if (auto && lines[at] && time - t0 > dur(lines[at]) && !VOICE.busy()) go((at + 1) % lines.length); render(dt * k); };
window.luna = { step, render, go, shoot, setMood, visit, view, chat, get time() { return time; }, get mode() { return mode; } };
const start = d => { if (d?.s) $('script').value = d.s; if (d?.n) $('from').value = d.n; if (d?.e) $('mail').value = d.e; if (d?.t) $('note').value = d.t; if (HAIR[d?.h]) { STYLE.hair = d.h; for (const b of $('hair').children) b.setAttribute('aria-pressed', b.dataset.h === d.h); } parse(); Object.assign(view, { x: 0, y: -330, h: 2300 }); scenes = ''; fit(); visit('hero'); look.at = 'hero'; if (still.matches) { say(CHAT.hero[0]); settle(); } else { for (let i = 0; i < 20; i++) step(1 / 60); Object.assign(prev, view); render(0); } look(); document.body.classList.add('ready'); setTimeout(door, 900); document.fonts?.ready.then(() => render(0)); requestAnimationFrame(tick); };
if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data);
}
