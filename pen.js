/* A brush pen for three.js: flat shapes and inked lines become plain triangles, so they stay sharp at any zoom. y points down, like paper. */
const T = THREE, INK = '#1c1417', lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), R = (i, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const HEX = {}, rgb = c => HEX[c] ||= [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255);
/* smooth curve through points; a third value of 1 keeps a corner sharp */
const curve = (p, closed = true, k = .17) => { const o = [], n = p.length, at = i => closed ? p[(i + n) % n] : p[clamp(i, 0, n - 1)]; for (let i = 0; i < (closed ? n : n - 1); i++) { const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2), s = b[2] ? 0 : k, e = c[2] ? 0 : k, x1 = b[0] + (c[0] - a[0]) * s, y1 = b[1] + (c[1] - a[1]) * s, x2 = c[0] - (d[0] - b[0]) * e, y2 = c[1] - (d[1] - b[1]) * e, m = b[2] && c[2] ? 3 : clamp(Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / 6), 4, 18); for (let j = 0; j < m; j++) { const t = j / m, u = 1 - t; o.push([u * u * u * b[0] + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * c[0], u * u * u * b[1] + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * c[1]]); } } if (!closed) o.push([p[n - 1][0], p[n - 1][1]]); return o; };
const VEC = [...Array(2400)].map(() => new T.Vector2());
class Pen {
  constructor(cap = 60000) { this.p = new Float32Array(cap * 3); this.c = new Float32Array(cap * 3); this.n = 0; }
  v(x, y, c) { if ((this.n + 1) * 3 > this.p.length) { const g = a => { const b = new Float32Array(a.length * 2); b.set(a); return b; }; this.p = g(this.p); this.c = g(this.c); } const i = this.n++ * 3; this.p[i] = x; this.p[i + 1] = -y; this.p[i + 2] = 0; this.c[i] = c[0]; this.c[i + 1] = c[1]; this.c[i + 2] = c[2]; }
  poly(s, col) { const c = rgb(col), q = s.filter((a, i) => { const b = s[(i + 1) % s.length]; return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) > .05; }); const v = q.map((a, i) => VEC[i].set(a[0], a[1])); for (const f of T.ShapeUtils.triangulateShape(v, [])) for (const i of f) this.v(q[i][0], q[i][1], c); return this; }
  /* the line swells and thins with direction, like a brush */
  line(s, closed, w, col = INK) { const c = rgb(col), n = s.length, L = []; if (n < 2) return this; for (let i = 0; i < n; i++) { const a = closed ? s[(i - 1 + n) % n] : s[Math.max(0, i - 1)], b = closed ? s[(i + 1) % n] : s[Math.min(n - 1, i + 1)]; let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l; const t = i / (n - 1), k = w * .5 * (.66 + .5 * Math.abs(dx * .55 + dy * .83)) * (closed ? 1 : Math.max(.3, Math.min(1, Math.sin(Math.PI * t) * 2.2))); L.push([s[i][0] - dy * k, s[i][1] + dx * k, s[i][0] + dy * k, s[i][1] - dx * k]); }
    for (let i = 0; i < (closed ? n : n - 1); i++) { const a = L[i], b = L[(i + 1) % n]; this.v(a[0], a[1], c); this.v(a[2], a[3], c); this.v(b[0], b[1], c); this.v(a[2], a[3], c); this.v(b[2], b[3], c); this.v(b[0], b[1], c); } return this; }
  shape(p, col, w = 6) { const s = curve(p); if (col) this.poly(s, col); if (w) this.line(s, true, w); return this; }
  ink(p, w = 5, col = INK) { return this.line(curve(p, false), false, w, col); }
  oval(x, y, rx, ry, col, w = 5, rot = 0) { const s = [], n = clamp(Math.round((rx + ry) / 2), 14, 64), a = Math.cos(rot), b = Math.sin(rot); for (let i = 0; i < n; i++) { const t = i / n * 6.2832, X = Math.cos(t) * rx, Y = Math.sin(t) * ry; s.push([x + X * a - Y * b, y + X * b + Y * a]); } if (col) this.poly(s, col); if (w) this.line(s, true, w); return this; }
  /* a box drawn by hand: corners stay, edges bow a little */
  box(x, y, w, h, col, lw = 6, tilt = 0) { const q = (R(x, y) - .5) * 5, cx = x + w / 2, cy = y + h / 2, a = Math.cos(tilt), b = Math.sin(tilt), f = (X, Y, c) => [cx + (X - cx) * a - (Y - cy) * b, cy + (X - cx) * b + (Y - cy) * a, c]; return this.shape([f(x, y, 1), f(x + w / 2, y + q), f(x + w, y - q * .4, 1), f(x + w - q * .5, y + h / 2), f(x + w, y + h, 1), f(x + w / 2, y + h + q * .6), f(x, y + h, 1), f(x + q * .5, y + h / 2)], col, lw); }
  tube(p, a, b, col, w = 5) { const s = curve(p, false), n = s.length, l = [], r = []; for (let i = 0; i < n; i++) { const u = s[Math.max(0, i - 1)], v = s[Math.min(n - 1, i + 1)], d = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, k = lerp(a, b, i / (n - 1)) / 2, nx = -(v[1] - u[1]) / d * k, ny = (v[0] - u[0]) / d * k; l.push([s[i][0] + nx, s[i][1] + ny]); r.unshift([s[i][0] - nx, s[i][1] - ny]); } const q = rgb(col), m = l.length; for (let i = 0; i < m - 1; i++) { const A = l[i], B = l[i + 1], Cc = r[m - 1 - i], D = r[m - 2 - i]; this.v(...A, q); this.v(...B, q); this.v(...Cc, q); this.v(...B, q); this.v(...D, q); this.v(...Cc, q); } if (w) { this.line(l, false, w); this.line(r, false, w); } return this; }
  text(str, x, y, s, w, col = INK) { for (const ch of str) { for (const l of GLYPH[ch] || []) this.line(curve(l.map(q => [x + q[0] * s, y + q[1] * s, 1]), false), false, w, col); x += 5.6 * s; } return this; }
  geo() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(this.p.slice(0, this.n * 3), 3)); g.setAttribute('color', new T.BufferAttribute(this.c.slice(0, this.n * 3), 3)); return g; }
}
const O_ = [[1, 0], [3, 0], [4, 1], [4, 5], [3, 6], [1, 6], [0, 5], [0, 1], [1, 0]];
const GLYPH = { G: [[[4, 1], [3, 0], [1, 0], [0, 1], [0, 5], [1, 6], [3, 6], [4, 5], [4, 3], [2.4, 3]]], O: [O_], 0: [O_], A: [[[0, 6], [2, 0], [4, 6]], [[.8, 4], [3.2, 4]]], W: [[[0, 0], [1, 6], [2, 2], [3, 6], [4, 0]]], Y: [[[0, 0], [2, 3], [4, 0]], [[2, 3], [2, 6]]], N: [[[0, 6], [0, 0], [4, 6], [4, 0]]], 4: [[[3, 6], [3, 0], [0, 4], [4, 4]]], ' ': [] };
/* one material for everything: flat colour, with procedural noise that makes the ink lines breathe */
const BOIL = { s: { value: 0 } };
const paint = amp => new T.ShaderMaterial({ side: T.DoubleSide, forceSinglePass: true, depthTest: false, depthWrite: false, transparent: true, uniforms: { s: BOIL.s, amp: { value: amp } }, vertexShader: `attribute vec3 color;varying vec3 k;uniform float s,amp;
  float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){k=color;vec4 p=vec4(position,1.);
  #ifdef USE_INSTANCING
  p=instanceMatrix*p;
  #endif
  #ifdef USE_INSTANCING_COLOR
  if(color.r>.99&&color.g<.01&&color.b>.99)k=instanceColor;
  #endif
  p.xy+=(vec2(n(p.xy*.021+s*7.3),n(p.xy*.021+s*7.3+31.))-.5)*amp;gl_Position=projectionMatrix*modelViewMatrix*p;}`, fragmentShader: 'varying vec3 k;void main(){gl_FragColor=vec4(k,1.);}' });
