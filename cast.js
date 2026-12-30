/* Luna and Pip, drawn fresh every frame from a handful of numbers. Any pose blends into any other. */
const REST = { yaw: 0, pitch: 0, roll: 0, lL: .46, lR: .46, bL: 0, bR: 0, wide: 0, gx: 0, gy: 0, yL: 0, yR: 0, aL: 0, aR: 0, sm: -.1, sk: 0, mw: 1, op: 0, rd: 0, blush: 0, sweat: 0, mark: 0, dark: 0, glint: 0, drop: 0, collar: 0, lean: 0, shake: 0, hLx: -128, hLy: -92, hRx: 128, hRy: -92, open: .25 };
const POSE = {
  calm: {},
  'side-eye': { yaw: -.45, roll: .05, gx: 1, lL: .5, lR: .5, aL: .14, aR: -.08, yR: 7, sm: -.4, sk: .4, hLx: 62, hLy: -212, hRx: -58, hRy: -204, open: 0 },
  nervous: { wide: 1, lL: 0, lR: 0, yL: 10, yR: 10, aL: -.3, aR: -.3, sm: -.6, op: .16, mw: .8, sweat: 1, shake: 1, hLx: -34, hLy: -262, hRx: 34, hRy: -262, open: .1 },
  amused: { sm: .7, sk: .4, yR: 8, lL: .42, lR: .36, roll: -.08, yaw: .3, gx: .3 },
  smug: { sm: .7, sk: 1, lL: .56, lR: .54, pitch: .25, roll: -.06, yaw: -.25, yR: 10, aL: .1, hLx: 60, hLy: -210, hRx: 62, hRy: -286, open: 0 },
  shocked: { wide: 1, lL: 0, lR: 0, op: 1, rd: .8, yL: 18, yR: 18, aL: -.1, aR: -.1, lean: -1, hLx: -214, hLy: -330, hRx: 214, hRy: -330, open: 1 },
  annoyed: { lL: .5, lR: .5, aL: .42, aR: .42, yL: -7, yR: -7, sm: -.8, mark: 1, gx: -.3, yaw: -.15, hLx: 62, hLy: -212, hRx: -58, hRy: -204, open: 0 },
  'eye-roll': { gy: -1.1, gx: .5, lL: .16, lR: .16, yL: 8, yR: 8, roll: .1, yaw: .35, pitch: .2, sm: -.4, sk: -.5, hLx: -206, hLy: -190, hRx: 206, hRy: -196, open: 1 },
  flustered: { blush: 1, gx: -1, gy: .3, yaw: -.4, pitch: -.1, lL: .3, lR: .3, yL: 8, yR: 8, aL: -.24, aR: -.24, sm: -.2, mw: .6, sweat: .5, shake: .2, hRx: 96, hRy: -330, open: .3 },
  'in-collar': { collar: 1, pitch: -.3, lL: .42, lR: .42, gx: -.5, yaw: -.2, aL: -.14, aR: -.14, blush: .8, hLx: -76, hLy: -296, hRx: 76, hRy: -296, open: 0 },
  hiding: { drop: 1, wide: .5, lL: .08, lR: .08, yL: 7, yR: 7, aL: -.22, aR: -.22, gx: .35, hLx: -122, hLy: -286, hRx: 122, hRy: -286, open: .4, shake: .3 },
  sleepy: { lL: .86, lR: .9, roll: .16, pitch: -.3, yL: 4, op: .08, mw: .7, hRx: 92, hRy: -318, open: .1 },
  laughing: { lL: 1, lR: 1, bL: 1, bR: 1, op: .85, sm: 1, pitch: .3, roll: -.05, yL: 8, yR: 8, hLx: 20, hLy: -190, open: .4 },
  sad: { aL: -.36, aR: -.36, yL: 4, yR: 4, lL: .46, lR: .46, gy: .9, pitch: -.35, roll: .06, sm: -.9, mw: .85, hLx: -70, hLy: -140, hRx: 70, hRy: -140 },
  suspicious: { lL: .62, lR: .3, yR: 13, yL: -4, aL: .28, aR: -.04, lean: 1, yaw: .3, gx: -.4, sm: -.3, sk: .6, hRx: 66, hRy: -284, open: 0 },
  scheming: { glint: 1, dark: 1, sm: .8, sk: .4, pitch: -.3, aL: .28, aR: .28, lean: .5, hLx: -18, hLy: -226, hRx: 18, hRy: -226, open: .8 }
};
const PREST = { h: 1, w: 1, hap: 0, tilt: -.11, sm: 1, op: 0, chk: 1, hop: 0, sq: 0, gx: -.4, arm: 0 };
const PPOSE = { sure: {}, oh: { h: .42, w: 1.15, tilt: .05, sm: -.15, chk: 0, sq: .05, gx: 0 }, happy: { hap: 1, sm: 1.7, op: .35, hop: .5, tilt: -.18, arm: 1 }, sleepy: { h: .1, tilt: .17, sm: .25, chk: .5, sq: .05 }, alarm: { h: 1.25, w: 1.35, sm: -.3, op: 1, chk: 0, hop: .6, tilt: -.02, sq: -.06, arm: .7 } };

const K = { skin: '#f6c8a2', lid: '#dd9d7b', hair: '#1f171b', hairL: '#574a51', coat: '#68626f', coat2: '#7c7584', pants: '#423d4a', wine: '#a03a4e', cream: '#f3e3c8', white: '#fffaf0', lap: '#cfd0d8', lapE: '#aeb0ba', moon: '#fff3c4', shoe: '#bba99a', org: '#f28a2e', dark: '#2e2a35', cyan: '#4fd3dc' };
const HAIR = { short: ['#1f171b', '#574a51'], bob: ['#4b363c', '#80666a'] }, STYLE = { hair: 'short' };
const drawLuna = (g, p, t, sway, look) => {
  const short = STYLE.hair === 'short'; [K.hair, K.hairL] = HAIR[STYLE.hair];
  const sh = p.shake * Math.sin(t * 46) * 2, br = Math.sin(t * 1.9) * 2.4, ox = sh, oy = p.drop * 34 - p.lean * -4, X = (x, y, c) => [x + ox, y, c];
  /* head space: yaw slides the features across the face, near things more than far ones */
  const hx = ox + p.yaw * 12 + sway[0] * .12, hy = -386 + oy + br - p.lean * 7, S = 1 + p.lean * .05, cr = Math.cos(p.roll), sr = Math.sin(p.roll);
  const H = (d, sw = 0) => q => { const k = sw * clamp((q[1] + 30) / 110), x = (q[0] * (1 - Math.abs(p.yaw) * .06 * d) + p.yaw * 44 * d + sway[0] * k) * S, y = (q[1] - p.pitch * 30 * d + sway[1] * k + 70) * S; return [hx + x * cr - y * sr, hy - 70 + x * sr + y * cr, q[2]]; };
  const slim = f => q => f([q[0] * .95, q[1], q[2]]), B = H(-.45, 1), F = H(.22), E = H(1), FH = H(.5, .8), SB = slim(B), SF = slim(FH), at = (f, ...a) => a.map(f);
  /* hair behind */
  if (short) g.shape(at(SB, [4, -150], [-64, -158], [-122, -126], [-154, -62], [-159, 0], [-150, 42], [-140, 78, 1], [-124, 62], [-112, 100, 1], [-92, 78], [-74, 112, 1], [-54, 86], [0, 88], [52, 86], [70, 116, 1], [88, 82], [108, 108, 1], [122, 66], [146, 84, 1], [152, 40], [160, 0], [155, -62], [124, -126], [66, -158]), K.hair, 6);
  else g.shape(at(B, [0, -142], [-60, -154], [-118, -120], [-150, -52], [-158, 10], [-182, 44, 1], [-150, 44], [-164, 88, 1], [-124, 76], [-122, 112, 1], [-86, 90], [0, 92], [86, 90], [116, 112, 1], [120, 78], [158, 88, 1], [148, 46], [178, 42, 1], [156, 6], [146, -54], [112, -118], [58, -148]), K.hair, 7);
  /* legs, crossed */
  const leg = s => { g.shape([X(s * 20, -118), X(s * 120, -128), X(s * 208, -92), X(s * 236, -44), X(s * 206, -6), X(s * 120, 4), X(s * -30, 8), X(s * -96, 2), X(s * -104, -34), X(s * -40, -58), X(s * 40, -66)], K.pants, 7); };
  const shoe = s => { g.shape([X(s * 84, -28), X(s * 128, -42), X(s * 172, -30), X(s * 196, 0), X(s * 194, 18), X(s * 92, 22)], K.shoe, 6); g.shape([X(s * 88, 12), X(s * 196, 8), X(s * 198, 24), X(s * 150, 30), X(s * 90, 28)], K.white, 5); g.ink([X(s * 120, -38), X(s * 134, -18)], 5); g.ink([X(s * 140, -36), X(s * 152, -16)], 5); };
  const legs = () => { leg(1); shoe(-1); leg(-1); shoe(1); for (const q of [-1, 1]) { g.ink([X(q * 124, -112), X(q * 168, -94), X(q * 200, -64)], 4.5, '#26222c'); g.ink([X(q * 214, -56), X(q * 206, -32), X(q * 178, -16)], 4.5, '#26222c'); } g.ink([X(-66, -46), X(-20, -32), X(40, -28)], 4.5, '#26222c'); }; legs();
  /* body and collar */
  for (const q of [-1, 1]) g.oval(ox + q * 100, -236 + br, 34, 34, INK, 0);
  g.shape([X(-58, -286 + br), X(-108, -262 + br), X(-130, -200), X(-124, -112), X(-104, -72), X(104, -72), X(124, -112), X(130, -200), X(108, -262 + br), X(58, -286 + br)], K.coat, 7); g.ink([X(-84, -214), X(-76, -150)], 4.5); g.ink([X(88, -210), X(80, -146)], 4.5); g.ink([X(0, -250), X(0, -80)], 6);
  /* laptop: it comes up like a shield when she hides */
  const ly = -p.drop * 150, lap = () => { const T0 = -178 + ly, B0 = -58 + ly * .8, m = -118 + ly * .9; g.shape([X(-114, T0 + 6), X(-104, T0 - 1), X(0, T0 - 3), X(104, T0 - 1), X(114, T0 + 6), X(121, B0 - 6), X(114, B0), X(-114, B0), X(-121, B0 - 6)], K.lap, 7); g.shape([X(-124, B0 - 2), X(124, B0 - 2), X(118, B0 + 9), X(-118, B0 + 9)], K.lapE, 5); g.ink([X(66, T0 + 12), X(30, B0 - 14)], 5, '#ececf1'); const mo = []; for (let i = 0; i <= 16; i++) { const a = Math.PI - 2.3 + i / 16 * 4.6; mo.push([ox + 4 + Math.cos(a) * 25, m + 2 + Math.sin(a) * 25, i % 16 ? 0 : 1]); } for (let i = 15; i > 0; i--) { const a = Math.PI - 1.95 + i / 16 * 3.9; mo.push([ox + 14 + Math.cos(a) * 20.6, m + 2 + Math.sin(a) * 20.6]); } g.shape(mo, K.moon, 4.5); };
  if (p.drop < .02) lap();
  /* neck and face */
  g.shape([X(-34, -318 + oy), X(-34, -270), X(34, -270), X(34, -318 + oy)], K.lid, 0);
  for (const s of [-1, 1]) { const e = H(-.1); g.shape(at(e, [s * 92, -16], [s * 116, -22], [s * 124, 4], [s * 112, 30], [s * 92, 30]), K.skin, 6); g.ink(at(e, [s * 104, -6], [s * 113, 4], [s * 104, 16]), 4); }
  g.shape(at(F, [-96, -60], [-102, -4], [-92, 46], [-58, 84], [-8, 98], [52, 86], [90, 48], [102, -4], [96, -60], [0, -118]), K.skin, 7);
  if (p.blush > .15) for (const s of [-1, 1]) for (const k of [-12, 0, 12]) g.ink(at(E, [s * 58 + k + 4, 34], [s * 58 + k - 4, 50]), 4.5 * p.blush, '#d9645c');
  /* eyes: white oval, dot pupil, a heavy lid that slides down over both */
  for (const [s, lid, low, brow, ang] of [[-1, p.lL, p.bL, p.yL, p.aL], [1, p.lR, p.bR, p.yR, p.aR]]) { const cx = s * 47, cy = -6, rx = 29 + p.wide * 3, ry = 32 + p.wide * 5, ov = (a, b, n = 16) => [...Array(n + 1)].map((_, i) => { const u = lerp(a, b, i / n); return [cx + Math.cos(u) * rx, cy + Math.sin(u) * ry]; });
    if (low > .55 && lid > .8) { g.ink(at(E, [cx - 28, cy + 8], [cx, cy - 13], [cx + 28, cy + 8]), 7); } else { g.shape(at(E, ...ov(0, 6.2832 * 15 / 16, 15)), K.white, 0); const top = cy - ry + 2 * ry * clamp(lid, 0, .97), px = cx + clamp(p.gx + look[0], -1.1, 1.1) * (rx - 13), py = clamp(cy + 3 + (p.gy + look[1]) * 17, cy - ry + 14, cy + ry - 13), q = E([px, py]); g.oval(q[0], q[1], 8.4 - p.wide * 1.6, 11.5 - p.wide * 2.6, INK, 0, p.roll);
      if (lid > .03) { const a = Math.asin(clamp((top - cy) / ry, -1, 1)), arc = ov(Math.PI - a, 2 * Math.PI + a, 16); g.poly(at(E, ...arc), K.lid); g.ink(at(E, [cx - Math.cos(a) * rx - 2, top], [cx, top + 3], [cx + Math.cos(a) * rx + 2, top]), 7); } g.line(curve(at(E, ...ov(0, 6.2832 * 15 / 16, 15))), true, 4.5); const lx = cx + s * rx; g.ink(at(E, [lx - s * 3, Math.min(top, cy + 6) + 2], [lx + s * 10, Math.min(top, cy + 6) - 8]), 6); }
    if (!short) { const by = -58 - brow - p.wide * 3; g.ink(at(E, [cx - s * 27, by + 5 + ang * 34], [cx, by - 4], [cx + s * 29, by + 5 - ang * 26]), 13, K.hair === '' ? INK : '#2b1d21'); }
    /* glasses */
    const rim = [...Array(20)].map((_, i) => { const a = i / 20 * 6.2832, k = 1 / (Math.abs(Math.cos(a)) ** 3 + Math.abs(Math.sin(a)) ** 3) ** (1 / 3); return [cx + Math.cos(a) * k * 41, cy + 2 + Math.sin(a) * k * 39]; }); if (p.glint > .4) { g.poly(curve(at(E, ...rim)), K.white); g.ink(at(E, [cx - 20, cy + 18], [cx + 8, cy - 22]), 6, '#d8d0c8'); } g.line(curve(at(E, ...rim)), true, 8); g.ink(at(E, [cx + s * 40, cy - 4], [s * 98 - p.yaw * 14, cy - 8]), 7); }
  g.ink(at(E, [-7, -4], [0, -9], [7, -4]), 8);
  if (p.dark > .3) for (let i = -4; i < 5; i++) g.ink(at(E, [i * 18, -82], [i * 18, -82 + 26 * p.dark - Math.abs(i) * 2]), 3.6);
  /* nose, mouth, moles */
  g.ink(at(E, [-2, 26], [9, 38], [-5, 41]), 6);
  const w = 29 * p.mw * (1 - .45 * p.rd * clamp(p.op * 1.5)), l = 64 - p.sm * 8 + p.sk * 4, r = 64 - p.sm * 8 - p.sk * 8, m = 64 + p.sm * 7 - p.op * 5, gap = p.op * 30, mx = p.sk * 4;
  if (p.op > .07) { g.shape(at(E, [mx - w, l], [mx, m], [mx + w, r], [mx + w * .66, lerp(m, r, .4) + gap * .8], [mx, m + gap + 3], [mx - w * .66, lerp(m, l, .4) + gap * .8]), '#6b2430', 6); if (p.op > .35) g.shape(at(E, [mx - w * .42, m + gap * .72], [mx, m + gap * .5], [mx + w * .42, m + gap * .72], [mx, m + gap * .95]), '#e0777a', 0); }
  else g.ink(at(E, [mx - w, l], [mx - w * .4, lerp(m, l, .15)], [mx + w * .4, lerp(m, r, .15)], [mx + w, r]), 7);
  if (p.sm > .4) g.ink(at(E, [mx + w - 3, r - 6], [mx + w + 6, r + 3]), 5); if (p.sm < -.5) g.ink(at(E, [mx - 8, m + gap + 15], [mx + 8, m + gap + 15]), 4);
  g.oval(...E([34, 52]).slice(0, 2), 2.8, 2.8, INK, 0); if (!short) g.oval(...E([14, -74]).slice(0, 2), 2.6, 2.6, INK, 0);
  if (short) {
  /* hair in front: short and tousled, pointed fringe, one ear showing */
  g.shape(at(SF, [8, -151], [-62, -159], [-122, -126], [-155, -62], [-159, 2], [-146, 36], [-134, 76, 1], [-117, 50], [-93, 86, 1], [-99, 16], [-97, -24], [-87, -62], [-76, -44, 1], [-65, -82], [-49, -54, 1], [-38, -90], [-13, -30, 1], [-7, -78], [6, -52, 1], [24, -117, 1], [48, -86], [76, -56], [93, -24], [98, 16], [88, 82, 1], [107, 34], [111, -8], [120, -34], [138, -34], [156, -20], [155, -62], [124, -126], [68, -158]), K.hair, 5);
  g.shape(at(SF, [120, -40], [146, -30], [158, -10], [152, 26], [140, 52, 1], [138, 10]), K.hair, 4);
  for (const [w, ...a] of [[7, [-84, -146], [-44, -184], [18, -188], [52, -160]], [5, [48, -160], [84, -172], [120, -140]], [4.5, [-136, -118], [-164, -76], [-172, -30]], [5.5, [150, -66], [176, -12], [166, 44]], [4, [-156, 10], [-168, 44], [-166, 70]], [4.5, [-20, -96], [-2, -58], [-4, -24]]]) g.ink(at(SF, ...a), w, K.hair);
  for (const a of [[[-6, -138], [-64, -124], [-108, -64]], [[-2, -124], [-44, -106], [-74, -66]], [[34, -138], [88, -108], [122, -52]], [[-126, -20], [-128, 20], [-118, 44]]]) g.ink(at(SF, ...a), 3.6, K.hairL);
  /* brows sit on top, so the fringe never hides a mood */
  for (const [s, brow, ang] of [[-1, p.yL, p.aL], [1, p.yR, p.aR]]) { const cx = s * 47, by = -56 - brow * .8 - p.wide * 2, b = at(E, [cx - s * 27, by + 5 + ang * 34], [cx, by - 4], [cx + s * 29, by + 5 - ang * 26]); g.ink(b, 17, K.skin); g.ink(b, 11, '#1f171b'); }
  } else {
  /* the brown bob */
  g.shape(at(FH, [4, -140, 1], [-52, -156], [-118, -118], [-150, -52], [-158, 4], [-174, 34, 1], [-140, 24], [-138, 56, 1], [-112, 16], [-102, -16], [-92, 0, 1], [-78, -44], [-50, -76], [-14, -96], [8, -104, 1]), K.hair, 7); g.shape(at(FH, [0, -140, 1], [56, -150], [114, -116], [148, -54], [156, 2], [172, 30, 1], [138, 22], [132, 54, 1], [108, 14], [96, -20], [72, -56], [40, -84], [8, -104, 1]), K.hair, 7);
  for (const a of [[[-20, -138], [-78, -124], [-122, -56]], [[-18, -122], [-62, -100], [-98, -44]], [[26, -136], [80, -112], [122, -50]]]) g.ink(at(FH, ...a), 5, K.hairL); for (const a of [[[-128, -40], [-138, 4], [-134, 24]], [[128, -40], [136, 0], [134, 22]], [[-88, -70], [-108, -26]], [[84, -72], [106, -26]]]) g.ink(at(FH, ...a), 4.5);
  g.shape(at(FH, [-26, -146, 1], [-34, -172], [-58, -186, 1], [-50, -164], [-52, -148, 1]), K.hair, 6); g.shape(at(FH, [22, -144, 1], [40, -166], [62, -170, 1], [48, -154], [46, -142, 1]), K.hair, 6);
  }
  if (p.sweat > .2) { const u = t * .7 % 1, q = E([92, lerp(-62, 6, u * u)]); g.shape([[q[0], q[1] - 17, 1], [q[0] + 9, q[1] + 2], [q[0], q[1] + 10], [q[0] - 9, q[1] + 2]], '#a9dbe6', 5); } if (p.mark > .3) { const [a, b] = H(.3)([118, -128]), k = 15 + Math.sin(t * 9) * 2; for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) g.ink([[a + u * k * 1.4, b + v * k * .36], [a + u * k * .44, b + v * k * .44], [a + u * k * .36, b + v * k * 1.4]], 7, '#d3323c'); } if (p.op > .85 && p.wide > .7) for (const a of [-2.3, -1.9, -1.24, -.84]) g.ink([[hx + Math.cos(a) * 214, hy + Math.sin(a) * 214], [hx + Math.cos(a) * 252, hy + Math.sin(a) * 252]], 8);
  /* collar */
  const cu = p.collar * 92; g.shape([X(-74, -304 - cu * .9 + br, 1), X(-38, -290 - cu + br), X(0, -284 - cu + br), X(38, -290 - cu + br), X(74, -304 - cu * .9 + br, 1), X(80, -262 + br), X(44, -242), X(0, -236), X(-44, -242), X(-80, -262 + br)], K.coat2, 7); g.ink([X(0, -284 - cu + br), X(0, -236)], 6); g.shape([X(-7, -262, 1), X(7, -262, 1), X(6, -234), X(-6, -234)], '#e5c79b', 4.5);
  if (p.drop >= .02 && p.drop < .35) lap();
  /* arms: shoulder, elbow, hand */
  for (const [s, x, y] of [[-1, p.hLx, p.hLy], [1, p.hRx, p.hRy]]) { const a = [s * 108 + ox, -238 + br], b = [x + ox, y + br * .5], d = Math.max(1, Math.hypot(b[0] - a[0], b[1] - a[1])), L1 = clamp(d * .71, 60, 98), L2 = L1, dd = Math.min(d, L1 + L2 - 2), k = Math.acos(clamp((L1 * L1 + dd * dd - L2 * L2) / (2 * L1 * dd), -1, 1)), th = Math.atan2(b[1] - a[1], b[0] - a[0]), el = [k, -k].map(o => [a[0] + Math.cos(th + o) * L1, a[1] + Math.sin(th + o) * L1]), e = el[0][1] + s * el[0][0] * .8 > el[1][1] + s * el[1][0] * .8 ? el[0] : el[1], f = Math.atan2(b[1] - e[1], b[0] - e[0]), c = Math.cos(f), n = Math.sin(f), Q = (u, v) => [b[0] + u * c - v * n, b[1] + u * n + v * c];
    for (let i = 0; i < 4; i++) { const sp = (i - 1.5) * (.16 + p.open * .34), u = 22 + p.open * 22, v = (i - 1.5) * 8.5; g.tube([Q(4, v), Q(4 + Math.cos(sp) * u, v + Math.sin(sp) * u)], 14, 12, K.skin, 4.5); const tip = Q(4 + Math.cos(sp) * u, v + Math.sin(sp) * u); g.oval(tip[0], tip[1], 6.4, 6.4, K.skin, 4); g.tube([Q(4, v), Q(4 + Math.cos(sp) * (u - 1), v + Math.sin(sp) * (u - 1))], 9, 8, K.skin, 0); }
    const pm = Q(0, 0); g.oval(pm[0], pm[1], 19, 19, K.skin, 5); const th1 = Q(4, -s * 15), th2 = Q(18 + p.open * 6, -s * (22 + p.open * 8)); g.tube([th1, th2], 14, 11, K.skin, 4.5); g.oval(th2[0], th2[1], 5.6, 5.6, K.skin, 4); g.oval(...Q(4, 0), 13, 13, K.skin, 0);
    const sl = [[a[0] - s * 10, a[1] - 6], [lerp(a[0], e[0], .55), lerp(a[1], e[1], .55)], e, [lerp(e[0], b[0], .5), lerp(e[1], b[1], .5)], Q(-14, 0)]; g.oval(e[0], e[1], 32, 32, INK, 0); g.tube(sl, 73, 58, INK, 0); g.oval(e[0], e[1], 26, 26, K.coat, 0); g.oval(a[0] - s * 7, a[1] + 1, 28, 28, K.coat, 0); g.tube(sl, 61, 46, K.coat, 0); g.tube([Q(-26, 0), Q(-5, 0)], 60, 58, INK, 0); g.tube([Q(-21, 0), Q(-10, 0)], 48, 47, K.coat2, 0); if (d > 115) g.ink([[e[0] - c * 6 - n * 6, e[1] - n * 6 + c * 6], [e[0] + c * 16, e[1] + n * 16]], 4.5); }
  if (p.drop >= .35) lap();
  return { mouth: E([0, 66]), top: [hx + p.roll * 90, hy - (short ? 166 : 178)] };
};

/* Pip, from the PipTech logo, without the cap */
const drawPip = (g, q, t) => {
  const Z = 1.32, hop = Math.abs(Math.sin(t * 7)) * q.hop * 14, sq = q.sq + Math.sin(t * 2.2) * .01, B = (x, y, c) => [x * Z * (1 + sq), (y - hop) * Z * (1 - sq), c], ca = Math.cos(q.tilt), sa = Math.sin(q.tilt), P = (x, y, c) => { const Y = y - 6; return [(x * ca - Y * sa) * Z, (-126 * (1 - sq) - hop + x * sa + Y * ca) * Z, c]; }, m = (f, ...a) => a.map(v => f(...v)), aw = q.arm * Math.sin(t * 9) * 5, up = q.arm * 30;
  for (const s of [-1, 1]) { g.shape(m(B, [s * 10, -18], [s * 34, -18], [s * 38, -4], [s * 36, 4], [s * 8, 4], [s * 6, -6]), K.dark, 6); g.shape(m(B, [s * 36, -62], [s * 56, -56 - up * .5], [s * 68, -30 - up * 1.3 + aw * s], [s * 64, -10 - up * 1.7 + aw * s], [s * 48, -10 - up * 1.4 + aw * s], [s * 40, -34 - up * .3]), K.cream, 6); g.shape(m(B, [s * 30, -72], [s * 50, -68 - up * .2], [s * 61, -48 - up * .6], [s * 46, -40 - up * .3], [s * 34, -44]), K.dark, 5.5); }
  g.shape(m(B, [-14, -90, 1], [14, -90, 1], [15, -70, 1], [-15, -70, 1]), K.dark, 5); g.shape(m(B, [-26, -76], [0, -79], [26, -76], [40, -62], [43, -32], [38, -12], [0, -8], [-38, -12], [-43, -32], [-40, -62]), K.cream, 6.5); g.shape(m(B, [-24, -60, 1], [24, -60, 1], [24, -40, 1], [-24, -40, 1]), K.dark, 5); g.shape(m(B, [-22, -31, 1], [22, -31, 1], [22, -23, 1], [-22, -23, 1]), K.org, 4);
  for (const s of [-1, 1]) { g.shape(m(P, [s * 58, -32], [s * 72, -26], [s * 76, 2], [s * 72, 28], [s * 58, 34]), K.dark, 5); g.shape(m(P, [s * 68, -29], [s * 81, -22], [s * 87, 2], [s * 81, 26], [s * 68, 33], [s * 64, 2]), K.org, 6); if (s < 0) g.shape(m(P, [-80, -12], [-74, -9], [-72, 2], [-74, 13], [-80, 16], [-83, 2]), '#77707e', 4); }
  g.shape(m(P, [-66, -22], [-52, -45], [0, -51], [52, -45], [66, -22], [67, 18], [54, 43], [0, 49], [-54, 43], [-67, 18]), K.cream, 7); g.shape(m(P, [-55, -18], [-44, -34], [0, -38], [44, -34], [55, -18], [55, 14], [44, 30], [0, 34], [-44, 30], [-55, 14]), '#211c29', 5.5); g.ink(m(P, [24, -30], [44, -25], [48, -12]), 5, '#6d687a');
  const bk = t % 3.7 < .12 ? .08 : 1; for (const x of [-23, 23]) { if (q.hap > .5) g.ink(m(P, [x - 11, -5], [x, -6 - 13 * q.hap], [x + 11, -5]), 9, K.white); else { const l = Math.max(1.2, 13 * q.h * bk), c = P(x + q.gx * 6, -8); g.oval(c[0], c[1], 6.4 * q.w * Z, l * Z, K.white, 0, q.tilt - .06); } }
  if (q.op > .12) g.shape(m(P, [-11, 12], [0, 12 - Math.max(0, -q.sm) * 8], [11, 12], [6, 14 + q.op * 12], [0, 15 + q.op * 14], [-6, 14 + q.op * 12]), K.cyan, 0); else g.ink(m(P, [-12, 14 - q.sm * 2], [0, 14 + q.sm * 5], [12, 14 - q.sm * 2]), 6.5, K.cyan);
  if (q.chk > .3) for (const s of [-1, 1]) for (const k of [-6, 0, 6]) g.ink(m(P, [s * 38 + k - 1.5, 16], [s * 38 + k + 1.5, 8]), 4.5, K.cyan);
  return { mouth: P(0, 14), top: P(0, -58) };
};

/* ---------- drawn against the lens, in a 540 x 960 frame centred on 0,0 ---------- */
const ringTo = (g, inner, col) => { const n = inner.length, o = inner.map(([x, y]) => { const k = Math.max(Math.abs(x) / 560, Math.abs(y) / 960); return [x / k, y / k]; }); const c = rgb(col); for (let i = 0; i < n; i++) { const j = (i + 1) % n; g.v(...inner[i], c); g.v(...inner[j], c); g.v(...o[i], c); g.v(...inner[j], c); g.v(...o[j], c); g.v(...o[i], c); } };
const LENS = {
  /* seen from inside Pip's visor */
  visor: g => { const q = curve([[-236, -300], [-206, -424], [0, -446], [206, -424], [236, -300], [240, 0], [236, 300], [206, 424], [0, 446], [-206, 424], [-236, 300], [-240, 0]]); ringTo(g, q, '#17131d'); g.line(q, true, 9, '#3a3346'); for (const x of [-1, 1]) for (const y of [-1, 1]) g.ink([[x * 196, y * 330], [x * 196, y * 384], [x * 142, y * 392]], 6, K.cyan); },
  /* seen through Luna's glasses, with her fringe and her own screen in the way */
glasses: (g, t) => { const X0 = -126, rx = 158; for (const s of [-1, 1]) { const cx = X0 + s * 176, rim = [...Array(28)].map((_, i) => { const a = i / 28 * 6.2832, k = 1 / (Math.abs(Math.cos(a)) ** 3.2 + Math.abs(Math.sin(a)) ** 3.2) ** (1 / 3.2); return [cx + Math.cos(a) * k * rx, -44 + Math.sin(a) * k * 286]; }); g.line(curve(rim), true, 30); g.ink([[cx - 96, 150], [cx - 56, 50]], 7, '#fffdf6'); g.ink([[cx - 76, 160], [cx - 56, 110]], 6, '#fffdf6'); } g.ink([[X0 + 330, -100], [X0 + 420, -112]], 34); g.ink([[X0 - 24, -70], [X0, -96], [X0 + 24, -70]], 30);
    g.shape([[-330, -560, 1], [330, -560, 1], [330, -330, 1], [262, -400], [214, -300, 1], [176, -408], [110, -350, 1], [70, -440], [30, -470], [-20, -400], [-58, -262, 1], [-92, -390], [-138, -310, 1], [-176, -400], [-226, -286, 1], [-262, -380], [-330, -300, 1]], K.hair, 7);
    g.shape([[-196, 318, 1], [0, 308], [196, 318, 1], [214, 560, 1], [-214, 560, 1]], K.lap, 9); g.shape([[-180, 334, 1], [0, 325], [180, 334, 1], [194, 560, 1], [-194, 560, 1]], '#241f2b', 6); for (let i = 0; i < 6; i++) { const y = 356 + i * 21, d = [0, 1, 2, 2, 1, 0][i] * 18, w = 30 + R(i, 3) * 40; g.ink([[-160 + d, y], [-160 + d + w, y]], 9, ['#f2a34a', '#7fd6cf', '#d96b78'][i % 3]); if (i < 5 || t % 1 < .5) g.ink([[-146 + d + w, y], [-130 + d + w + R(i, 5) * 110, y]], 9, '#f3e3c8'); } },
  /* the back of Pip's head */
  pipBack: (g, t) => { const b = Math.sin(t * 2.2) * 3, P = (x, y, c) => { const a = -.07; return [150 + (x * Math.cos(a) - y * Math.sin(a)) * 2.35, 318 + b + (x * Math.sin(a) + y * Math.cos(a)) * 2.35, c]; }, m = (...a) => a.map(q => P(...q)); g.shape(m([-46, 66], [-20, 54], [20, 54], [46, 66], [58, 130, 1], [-58, 130, 1]), '#e4d6c0', 11); for (const s of [-1, 1]) g.shape(m([s * 36, 64], [s * 62, 68], [s * 78, 100], [s * 74, 130, 1], [s * 46, 130, 1], [s * 42, 90]), K.dark, 11); g.shape(m([-16, 40, 1], [16, 40, 1], [16, 60, 1], [-16, 60, 1]), K.dark, 9);
    for (const s of [-1, 1]) { g.shape(m([s * 58, -32], [s * 74, -26], [s * 78, 2], [s * 74, 28], [s * 58, 34]), K.dark, 10); g.shape(m([s * 70, -30], [s * 84, -22], [s * 90, 2], [s * 84, 26], [s * 70, 33], [s * 66, 2]), '#d97a26', 11); } g.shape(m([-66, -22], [-52, -45], [0, -51], [52, -45], [66, -22], [67, 18], [54, 43], [0, 49], [-54, 43], [-67, 18]), '#e4d6c0', 12); g.shape(m([-26, -14], [0, -18], [26, -14], [28, 12], [0, 18], [-28, 12]), '#cfc0aa', 8); for (const y of [-7, 0, 7]) g.ink(m([-15, y], [15, y]), 7); },
  /* the back of Luna's head and shoulder */
  lunaBack: (g, t) => { const b = Math.sin(t * 1.9) * 4, P = (x, y, c) => [-150 + x * 1.42, 300 + b + y * 1.42, c], m = (...a) => a.map(q => P(...q)); g.shape(m([-210, 260, 1], [-190, 150], [-110, 106], [-50, 92], [50, 92], [110, 106], [176, 150], [200, 260, 1]), '#5d5764', 11); g.shape(m([-66, 70], [0, 58], [66, 70], [74, 112], [0, 128], [-74, 112]), '#716b79', 10); g.shape(m([86, -10], [112, -18], [122, 6], [110, 32], [88, 30]), K.lid, 8);
    if (STYLE.hair === 'short') { g.shape(m([4, -150], [-64, -158], [-122, -126], [-154, -62], [-158, 0], [-148, 42], [-134, 80, 1], [-114, 60], [-96, 102, 1], [-74, 76], [-50, 112, 1], [-28, 84], [0, 108, 1], [26, 82], [52, 112, 1], [70, 74], [96, 92, 1], [104, 40], [112, 0], [150, -10], [154, -62], [124, -126], [66, -158]), K.hair, 10); g.ink(m([-84, -146], [-44, -184], [18, -188], [52, -160]), 10, K.hair); for (const a of [[[-20, -130], [-70, -90], [-92, -20], [-88, 30]], [[14, -132], [20, -60], [6, 40]], [[50, -124], [92, -70], [94, -20]]]) g.ink(m(...a), 6, K.hairL); }
    else { g.shape(m([0, -142], [-60, -154], [-118, -120], [-150, -52], [-158, 10], [-182, 44, 1], [-150, 44], [-164, 88, 1], [-124, 76], [-116, 116, 1], [-70, 92], [0, 104], [70, 92], [116, 116, 1], [120, 78], [158, 88, 1], [148, 46], [178, 42, 1], [156, 6], [146, -54], [112, -118], [58, -148]), K.hair, 10); for (const a of [[[-10, -130], [-70, -90], [-100, 0], [-96, 60]], [[4, -130], [10, -40], [0, 70]], [[20, -130], [80, -86], [106, 0], [98, 60]]]) g.ink(m(...a), 6, K.hairL); } }
};
