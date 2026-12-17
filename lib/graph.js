/* vk graph 2.0 — граф связей > 6 узлов: раскладка ELK (layered, ортогональные связи), свой облик, телефон.
   Claude пишет узлы, связи, группы; размеры узлов библиотека меряет по тексту сама (ELK ширину текста не знает).
   ELK подгружается с jsDelivr по закреплённой версии; не загрузился — простая слоистая раскладка внутри. MIT. */
(function (G) {
'use strict';
const ELK_URL = 'https://cdn.jsdelivr.net/npm/elkjs@0.12.2/lib/elk.bundled.js';
const ROUGH_URL = 'https://cdn.jsdelivr.net/npm/roughjs@4.6.6/bundled/rough.js';
const F = n => (Math.round(n * 10) / 10).toString();
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const RAMP = { // заливка, штрих, имя, пояснение — светлая / тёмная (как рампы хоста)
  light: { gray: ['#F1EFE8', '#5F5E5A', '#2C2C2A', '#5F5E5A'], blue: ['#E6F1FB', '#185FA5', '#0C447C', '#185FA5'], teal: ['#E1F5EE', '#0F6E56', '#085041', '#0F6E56'],
    amber: ['#FAEEDA', '#BA7517', '#633806', '#854F0B'], coral: ['#FAECE7', '#993C1D', '#712B13', '#993C1D'], green: ['#EAF3DE', '#3B6D11', '#27500A', '#3B6D11'], red: ['#FCEBEB', '#A32D2D', '#791F1F', '#A32D2D'] },
  dark: { gray: ['#444441', '#B4B2A9', '#F1EFE8', '#C9C7BE'], blue: ['#0C447C', '#85B7EB', '#E6F1FB', '#B5D4F4'], teal: ['#085041', '#5DCAA5', '#E1F5EE', '#9FE1CB'],
    amber: ['#633806', '#EF9F27', '#FAEEDA', '#FAC775'], coral: ['#712B13', '#F0997B', '#FAECE7', '#F5C4B3'], green: ['#27500A', '#97C459', '#EAF3DE', '#C0DD97'], red: ['#791F1F', '#F09595', '#FCEBEB', '#F7C1C1'] }
};
const INK = { light: { edge: '#73726C', lab: '#5F5E5A', grp: 'rgba(0,0,0,.035)', grpS: 'rgba(0,0,0,.18)', grpT: '#5F5E5A', bg: '#FFFFFF', t1: '#1F1F1D', t2: '#5F5E5A' },
  dark: { edge: '#A3A199', lab: '#B4B2A9', grp: 'rgba(255,255,255,.04)', grpS: 'rgba(255,255,255,.2)', grpT: '#B4B2A9', bg: '#191919', t1: '#EFEFEF', t2: '#B4B2A9' } };
function estimate(t, px, w) { let s = 0; for (const ch of String(t)) { const c = ch.codePointAt(0); s += ch === ' ' ? .28 : /[0-9]/.test(ch) ? .58 : c >= 0x410 && c <= 0x42F ? .70 : c >= 0x430 && c <= 0x44F ? .585 : /[A-Z]/.test(ch) ? .66 : /[a-z]/.test(ch) ? .53 : .45; } return s * px * (w >= 500 ? 1.035 : 1); }
function makeMeasure(fam) { try { const c = document.createElement('canvas').getContext('2d'); return (t, px, w) => { c.font = `${w || 400} ${px}px ${fam}`; return c.measureText(String(t)).width; }; } catch (e) { return estimate; } }
function wrap(t, px, w, maxW, m) { if (!t) return []; if (m(t, px, w) <= maxW) return [t]; const out = []; let a = ''; for (const x of t.split(' ')) { const b = a ? a + ' ' + x : x; if (m(b, px, w) > maxW && a) { out.push(a); a = x; } else a = b; } if (a) out.push(a); return out; }
const LOADS = {};
function loadScript(url) { return LOADS[url] || (LOADS[url] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = url; s.onload = ok; s.onerror = no; document.head.appendChild(s); })); }

/* размеры узлов по тексту; maxW — перенос строк на узком экране */
function sizeNodes(spec, m, maxW) {
  return spec.nodes.map(n => {
    const nm = wrap(n.name, 14, 500, maxW - 24, m), nt = wrap(n.note || '', 12, 400, maxW - 24, m);
    const w = Math.ceil(Math.max(...nm.map(t => m(t, 14, 500)), ...nt.map(t => m(t, 12, 400)), 40) + 26);
    const h = 14 + nm.length * 18 + nt.length * 15 + (nt.length ? 2 : 0);
    return { id: n.id, n, nm, nt, w, h: Math.max(38, h) };
  });
}
async function elkLayout(spec, sizes, dir, m, tight) {
  const ELKc = G.ELK; const elk = new ELKc();
  const groups = spec.groups || [];
  const node = s => ({ id: s.id, width: s.w, height: s.h });
  const children = sizes.filter(s => !s.n.g).map(node);
  for (const g of groups) children.push({ id: 'g:' + g.id, labels: [{ text: g.name || '', width: Math.ceil(m(g.name || '', 12, 500)) + 8, height: 18 }], layoutOptions: { 'elk.padding': '[top=34,left=14,bottom=14,right=14]', 'elk.nodeLabels.placement': '[H_LEFT, V_TOP, INSIDE]' }, children: sizes.filter(s => s.n.g === g.id).map(node) });
  const edges = (spec.edges || []).map((e, i) => ({ id: 'e' + i, sources: [e[0]], targets: [e[1]], labels: e[2] ? [{ text: e[2], width: Math.ceil(m(e[2], 12, 400)) + 8, height: 16 }] : [] }));
  const g = { id: 'root', layoutOptions: { 'elk.algorithm': 'layered', 'elk.direction': dir, 'elk.edgeRouting': 'ORTHOGONAL', 'elk.hierarchyHandling': 'INCLUDE_CHILDREN',
    'elk.layered.spacing.nodeNodeBetweenLayers': tight ? '36' : '44', 'elk.spacing.nodeNode': tight ? '12' : '22', 'elk.spacing.edgeNode': tight ? '8' : '14', 'elk.spacing.edgeEdge': tight ? '6' : '10', 'elk.layered.spacing.edgeNodeBetweenLayers': '16',
    'elk.edgeLabels.placement': 'CENTER', 'elk.layered.nodePlacement.strategy': 'BRANDES_KOEPF', 'elk.layered.nodePlacement.bk.fixedAlignment': 'BALANCED', 'elk.layered.crossingMinimization.strategy': 'LAYER_SWEEP', 'elk.padding': '[top=4,left=4,bottom=4,right=4]', 'elk.json.edgeCoords': 'ROOT', 'elk.json.shapeCoords': 'ROOT' }, children, edges };
  const r = await elk.layout(g);
  const pos = {}, grp = [], E = [];
  const walk = (n, ox, oy) => { for (const c of n.children || []) { const x = c.x, y = c.y; if (c.id.startsWith('g:')) { grp.push({ id: c.id.slice(2), x, y, w: c.width, h: c.height }); walk(c, x, y); } else pos[c.id] = { x, y, w: c.width, h: c.height }; } };
  walk(r, 0, 0);
  const collectE = (n, ox, oy) => { for (const e of n.edges || []) { const i = +e.id.slice(1); for (const s of e.sections || []) { const P = [s.startPoint, ...(s.bendPoints || []), s.endPoint].map(p => [ox + p.x, oy + p.y]); const L = (e.labels || [])[0]; E.push({ i, P, lab: L ? { x: ox + L.x, y: oy + L.y, w: L.width, h: L.height, t: L.text } : null }); } } for (const c of n.children || []) if (c.children) collectE(c, 0, 0); };
  collectE(r, 0, 0);
  return { pos, grp, E, W: r.width, H: r.height };
}
/* запасная раскладка без ELK: слои по самому длинному пути, порядок по барицентру, связи коленом */
function simpleLayout(spec, sizes, dir) {
  const ids = sizes.map(s => s.id), S = Object.fromEntries(sizes.map(s => [s.id, s])), out = {}, inn = {};
  ids.forEach(i => { out[i] = []; inn[i] = []; }); (spec.edges || []).forEach(e => { if (out[e[0]] && inn[e[1]]) { out[e[0]].push(e[1]); inn[e[1]].push(e[0]); } });
  const L = {}; const lay = i => L[i] != null ? L[i] : (L[i] = 0, L[i] = inn[i].length ? Math.max(...inn[i].map(j => lay(j) + 1)) : 0); ids.forEach(lay);
  const layers = []; ids.forEach(i => (layers[L[i]] = layers[L[i]] || []).push(i));
  for (let it = 0; it < 4; it++) for (let k = 1; k < layers.length; k++) { const idx = Object.fromEntries(layers[k - 1].map((v, n) => [v, n])); layers[k].sort((a, b) => avg(inn[a].map(x => idx[x])) - avg(inn[b].map(x => idx[x]))); }
  function avg(a) { return a.length ? a.reduce((p, q) => p + (q || 0), 0) / a.length : 0; }
  const H = dir === 'RIGHT', gapL = 56, gapN = 22, pos = {};
  let c = 8; const across = layers.map(l => l.reduce((a, i) => a + (H ? S[i].h : S[i].w) + gapN, -gapN)); const maxA = Math.max(...across);
  layers.forEach((l, k) => { const th = Math.max(...l.map(i => H ? S[i].w : S[i].h)); let a = 8 + (maxA - across[k]) / 2; for (const i of l) { const s = S[i]; pos[i] = H ? { x: c + (th - s.w) / 2, y: a, w: s.w, h: s.h } : { x: a, y: c + (th - s.h) / 2, w: s.w, h: s.h }; a += (H ? s.h : s.w) + gapN; } c += th + gapL; });
  const E = (spec.edges || []).map((e, i) => { const a = pos[e[0]], b = pos[e[1]]; if (!a || !b) return null; let P;
    if (H) { const x1 = a.x + a.w, y1 = a.y + a.h / 2, x2 = b.x, y2 = b.y + b.h / 2, xm = (x1 + x2) / 2; P = [[x1, y1], [xm, y1], [xm, y2], [x2, y2]]; }
    else { const x1 = a.x + a.w / 2, y1 = a.y + a.h, x2 = b.x + b.w / 2, y2 = b.y, ym = (y1 + y2) / 2; P = [[x1, y1], [x1, ym], [x2, ym], [x2, y2]]; }
    return { i, P, lab: e[2] ? { x: (P[1][0] + P[2][0]) / 2 + 4, y: (P[1][1] + P[2][1]) / 2 - 8, w: estimate(e[2], 12) + 8, h: 16, t: e[2] } : null }; }).filter(Boolean);
  const W = Math.max(...Object.values(pos).map(p => p.x + p.w)) + 8, Hh = Math.max(...Object.values(pos).map(p => p.y + p.h)) + 8;
  return { pos, grp: [], E, W, H: Hh, simple: true };
}
const NC = ['gray', 'blue', 'teal', 'amber', 'coral', 'green', 'red'], EC = ['blue', 'amber', 'gray'];
function sanitize(spec) {
  const err = [], ids = new Set();
  const nodes = (spec.nodes || []).map((n, i) => { n = Object.assign({}, n); if (!n.id || !/^[\w-]+$/.test(String(n.id))) { err.push(`узел ${i}: id только буквы, цифры, _ и -`); n.id = 'n' + i; } if (ids.has(n.id)) err.push(`узел ${n.id}: id повторяется`); ids.add(n.id);
    if (n.c && !NC.includes(n.c)) { err.push(`узел ${n.id}: цвет «${n.c}» — только ${NC.join(', ')}; взят gray`); n.c = 'gray'; } if (n.g && !(spec.groups || []).some(g => g.id === n.g)) { err.push(`узел ${n.id}: группы «${n.g}» нет`); n.g = null; } return n; });
  const edges = (spec.edges || []).filter((e, i) => { if (!Array.isArray(e) || !ids.has(e[0]) || !ids.has(e[1])) { err.push(`связь ${i}: нет узла ${Array.isArray(e) ? (ids.has(e[0]) ? e[1] : e[0]) : ''}`); return false; } return true; })
    .map((e, i) => { const o = Object.assign({}, e[3] || {}); if (o.c && !EC.includes(o.c)) { err.push(`связь ${e[0]}→${e[1]}: цвет «${o.c}» — только ${EC.join(', ')}`); o.c = null; } return [e[0], e[1], e[2] ? String(e[2]) : '', o]; });
  const groups = (spec.groups || []).filter(g => g && /^[\w-]+$/.test(String(g.id)));
  if (spec.dir && !['RIGHT', 'DOWN'].includes(spec.dir)) err.push(`dir «${spec.dir}» — RIGHT или DOWN`);
  return Object.assign({}, spec, { nodes, edges, groups, dir: ['RIGHT', 'DOWN'].includes(spec.dir) ? spec.dir : 'RIGHT', __err: err });
}
function svgOf(spec, L, sizes, th, k, ox, oy, m) {
  const R = RAMP[th], I = INK[th], S = Object.fromEntries(sizes.map(s => [s.id, s]));
  const X = x => ox + x * k, Y = y => oy + y * k;
  let o = '';
  for (const g of L.grp) { const gg = (spec.groups || []).concat(spec.__flat || []).find(q => q.id === g.id) || {}; o += `<g data-group="${esc(g.id)}"><rect class="grp" x="${F(X(g.x))}" y="${F(Y(g.y))}" width="${F(g.w * k)}" height="${F(g.h * k)}" rx="12"/>${g.soft && g.tx == null ? '' : `<text class="gt" x="${F(g.soft ? X(g.tx) : X(g.x) + 14)}" y="${F(g.soft ? Y(g.ty) : Y(g.y) + 16)}" dominant-baseline="central">${esc(gg.name || '')}</text>`}</g>`; }
  for (const e of L.E) {
    const ed = spec.edges[e.i], P = e.P.map(p => [X(p[0]), Y(p[1])]);
    const a = P[P.length - 2], b = P[P.length - 1], t = Math.atan2(b[1] - a[1], b[0] - a[0]), hl = 7, hw = 3.6;
    const end = [b[0] - (hl - 1) * Math.cos(t), b[1] - (hl - 1) * Math.sin(t)];
    let d = 'M' + P.slice(0, -1).map(p => F(p[0]) + ' ' + F(p[1])).join('L') + 'L' + F(end[0]) + ' ' + F(end[1]);
    const c = ed[3] && ed[3].c ? ed[3].c : null, dash = ed[3] && ed[3].dash;
    o += `<g class="ed${c ? ' e-' + c : ''}" data-from="${esc(ed[0])}" data-to="${esc(ed[1])}"><path class="edge" data-role="edge" data-from="${esc(ed[0])}" data-to="${esc(ed[1])}" d="${d}"${dash ? ' stroke-dasharray="5 4"' : ''}/>` +
      `<polygon class="ah" points="${F(b[0])},${F(b[1])} ${F(b[0] - hl * Math.cos(t) + hw * Math.sin(t))},${F(b[1] - hl * Math.sin(t) - hw * Math.cos(t))} ${F(b[0] - hl * Math.cos(t) - hw * Math.sin(t))},${F(b[1] - hl * Math.sin(t) + hw * Math.cos(t))}"/></g>`;
  }
  const inG = l => L.grp.some(g => l.x + l.w / 2 > g.x && l.x + l.w / 2 < g.x + g.w && l.y + l.h / 2 > g.y && l.y + l.h / 2 < g.y + g.h);
  for (const e of L.E) if (e.lab) { const l = e.lab; o += `<g class="el"><rect class="elb${inG(l) ? ' ing' : ''}" x="${F(X(l.x))}" y="${F(Y(l.y))}" width="${F(l.w * k)}" height="${F(l.h * k)}" rx="3"/><text class="lt" x="${F(X(l.x + l.w / 2))}" y="${F(Y(l.y + l.h / 2))}" text-anchor="middle" dominant-baseline="central">${esc(l.t)}</text></g>`; }
  for (const id in L.pos) {
    const p = L.pos[id], s = S[id], n = s.n, ramp = R[n.c || (id === spec.focal ? 'amber' : 'gray')] || R.gray;
    const x = X(p.x), y = Y(p.y), w = p.w * k, h = p.h * k, lines = s.nm.length + s.nt.length;
    let ty = y + h / 2 - ((s.nm.length * 18 + s.nt.length * 15 + (s.nt.length ? 2 : 0)) * k) / 2;
    let tx = '';
    for (const t of s.nm) { tx += `<text class="nn" x="${F(x + w / 2)}" y="${F(ty + 9 * k)}" text-anchor="middle" dominant-baseline="central" style="fill:${ramp[2]};font-size:${F(14 * k)}px">${esc(t)}</text>`; ty += 18 * k; }
    if (s.nt.length) ty += 2 * k;
    for (const t of s.nt) { tx += `<text class="nd" x="${F(x + w / 2)}" y="${F(ty + 7.5 * k)}" text-anchor="middle" dominant-baseline="central" style="fill:${ramp[3]};font-size:${F(12 * k)}px">${esc(t)}</text>`; ty += 15 * k; }
    const foc = id === spec.focal, gray = R.gray, fill = foc ? ramp[0] : gray[0], stroke = foc ? ramp[1] : ramp[1];
    tx = tx.replace(/fill:[^;]+;font-size/g, (a) => a);
    if (!foc) tx = tx.split(`fill:${ramp[2]}`).join(`fill:${gray[2]}`).split(`fill:${ramp[3]}`).join(`fill:${gray[3]}`);
    o += `<g class="nd-g${n.ask !== false ? ' ask' : ''}" data-node="${esc(id)}"><rect class="nb" x="${F(x)}" y="${F(y)}" width="${F(w)}" height="${F(h)}" rx="6" style="fill:${fill};stroke:${stroke};stroke-width:${foc ? 1.6 : (n.c && n.c !== 'gray' ? 1.2 : .75)}"/>${!foc && n.c && n.c !== 'gray' ? `<rect class="mk" x="${F(x + 6)}" y="${F(y + h / 2 - 7)}" width="3" height="14" rx="1.5" style="fill:${ramp[1]}"/>` : ''}${tx}</g>`;
  }
  return o;
}
function css(th) {
  const I = INK[th];
  return `.grp{fill:${I.grp};stroke:${I.grpS};stroke-width:.75;stroke-dasharray:4 3}.gt{font-size:12px;font-weight:500;fill:${I.grpT}}` +
    `.edge{fill:none;stroke:${I.edge};stroke-width:1.25;stroke-linejoin:round}.ah{fill:${I.edge};stroke:none}` +
    `.e-blue .edge{stroke:${th === 'dark' ? '#85B7EB' : '#378ADD'}}.e-blue .ah{fill:${th === 'dark' ? '#85B7EB' : '#378ADD'}}.e-amber .edge{stroke:#D98A1E}.e-amber .ah{fill:#D98A1E}` +
    `.elb{fill:${I.bg};stroke:none}.elb.ing{fill:${th === 'dark' ? '#222222' : '#F6F6F6'}}.lt{font-size:12px;fill:${I.lab}}.nb{stroke-width:.75}.nn{font-weight:500}.nd{font-weight:400}`;
}
const BASE = `:host{display:block;width:100%;min-width:0;max-width:100%}.r{all:initial;display:block;width:100%;box-sizing:border-box;font-family:var(--font-sans,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif);font-size:14px;line-height:1.4;letter-spacing:normal;word-spacing:normal;text-transform:none;color:var(--vk-t1)}
.r *{box-sizing:border-box}svg{display:block;overflow:visible;max-width:none}svg text{font-family:inherit;letter-spacing:normal}
.ask{cursor:pointer}.ask:hover .nb{stroke-width:1.6}
.lst{margin:4px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px}.lst li{margin:0;padding:8px 10px;border-radius:8px;border:1px solid var(--vk-b);font-size:14px;line-height:1.35;overflow-wrap:anywhere}
.lst b{font-weight:500}.lst .d{display:block;font-size:13px;color:var(--vk-t2)}.lst .to{display:block;font-size:13px;color:var(--vk-t2);margin-top:2px}
.lst .g{border:none;padding:6px 0 0;font-size:13px;font-weight:500;color:var(--vk-t2)}
.elx{margin:8px 0 0;display:flex;flex-direction:column;gap:6px;font-size:13px;line-height:1.35;color:var(--vk-t2);overflow-wrap:anywhere}.elx span{display:block}.elx b{display:block;font-weight:500;color:var(--vk-t1)}.elx i{display:block;font-style:normal}`;
function boxCap(host) { // ширина ближайшего блочного предка (inline-block/inline-flex родитель меряется по содержимому — по нему не равняемся)
  for (let e = host.parentElement; e; e = e.parentElement) { const cs = getComputedStyle(e); if (/^inline|contents/.test(cs.display)) continue; const w = e.clientWidth - parseFloat(cs.paddingLeft || 0) - parseFloat(cs.paddingRight || 0); if (w > 40) return w; }
  return 1e9;
}
function isDark(el) { const d = document.documentElement.dataset, mm = d.mode || d.theme; if (mm === 'dark' || mm === 'light') return mm === 'dark'; try { const c = getComputedStyle(el).color.match(/[\d.]+/g); if (c) return (+c[0] * .2126 + +c[1] * .7152 + +c[2] * .0722) / 255 > .55; } catch (e) { } return matchMedia('(prefers-color-scheme: dark)').matches; }

/* узкий экран: листья одного родителя с одинаковой связью сливаются в один узел-список (перестройка, не масштаб) */
function mergeLeaves(spec) {
  const outd = {}, ind = {}; (spec.edges || []).forEach(e => { outd[e[0]] = (outd[e[0]] || 0) + 1; ind[e[1]] = (ind[e[1]] || 0) + 1; });
  const groups = {};
  (spec.edges || []).forEach((e, i) => { if (!outd[e[1]] && ind[e[1]] === 1) { const k = e[0] + '|' + JSON.stringify(e[3] || {}) + '|' + (e[2] || ''); (groups[k] = groups[k] || []).push(i); } });
  const drop = new Set(), nodes = spec.nodes.slice(), edges = [];
  for (const k in groups) {
    const ix = groups[k]; if (ix.length < 2) continue;
    const kids = ix.map(i => spec.nodes.find(n => n.id === spec.edges[i][1])); ix.forEach(i => drop.add(i));
    const id = 'm:' + k; const notes = [...new Set(kids.map(n => n.note).filter(Boolean))].join(', ');
    nodes.push({ id, name: kids.map(n => n.name).join(', '), note: notes, g: kids[0].g, c: kids[0].c, ask: false, merged: kids.map(n => n.id) });
    edges.push([spec.edges[ix[0]][0], id, spec.edges[ix[0]][2], spec.edges[ix[0]][3]]);
  }
  const gone = new Set(); drop.forEach(i => gone.add(spec.edges[i][1]));
  return Object.assign({}, spec, { nodes: nodes.filter(n => !gone.has(n.id)), edges: (spec.edges || []).filter((e, i) => !drop.has(i)).concat(edges) });
}
function addSoft(spec, L, m) {
  for (const g of spec.__flat) {
    const ids = spec.nodes.filter(n => n.g0 === g.id).map(n => n.id).filter(id => L.pos[id]); if (!ids.length) continue;
    const P = ids.map(id => L.pos[id]), x0 = Math.min(...P.map(p => p.x)) - 8, y0 = Math.min(...P.map(p => p.y)) - 24, x1 = Math.max(...P.map(p => p.x + p.w)) + 8, y1 = Math.max(...P.map(p => p.y + p.h)) + 8;
    if (Object.keys(L.pos).some(id => !ids.includes(id) && L.pos[id].x < x1 && L.pos[id].x + L.pos[id].w > x0 && L.pos[id].y < y1 && L.pos[id].y + L.pos[id].h > y0)) continue;
    // подпись группы — в угол, который не пересекает ни одна связь (иначе без подписи: рамка остаётся)
    const tw = m(g.name || '', 12, 500) + 4, hitE = (bx0, by0, bx1, by1) => L.E.some(e => e.P.some((q, i) => i && Math.max(q[0], e.P[i - 1][0]) >= bx0 && Math.min(q[0], e.P[i - 1][0]) <= bx1 && Math.max(q[1], e.P[i - 1][1]) >= by0 && Math.min(q[1], e.P[i - 1][1]) <= by1) || (e.lab && e.lab.x < bx1 && e.lab.x + e.lab.w > bx0 && e.lab.y < by1 && e.lab.y + e.lab.h > by0));
    const cand = [[x0 + 8, y0 + 4, 0], [x1 - 8 - tw, y0 + 4, 0]].concat([[x0 + 8, y1 + 2, 1], [x1 - 8 - tw, y1 + 2, 1]]);
    const c = cand.find(q => !hitE(q[0] - 2, q[1] - 2, q[0] + tw + 2, q[1] + 18));
    const yb = c && c[2] ? y1 + 22 : y1;
    L.grp.push({ id: g.id, x: x0, y: y0, w: x1 - x0, h: yb - y0, soft: 1, tx: c ? c[0] : null, ty: c ? (c[2] ? y1 + 12 : y0 + 12) : null });
  }
  // сдвиг, чтобы рамки и подписи групп не ушли за верх/лево
  const ys = L.grp.map(g => g.y).concat(Object.values(L.pos).map(p => p.y)), dy = Math.max(0, 2 - Math.min(...ys));
  if (dy) { Object.values(L.pos).forEach(p => p.y += dy); L.grp.forEach(g => { g.y += dy; if (g.ty != null) g.ty += dy; }); L.E.forEach(e => { e.P = e.P.map(q => [q[0], q[1] + dy]); if (e.lab) e.lab.y += dy; }); }
  L.H = Math.max(L.H + dy, ...L.grp.map(g => g.y + g.h + 2));
}
async function layoutFor(spec0, W, m, useElk) {
  const flat = s => Object.assign({}, s, { groups: [], nodes: s.nodes.map(n => Object.assign({}, n, { g: null, g0: n.g })), __flat: (s.groups || []) });
  const nolab = s => { const labs = (s.edges || []).filter(e => e[2]).map(e => [e[0], e[1], e[2]]); return labs.length ? Object.assign({}, s, { edges: s.edges.map(e => [e[0], e[1], '', e[3]]), __labs: labs }) : null; };
  const tries = [spec0, mergeLeaves(spec0)].concat((spec0.groups || []).length ? [flat(spec0), flat(mergeLeaves(spec0))] : []);
  tries.push(...[nolab(tries[tries.length - 1]), nolab(tries[tries.length - 2])].filter(Boolean)); // последнее перед списком: подписи связей — строкой под графом
  for (const spec of tries) { const r = await layoutTry(spec, W, m, useElk); if (r) { r.spec = spec; if (spec.__flat) addSoft(spec, r.L, m); return r; } }
  return null;
}
async function layoutTry(spec, W, m, useElk) {
  // широкий: направление из описания (RIGHT по умолчанию); не влезло — DOWN; не влезло — перенос строк; дальше — список
  const dirs = [spec.dir || 'RIGHT', (spec.dir || 'RIGHT') === 'RIGHT' ? 'DOWN' : 'RIGHT'];
  for (const maxW of [220, 150, 118, 100]) for (const dir of dirs) {
    const sizes = sizeNodes(spec, m, maxW);
    let L = null;
    if (useElk) { try { L = await elkLayout(spec, sizes, dir, m, maxW <= 118); } catch (e) { L = null; } }
    if (!L) L = simpleLayout(spec, sizes, dir);
    if (L.W <= W) return { L, sizes, dir, maxW };
  }
  return null;
}
function listHTML(spec) {
  const by = {}; (spec.edges || []).forEach(e => (by[e[0]] = by[e[0]] || []).push(e));
  const name = id => (spec.nodes.find(n => n.id === id) || {}).name || id;
  const row = n => `<li data-node="${esc(n.id)}"><b>${esc(n.name)}</b>${n.note ? `<span class="d">${esc(n.note)}</span>` : ''}${by[n.id] ? `<span class="to">→ ${by[n.id].map(e => esc(name(e[1])) + (e[2] ? ` (${esc(e[2])})` : '')).join(', ')}</span>` : ''}</li>`;
  // порядок — по ходу связей (топологический, от истоков), группа — пометкой у узла, а не блоком
  const ind = {}, out = {}; spec.nodes.forEach(n => { ind[n.id] = 0; out[n.id] = []; }); (spec.edges || []).forEach(e => { if (out[e[0]] && ind[e[1]] != null) { out[e[0]].push(e[1]); ind[e[1]]++; } });
  const q = spec.nodes.filter(n => !ind[n.id]).map(n => n.id), seen = new Set(), ord = [];
  while (q.length) { const id = q.shift(); if (seen.has(id)) continue; seen.add(id); ord.push(id); for (const t of out[id]) if (--ind[t] <= 0) q.push(t); }
  spec.nodes.forEach(n => { if (!seen.has(n.id)) ord.push(n.id); });
  const gname = id => ((spec.groups || []).find(g => g.id === id) || {}).name;
  let h = '<ol class="lst">';
  for (const id of ord) { const n = spec.nodes.find(x => x.id === id); h += row(n).replace('<b>', n.g && gname(n.g) ? `<span class="d">${esc(gname(n.g))}</span><b>` : '<b>'); }
  return h + '</ol>';
}
async function mount(target, spec, opt) {
  opt = opt || {};
  const host = typeof target === 'string' ? document.querySelector(target) : target;
  if (!host) { console.error(`VKGraph: контейнер «${target}» не найден — граф не нарисован`); return null; }
  spec = sanitize(spec || {}); spec.__err.forEach(e => console.error('VKGraph: ' + e));
  const root = host.shadowRoot || host.attachShadow({ mode: 'open' });
  root.innerHTML = ''; const st = document.createElement('style'); st.textContent = BASE; const R = document.createElement('div'); R.className = 'r'; root.append(st, R);
  const api = { spec, root, mode: null, ready: false };
  host.__vkgraph = api; (G.__vkgraph = G.__vkgraph || []).push(api);
  let useElk = opt.elk !== false;
  if (useElk && !G.ELK) { try { await loadScript(opt.elkUrl || ELK_URL); } catch (e) { useElk = false; } }
  if (!G.ELK) useElk = false;
  const m = makeMeasure(getComputedStyle(R).fontFamily || 'sans-serif');
  let lastW = 0, busy = false;
  async function draw() {
    if (busy) return; busy = true;
    const vw = (document.documentElement.clientWidth || innerWidth || 680) - 8;
    const W = Math.min(vw, Math.floor(boxCap(host)), Math.floor(opt.width || R.clientWidth || host.clientWidth || (host.parentElement && host.parentElement.clientWidth) || vw)); lastW = W;
    const th = isDark(host) ? 'dark' : 'light', I = INK[th];
    st.textContent = BASE + `.r{--vk-t1:${I.t1};--vk-t2:${I.t2};--vk-b:${th === 'dark' ? 'rgba(255,255,255,.18)' : 'rgba(0,0,0,.14)'}}` + css(th).replace(/(^|\})([^{}]+)\{/g, (a, b, sel) => b + sel.split(',').map(x => '.r ' + x.trim()).join(',') + '{');
    const res = await layoutFor(spec, W, m, useElk);
    if (!res) { api.mode = 'list'; R.innerHTML = listHTML(spec); }
    else {
      const { L, sizes, dir } = res, H = Math.ceil(L.H) + 4;
      // центр по нарисованному (узлы, группы, связи, подписи), а не по рамке ELK с её полями
      const xs = [].concat(...Object.values(L.pos).map(p => [p.x, p.x + p.w]), ...L.grp.map(g => [g.x, g.x + g.w]), ...L.E.map(e => e.P.map(q => q[0])), ...L.E.filter(e => e.lab).map(e => [e.lab.x, e.lab.x + e.lab.w]));
      const x0 = Math.min(...xs), x1 = Math.max(...xs), ox = Math.max(-x0 + 2, (W - (x1 - x0)) / 2 - x0);
      api.mode = (L.simple ? 'simple-' : 'elk-') + dir;
      if (res.spec !== spec) api.mode += '-merged';
      const nm = id => ((res.spec.nodes.find(n => n.id === id) || spec.nodes.find(n => n.id === id) || {}).name || id);
      const labsHTML = res.spec.__labs ? `<div class="elx">${res.spec.__labs.map(e => `<span><b>${esc(e[2])}</b><i>${esc(nm(e[0]))} → ${esc(nm(e[1]))}</i></span>`).join('')}</div>` : '';
      R.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img"><title>${esc(spec.title || '')}</title><desc>${esc(spec.desc || '')}</desc>${svgOf(res.spec, L, sizes, th, 1, ox, 2, m)}</svg>` + labsHTML;
    }
    R.querySelectorAll('[data-node]').forEach(e => e.addEventListener('click', () => { const n = spec.nodes.find(q => q.id === e.getAttribute('data-node')); if (n && typeof G.sendPrompt === 'function' && n.ask !== false) G.sendPrompt(n.ask || `Расскажи подробнее про «${n.name}»${spec.title ? ' — ' + spec.title : ''}`); }));
    busy = false; api.ready = true;
  }
  await draw();
  if (typeof ResizeObserver !== 'undefined') { let tm; new ResizeObserver(() => { const w = Math.floor(R.clientWidth); if (Math.abs(w - lastW) > 2) { clearTimeout(tm); tm = setTimeout(draw, 80); } }).observe(R); }
  let lastTh = isDark(host);
  new MutationObserver(() => { const d = isDark(host); if (d !== lastTh) { lastTh = d; draw(); } }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode', 'data-theme', 'class'] });
  return api;
}
const VKGraph = { version: '2.0.0', mount, simpleLayout, sizeNodes, estimate };
if (typeof module !== 'undefined' && module.exports) module.exports = VKGraph; else G.VKGraph = VKGraph;
})(typeof window !== 'undefined' ? window : globalThis);
