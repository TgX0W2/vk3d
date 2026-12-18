/* vk fit 2.0 — телефонный режим для плоской SVG-схемы (v1, viewBox 680). Подключение: атрибут data-vk-fit на <svg>
   и <script src=".../lib/fit.js"></script> после него. Если на экране кегль < 11 px, подписи прячутся, на их месте —
   номера (12 px на экране), под схемой — HTML-легенда (14/13 px) в Shadow DOM. Шире — схема как есть. MIT. */
(function (G) {
'use strict';
const SZ = { t: 14, th: 14, ts: 12 };
function isDark() { const d = document.documentElement.dataset, m = d.mode || d.theme; if (m) return m === 'dark'; return matchMedia('(prefers-color-scheme: dark)').matches; }
function items(svg) {
  const T = [...svg.querySelectorAll('text')].filter(t => t.textContent.trim() && !t.closest('[data-vk-n]'));
  const rects = [...svg.querySelectorAll('rect,circle,ellipse,polygon')].filter(r => { const b = r.getBBox(); return b.width > 24 && b.height > 20; });
  const box = t => { const b = t.getBBox(), cx = b.x + b.width / 2, cy = b.y + b.height / 2; return rects.filter(r => { const q = r.getBBox(); return cx > q.x && cx < q.x + q.width && cy > q.y && cy < q.y + q.height; }).sort((a, c) => a.getBBox().width * a.getBBox().height - c.getBBox().width * c.getBBox().height)[0] || null; };
  const used = new Set(), out = [];
  for (const t of T) {
    if (used.has(t)) continue; used.add(t);
    const b = t.getBBox(), host = box(t), it = { texts: [t], host };
    for (const u of T) {
      if (used.has(u)) continue; const c = u.getBBox(), hu = box(u);
      const same = host ? hu === host : (!hu && c.y > b.y && c.y - (b.y + b.height) < 10 && (Math.abs(c.x - b.x) < 4 || Math.abs((c.x + c.width / 2) - (b.x + b.width / 2)) < 60));
      if (same) { it.texts.push(u); used.add(u); }
    }
    out.push(it);
  }
  return out;
}
function apply(svg) {
  const vb = svg.viewBox.baseVal, w = svg.getBoundingClientRect().width; if (!vb || !w) return;
  const k = w / vb.width, small = Math.min(...[...svg.querySelectorAll('text')].map(t => SZ[(t.getAttribute('class') || '').split(' ').find(c => SZ[c])] || 14)) * k < 11;
  const was = svg.hasAttribute('data-vk-on');
  if (!small) { if (was) restore(svg); return; }
  if (was && Math.abs(+svg.getAttribute('data-vk-on') - k) < .01) return;
  if (was) restore(svg);
  svg.setAttribute('data-vk-on', k.toFixed(3));
  const dark = isDark(), r = 11 / k, fs = 12 / k, list = items(svg), placed = [];
  // ряд из ≤ 4 блоков (процесс) — перестройка в столбик с текстом, а не пустые коробки с цифрами
  const boxed = list.filter(it => it.host), loose = list.filter(it => !it.host);
  const ys = boxed.map(it => { const q = it.host.getBBox(); return q.y + q.height / 2; });
  if (boxed.length >= 2 && boxed.length <= 4 && Math.max(...ys) - Math.min(...ys) < 12) {
    const bx = it => { const q = it.host.getBBox(); return q.x + q.width / 2; };
    boxed.sort((a, b) => bx(a) - bx(b));
    const cs = e => getComputedStyle(e);
    let h = '';
    boxed.forEach((it, i) => {
      const c = cs(it.host), t0 = cs(it.texts[0]);
      h += `<div class="c" style="background:${c.fill};border-color:${c.stroke}"><b style="color:${t0.fill}">${esc(it.texts[0].textContent.trim())}</b>${it.texts.slice(1).map(t => `<i style="color:${cs(t).fill}">${esc(t.textContent.trim())}</i>`).join('')}</div>`;
      if (i < boxed.length - 1) {
        const x0 = bx(it), x1 = bx(boxed[i + 1]), cap = loose.filter(l => { const b = l.texts[0].getBBox(), c = b.x + b.width / 2; return c > x0 && c < x1; }).map(l => l.texts.map(t => t.textContent.trim()).join(' ')).join(', ');
        h += `<div class="a"><svg viewBox="0 0 12 18" aria-hidden="true"><path d="M6 1v14M2 11l4 5 4-5"/></svg>${cap ? `<span>${esc(cap)}</span>` : ''}</div>`;
      }
    });
    svg.setAttribute('data-vk-h', svg.getAttribute('style') || ''); svg.style.display = 'none';
    const col = document.createElement('div'); col.setAttribute('data-vk-leg', '1');
    const root = col.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>:host{display:block}.w{all:initial;display:flex;flex-direction:column;align-items:stretch;gap:0;font-family:var(--font-sans,system-ui,sans-serif);letter-spacing:normal}
.c{border:1px solid;border-radius:8px;padding:10px 14px;text-align:center}b{display:block;font-weight:500;font-size:15px;line-height:1.3}i{display:block;font-style:normal;font-size:13px;line-height:1.35}
.a{display:flex;align-items:center;justify-content:center;gap:8px;min-height:30px;color:${dark ? '#b0b0b0' : '#555'};font-size:13px}.a svg{width:12px;height:18px;fill:none;stroke:currentColor;stroke-width:1.5}</style><div class="w" role="img" aria-label="${esc(svg.querySelector('title') ? svg.querySelector('title').textContent : '')}">${h}</div>`;
    svg.after(col);
    return;
  }
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('data-vk-n', '1'); g.setAttribute('pointer-events', 'none');
  const pos = list.map(it => { if (it.host) { const q = it.host.getBBox(); return [q.x + q.width / 2, q.y + q.height / 2]; } const b = it.texts[0].getBBox(); return [b.x + b.width / 2, b.y + b.height / 2]; });
  list.forEach((it, i) => {
    it.texts.forEach(t => { t.setAttribute('data-vk-h', t.getAttribute('style') || ''); t.style.display = 'none'; });
    let [x, y] = pos[i];
    x = Math.min(Math.max(x, r + 2), vb.width - r - 2); y = Math.min(Math.max(y, r + 2), vb.height - r - 2);
    for (let n = 0; n < 8 && placed.some(p => Math.hypot(p[0] - x, p[1] - y) < 2 * r + 2); n++) x += 2 * r + 3;
    placed.push([x, y]);
    const c = document.createElementNS(svg.namespaceURI, 'circle'); c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', r);
    c.setAttribute('style', `fill:${dark ? '#1f1f1f' : '#ffffff'};stroke:${dark ? '#9c9c9c' : '#666666'};stroke-width:${1 / k};display:inline`);
    const t = document.createElementNS(svg.namespaceURI, 'text'); t.setAttribute('x', x); t.setAttribute('y', y); t.setAttribute('text-anchor', 'middle'); t.setAttribute('dominant-baseline', 'central');
    t.setAttribute('style', `font:500 ${fs}px var(--font-sans,system-ui,sans-serif);fill:${dark ? '#efefef' : '#1a1a1a'};letter-spacing:normal;display:inline`); t.textContent = i + 1;
    g.append(c, t);
  });
  svg.appendChild(g);
  const legend = document.createElement('div'); legend.setAttribute('data-vk-leg', '1');
  const root = legend.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>:host{display:block}ol{all:initial;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:6px 14px;margin:10px 0 0;padding:0;list-style:none;font-family:var(--font-sans,system-ui,sans-serif);color:${dark ? '#efefef' : '#1a1a1a'}}
li{display:flex;gap:8px;align-items:flex-start;font-size:14px;line-height:1.35;letter-spacing:normal}span.n{flex:0 0 22px;height:22px;border-radius:11px;border:1px solid ${dark ? '#9c9c9c' : '#666'};display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:500}
b{font-weight:500;display:block}i{font-style:normal;display:block;font-size:13px;color:${dark ? '#b0b0b0' : '#555'}}</style><ol>${list.map((it, i) => `<li><span class="n">${i + 1}</span><span><b>${esc(it.texts[0].textContent.trim())}</b>${it.texts.slice(1).map(t => `<i>${esc(t.textContent.trim())}</i>`).join('')}</span></li>`).join('')}</ol>`;
  svg.after(legend);
}
function restore(svg) {
  if (svg.style.display === 'none' && svg.hasAttribute('data-vk-h')) { const st = svg.getAttribute('data-vk-h'); st ? svg.setAttribute('style', st) : svg.removeAttribute('style'); svg.removeAttribute('data-vk-h'); }
  svg.querySelectorAll('[data-vk-n]').forEach(e => e.remove());
  svg.querySelectorAll('[data-vk-h]').forEach(t => { const s = t.getAttribute('data-vk-h'); s ? t.setAttribute('style', s) : t.removeAttribute('style'); t.removeAttribute('data-vk-h'); });
  const n = svg.nextElementSibling; if (n && n.hasAttribute('data-vk-leg')) n.remove();
  svg.removeAttribute('data-vk-on');
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/* стрелки хоста (marker-end с context-stroke) в Safari теряют наконечник — рисуем свой треугольник цветом линии */
function heads(svg) {
  for (const p of svg.querySelectorAll('path[marker-end],line[marker-end]')) {
    if (p.__vkh || !p.getTotalLength) continue; const T = p.getTotalLength(); if (!T) continue;
    const a = p.getPointAtLength(T), b = p.getPointAtLength(Math.max(0, T - 2)), t = Math.atan2(a.y - b.y, a.x - b.x), L = 7, Wd = 3.6;
    const c = getComputedStyle(p).stroke || 'currentColor', tri = document.createElementNS(svg.namespaceURI, 'polygon');
    tri.setAttribute('points', [[a.x, a.y], [a.x - L * Math.cos(t) + Wd * Math.sin(t), a.y - L * Math.sin(t) - Wd * Math.cos(t)], [a.x - L * Math.cos(t) - Wd * Math.sin(t), a.y - L * Math.sin(t) + Wd * Math.cos(t)]].map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' '));
    tri.setAttribute('class', 'vk-ah'); tri.setAttribute('style', `fill:${c};stroke:none`); tri.setAttribute('data-vk-ah', '1');
    p.setAttribute('data-vk-mk', p.getAttribute('marker-end')); p.removeAttribute('marker-end'); p.__vkh = 1; p.after(tri);
  }
}
/* хост красит c-* только у rect/circle/ellipse: замкнутый path и polygon внутри c-* (или с c-* на себе) без своей заливки
   иначе чёрные в светлой теме и невидимы в тёмной — даём им ту же заливку и обводку, что получил бы rect на этом месте */
function tint(svg) {
  for (const e of svg.querySelectorAll('path,polygon')) {
    if (e.hasAttribute('data-vk-ah') || e.closest('defs,marker,[data-vk-n]')) continue;
    const own = ((e.getAttribute('class') || '').match(/\bc-[a-z]+\b/) || [])[0], par = e.parentElement, pc = par && ((par.getAttribute('class') || '').match(/\bc-[a-z]+\b/) || [])[0];
    if (!e.hasAttribute('data-vk-t')) {
      if (!own && !pc) continue;
      if (e.hasAttribute('fill') || /(^|;)\s*fill\s*:/.test(e.getAttribute('style') || '') || (e.tagName.toLowerCase() === 'path' && !/z\s*$/i.test((e.getAttribute('d') || '').trim()))) continue;
      e.setAttribute('data-vk-t', own || pc);
    }
    const r = document.createElementNS(svg.namespaceURI, 'rect'); if (own) r.setAttribute('class', own);
    r.setAttribute('width', '0'); r.setAttribute('height', '0'); e.parentNode.insertBefore(r, e);
    const cs = getComputedStyle(r); e.style.fill = cs.fill; e.style.stroke = cs.stroke; r.remove();
  }
}
function run() { document.querySelectorAll('svg[data-vk-fit]').forEach(s => { tint(s); heads(s); apply(s); if (!s.__vkro && typeof ResizeObserver !== 'undefined') { s.__vkro = new ResizeObserver(() => apply(s)); s.__vkro.observe(s); } }); }
G.VKFit = { run, apply, restore, tint };
new MutationObserver(() => document.querySelectorAll('svg[data-vk-fit]').forEach(s => { tint(s); s.querySelectorAll('[data-vk-ah]').forEach(t => { const p = t.previousElementSibling; if (p) t.style.fill = getComputedStyle(p).stroke; }); restore(s); apply(s); })).observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode', 'data-theme', 'class'] });
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})(window);
