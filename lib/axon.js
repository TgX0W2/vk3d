/* vk axon 2.0 — аксонометрия 2:1 и разнесённый вид для show_widget и страниц. MIT, visual-kit.
   Claude пишет только описание: детали (box/cyl/tray/poly), уровни, выноски, путь. Геометрию, порядок отрисовки,
   зазоры, выноски, телефонный режим и тему считает библиотека. Без зависимостей; в Node — VKAxon.render(). */
(function (G) {
'use strict';
const VER = '2.0.0';
const RAD = Math.PI / 180, V = [1, 1, 1];
const F = n => (Math.round(n * 10) / 10).toString();
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- облики: тон грани T верх, L освещённый бок, M переход, R тень ---------- */
const MAT = {
  light: {
    base: ['#FBFAF7', '#F2F1ED', '#EBEAE5', '#E3E1DC'], dark: ['#E1DFDA', '#D2D0CA', '#CAC8C2', '#C0BEB8'],
    board: ['#E6F3EE', '#D3EAE0', '#CBE4D9', '#C0DDD0'], metal: ['#EEF0F1', '#E1E4E6', '#D9DDE0', '#CFD4D8'],
    acc: ['#F8DBAE', '#F2C98C', '#EEC07F', '#E8B471'], water: ['#DDEBF8', '#C9DFF5', '#BED8F2', '#B1CFEE'],
    hot: ['#FADFD5', '#F3C7B6', '#EFBCA8', '#E9AE98'], glass: ['#F3F8FB', '#E8F0F6', '#E0EBF3', '#D7E5EF'],
    paper: ['#FFFFFF', '#F7F6F3', '#F0EFEB', '#E9E7E2'], copper: ['#F7E0C9', '#EFCDAB', '#EAC39F', '#E3B791'], coffee: ['#C49B7A', '#B48A68', '#AA8160', '#9F7757']
  },
  dark: {
    base: ['#3B3A37', '#34332F', '#302F2C', '#2B2A27'], dark: ['#55534F', '#4B4945', '#46443F', '#403E3A'],
    board: ['#2E4A40', '#294238', '#253C33', '#21362E'], metal: ['#4E5257', '#46494E', '#414448', '#3B3E42'],
    acc: ['#C9913D', '#B47F33', '#A9772F', '#9C6D2A'], water: ['#4E7EB0', '#44709D', '#406A95', '#3A6188'],
    hot: ['#C66A4C', '#B05D43', '#A6573F', '#985039'], glass: ['#40525D', '#394A54', '#35454E', '#304048'],
    paper: ['#45443F', '#3D3C38', '#393834', '#34332F'], copper: ['#A8784F', '#966A45', '#8D6441', '#825C3C'], coffee: ['#8A6046', '#7A553E', '#72503A', '#694935']
  }
};
const LOOKS = {
  mech: { sil: 1.3, edge: .5, det: .7, dot: 2, outline: true },
  sci: { sil: 0, edge: 0, det: .6, dot: 2.6, outline: false },
  sketch: { sil: 1.2, edge: .7, det: .7, dot: 2, outline: true, rough: true }
};
const INK = {
  light: { ink: '#2B2A27', ink2: '#6B6A66', lead: '#8A8984', name: '#1F1E1C', note: '#5F5E5A', acc: '#D85A30', accF: '#EF9F27', paper: '#FFFFFF', water: '#378ADD', hot: '#D85A30', bg: '#FFFFFF', data: '#378ADD' },
  dark: { ink: '#E8E1D3', ink2: '#ABA69C', lead: '#8F8B83', name: '#F0EDE6', note: '#B5B0A7', acc: '#E9845F', accF: '#C9913D', paper: '#1F1E1C', water: '#7FB0E3', hot: '#E9845F', bg: '#191919', data: '#7FB0E3' }
};

/* ---------- измерение текста ---------- */
function estimate(t, px, w) {
  let s = 0;
  for (const ch of String(t)) {
    const c = ch.codePointAt(0);
    s += ch === ' ' ? .28 : /[0-9]/.test(ch) ? .58 : c >= 0x410 && c <= 0x42F ? .70 : c >= 0x430 && c <= 0x44F ? .585 : /[A-Z]/.test(ch) ? .66 : /[a-z]/.test(ch) ? .53 : /[.,:;'’!|]/.test(ch) ? .27 : .5;
  }
  return s * px * (w >= 500 ? 1.035 : 1);
}
function makeMeasure(fam) {
  try {
    const c = document.createElement('canvas').getContext('2d');
    return (t, px, w) => { c.font = `${w || 400} ${px}px ${fam}`; return c.measureText(String(t)).width; };
  } catch (e) { return estimate; }
}

/* ---------- геометрия ---------- */
const pr = p => [p[0] - p[1], (p[0] + p[1]) / 2 - p[2]];
function hull(P) {
  const p = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); if (p.length < 3) return p;
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const q of p) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}
function pip(x, y, P) {
  let c = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const a = P[i], b = P[j];
    if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
  }
  return c;
}
const bbox = P => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const p of P) { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1]; } return [x0, y0, x1, y1]; };
function ringRect(x0, y0, x1, y1, r) {
  r = Math.min(r || 0, (x1 - x0) / 2, (y1 - y0) / 2);
  if (r <= 0) return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  const o = [], N = 5, cs = [[x1 - r, y0 + r, -90], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180]];
  for (const [cx, cy, a0] of cs) for (let i = 0; i <= N; i++) { const a = (a0 + 90 * i / N) * RAD; o.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
  return o;
}
const ringCircle = (cx, cy, r, N) => { const o = []; for (let i = 0; i < N; i++) { const a = (i / N) * 2 * Math.PI; o.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return o; };
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const nrm = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const LH = nrm([-.5, 1, 0]);
function tone(n) { if (n[2] > .6) return 0; const l = dot3(n, LH) / (Math.hypot(n[0], n[1]) || 1); return l > .6 ? 1 : l > .1 ? 2 : 3; }

/* деталь из описания → тела (solid): кольцо низа и верха вдоль оси */
function solidsOf(part, focalId) {
  const out = [], list = part.solids || [part];
  list.forEach((q, si) => {
    const m = q.m || part.m || (part.id === focalId ? 'acc' : 'base');
    const rep = q.rep || [1, 0, 0, 0];
    for (let k = 0; k < rep[0]; k++) {
      const dx = rep[1] * k, dy = rep[2] * k, dz = (rep[3] || 0) * k;
      const add = s => { s.part = part.id; s.m = m; s.ownM = !!q.m && !!part.ghost; s.si = si; s.k = k; s.rn = rep[0]; out.push(s); };
      if (q.box) { const [x0, y0, z0, x1, y1, z1] = q.box; add(prism(ringRect(x0 + dx, y0 + dy, x1 + dx, y1 + dy, q.r), 'z', z0 + dz, z1 + dz, 1, q.r ? 0 : 1)); }
      else if (q.cyl) {
        const [a, b, c, r, h] = q.cyl, ax = q.axis || 'z', N = r > 3 ? 40 : 24;
        const ring = ax === 'z' ? ringCircle(a + dx, b + dy, r, N) : ax === 'x' ? ringCircle(b + dy, c + dz, r, N) : ringCircle(a + dx, c + dz, r, N);
        const w0 = ax === 'z' ? c + dz : ax === 'x' ? a + dx : b + dy;
        add(prism(ring, ax, w0, w0 + h, q.r2 != null ? q.r2 / r : 1, 0));
      } else if (q.tray) {
        const [x0, y0, z0, x1, y1, z1, w] = q.tray, B = (a, b, c, d, e, f) => prism(ringRect(a + dx, b + dy, d + dx, e + dy, 0), 'z', c + dz, f + dz, 1, 1);
        [B(x0, y0, z0, x1, y1, z0 + w), B(x0, y0, z0 + w, x0 + w, y1, z1), B(x0 + w, y0, z0 + w, x1 - w, y0 + w, z1), B(x1 - w, y0, z0 + w, x1, y1, z1), B(x0 + w, y1 - w, z0 + w, x1 - w, y1, z1)].forEach(add);
      } else if (q.poly) { // призма: выпуклый контур [u,v] вытянут вдоль axis на ext (z: u=x,v=y; x: u=y,v=z; y: u=x,v=z)
        const ax = q.axis || 'z', sh = ax === 'z' ? [dx, dy, dz] : ax === 'x' ? [dy, dz, dx] : [dx, dz, dy];
        add(Object.assign(prism(q.poly.map(p => [p[0] + sh[0], p[1] + sh[1]]), ax, q.ext[0] + sh[2], q.ext[1] + sh[2], 1, 1), { pl: 1 }));
      }
    }
  });
  const dl = part.d || [];
  // детали поверхности — на первом теле детали (или на теле s:i)
  out.forEach(s => s.det = []);
  // деталь поверхности — на тело s:i; без s: грань l — тело с наибольшим y, r — с наибольшим x (стенки лотка), t — первое тело
  dl.forEach(d => { let t; if (d.s != null) t = out.find(s => s.si === d.s && s.k === 0); else if (d.f === 'l' || d.f === 'r') { const i = d.f === 'l' ? 1 : 0, u = d.f === 'l' ? 0 : 1, ar = q => (q.hi[u] - q.lo[u]) * (q.hi[2] - q.lo[2]); t = out.filter(s => s.k === 0).reduce((a, b) => b.hi[i] > a.hi[i] + 1e-6 || (Math.abs(b.hi[i] - a.hi[i]) <= 1e-6 && ar(b) > ar(a)) ? b : a); } t = t || out[0]; if (t) t.det.push(d); });
  return out;
}
/* отдельные тела одной детали (два чипа, два экрана) — свои номера; касающиеся (рёбра на основании) — одно тело */
function clusters(S) {
  const par = S.map((_, i) => i), f = i => par[i] === i ? i : (par[i] = f(par[i]));
  for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) if ([0, 1, 2].every(k => Math.min(S[i].hi[k], S[j].hi[k]) - Math.max(S[i].lo[k], S[j].lo[k]) > -.3)) par[f(i)] = f(j);
  S.forEach((s, i) => s.cl = f(i));
}
function prism(ring, ax, w0, w1, sc, sharp) {
  const cx = ring.reduce((a, p) => a + p[0], 0) / ring.length, cy = ring.reduce((a, p) => a + p[1], 0) / ring.length;
  const map = (u, v, w) => ax === 'z' ? [u, v, w] : ax === 'x' ? [w, u, v] : [u, w, v];
  const B = ring.map(p => map(p[0], p[1], w0)), T = ring.map(p => map(cx + (p[0] - cx) * sc, cy + (p[1] - cy) * sc, w1));
  const all = B.concat(T), lo = [0, 1, 2].map(i => Math.min(...all.map(p => p[i]))), hi = [0, 1, 2].map(i => Math.max(...all.map(p => p[i])));
  return { B, T, ax, sharp, lo, hi, c: map(cx, cy, (w0 + w1) / 2), axis: ax === 'z' ? [0, 0, 1] : ax === 'x' ? [1, 0, 0] : [0, 1, 0] };
}
function lifted(s, dz) {
  const m = p => [p[0], p[1], p[2] + dz];
  return Object.assign({}, s, { B: s.B.map(m), T: s.T.map(m), lo: [s.lo[0], s.lo[1], s.lo[2] + dz], hi: [s.hi[0], s.hi[1], s.hi[2] + dz], c: m(s.c), dz });
}
/* грани тела: стороны (слитые по тону), крышка, острые рёбра, силуэт — в единицах проекции (s=1) */
function faces(s) {
  const n = s.B.length, quads = [];
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, q = [s.B[i], s.B[j], s.T[j], s.T[i]];
    let nv = nrm(crs(sub(q[1], q[0]), sub(q[3], q[0])));
    const mid = [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2, (q[0][2] + q[2][2]) / 2];
    if (dot3(nv, sub(mid, s.c)) < 0) nv = nv.map(v => -v);
    quads.push({ i, j, vis: dot3(nv, V) > 1e-6, t: tone(nv) });
  }
  const sides = [];
  let start = quads.findIndex((q, k) => q.vis && !(quads[(k - 1 + n) % n].vis && quads[(k - 1 + n) % n].t === q.t));
  if (start >= 0) {
    for (let c = 0, k = start; c < n; c++, k = (k + 1) % n) {
      const q = quads[k]; if (!q.vis) continue;
      const prev = quads[(k - 1 + n) % n];
      if (prev.vis && prev.t === q.t && sides.length && c > 0) { sides[sides.length - 1].idx.push(q.j); continue; }
      sides.push({ t: q.t, idx: [q.i, q.j] });
    }
  }
  const sideP = sides.map(r => ({ t: r.t, P: r.idx.map(i => pr(s.T[i])).concat(r.idx.slice().reverse().map(i => pr(s.B[i]))) }));
  const edges = [];
  if (s.sharp) for (let k = 0; k < n; k++) { const q = quads[k], p = quads[(k - 1 + n) % n]; if (q.vis && p.vis && q.t !== p.t) edges.push([pr(s.B[q.i]), pr(s.T[q.i])]); }
  const capT = tone(s.axis);
  return { sides: sideP, cap: { t: capT, P: s.T.map(pr) }, edges, sil: hull(s.B.concat(s.T).map(pr)) };
}
/* разделяющая плоскость грани одного выпуклого тела: другое целиком снаружи → кто ближе к зрителю. 0 — не нашлась */
function planesOf(s) {
  const n = s.B.length, out = [];
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; let nv = nrm(crs(sub(s.B[j], s.B[i]), sub(s.T[i], s.B[i]))); if (dot3(nv, sub(s.c, s.B[i])) > 0) nv = nv.map(v => -v); out.push([nv, s.B[i]]); }
  const a = s.axis; out.push([a, s.T[0]], [a.map(v => -v), s.B[0]]);
  return out;
}
function sepPlane(A, B) {
  const e = 1e-4, outside = (pl, S) => S.B.concat(S.T).every(v => dot3(pl[0], sub(v, pl[1])) >= -e);
  for (const pl of planesOf(A)) if (outside(pl, B) && Math.abs(dot3(pl[0], V)) > e) return dot3(pl[0], V) > 0 ? 1 : -1;
  for (const pl of planesOf(B)) if (outside(pl, A) && Math.abs(dot3(pl[0], V)) > e) return dot3(pl[0], V) > 0 ? -1 : 1;
  return 0;
}
/* порядок отрисовки: B перед A, если B дальше по оси разделения; иначе по глубине центра */
function order(S) {
  const n = S.length, e = 1e-6, adj = S.map(() => []), indeg = new Array(n).fill(0);
  const bb = S.map(s => bbox(s.f.sil));
  for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) {
    const A = S[a], B = S[b], p = bb[a], q = bb[b];
    if (p[2] <= q[0] || q[2] <= p[0] || p[3] <= q[1] || q[3] <= p[1]) continue;
    let r = 0;
    for (let i = 0; i < 3 && !r; i++) { if (B.lo[i] >= A.hi[i] - e) r = 1; else if (A.lo[i] >= B.hi[i] - e) r = -1; }
    if (!r && (A.pl || B.pl) && !A.seg && !B.seg) r = sepPlane(A, B); // наклонные призмы (скат крыши над стропилами): плоскость грани разделяет тела
    if (!r) { const da = A.c[0] + A.c[1] + A.c[2], db = B.c[0] + B.c[1] + B.c[2]; r = db > da ? 1 : -1; }
    if (r > 0) { adj[a].push(b); indeg[b]++; } else { adj[b].push(a); indeg[a]++; }
  }
  const depth = S.map(s => s.c[0] + s.c[1] + s.c[2]), done = new Array(n).fill(false), out = [];
  while (out.length < n) {
    let pick = -1;
    for (let i = 0; i < n; i++) if (!done[i] && indeg[i] === 0 && (pick < 0 || depth[i] < depth[pick])) pick = i;
    if (pick < 0) for (let i = 0; i < n; i++) if (!done[i] && (pick < 0 || depth[i] < depth[pick])) pick = i;
    done[pick] = true; out.push(S[pick]); for (const b of adj[pick]) indeg[b]--;
  }
  return out;
}

/* ---------- сцена: подъём уровней, автозазор ----------
   Зазор уровня k — наименьший, при котором: (1) место посадки каждой поднятой детали видно ≥ 85 %
   (если деталь не «крышка» больше 45 % площади под ней); (2) нижние детали видны ≥ vis (фокус ≥ 97 %);
   (3) путь и шаги нижних уровней не закрыты. extra[k] — добавка после неудачной трассировки выносок. */
function build(spec, extra) {
  extra = extra || [];
  const focal = spec.focal || (spec.parts.find(p => p.focal) || {}).id;
  const parts = spec.parts.map(p => Object.assign({ lv: 0 }, p));
  const base = []; parts.forEach(p => { const own = solidsOf(p, focal); own.forEach(s => { s.lv = p.lv; s.ghost = !!p.ghost && !s.ownM; base.push(s); }); clusters(own); });
  const maxLv = Math.max(0, ...parts.map(p => p.lv));
  const lift = [0];
  const gaps = Array.isArray(spec.gap) ? spec.gap : null;
  const span = Math.max(...base.map(s => (s.hi[0] - s.lo[0] + s.hi[1] - s.lo[1]) / 2 + (s.hi[2] - s.lo[2])));
  for (let k = 1; k <= maxLv; k++) {
    if (gaps && gaps[k - 1] != null) { lift[k] = lift[k - 1] + gaps[k - 1] + (extra[k] || 0); continue; }
    const lvS = base.filter(s => s.lv === k), bigS = lvS.reduce((a, b) => (b.hi[0] - b.lo[0]) * (b.hi[1] - b.lo[1]) > (a.hi[0] - a.lo[0]) * (a.hi[1] - a.lo[1]) ? b : a, lvS[0]);
    const thick = Math.max(1, bigS ? bigS.hi[2] - bigS.lo[2] : 1);
    const gmin = Math.max(3 * thick, 4), gmax = Math.max(gmin, span * 1.15);
    let g = gmax;
    const lower = parts.filter(p => p.lv < k && !p.ghost), up = parts.filter(p => p.lv === k && !p.ghost);
    const lowS = base.filter(s => s.lv < k).map(s => lifted(s, lift[s.lv]));
    const baseVis = visTable(lowS, lower, [], spec, k - 1, lift);
    const lowArea = areaOf(base.filter(s => s.lv < k));
    const onSame = p => { const me = base.filter(s => s.part === p.id), z0 = Math.min(...me.map(s => s.lo[2])); return base.some(s => s.lv === k && s.part !== p.id && Math.abs(s.hi[2] - z0) < .05 && me.some(m => m.lo[0] < s.hi[0] && s.lo[0] < m.hi[0] && m.lo[1] < s.hi[1] && s.lo[1] < m.hi[1])); };
    const seats = up.filter(p => areaOf(base.filter(s => s.part === p.id)) < .45 * lowArea && !onSame(p));
    for (let t = 0; t <= 40; t++) {
      const gg = gmin + (gmax - gmin) * t / 40; lift[k] = lift[k - 1] + gg;
      const upN = up.filter(p => p.name);
      const vis = visTable(base.filter(s => s.lv <= k).map(s => lifted(s, lift[s.lv])), lower.concat(upN), seats, spec, k, lift);
      const up_ = base.filter(s => s.lv === k && !s.ghost).map(s => lifted(s, lift[k])), low_ = base.filter(s => s.lv < k && !s.ghost).map(s => lifted(s, lift[s.lv]));
      const fitsOf = id => [].concat((parts.find(q => q.id === id) || {}).fits || []);
      const clash = up_.some(a => low_.some(b => !fitsOf(a.part).includes(b.part) && !fitsOf(b.part).includes(a.part) && [0, 1, 2].every(i => Math.min(a.hi[i], b.hi[i]) - Math.max(a.lo[i], b.lo[i]) > .05)));
      const need = p => p.id === focal ? .97 : (p.vis != null ? p.vis : !p.name ? 0 : spec.vis != null ? spec.vis : .55);
      const ok = !clash && lower.every(p => vis[p.id] >= Math.min(need(p), baseVis[p.id]) - .02) && upN.every(p => vis[p.id] >= need(p) - .02) &&
        vis.__flow >= baseVis.__flow - .001 && seats.every(p => vis['seat:' + p.id] >= .85);
      if (ok) { g = gg; break; }
    }
    lift[k] = lift[k - 1] + g + (extra[k] || 0);
  }
  return { parts, base, lift, focal, maxLv };
}
function areaOf(S) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, a = 0; for (const s of S) a += (s.hi[0] - s.lo[0]) * (s.hi[1] - s.lo[1]); return a; }
function topFace(F, x, y) { for (let i = F.length - 1; i >= 0; i--) { const f = F[i]; if (x >= f.bb[0] && x <= f.bb[2] && y >= f.bb[1] && y <= f.bb[3] && !f.ghost && pip(x, y, f.P)) return f; } return null; }
/* порядок номеров: по высоте детали на экране в разнесённом виде — один и тот же для собранного вида и любой ширины */
function numberOrder(sc, spec) {
  return sc.parts.filter(p => p.name).map(p => { const ss = sc.base.filter(s => s.part === p.id); const c = ss.map(s => { const L = s.T.map(q => pr([q[0], q[1], q[2] + sc.lift[s.lv]])); return L.reduce((a, q) => a + q[1], 0) / L.length; }); return { p, y: c.length ? Math.min(...c) : 0 }; }).sort((a, b) => a.y - b.y).map(o => o.p);
}
function topAt(F, x, y) { for (let i = F.length - 1; i >= 0; i--) { const f = F[i]; if (x >= f.bb[0] && x <= f.bb[2] && y >= f.bb[1] && y <= f.bb[3] && !f.ghost && pip(x, y, f.P)) return f.part; } return null; }
function flatFaces(S) {
  const F = [];
  for (const s of S) { const f = s.f || faces(s); s.f = f; for (const q of f.sides.concat([f.cap])) F.push({ P: q.P, bb: bbox(q.P), part: s.part, ghost: s.ghost, lv: s.lv }); }
  return F;
}
function visTable(S, lower, seats, spec, k, lift) {
  S.forEach(s => s.f = faces(s));
  const F = flatFaces(order(S)), out = {};
  const hidden = (x, y, lv) => { const t = topAt(F, x, y); return t !== null && F.some(f => f.part === t && f.lv > lv); };
  for (const p of lower) {
    let tot = 0, ok = 0;
    for (const s of S) {
      if (s.part !== p.id) continue;
      const cap = s.f.cap.P, b = bbox(cap), st = Math.max((b[2] - b[0]) / 14, (b[3] - b[1]) / 10, .4);
      for (let x = b[0] + st / 2; x < b[2]; x += st) for (let y = b[1] + st / 2; y < b[3]; y += st) if (pip(x, y, cap)) { tot++; if (topAt(F, x, y) === p.id) ok++; }
    }
    out[p.id] = tot ? ok / tot : 1;
  }
  for (const p of seats) {
    let tot = 0, ok = 0;
    for (const s of S) {
      if (s.part !== p.id) continue;
      const z = s.lo[2] - (lift[p.lv] - lift[p.lv - 1]) - (s.dz || 0) + (s.dz || 0);
      const fp = s.B.map(q => pr([q[0], q[1], q[2] - (lift[p.lv] - lift[p.lv - 1])])), b = bbox(fp), st = Math.max((b[2] - b[0]) / 12, (b[3] - b[1]) / 8, .3);
      for (let x = b[0] + st / 2; x < b[2]; x += st) for (let y = b[1] + st / 2; y < b[3]; y += st) if (pip(x, y, fp)) { tot++; if (!hidden(x, y, p.lv - 1)) ok++; }
    }
    out['seat:' + p.id] = tot ? ok / tot : 1;
  }
  let ft = 0, fo = 0;
  for (const fl of (spec.flow || []).concat((spec.steps || []).map(s => ({ lv: s.lv || 0, p: [s.at] })))) {
    const lv = fl.lv || 0; if (lv > k || fl.p.some(q => q[3] != null && q[3] > k)) continue;
    const pts = [];
    const PL = fl.p.map(q => [q[0], q[1], q[2] + lift[q[3] != null ? q[3] : lv] - lift[lv]]);
    for (let i = 0; i < PL.length; i++) { const a = PL[i], b = PL[i + 1] || a, L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(1, Math.ceil(L / .8)); for (let j = 0; j < (PL[i + 1] ? n : 1); j++) pts.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n, a[2] + (b[2] - a[2]) * j / n]); }
    for (const q of pts) { const p = pr([q[0], q[1], q[2] + lift[lv]]); ft++; if (!hidden(p[0], p[1], lv)) fo++; }
  }
  out.__flow = ft ? fo / ft : 1;
  return out;
}

/* ---------- проверка описателя: неизвестное → понятная ошибка и запасное значение (никогда не попадает в разметку) ---------- */
const FLOWC = ['data', 'acc', 'water', 'hot', 'ink'];
function sanitize(spec) {
  const err = [], num = (v, where) => { if (!Array.isArray(v) || v.some(x => typeof x !== 'number' || !isFinite(x))) { err.push(`${where}: нужны числа`); return false; } return true; };
  const S = Object.assign({}, spec);
  if (S.look && !LOOKS[S.look]) { err.push(`look «${S.look}» неизвестен (mech, sci, sketch) — взят mech`); S.look = 'mech'; }
  const ids = new Set();
  S.parts = (spec.parts || []).map((p0, i) => {
    const p = Object.assign({}, p0), w = `деталь ${p.id || i}`;
    if (!p.id || !/^[\w-]+$/.test(String(p.id))) { err.push(`${w}: id только буквы, цифры, _ и -`); p.id = 'p' + i; }
    if (ids.has(p.id)) err.push(`${w}: id повторяется`); ids.add(p.id);
    if (p.m && !MAT.light[p.m]) { err.push(`${w}: материал «${p.m}» неизвестен (${Object.keys(MAT.light).join(', ')}) — взят base`); p.m = 'base'; }
    const fix = q => { q = Object.assign({}, q);
      if (q.m && !MAT.light[q.m]) { err.push(`${w}: материал «${q.m}» неизвестен — взят base`); q.m = 'base'; }
      if (q.axis && !['x', 'y', 'z'].includes(q.axis)) { err.push(`${w}: axis «${q.axis}» — только x, y, z; взят z`); q.axis = 'z'; }
      if (q.box && (!num(q.box, w + ' box') || q.box.length !== 6)) { err.push(`${w}: box = [x0,y0,z0,x1,y1,z1]`); q.box = null; }
      if (q.box && (q.box[3] <= q.box[0] || q.box[4] <= q.box[1] || q.box[5] <= q.box[2])) { err.push(`${w}: box с нулевым или отрицательным размером`); q.box = null; }
      if (q.cyl && (!num(q.cyl, w + ' cyl') || q.cyl.length !== 5 || q.cyl[3] <= 0)) { err.push(`${w}: cyl = [a,b,c,r>0,длина]`); q.cyl = null; }
      if (q.tray && (!num(q.tray, w + ' tray') || q.tray.length !== 7)) { err.push(`${w}: tray = [x0,y0,z0,x1,y1,z1,стенка]`); q.tray = null; }
      if (q.poly) { const L = q.poly, ok = Array.isArray(L) && L.length >= 3 && L.length <= 64 && L.every(p => Array.isArray(p) && p.length === 2 && p.every(x => typeof x === 'number' && isFinite(x)));
        if (!ok) { err.push(`${w}: poly = [[u,v],[u,v],[u,v]…] — 3…64 точки по 2 числа`); q.poly = null; }
        else if (!(Array.isArray(q.ext) && q.ext.length === 2 && q.ext.every(x => typeof x === 'number' && isFinite(x)) && q.ext[1] > q.ext[0])) { err.push(`${w}: poly без ext:[от,до] (до > от) вдоль axis`); q.poly = null; }
        else { const Q = L.filter((p, i) => Math.hypot(p[0] - L[(i + 1) % L.length][0], p[1] - L[(i + 1) % L.length][1]) > 1e-9), n = Q.length;
          const cr = Q.map((p, i) => { const a = Q[(i + 1) % n], b = Q[(i + 2) % n]; return (a[0] - p[0]) * (b[1] - a[1]) - (a[1] - p[1]) * (b[0] - a[0]); });
          const area = Math.abs(Q.reduce((a, p, i) => a + p[0] * Q[(i + 1) % n][1] - Q[(i + 1) % n][0] * p[1], 0)) / 2;
          if (n < 3 || area < 1e-6) { err.push(`${w}: poly без площади (точки на одной линии)`); q.poly = null; }
          else if (cr.some(c => c > 1e-9) && cr.some(c => c < -1e-9)) { err.push(`${w}: poly невыпуклый — взята выпуклая оболочка; вырез или выступ — отдельным телом в solids`); q.poly = hull(Q); }
          else q.poly = Q; } }
      if (q.rep && (!num(q.rep, w + ' rep') || q.rep[0] > 200)) q.rep = null;
      if (q.r2 != null && !(q.r2 >= 0)) q.r2 = null;
      return q; };
    if (p.solids) p.solids = p.solids.map(fix).filter(q => q.box || q.cyl || q.tray || q.poly); else Object.assign(p, fix(p));
    if (!p.solids && !p.box && !p.cyl && !p.tray && !p.poly) { err.push(`${w}: нет тела (box, cyl, tray, poly или solids)`); p.box = [0, 0, 0, .01, .01, .01]; }
    p.lv = Number.isInteger(p.lv) && p.lv >= 0 && p.lv < 8 ? p.lv : (p.lv == null ? 0 : (err.push(`${w}: lv — целое 0…7`), 0));
    if (p.at && !num(p.at, w + ' at')) p.at = null;
    p.d = (p.d || []).map(d => { d = Object.assign({}, d);
      if (d.f && !['t', 'l', 'r'].includes(d.f)) { err.push(`${w}: грань f «${d.f}» — только t, l, r`); d.f = 't'; }
      if (d.m && !MAT.light[d.m]) { err.push(`${w}: материал детали поверхности «${d.m}» неизвестен — взят dark`); d.m = 'dark'; }
      if (d.c && !FLOWC.includes(d.c)) { err.push(`${w}: цвет линии «${d.c}» — только ${FLOWC.join(', ')}`); d.c = 'ink'; }
      if (d.w != null) d.w = Math.max(.2, Math.min(6, +d.w || 1));
      for (const k of ['grid', 'rect', 'dot', 'line', 'bars', 'print', 'code']) if (d[k] != null && d[k] !== 1 && !Array.isArray(d[k])) d[k] = null;
      for (const k of ['grid', 'rect', 'dot', 'bars', 'print', 'code']) if (Array.isArray(d[k]) && d[k].slice(0, 4).some(x => typeof x !== 'number')) { err.push(`${w}: ${k} — нужны числа`); d[k] = null; }
      if (Array.isArray(d.line) && d.line.some(x => typeof x !== 'number')) d.line = null;
      return d; });
    return p; });
  if (S.focal && !ids.has(S.focal)) err.push(`focal «${S.focal}» — нет такой детали`);
  S.flow = (spec.flow || []).map((f, i) => { f = Object.assign({}, f);
    if (f.c && !FLOWC.includes(f.c)) { err.push(`путь ${i}: цвет «${f.c}» — только ${FLOWC.join(', ')}; взят data`); f.c = 'data'; }
    f.w = Math.max(.6, Math.min(5, +f.w || 1.8));
    if (f.through != null && !ids.has(f.through)) { err.push(`путь ${i}: through «${f.through}» — нет такой детали`); f.through = null; }
    f.p = (f.p || []).filter(q => Array.isArray(q) && q.length >= 3 && q.slice(0, 3).every(x => typeof x === 'number'));
    return f; }).filter(f => f.p.length > 1);
  S.steps = (spec.steps || []).filter(q => q && Array.isArray(q.at) && q.at.length === 3 && q.at.every(x => typeof x === 'number'));
  S.__err = err;
  return S;
}

/* ---------- раскладка в пикселях ---------- */
function render(spec0, o) {
  const spec = spec0.__err ? spec0 : sanitize(spec0);
  o = Object.assign({ W: 680, theme: 'light', state: 'exp', measure: estimate, mode: 'auto' }, o || {});
  const extra = []; let r;
  if (o.mode !== 'wide' && !o._probe && o.W < 560) { // узкий режим берёт зазоры широкого: один и тот же облик на всех экранах
    const w = render(spec, Object.assign({}, o, { W: 680, mode: 'wide', _probe: 1 }));
    if (w.extra) w.extra.forEach((v, i) => extra[i] = v);
  }
  for (let i = 0; i < 16; i++) {
    r = layout(spec, o, extra);
    if (!r.fail) break;
    const k = r.fail.k;
    if (k == null || k < 1) break;
    if ((r.liftU[r.liftU.length - 1] || 0) + r.span * .06 > (spec.maxLift || 1.3) * r.span) break;
    extra[k] = (extra[k] || 0) + r.span * .06;
  }
  // «смешанный» вид (часть выносками, часть номерами 2, 4…) не используется: читатель видит пропуски номеров. Один вид — одна схема:
  // все выносками (справа, затем и слева) или все номера 1…N с легендой
  if (r.fail && o.mode !== 'narrow' && r.mode !== 'narrow' && o.state !== 'asm') { // вторая колонка слева, потом номера
    const W2 = o.W - 2 * 20 - 2 * (r.colW + 40);
    if (W2 >= .3 * o.W) { const r2 = layout(spec, Object.assign({}, o, { sides: 'RL' }), extra); if (!r2.fail) { r2.extra = extra; return r2; } }
  }
  if (r.fail && extra.some(v => v)) { extra.length = 0; r = layout(spec, Object.assign({}, o, { forceNum: 1 }), extra); }
  r.extra = extra; r.errors = spec.__err;
  return r;
}
function layout(spec, o, extra) {
  const look = LOOKS[spec.look] || LOOKS.mech, th = o.theme === 'dark' ? 'dark' : 'light', ink = INK[th], M = MAT[th];
  const sc = build(spec, extra), W = o.W, pad = W < 480 ? 12 : 20;
  const st = o.state === 'asm' ? 'asm' : 'exp';
  const S = sc.base.map(s => lifted(s, st === 'exp' ? sc.lift[s.lv] : 0));
  const SA = st === 'exp' ? sc.base.map(s => lifted(s, 0)) : S;
  S.forEach(s => s.f = faces(s)); SA.forEach(s => s.f = s.f || faces(s));
  const allP = [].concat(...S.map(s => s.f.sil), ...SA.map(s => s.f.sil));
  const ub = bbox(allP), uw = ub[2] - ub[0], uh = ub[3] - ub[1];
  const named = sc.parts.filter(p => p.name);
  const m = o.measure, NAMEPX = 14, NOTEPX = 12;
  const colW = Math.max(...named.map(p => Math.max(m(p.name, NAMEPX, 500), Math.min(m(p.note || '', NOTEPX, 400), 140))), 60);
  let mode = o.mode === 'auto' ? (W - 2 * pad - colW - 40 >= Math.max(.5 * W, 260) ? 'wide' : 'narrow') : o.mode;
  const two = o.sides === 'RL' && mode === 'wide';
  const maxH = o.maxH || (mode === 'wide' ? Math.max(360, W * .72) : W * 1.25);
  const avail = mode === 'wide' ? W - 2 * pad - (colW + 40) * (two ? 2 : 1) : W - 2 * pad;
  let s = Math.min(avail / uw, maxH / uh, o.maxS || 1e9);
  const objW = uw * s;
  const ox = (mode === 'wide' ? pad + (two ? colW + 40 : 0) + Math.max(0, (avail - objW) / 2) : pad + (W - 2 * pad - objW) / 2) - ub[0] * s;
  let top = mode === 'wide' ? 16 : 14;
  const oy = top - ub[1] * s;
  const P = p => { const q = pr(p); return [ox + q[0] * s, oy + q[1] * s]; };
  const X = q => [ox + q[0] * s, oy + q[1] * s];
  // путь: каждый отрезок — тонкое «тело» в общем порядке отрисовки, чтобы детали перед ним его закрывали
  const segs = [];
  (spec.flow || []).forEach((f, i) => { if (f.through || f.p.some(q => q[3] != null && q[3] !== (f.lv || 0))) return; const lv = f.lv || 0, dz = st === 'exp' ? sc.lift[lv] : 0, Q = f.p.map(q => [q[0], q[1], q[2] + dz]);
    for (let j = 1; j < Q.length; j++) { const a = Q[j - 1], b = Q[j], lo = [0, 1, 2].map(k => Math.min(a[k], b[k])), hi = [0, 1, 2].map(k => Math.max(a[k], b[k]));
      segs.push({ seg: { i, j }, lv, lo, hi, c: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], f: { sil: [pr(a), pr(b)] } }); } });
  const ordAll = order(S.concat(segs)), ord = ordAll.filter(x => !x.seg);
  // грани в пикселях для проверок видимости
  const FP = []; for (const sd of ord) { for (const q of sd.f.sides.concat([sd.f.cap])) { const PP = q.P.map(X); FP.push({ P: PP, bb: bbox(PP), part: sd.part, ghost: sd.ghost, lv: sd.lv, cl: sd.cl }); } }
  const top_ = (x, y) => topFace(FP, x, y);
  const under = new Set(sc.parts.filter(p => p.under).map(p => p.id));
  const blocker = (x, y, id, r) => { for (const f of FP) { if (f.part === id || f.ghost || under.has(f.part)) continue; if (x < f.bb[0] - r || x > f.bb[2] + r || y < f.bb[1] - r || y > f.bb[3] + r) continue; if (pip(x, y, f.P) || pip(x + r, y, f.P) || pip(x - r, y, f.P) || pip(x, y + r, f.P) || pip(x, y - r, f.P)) return f; } return null; };
  const others = (x, y, id, r) => !!blocker(x, y, id, r);
  let fail = null;
  const figB = [ub[0] * s + ox, ub[1] * s + oy, ub[2] * s + ox, ub[3] * s + oy];
  // шаги пути
  const steps = (spec.steps || []).map((q, i) => { const lv = q.lv || 0; const p = P([q.at[0], q.at[1], q.at[2] + (st === 'exp' ? sc.lift[lv] : 0)]); return { n: i + 1, x: p[0], y: p[1], t: q.t, r: 9 }; });
  const flowPx = (spec.flow || []).map(f => f.p.map(q => P([q[0], q[1], q[2] + (st === 'exp' ? sc.lift[q[3] != null ? q[3] : f.lv || 0] : 0)])));
  const segD = (x, y, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / L)); return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy); };
  const nearFlow = (x, y, r) => flowPx.some(L => L.some((a, i) => i && segD(x, y, L[i - 1], a) < r));
  const nearStep = (x, y, r) => mode === 'narrow' || numbered ? false : steps.some(q => Math.hypot(q.x - x, q.y - y) < q.r + r);
  // кандидаты-якоря: видимые точки детали с запасом 3 px
  const anchors = (id, cl, loose) => {
    const own = f => f && f.part === id && (cl == null || f.cl === cl);
    const pts = [], bs = ord.filter(x => x.part === id && (cl == null || x.cl === cl)).map(x => bbox(x.f.sil.map(X)));
    if (!bs.length) return pts;
    const b = [Math.min(...bs.map(q => q[0])), Math.min(...bs.map(q => q[1])), Math.max(...bs.map(q => q[2])), Math.max(...bs.map(q => q[3]))];
    const stp = loose ? 1 : Math.max(2, Math.min(5, (b[2] - b[0]) / 30)), e = loose ? .4 : 3;
    for (let x = b[0] + 1; x <= b[2]; x += stp) for (let y = b[1] + 1; y <= b[3]; y += stp)
      if (own(top_(x, y)) && own(top_(x + e, y)) && own(top_(x - e, y)) && own(top_(x, y + e)) && own(top_(x, y - e))) pts.push([x, y]);
    return pts;
  };
  const labels = [], legend = [], warn = [], hyb = [];
  let H, numbered = mode === 'narrow' || !!o.forceNum || st === 'asm';
  const sides = o.sides || 'R';
  const xB = figB[2] + 10, xCol = figB[2] + 34, xBL = figB[0] - 10, xColL = figB[0] - 34;
  const ghostIds = new Set(sc.parts.filter(p => p.ghost).map(p => p.id));
  const atOf = p => { if (!p.at) return null; const q = P([p.at[0], p.at[1], p.at[2] + (st === 'exp' ? sc.lift[p.lv || 0] : 0)]), f = top_(q[0], q[1]); return f && f.part !== p.id ? [] : [q]; }; // точка закрыта чужой деталью — номера нет, в легенде «не видна»
  const ghostAnch = id => { const pts = []; for (const sd of ord.filter(x => x.part === id)) { const H_ = sd.f.sil.map(X); for (let i = 0; i < H_.length; i++) { const a = H_[i], b = H_[(i + 1) % H_.length], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4); for (let j = 0; j < n; j++) { const x = a[0] + (b[0] - a[0]) * j / n, y = a[1] + (b[1] - a[1]) * j / n; if (!top_(x, y) && !top_(x + 4, y) && !top_(x - 4, y)) pts.push([x, y]); } } } return pts; };
  const anchorsOf = (p, cl) => p.at ? atOf(p) : p.ghost ? ghostAnch(p.id) : anchors(p.id, cl);
  const ray = (a, id, dir, k) => { k = k || 0; const end = dir > 0 ? xB : xBL; for (let x = a[0] + 3 * dir; dir > 0 ? x <= end : x >= end; x += 2 * dir) { const y = a[1] + k * Math.abs(x - a[0]); if (y < 4) return { part: 'top', lv: -1 }; const b = blocker(x, y, id, 2); if (b) return b; if (nearStep(x, y, 4)) return { part: 'step', lv: -1 }; } return null; };
  const SLOPES = [0, -.3, .3, -.6, .6, -1, 1];
  if (mode === 'wide' && !numbered) {
    for (const p of named) {
      const A = anchorsOf(p);
      let pick = null;
      for (const dir of sides === 'RL' ? [1, -1] : [1]) {
        const AA = A.slice().sort((a, b) => dir * (b[0] - a[0]) || a[1] - b[1]);
        for (const k of SLOPES) { for (const a of AA) if (!nearStep(a[0], a[1], 5) && Math.abs(a[1] + k * Math.abs((dir > 0 ? xB : xBL) - a[0]) - (figB[1] + figB[3]) / 2) <= (figB[3] - figB[1]) / 2 + 8 && !ray(a, p.id, dir, k)) { pick = { a, dir, yb: a[1] + k * Math.abs((dir > 0 ? xB : xBL) - a[0]) }; break; } if (pick) break; }
        if (pick) break;
      }
      if (!pick && o.hybrid && hyb.length < 2) { hyb.push(p); continue; }
      if (!pick) {
        numbered = true;
        let best = null;
        for (const a of A) {
          const lv = new Set(); let same = false;
          for (let x = a[0] + 3; x <= xB; x += 2) { const b = blocker(x, a[1], p.id, 2); if (b) { if (b.lv === p.lv) { same = true; break; } lv.add(b.lv); } }
          if (same || !lv.size) continue;
          const up = [...lv].filter(v => v > p.lv), dn = [...lv].filter(v => v < p.lv);
          const c = up.length && !dn.length ? { k: Math.min(...up), cost: 1 } : dn.length && !up.length ? { k: p.lv, cost: 2 } : { k: Math.max(...lv, p.lv), cost: 3 };
          if (!best || c.cost < best.cost) best = c;
        }
        const why = new Set(); for (const dir of sides === 'RL' ? [1, -1] : [1]) for (const a of A) { const b = ray(a, p.id, dir, 0); if (b) why.add((dir > 0 ? '→' : '←') + b.part); }
        fail = best ? { id: p.id, k: best.k, why: [...why] } : { id: p.id, k: null, why: [...why] };
        break;
      }
      labels.push({ p, a: pick.a, dir: pick.dir, yb: pick.yb });
    }
  }
  const lines = p => { const n = p.note || ''; const mw = mode === 'wide' ? Math.max(colW, 120) : 1e9; if (!n || m(n, NOTEPX) <= mw + 1) return n ? [n] : []; const w = n.split(' '); let a = '', out = []; for (const t of w) { if (m((a ? a + ' ' : '') + t, NOTEPX) > mw && a) { out.push(a); a = t; } else a = a ? a + ' ' + t : t; } if (a) out.push(a); return out; };
  let svgLab = '';
  if (mode === 'wide' && !numbered) {
    let maxY = figB[3], rowsEnd = figB[1];
    for (const dir of [1, -1]) {
      const rows = labels.filter(l => l.dir === dir).sort((a, b) => a.yb - b.yb).map(l => ({ l, h: 16 + 15 * Math.max(1, lines(l.p).length) }));
      if (!rows.length) continue;
      let y = -1e9; rows.forEach(r => { r.y = Math.max(r.l.yb + r.h / 2 - 8, y + r.h / 2 + 10); y = r.y + r.h / 2; });
      const bottom = Math.max(figB[3], ...rows.map(r => r.y + r.h / 2));
      for (let i = rows.length - 1, lim = bottom; i >= 0; i--) { const r = rows[i]; if (r.y + r.h / 2 > lim) r.y = lim - r.h / 2; lim = r.y - r.h / 2 - 10; }
      const shift = Math.max(0, 6 - Math.min(...rows.map(r => r.y - r.h / 2)));
      rows.forEach(r => r.y += shift);
      const xb = dir > 0 ? xB : xBL, xc = dir > 0 ? xCol : xColL, anc = dir > 0 ? '' : ' text-anchor="end"';
      for (const r of rows) {
        const { p, a } = r.l, ac = p.id === sc.focal ? ' ac' : '', ln = lines(p), y0 = r.y - r.h / 2 + 8;
        svgLab += `<g class="lab${ac}" data-for="${esc(p.id)}"><circle class="dt" cx="${F(a[0])}" cy="${F(a[1])}" r="${look.dot}"/>` +
          `<path class="ld" data-role="leader" data-for="${esc(p.id)}" d="M${F(a[0] + dir * (look.dot + 2))} ${F(a[1] + (r.l.yb - a[1]) * (look.dot + 2) / Math.max(1, Math.abs(xb - a[0])))}L${F(xb)} ${F(r.l.yb)}L${F(xc - dir * 8)} ${F(y0 + 8)}"/>` +
          `<text class="nm" x="${F(xc)}" y="${F(y0)}" dominant-baseline="central"${anc}>${esc(p.name)}</text>` +
          ln.map((t, i) => `<text class="nt" x="${F(xc)}" y="${F(y0 + 17 + 15 * i)}" dominant-baseline="central"${anc}>${esc(t)}</text>`).join('') + '</g>';
        maxY = Math.max(maxY, r.y + r.h / 2); if (dir > 0) rowsEnd = Math.max(rowsEnd, r.y + r.h / 2);
      }
    }
    if (hyb.length) { // номер на видимой части детали, строка «N Имя / пояснение» внизу правой колонки
      const seq = numberOrder(sc, spec), R = 11; let y = rowsEnd + 22;
      hyb.sort((a, b) => seq.indexOf(a) - seq.indexOf(b));
      for (const p of hyb) {
        const n = seq.indexOf(p) + 1, A = anchorsOf(p);
        const inside = (x, y_) => { let c = 0; for (let k = 0; k < 12; k++) { const t = k * 30 * RAD, f = top_(x + (R + 1) * Math.cos(t), y_ + (R + 1) * Math.sin(t)); if (f && f.part === p.id) c++; } return c >= 7; };
        const cx = A.reduce((a, q) => a + q[0], 0) / (A.length || 1), cy = A.reduce((a, q) => a + q[1], 0) / (A.length || 1);
        const ok = A.filter(a => inside(a[0], a[1]) && !nearStep(a[0], a[1], R + 3) && !nearFlow(a[0], a[1], R + 3)).sort((a, b) => Math.hypot(a[0] - cx, a[1] - cy) - Math.hypot(b[0] - cx, b[1] - cy))[0];
        if (!ok) { fail = { id: p.id, k: null, why: ['hybrid'] }; break; }
        const ac = p.id === sc.focal ? ' ac' : '', ln = lines(p);
        svgLab += `<g class="bal${ac}" data-for="${esc(p.id)}"><circle cx="${F(ok[0])}" cy="${F(ok[1])}" r="${R}"/><text x="${F(ok[0])}" y="${F(ok[1])}" text-anchor="middle" dominant-baseline="central">${n}</text></g>`;
        svgLab += `<g class="lab" data-for="${esc(p.id)}"><circle class="lgb" cx="${F(xCol - 14)}" cy="${F(y)}" r="9"/><text class="lgn" x="${F(xCol - 14)}" y="${F(y)}" text-anchor="middle" dominant-baseline="central">${n}</text><text class="nm" x="${F(xCol)}" y="${F(y)}" dominant-baseline="central">${esc(p.name)}</text>` +
          ln.map((t, i) => `<text class="nt" x="${F(xCol)}" y="${F(y + 17 + 15 * i)}" dominant-baseline="central">${esc(t)}</text>`).join('') + '</g>';
        const yEnd = y + 17 + 15 * Math.max(0, ln.length - 1) + 8; maxY = Math.max(maxY, yEnd); y = yEnd + 16;
      }
    }
    H = Math.ceil(maxY + 14);
  }
  if (numbered) {
    // номера одинаковые во всех видах и на всех ширинах (порядок по разнесённому виду); у каждого отдельного тела детали — свой кружок, у копий одного rep — один
    const R = 11, balloons = [], seq = numberOrder(sc, spec);
    const clearB = (x, y, r) => !balloons.some(b => Math.hypot(b.x - x, b.y - y) < b.r + r + 3) && !nearStep(x, y, r + 3) && !nearFlow(x, y, r + 3) && x > r + 2 && x < W - r - 2 && y > r + 2;
    const inside = (x, y, id, cl) => { for (let k = 0; k < 12; k++) { const t = k * 30 * RAD, f = top_(x + (R + 3) * Math.cos(t), y + (R + 3) * Math.sin(t)); if (!f || f.part !== id || (cl != null && f.cl !== cl)) return false; } return true; };
    const place = (p, n, cl, A) => {
      const id = p.id;
      if (!p.ghost && !p.at) {
        const cx = A.reduce((a, q) => a + q[0], 0) / (A.length || 1), cy = A.reduce((a, q) => a + q[1], 0) / (A.length || 1);
        let best = null, bd = 1e9;
        for (const a of A) if (clearB(a[0], a[1], R) && inside(a[0], a[1], id, cl)) { const d = Math.hypot(a[0] - cx, a[1] - cy); if (d < bd) { bd = d; best = { x: a[0], y: a[1] }; } }
        if (best) return { n, id, x: best.x, y: best.y, r: R, p };
      }
      let ext = null, ed = 1e9;
      const cand = A.length > 60 ? A.filter((q, i) => i % Math.ceil(A.length / 60) === 0) : A;
      for (const a of cand) for (let k = 0; k < 24; k++) for (let d = 20; d <= 140; d += 6) {
        if (d >= ed) break;
        const t = k * 15 * RAD, x = a[0] + d * Math.cos(t), y = a[1] + d * Math.sin(t);
        const freeAt = (xx, yy) => { const f = top_(xx, yy); return !f || under.has(f.part); };
        let ok = clearB(x, y, R) && freeAt(x, y);
        for (let j = 0; ok && j < 12; j++) { const u = j * 30 * RAD; if (!freeAt(x + (R + 3) * Math.cos(u), y + (R + 3) * Math.sin(u))) ok = false; }
        for (let tt = 5; ok && tt < d - R; tt += 2) { const xx = a[0] + tt * Math.cos(t), yy = a[1] + tt * Math.sin(t); if (others(xx, yy, id, tt < 9 ? .6 : 1.5)) ok = false; }
        if (ok) { ed = d; ext = { x, y, ax: a[0], ay: a[1] }; }
      }
      if (ext) return { n, id, x: ext.x, y: ext.y, r: R, ax: ext.ax, ay: ext.ay, p };
      if (p.ghost) return null;
      let half = null, hs = 0; // кружок частично на своей детали, но центр — на ней и ни на чём чужом
      for (const a of A) { if (balloons.some(b => Math.hypot(b.x - a[0], b.y - a[1]) < b.r + R + 3) || nearStep(a[0], a[1], R)) continue; let k = 0; for (let j = 0; j < 12; j++) { const u = j * 30 * RAD, f = top_(a[0] + (R + 1) * Math.cos(u), a[1] + (R + 1) * Math.sin(u)); if (f && f.part === id) k++; } if (k > hs) { hs = k; half = a; } }
      return half && hs >= 5 ? { n, id, x: half[0], y: half[1], r: R, p } : null;
    };
    seq.forEach((p, i) => {
      const n = i + 1, vol = cl => ord.filter(x => x.part === p.id && x.cl === cl).reduce((a, x) => a + (x.hi[0] - x.lo[0]) * (x.hi[1] - x.lo[1]) * (x.hi[2] - x.lo[2]), 0);
      let cls = [...new Set(ord.filter(x => x.part === p.id).map(x => x.cl))].sort((a, b) => vol(b) - vol(a));
      cls = cls.filter((c, j) => j === 0 || vol(c) >= .45 * vol(cls[0]));
      const rk = c => { const b = ord.filter(x => x.part === p.id && x.cl === c); return b.every(x => x.rn > 1 && x.si === b[0].si) ? 'r' + b[0].si : 'c' + c; }, seen = new Set(); // копии одного rep — один номер: на первой видимой копии
      let got = 0, thin = false;
      for (const cl of (p.ghost || p.at ? [null] : cls)) {
        if (cl != null && seen.has(rk(cl))) continue;
        let A = anchorsOf(p, cl);
        if (!A.length && !p.ghost && !p.at && !got) { A = anchors(p.id, cl, 1); if (A.length) thin = true; }
        if (!A.length) continue;
        if (!p.ghost && !p.at) thin = true; // деталь видна, номер может не поместиться — тогда «видна узкой полосой», не «не видна»
        if (got && A.length < 6) continue;
        const b = place(p, n, cl, A); if (b) { balloons.push(b); got++; if (cl != null) seen.add(rk(cl)); }
      }
      let note = p.note || '', hid = '';
      if (!got) {
        const cnt = {}; for (const x of ord.filter(x => x.part === p.id)) { const H_ = x.f.sil.map(X), b = bbox(H_), st_ = Math.max(1, (b[2] - b[0]) / 12, (b[3] - b[1]) / 12); for (let xx = b[0]; xx <= b[2]; xx += st_) for (let yy = b[1]; yy <= b[3]; yy += st_) if (pip(xx, yy, H_)) { const f = top_(xx, yy); if (f && f.part !== p.id) cnt[f.part] = (cnt[f.part] || 0) + 1; } }
        const top1 = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0], over = top1 && sc.parts.find(q => q.id === top1);
        hid = thin ? 'видна узкой полосой' : over && over.name ? `не видна: под «${over.name}»` : over ? 'не видна: закрыта другой деталью' : 'не видна на рисунке';
        warn.push('нет номера: ' + p.name);
      }
      legend.push({ n, id: p.id, name: p.name, note, hid, ac: p.id === sc.focal });
    });
    for (const b of balloons) {
      const ac = b.id === sc.focal ? ' ac' : '';
      if (b.ax != null) { const t = Math.atan2(b.y - b.ay, b.x - b.ax); svgLab += `<g class="lab${ac}" data-for="${esc(b.id)}"><circle class="dt" cx="${F(b.ax)}" cy="${F(b.ay)}" r="${look.dot}"/><path class="ld" data-role="leader" data-for="${esc(b.id)}" d="M${F(b.ax + (look.dot + 2) * Math.cos(t))} ${F(b.ay + (look.dot + 2) * Math.sin(t))}L${F(b.x - (b.r + 1) * Math.cos(t))} ${F(b.y - (b.r + 1) * Math.sin(t))}"/></g>`; }
      svgLab += `<g class="bal${ac}" data-for="${esc(b.id)}"><circle cx="${F(b.x)}" cy="${F(b.y)}" r="${b.r}"/><text x="${F(b.x)}" y="${F(b.y)}" text-anchor="middle" dominant-baseline="central">${b.n}</text></g>`;
    }
    if (mode === 'wide') { // номера на широком: легенда колонкой справа
      let y = figB[1] + 10;
      for (const l of legend) {
        const mw = Math.max(80, W - pad - xCol), wrapT = t => { if (m(t, NOTEPX) <= mw) return [t]; const o = []; let c = ''; for (const w_ of t.split(' ')) { if (c && m(c + ' ' + w_, NOTEPX) > mw) { o.push(c); c = w_; } else c = c ? c + ' ' + w_ : w_; } if (c) o.push(c); return o; };
        const subs = [].concat(...[l.note, l.hid].filter(Boolean).map((t, i) => wrapT(t).map(x => ({ t: x, h: i && l.hid === t })))).map(x => x.h ? '\u0000' + x.t : x.t);
        svgLab += `<g class="lab" data-for="${esc(l.id)}"><circle class="lgb" cx="${F(xCol - 14)}" cy="${F(y)}" r="9"/><text class="lgn" x="${F(xCol - 14)}" y="${F(y)}" text-anchor="middle" dominant-baseline="central">${l.n}</text><text class="nm" x="${F(xCol)}" y="${F(y)}" dominant-baseline="central">${esc(l.name)}</text>` +
          subs.map((t, i) => `<text class="nt${t[0] === '\u0000' ? ' hid' : ''}" x="${F(xCol)}" y="${F(y + 17 + 15 * i)}" dominant-baseline="central">${esc(t.replace('\u0000', ''))}</text>`).join('') + '</g>';
        y += 42 + 15 * Math.max(0, subs.length - 1);
      }
      legend.length = 0;
      H = Math.ceil(Math.max(figB[3], y - 20, ...balloons.map(b => b.y + b.r - 2)) + 14); // вынесенный номер под рисунком не обрезается
    } else H = Math.ceil(Math.max(figB[3], ...balloons.map(b => b.y + b.r)) + 12);
  }
  // тело SVG
  let body = '';
  const fl = spec.flow || [];
  const mixed = f => !!f.through || f.p.some(q => q[3] != null && q[3] !== (f.lv || 0));
  const tC = (m_, t, q) => `k${m_}${t}${q ? ' q' : ''}`;
  const liftPx = lv => (sc.lift[lv] || 0) * s;
  const flowPts = f => f.p.map(q => P([q[0], q[1], q[2] + (st === 'exp' ? sc.lift[q[3] != null ? q[3] : (f.lv || 0)] : 0)]));
  const arrowHead = (a, b, w, c) => { const t = Math.atan2(b[1] - a[1], b[0] - a[0]), L = 5 + w * 1.6, Wd = 3 + w;
    const p1 = [b[0] - L * Math.cos(t) + Wd * Math.sin(t), b[1] - L * Math.sin(t) - Wd * Math.cos(t)], p2 = [b[0] - L * Math.cos(t) - Wd * Math.sin(t), b[1] - L * Math.sin(t) + Wd * Math.cos(t)];
    return { head: `<polygon class="fh f-${c}" points="${F(b[0])},${F(b[1])} ${F(p1[0])},${F(p1[1])} ${F(p2[0])},${F(p2[1])}"/>`, end: [b[0] - (L - 1) * Math.cos(t), b[1] - (L - 1) * Math.sin(t)] }; };
  const drawSeg = (i, j) => {
    const f = fl[i], lv = f.lv || 0, pts = flowPts(f), c = f.c || 'data', w = f.w || 1.8, a = pts[j - 1]; let b = pts[j], head = '';
    if (j === pts.length - 1 && f.arrow !== false) { const ah = arrowHead(a, b, w, c); head = ah.head; b = ah.end; }
    const d = `M${F(a[0])} ${F(a[1])}L${F(b[0])} ${F(b[1])}`;
    return `<g class="lift fl" data-flow="${i}" style="--d:${F(liftPx(lv))}px;--o:${sc.maxLv - lv}"><path class="fc" style="stroke-width:${F(w + 2.4)}" d="${d}"/><path class="fp f-${c}${f.dash ? ' dsh' : ''}" style="stroke-width:${F(w)}" d="${d}"/>${head}</g>`;
  };
  const drawMixed = i => {
    const f = fl[i], pts = flowPts(f), c = f.c || 'data', w = f.w || 1.8; let head = '', P2 = pts.slice();
    if (f.arrow !== false) { const ah = arrowHead(pts[pts.length - 2], pts[pts.length - 1], w, c); head = ah.head; P2[P2.length - 1] = ah.end; }
    const d = 'M' + P2.map(q => F(q[0]) + ' ' + F(q[1])).join('L');
    return `<g class="fl fx" data-flow="${i}"><path class="fc" style="stroke-width:${F(w + 2.4)}" d="${d}"/><path class="fp f-${c}${f.dash ? ' dsh' : ''}" style="stroke-width:${F(w)}" d="${d}"/>${head}</g>`;
  };
  // трассы разнесения: вертикали от крайних точек верхних уровней к нижним
  if (st === 'exp' && sc.maxLv > 0 && spec.traces !== false) {
    let tr = '';
    for (const p of sc.parts) {
      if (!p.lv || p.ghost) continue;
      const ss = S.filter(x => x.part === p.id && x.k === 0 && x.si === 0)[0]; if (!ss) continue;
      const b = ss.B, lo = b.reduce((a, q) => pr(q)[0] < pr(a)[0] ? q : a), hi = b.reduce((a, q) => pr(q)[0] > pr(a)[0] ? q : a);
      const below = sc.lift[p.lv - 1] - sc.lift[p.lv];
      for (const q of [lo, hi]) { const a = P(q), c = P([q[0], q[1], q[2] + below]); tr += `M${F(a[0])} ${F(a[1])}V${F(c[1])}`; }
    }
    if (tr) body += `<path class="tr" d="${tr}"/>`;
  }
  ordAll.forEach((sd, k) => {
    if (sd.seg) { body += drawSeg(sd.seg.i, sd.seg.j); return; }
    const f = sd.f, g = sd.ghost, mm = sd.m, pp = sc.parts.find(q => q.id === sd.part) || {}, qt = !!(pp.quiet || (pp.quiet !== 0 && (pp.tray || pp.under || (pp.solids || []).some(q => q.tray))) && sd.part !== sc.focal);
    let h = `<g class="sd lift${g ? ' gh' : ''}${sd.part === sc.focal ? ' fo' : ''}" data-part="${esc(sd.part)}"${(sc.parts.find(q => q.id === sd.part) || {}).plain ? ' data-plain="1"' : ''}${(sc.parts.find(q => q.id === sd.part) || {}).under ? ' data-under="1"' : ''} style="--d:${F(st === 'exp' ? liftPx(sd.lv) : 0)}px;--o:${sc.maxLv - sd.lv}">`;
    if (!g) {
      for (const q of f.sides) h += `<polygon class="${tC(mm, q.t, qt)}" points="${q.P.map(X).map(p => F(p[0]) + ',' + F(p[1])).join(' ')}"/>`;
      h += `<polygon class="${tC(mm, f.cap.t, qt)}${look.outline ? ' ed' : ''}" points="${f.cap.P.map(X).map(p => F(p[0]) + ',' + F(p[1])).join(' ')}"/>`;
      if (look.outline) for (const e of f.edges) { const a = X(e[0]), b = X(e[1]); h += `<path class="ed" d="M${F(a[0])} ${F(a[1])}L${F(b[0])} ${F(b[1])}"/>`; }
      const dh = details(sd, P, s, mm); if (dh) h += `<g class="det">${dh}</g>`;
    }
    h += `<polygon class="${g ? 'gs' : 'sl'}${qt ? ' q' : ''}" points="${f.sil.map(X).map(p => F(p[0]) + ',' + F(p[1])).join(' ')}"/></g>`;
    body += h;
  });
  fl.forEach((f, i) => { if (mixed(f) && !(st === 'asm' && f.through && !anchors(f.through, null, 1).length)) body += drawMixed(i); });
  if (!numbered && !hyb.length) for (const q of steps) svgLab += `<g class="stp"><circle cx="${F(q.x)}" cy="${F(q.y)}" r="${q.r}"/><text x="${F(q.x)}" y="${F(q.y)}" text-anchor="middle" dominant-baseline="central">${q.n}</text></g>`;
  if (!H) H = Math.ceil(figB[3] + 14);
  const css = cssFor(look, th, ink, M);
  return {
    fail, colW, span: Math.max(...sc.base.map(x => (x.hi[0] - x.lo[0] + x.hi[1] - x.lo[1]) / 2)), W, H, mode: numbered ? (mode === 'wide' ? 'wide-num' : 'narrow') : hyb.length ? 'wide-mix' : mode, s, warn, legend, steps: (spec.steps || []).map((q, i) => ({ n: i + 1, t: q.t })),
    css, body, labels: svgLab, lift: sc.lift.map(v => v * s), liftU: sc.lift, maxLv: sc.maxLv,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" class="fig" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img"><title>${esc(spec.title || '')}</title><desc>${esc(spec.desc || '')}</desc><g class="body">${body}</g><g class="labs">${svgLab}</g></svg>`
  };
}
function details(sd, P, s, mm) {
  let h = '';
  const x1 = sd.hi[0], y1 = sd.hi[1], z1 = sd.hi[2], dz = sd.dz || 0;
  for (const d of sd.det) {
    const f = d.f || 't', zf = d.z != null ? d.z + dz : z1;
    const map = (u, v) => f === 't' ? [u, v, zf] : f === 'l' ? [u, d.y != null ? d.y : y1, v + dz] : [d.x != null ? d.x : x1, u, v + dz];
    const poly = (Q, cls) => `<polygon class="${cls}" points="${Q.map(q => P(map(q[0], q[1]))).map(p => F(p[0]) + ',' + F(p[1])).join(' ')}"/>`;
    const tn = f === 't' ? 0 : f === 'l' ? 1 : 3;
    const fill = m_ => `k${m_}${tn}`;
    const circ = (u, v, r, cls) => {
      if (f === 't') { const c = P(map(u, v)); return `<ellipse class="${cls}" cx="${F(c[0])}" cy="${F(c[1])}" rx="${F(r * Math.SQRT2 * s)}" ry="${F(r / Math.SQRT2 * s)}"/>`; }
      return poly(ringCircle(u, v, r, 10), cls);
    };
    if (d.grid) { const [u0, v0, u1, v1, stp, r] = d.grid; const rr = r || stp * .28; for (let u = u0 + stp / 2; u < u1; u += stp) for (let v = v0 + stp / 2; v < v1; v += stp) h += circ(u, v, rr, d.m ? fill(d.m) : 'dg'); }
    if (d.rect) { const [u0, v0, u1, v1] = d.rect; h += poly(ringRect(u0, v0, u1, v1, d.r || 0), d.m ? fill(d.m) + (d.line ? ' dl' : '') : 'dl'); }
    if (d.dot) { const [u, v, r] = d.dot; h += circ(u, v, r, fill(d.m || 'dark')); }
    if (d.line) { const L = d.line; if (L.length >= 4 && !d.rect) { let p = 'M'; for (let i = 0; i < L.length; i += 2) { const q = P(map(L[i], L[i + 1])); p += (i ? 'L' : '') + F(q[0]) + ' ' + F(q[1]); } h += `<path class="dl${d.c ? ' f-' + d.c : ''}"${d.w ? ` style="stroke-width:${d.w}"` : ''} d="${p}"/>`; } }
    if (d.bars) {
      const [u0, v0, u1, v1, n, dir] = d.bars, alongU = dir !== 'v', len = alongU ? u1 - u0 : v1 - v0, pitch = len / n, bw = pitch * (d.fill || .55);
      for (let i = 0; i < n; i++) { const a = (alongU ? u0 : v0) + i * pitch + (pitch - bw) / 2; h += poly(alongU ? [[a, v0], [a + bw, v0], [a + bw, v1], [a, v1]] : [[u0, a], [u1, a], [u1, a + bw], [u0, a + bw]], fill(d.m || 'metal')); }
    }
    if (d.print) {
      const [u0, v0, u1, v1, n] = d.print, rows = n || 3, stp = (v1 - v0) / rows; let seed = 7;
      for (let i = 0; i < rows; i++) { seed = (seed * 9301 + 49297) % 233280; const ln = (u1 - u0) * (.45 + .55 * seed / 233280); const v = v0 + stp * (i + .5); const a = P(map(u0, v)), b = P(map(u0 + ln, v)); h += `<path class="dp" d="M${F(a[0])} ${F(a[1])}L${F(b[0])} ${F(b[1])}"/>`; }
    }
    if (d.code) {
      const [u0, v0, u1, v1] = d.code; let u = u0, seed = 3;
      while (u < u1) { seed = (seed * 9301 + 49297) % 233280; const w = (u1 - u0) * (.012 + .03 * (seed % 3)); if (u + w > u1) break; h += poly([[u, v0], [u + w, v0], [u + w, v1], [u, v1]], fill('dark')); u += w * 2.1; }
    }
  }
  return h;
}
function cssFor(look, th, ink, M) {
  let c = '';
  const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.substr(i, 2), 16) * (1 - t) + parseInt(b.substr(i, 2), 16) * t).toString(16).padStart(2, '0')).join('');
  for (const m in M) M[m].forEach((v, i) => { const qv = mix(v.slice(0, 7), ink.bg, th === 'dark' ? .45 : .5); c += `.k${m}${i}{fill:${v};stroke:${v};stroke-width:.4}.k${m}${i}.q{fill:${qv};stroke:${qv}}`; });
  const sil = look.sil, ed = look.edge;
  c += `.sl{fill:none;stroke:${look.outline ? ink.ink : (th === 'dark' ? 'rgba(220,226,229,.34)' : 'rgba(29,40,51,.62)')};stroke-width:${look.outline ? sil : 1};stroke-linejoin:round}` +
    `.sl.q{stroke:${th === 'dark' ? 'rgba(201,208,211,.4)' : 'rgba(34,40,44,.42)'};stroke-width:${look.outline ? .8 : .7}}` +
    `.sd.fo .sl{stroke:${ink.acc};stroke-width:1.7}` + `.gs{fill:none;stroke:${ink.ink2};stroke-width:.9;stroke-dasharray:9 3 2 3 2 3}` +
    `.ed{stroke:${th === 'dark' ? 'rgba(232,225,211,.28)' : 'rgba(43,42,39,.28)'};stroke-width:${ed};fill-opacity:1}` + `path.ed{fill:none}` +
    `.dg{fill:${th === 'dark' ? '#6A747A' : '#A9B2AE'};stroke:none}.dl{fill:none;stroke:${th === 'dark' ? 'rgba(220,226,229,.5)' : 'rgba(34,40,44,.5)'};stroke-width:${look.det}}` +
    `polygon.dl{fill:none}.dp{fill:none;stroke:${th === 'dark' ? 'rgba(220,226,229,.38)' : 'rgba(34,40,44,.32)'};stroke-width:1.2;stroke-linecap:round}` +
    `.tr{fill:none;stroke:${ink.ink2};stroke-opacity:.55;stroke-width:.6;stroke-dasharray:3 3}` +
    `.fc{fill:none;stroke:${ink.bg};stroke-opacity:1;stroke-linejoin:round;stroke-linecap:round}.fp{fill:none;stroke-linejoin:round;stroke-linecap:round}.fp.dsh{stroke-dasharray:4 3}.fh{stroke:none}` +
    `.f-data{stroke:${ink.data}}.fh.f-data{fill:${ink.data}}.f-acc{stroke:${ink.accF}}.fh.f-acc{fill:${ink.accF}}.f-water{stroke:${ink.water}}.fh.f-water{fill:${ink.water}}.f-hot{stroke:${ink.hot}}.fh.f-hot{fill:${ink.hot}}.f-ink{stroke:${ink.ink2}}.fh.f-ink{fill:${ink.ink2}}` +
    `.dt{fill:${ink.lead};stroke:none}.ld{fill:none;stroke:${look === LOOKS.sci ? ink.ink2 : ink.lead};stroke-width:${look === LOOKS.sci ? .9 : .75}}` +
    `.ac .dt{fill:${ink.acc}}.ac .ld{stroke:${ink.acc}}` +
    `.nm{font-size:14px;font-weight:500;fill:${ink.name}}.nt{font-size:12px;font-weight:400;fill:${ink.note}}.nt.hid{font-style:italic}` +
    `.bal circle{fill:${ink.paper};stroke:${ink.ink};stroke-width:1}.bal text,.lgn{font-size:12px;font-weight:500;fill:${ink.name}}.bal.ac circle{stroke:${ink.acc};stroke-width:1.6}` +
    `.lgb{fill:${ink.paper};stroke:${ink.ink2};stroke-width:.8}` +
    `.stp circle{fill:${ink.accF};stroke:${ink.paper};stroke-width:1.5}.stp text{font-size:12px;font-weight:500;fill:#1A1D1F}` +
    '';
  return c;
}

/* ---------- DOM: Shadow DOM, тема, ширина, движение, телефон ---------- */
const BASE_CSS = `:host{display:block;width:100%;min-width:0;max-width:100%}
.r{all:initial;display:block;box-sizing:border-box;width:100%;font-family:var(--font-sans,system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif);font-size:14px;line-height:1.4;letter-spacing:normal;word-spacing:normal;text-transform:none;text-align:left;color:var(--vk-t1);-webkit-text-size-adjust:100%}
.r *{box-sizing:border-box}
svg.fig{display:block;overflow:visible;width:auto;max-width:none;height:auto}
svg.fig text{font-family:inherit;letter-spacing:normal;word-spacing:normal}
.sd{cursor:default}.r.ask .sd,.r.ask .lab{cursor:pointer}
.sd.hl .sl{stroke:var(--vk-t1);stroke-width:2.2}
@media (prefers-reduced-motion:no-preference){
.r.anim .lift{animation:vkxL .95s cubic-bezier(.22,1,.36,1) both;animation-delay:calc(var(--o,0)*90ms + 150ms)}
.r.anim .labs,.r.anim .tr,.r.anim .fx{animation:vkxF .28s calc(1.15s + var(--mo,0)*90ms) both}
.r.col .lift{animation:vkxC .55s cubic-bezier(.65,0,.35,1) forwards}
.r.col .labs,.r.col .tr,.r.col .fx{opacity:0}}
@keyframes vkxL{from{transform:translateY(var(--d))}}
@keyframes vkxC{to{transform:translateY(var(--d))}}
@keyframes vkxF{from{opacity:0}}
.leg{list-style:none;margin:10px 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:8px 16px}
.leg li{display:flex;gap:8px;align-items:flex-start;margin:0;padding:0;font-size:14px;line-height:1.35;overflow-wrap:anywhere;min-width:0}.leg li>span:last-child{min-width:0}.leg .hid{font-style:italic}
.leg .n{flex:0 0 22px;height:22px;border-radius:11px;border:1px solid var(--vk-t2);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:500;color:var(--vk-t1)}
.leg .ac .n{border-color:var(--vk-acc);border-width:1.6px}
.leg b{display:block;font-weight:500;font-size:14px;color:var(--vk-t1)}.leg span.d{display:block;font-size:13px;color:var(--vk-t2)}
.stl{margin:10px 0 0;padding:0;font-size:13px;line-height:1.5;color:var(--vk-t2);display:flex;flex-wrap:wrap;gap:4px 14px;overflow-wrap:anywhere}
.stl span{display:inline-flex;align-items:center;gap:6px}.stl i{font-style:normal;display:inline-flex;width:20px;height:20px;border-radius:10px;background:var(--vk-accf);color:var(--vk-on);font-size:12px;font-weight:500;align-items:center;justify-content:center}
.bar{display:flex;justify-content:flex-start;margin:10px 0 0}
.bar button{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;gap:8px;min-height:44px;min-width:44px;padding:0 16px;border:1px solid var(--vk-b);border-radius:8px;font:inherit;font-size:13px;color:var(--vk-t1);cursor:pointer;background:transparent}
.bar button:hover{background:var(--vk-hov)}.bar button:focus-visible{outline:2px solid var(--vk-acc);outline-offset:2px}
.bar svg{display:block;width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.6}`;
function boxCap(host) { // ширина ближайшего блочного предка (inline-block/inline-flex родитель меряется по содержимому — по нему не равняемся)
  for (let e = host.parentElement; e; e = e.parentElement) { const cs = getComputedStyle(e); if (/^inline|contents/.test(cs.display)) continue; const w = e.clientWidth - parseFloat(cs.paddingLeft || 0) - parseFloat(cs.paddingRight || 0); if (w > 40) return w; }
  return 1e9;
}
function isDark(el) {
  const d = document.documentElement.dataset, mm = d.mode || d.theme;
  if (mm === 'dark' || mm === 'light') return mm === 'dark';
  try { const c = getComputedStyle(el).color.match(/[\d.]+/g); if (c) { const L = (+c[0] * .2126 + +c[1] * .7152 + +c[2] * .0722) / 255; return L > .55; } } catch (e) { }
  return matchMedia('(prefers-color-scheme: dark)').matches;
}
function mount(target, spec, opt) {
  opt = opt || {};
  const host = typeof target === 'string' ? document.querySelector(target) : target;
  if (!host) { console.error(`VKAxon: контейнер «${target}» не найден — схема не нарисована`); return null; }
  spec = sanitize(spec || {}); spec.__err.forEach(e => console.error('VKAxon: ' + e));
  const root = host.shadowRoot || host.attachShadow({ mode: 'open' });
  const R = document.createElement('div'); R.className = 'r';
  root.innerHTML = ''; const st = document.createElement('style'); st.textContent = BASE_CSS; root.appendChild(st); root.appendChild(R);
  const mqR = matchMedia('(prefers-reduced-motion: reduce)');
  let state = 'exp', first = !mqR.matches && opt.animate !== false, lastW = 0, dark = null, measure = null, out = null;
  const canAsk = () => typeof G.sendPrompt === 'function' && spec.ask !== false;
  function draw(animate) {
    const vw = (document.documentElement.clientWidth || innerWidth || 680) - 8;
    let W = Math.floor(opt.width || R.clientWidth || host.clientWidth || (host.parentElement && host.parentElement.clientWidth) || vw);
    W = Math.min(W, vw, Math.floor(boxCap(host)));
    if (W < 40) return;
    lastW = W; dark = isDark(host);
    if (!measure) { const fam = getComputedStyle(R).fontFamily || 'sans-serif'; measure = makeMeasure(fam); }
    out = render(spec, { W, theme: dark ? 'dark' : 'light', state, measure, mode: opt.mode || 'auto' });
    const ink = INK[dark ? 'dark' : 'light'];
    st.textContent = BASE_CSS + `.r{--vk-t1:${ink.name};--vk-t2:${ink.note};--vk-acc:${ink.acc};--vk-accf:${ink.accF};--vk-on:#1A1D1F;--vk-b:${dark ? 'rgba(255,255,255,.22)' : 'rgba(0,0,0,.2)'};--vk-hov:${dark ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.05)'}}` + out.css.replace(/(^|\})([^{}]+)\{/g, (a, b, sel) => b + sel.split(',').map(x => '.r ' + x.trim()).join(',') + '{');
    let html = out.svg;
    if (out.legend.length) html += `<ol class="leg">${out.legend.map(l => `<li class="${l.ac ? 'ac' : ''}" data-for="${esc(l.id)}"><span class="n">${l.n}</span><span><b>${esc(l.name)}</b>${l.note ? `<span class="d">${esc(l.note)}</span>` : ''}${l.hid ? `<span class="d hid">${esc(l.hid)}</span>` : ''}</span></li>`).join('')}</ol>`;
    if (out.steps.length) html += out.mode !== 'wide' ? `<div class="stl"><span>${esc(spec.stepsTitle || 'Путь')}: ${out.steps.map(q => esc(q.t)).join(' → ')}</span></div>` : `<div class="stl">${spec.stepsTitle ? `<span>${esc(spec.stepsTitle)}:</span>` : ''}${out.steps.map(q => `<span><i>${q.n}</i>${esc(q.t)}</span>`).join('')}</div>`;
    if (out.maxLv > 0 && opt.toggle !== false) html += `<div class="bar"><button type="button" class="tg" aria-pressed="${state === 'asm'}">${ICON[state === 'exp' ? 'in' : 'out']}<span>${state === 'exp' ? 'Собрать' : 'Разнести'}</span></button></div>`;
    R.className = 'r' + (dark ? ' dk' : '') + (canAsk() ? ' ask' : '') + (animate && !mqR.matches ? ' anim' : '');
    R.style.setProperty('--mo', out.maxLv);
    R.innerHTML = html;
    const tg = R.querySelector('.tg'); if (tg) tg.onclick = toggle;
    if (spec.look === 'sketch') sketch(R.querySelector('svg.fig'), dark);
    R.querySelectorAll('[data-part],[data-for]').forEach(e => {
      const id = e.getAttribute('data-part') || e.getAttribute('data-for');
      e.addEventListener('pointerenter', () => R.querySelectorAll(`.sd[data-part="${CSS.escape(id)}"]`).forEach(x => x.classList.add('hl')));
      e.addEventListener('pointerleave', () => R.querySelectorAll('.sd.hl').forEach(x => x.classList.remove('hl')));
      e.addEventListener('click', () => { const p = spec.parts.find(q => q.id === id); if (p && canAsk() && p.name) G.sendPrompt(p.ask || `Расскажи подробнее про «${p.name}»${spec.title ? ' — ' + spec.title : ''}`); });
    });
  }
  function toggle() {
    if (mqR.matches) { state = state === 'exp' ? 'asm' : 'exp'; draw(false); return; }
    if (state === 'exp') { R.classList.remove('anim'); void R.offsetWidth; R.classList.add('col'); setTimeout(() => { state = 'asm'; draw(false); }, 600); }
    else { state = 'exp'; draw(true); }
  }
  draw(first);
  let tm = 0;
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => { const w = Math.floor(R.clientWidth); if (Math.abs(w - lastW) > 2) { clearTimeout(tm); tm = setTimeout(() => draw(false), 60); } }) : null;
  if (ro) ro.observe(R);
  const re = () => { if (isDark(host) !== dark) draw(false); };
  new MutationObserver(re).observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode', 'data-theme', 'class', 'style'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener && matchMedia('(prefers-color-scheme: dark)').addEventListener('change', re);
  const api = { redraw: draw, get out() { return out; }, spec, root, toggle, get state() { return state; } };
  host.__vkaxon = api; (G.__vkaxon = G.__vkaxon || []).push(api);
  return api;
}
/* облик «набросок»: контуры и путь пером rough.js поверх той же геометрии (текст не трогаем) */
const ROUGH_URL = 'https://cdn.jsdelivr.net/npm/roughjs@4.6.6/bundled/rough.js';
let roughP = null;
function sketch(svg, dark) {
  if (!svg) return;
  const go = () => {
    if (!G.rough) return;
    const rc = G.rough.svg(svg), ink = dark ? '#C9D0D3' : '#22282C'; let seed = 11;
    const pts = p => [...p.points].map(q => [q.x, q.y]);
    svg.querySelectorAll('.sd polygon[class^="k"]').forEach(p => { const cs = getComputedStyle(p), tn = (p.getAttribute('class') || '').match(/(\d)/); const dark3 = tn && +tn[1] >= 2;
      const n = rc.polygon(pts(p), { stroke: 'none', fill: cs.fill, fillStyle: dark3 ? 'hachure' : 'solid', hachureAngle: 60, hachureGap: 2.6, fillWeight: .8, roughness: 1.1, seed: seed++ });
      if (dark3) { p.style.fillOpacity = '.55'; p.after(n); } else p.replaceWith(n); });
    svg.querySelectorAll('polygon.sl').forEach(p => { const n = rc.polygon(pts(p), { stroke: ink, strokeWidth: 1.15, roughness: 1.5, bowing: 1.1, seed: seed++, fill: 'none' }); n.setAttribute('class', 'rgh'); p.replaceWith(n); });
    svg.querySelectorAll('path.fp').forEach(p => { const d = p.getAttribute('d'); const n = rc.path(d, { stroke: getComputedStyle(p).stroke, strokeWidth: parseFloat(getComputedStyle(p).strokeWidth) || 1.8, roughness: 1.2, seed: seed++ }); p.replaceWith(n); });
  };
  if (G.rough) go(); else { roughP = roughP || new Promise((ok, no) => { const sc = document.createElement('script'); sc.src = ROUGH_URL; sc.onload = ok; sc.onerror = no; document.head.appendChild(sc); }); roughP.then(go, () => { }); }
}
const ICON = {
  in: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 9.5h11M2.5 12.5h11M8 2v5M5.8 4.8 8 7l2.2-2.2"/></svg>',
  out: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 3h11M2.5 13h11M8 5.5v5M5.8 7.7 8 5.5l2.2 2.2"/></svg>'
};
/* для экспорта PNG без браузера: полный SVG с фоном и стилями */
function toSVG(spec, o) {
  o = Object.assign({ W: 680, theme: 'light' }, o || {});
  const r = render(spec, o), ink = INK[o.theme === 'dark' ? 'dark' : 'light'];
  const fam = o.font || 'Inter, DejaVu Sans, sans-serif';
  let leg = '', y = r.H + 6;
  for (const l of r.legend) { leg += `<g><circle cx="${o.pad || 24}" cy="${y + 10}" r="10" style="fill:none;stroke:${ink.note}"/><text class="lgn" x="${o.pad || 24}" y="${y + 10}" text-anchor="middle" dominant-baseline="central">${l.n}</text><text class="nm" x="${(o.pad || 24) + 18}" y="${y + 4}" dominant-baseline="central">${esc(l.name)}</text>${l.note ? `<text class="nt" x="${(o.pad || 24) + 18}" y="${y + 21}" dominant-baseline="central">${esc(l.note)}</text>` : ''}</g>`; y += 40; }
  let sx = o.pad || 24;
  if (r.steps.length && r.mode !== 'wide') { y += 8; const words = ((spec.stepsTitle || 'Путь') + ': ' + r.steps.map(q => q.t).join(' → ')).split(' '); let line = ''; for (const w of words) { if (estimate(line + ' ' + w, 13) > r.W - 2 * (o.pad || 24) && line) { leg += `<text class="nt" style="font-size:13px" x="${o.pad || 24}" y="${y + 10}" dominant-baseline="central">${esc(line)}</text>`; y += 20; line = w; } else line = line ? line + ' ' + w : w; } leg += `<text class="nt" style="font-size:13px" x="${o.pad || 24}" y="${y + 10}" dominant-baseline="central">${esc(line)}</text>`; y += 28; }
  else if (r.steps.length) { y += 8; for (const q of r.steps) { leg += `<circle cx="${sx + 10}" cy="${y + 10}" r="10" style="fill:${ink.accF}"/><text class="nm" style="font-size:12px;fill:#1A1D1F" x="${sx + 10}" y="${y + 10}" text-anchor="middle" dominant-baseline="central">${q.n}</text><text class="nt" x="${sx + 25}" y="${y + 10}" dominant-baseline="central">${esc(q.t)}</text>`; sx += 25 + estimate(q.t, 12) + 22; if (sx > r.W - 120) { sx = o.pad || 24; y += 28; } } y += 28; }
  const H = Math.ceil(y + 6);
  return { W: r.W, H, mode: r.mode, svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${r.W}" height="${H}" viewBox="0 0 ${r.W} ${H}"><style>text{font-family:${fam}}${r.css}</style><rect width="100%" height="100%" fill="${ink.bg}"/>${r.body}${r.labels}${leg}</svg>` };
}
const VKAxon = { version: VER, render, mount, toSVG, estimate, pr, faces, build };
if (typeof module !== 'undefined' && module.exports) module.exports = VKAxon; else G.VKAxon = VKAxon;
})(typeof window !== 'undefined' ? window : globalThis);
