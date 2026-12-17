/*! vkui 2.0.0 — визуал-кит v2: степпер, ползунки, карточки, «потрогай», предметы. MIT. https://github.com/TgX0W2/vk3d */
/* perfect-freehand 1.2.3 — (c) 2021 Stephen Ruiz Ltd, MIT License, https://github.com/steveruizok/perfect-freehand
   Встроен без изменений логики (обёрнут в функцию). Полный текст лицензии: lib/LICENSES.md */
const getStroke=(()=>{const{PI:e}=Math,t=e+1e-4,n=.5,r=[1,1];function i(e,t,n,r=e=>e){return e*r(.5-t*(.5-n))}const{min:a}=Math;function o(e,t,n){let r=a(1,t/n);return a(1,e+(a(1,1-r)-e)*(r*.275))}function s(e){return[-e[0],-e[1]]}function c(e,t){return[e[0]+t[0],e[1]+t[1]]}function l(e,t,n){return e[0]=t[0]+n[0],e[1]=t[1]+n[1],e}function u(e,t){return[e[0]-t[0],e[1]-t[1]]}function d(e,t,n){return e[0]=t[0]-n[0],e[1]=t[1]-n[1],e}function f(e,t){return[e[0]*t,e[1]*t]}function p(e,t,n){return e[0]=t[0]*n,e[1]=t[1]*n,e}function m(e,t){return[e[0]/t,e[1]/t]}function h(e){return[e[1],-e[0]]}function g(e,t){let n=t[0];return e[0]=t[1],e[1]=-n,e}function ee(e,t){return e[0]*t[0]+e[1]*t[1]}function _(e,t){return e[0]===t[0]&&e[1]===t[1]}function v(e){return Math.hypot(e[0],e[1])}function y(e,t){let n=e[0]-t[0],r=e[1]-t[1];return n*n+r*r}function b(e){return m(e,v(e))}function x(e,t){return Math.hypot(e[1]-t[1],e[0]-t[0])}function S(e,t,n){let r=Math.sin(n),i=Math.cos(n),a=e[0]-t[0],o=e[1]-t[1],s=a*i-o*r,c=a*r+o*i;return[s+t[0],c+t[1]]}function C(e,t,n,r){let i=Math.sin(r),a=Math.cos(r),o=t[0]-n[0],s=t[1]-n[1],c=o*a-s*i,l=o*i+s*a;return e[0]=c+n[0],e[1]=l+n[1],e}function w(e,t,n){return c(e,f(u(t,e),n))}function te(e,t,n,r){let i=n[0]-t[0],a=n[1]-t[1];return e[0]=t[0]+i*r,e[1]=t[1]+a*r,e}function T(e,t,n){return c(e,f(t,n))}const E=[0,0],D=[0,0],O=[0,0];function k(e,n){let r=T(e,b(h(u(e,c(e,[1,1])))),-n),i=[],a=1/13;for(let n=a;n<=1;n+=a)i.push(S(r,e,t*2*n));return i}function A(e,n,r){let i=[],a=1/r;for(let r=a;r<=1;r+=a)i.push(S(n,e,t*r));return i}function j(e,t,n){let r=u(t,n),i=f(r,.5),a=f(r,.51);return[u(e,i),u(e,a),c(e,a),c(e,i)]}function M(e,n,r,i){let a=[],o=T(e,n,r),s=1/i;for(let n=s;n<1;n+=s)a.push(S(o,e,t*3*n));return a}function ne(e,t,n){return[c(e,f(t,n)),c(e,f(t,n*.99)),u(e,f(t,n*.99)),u(e,f(t,n))]}function N(e,t,n){return e===!1||e===void 0?0:e===!0?Math.max(t,n):e}function re(e,t,n){return e.slice(0,10).reduce((e,r)=>{let i=r.pressure;return t&&(i=o(e,r.distance,n)),(e+i)/2},e[0].pressure)}function P(e,n={}){let{size:r=16,smoothing:a=.5,thinning:f=.5,simulatePressure:m=!0,easing:_=e=>e,start:v={},end:b={},last:x=!1}=n,{cap:S=!0,easing:w=e=>e*(2-e)}=v,{cap:T=!0,easing:P=e=>--e*e*e+1}=b;if(e.length===0||r<=0)return[];let F=e[e.length-1].runningLength,I=N(v.taper,r,F),L=N(b.taper,r,F),R=(r*a)**2,z=[],B=[],V=re(e,m,r),H=i(r,f,e[e.length-1].pressure,_),U,W=e[0].vector,G=e[0].point,K=G,q=G,J=K,Y=!1;for(let n=0;n<e.length;n++){let{pressure:a}=e[n],{point:s,vector:h,distance:v,runningLength:b}=e[n],x=n===e.length-1;if(!x&&F-b<3)continue;f?(m&&(a=o(V,v,r)),H=i(r,f,a,_)):H=r/2,U===void 0&&(U=H);let S=b<I?w(b/I):1,T=F-b<L?P((F-b)/L):1;H=Math.max(.01,H*Math.min(S,T));let k=(x?e[n]:e[n+1]).vector,A=x?1:ee(h,k),j=ee(h,W)<0&&!Y,M=A!==null&&A<0;if(j||M){g(E,W),p(E,E,H);for(let e=0;e<=1;e+=.07692307692307693)d(D,s,E),C(D,D,s,t*e),q=[D[0],D[1]],z.push(q),l(O,s,E),C(O,O,s,t*-e),J=[O[0],O[1]],B.push(J);G=q,K=J,M&&(Y=!0);continue}if(Y=!1,x){g(E,h),p(E,E,H),z.push(u(s,E)),B.push(c(s,E));continue}te(E,k,h,A),g(E,E),p(E,E,H),d(D,s,E),q=[D[0],D[1]],(n<=1||y(G,q)>R)&&(z.push(q),G=q),l(O,s,E),J=[O[0],O[1]],(n<=1||y(K,J)>R)&&(B.push(J),K=J),V=a,W=h}let X=[e[0].point[0],e[0].point[1]],Z=e.length>1?[e[e.length-1].point[0],e[e.length-1].point[1]]:c(e[0].point,[1,1]),Q=[],$=[];if(e.length===1){if(!(I||L)||x)return k(X,U||H)}else{I||L&&e.length===1||(S?Q.push(...A(X,B[0],13)):Q.push(...j(X,z[0],B[0])));let t=h(s(e[e.length-1].vector));L||I&&e.length===1?$.push(Z):T?$.push(...M(Z,t,H,29)):$.push(...ne(Z,t,H))}return z.concat($,B.reverse(),Q)}const F=[0,0];function I(e){return e!=null&&e>=0}function L(e,t={}){let{streamline:i=.5,size:a=16,last:o=!1}=t;if(e.length===0)return[];let s=.15+(1-i)*.85,l=Array.isArray(e[0])?e:e.map(({x:e,y:t,pressure:r=n})=>[e,t,r]);if(l.length===2){let e=l[1];l=l.slice(0,-1);for(let t=1;t<5;t++)l.push(w(l[0],e,t/4))}l.length===1&&(l=[...l,[...c(l[0],r),...l[0].slice(2)]]);let u=[{point:[l[0][0],l[0][1]],pressure:I(l[0][2])?l[0][2]:.25,vector:[...r],distance:0,runningLength:0}],f=!1,p=0,m=u[0],h=l.length-1;for(let e=1;e<l.length;e++){let t=o&&e===h?[l[e][0],l[e][1]]:w(m.point,l[e],s);if(_(m.point,t))continue;let r=x(t,m.point);if(p+=r,e<h&&!f){if(p<a)continue;f=!0}d(F,m.point,t),m={point:t,pressure:I(l[e][2])?l[e][2]:n,vector:b(F),distance:r,runningLength:p},u.push(m)}return u[0].vector=u[1]?.vector||[0,0],u}function R(e,t={}){return P(L(e,t),t)}var z=R;return R})();

/* vkui core — изоляция (Shadow DOM), тема, числа, общий CSS. Лицензия MIT, visual-kit v2. */
const VERSION = '2.0.0';
const D = document;
const mq = q => (typeof matchMedia == 'function' ? matchMedia(q) : { matches: false, addEventListener() {} });
const RMQ = mq('(prefers-reduced-motion: reduce)'), DKQ = mq('(prefers-color-scheme: dark)');
const reduced = () => RMQ.matches;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const nf = (o) => new Intl.NumberFormat('ru-RU', o);
const plural = (n, f) => f[{ one: 0, few: 1, many: 2 }[new Intl.PluralRules('ru').select(Math.abs(Math.round(n)))] ?? 1];
/* Форматы чисел: всё, что видит человек, идёт через ru-RU. */
const fmt = {
  num: (v, d = 0) => nf({ maximumFractionDigits: d }).format(v),
  money: (v, cur = 'RUB') => nf({ style: 'currency', currency: cur, maximumFractionDigits: 0 }).format(v),
  pct: (v, d = 1) => nf({ maximumFractionDigits: d }).format(v) + '\u00a0%',
  compact: v => nf({ notation: 'compact', maximumFractionDigits: 1 }).format(v),
  years: v => fmt.num(v) + '\u00a0' + plural(v, ['год', 'года', 'лет']),
  months: v => fmt.num(v) + '\u00a0' + plural(v, ['месяц', 'месяца', 'месяцев']),
  unit: u => v => fmt.num(v, 2) + '\u00a0' + u,
};
const toFmt = f => typeof f == 'function' ? f : fmt[f] ? fmt[f] : f ? fmt.unit(f) : fmt.num;

/* Смысловые цвета (STYLE §1): тепло, холод, янтарь-акцент, нейтраль. */
const COL = { hot: '#D85A30', warm: '#EF9F27', cold: '#378ADD', calm: '#1D9E75', gray: '#878787', money: '#EF9F27', force: '#D85A30', water: '#378ADD' };
/* Цвет только из белого списка: имя смысла, #hex, var(--…), rgb()/hsl(). Всё прочее (в т. ч. попытка вставить разметку) — серый. */
const COLOR_OK = /^(#[0-9a-f]{3,8}|var\(--[\w-]+\)|(rgb|hsl)a?\([\d\s.,%\/]+\))$/i;
const col = (c, d = 'var(--vk-fg2)') => COL[c] || (typeof c == 'string' && COLOR_OK.test(c.trim()) ? c.trim() : d);

const BASE_CSS = `
:host{display:block}
.vk{all:initial;display:block;position:relative;box-sizing:border-box;color:var(--vk-fg);
font:400 16px/1.5 var(--font-sans,system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans",sans-serif);
text-align:left;letter-spacing:normal;word-spacing:normal;text-transform:none;-webkit-text-size-adjust:100%;overflow-wrap:anywhere;word-break:normal;
--vk-fg:var(--text-primary,#1a1a1a);--vk-fg2:var(--text-secondary,#5f5f5f);--vk-bg:var(--surface-1,#fff);--vk-bg2:var(--surface-2,#fff);
--vk-line:var(--border,rgba(11,11,11,.1));--vk-line2:var(--border-strong,rgba(11,11,11,.2));--vk-line3:var(--border-stronger,rgba(11,11,11,.4));
--vk-pri:var(--fill-primary,#191919);--vk-onpri:var(--on-primary,#fff);--vk-acc:#EF9F27;--vk-acc-s:#C9780F;--vk-acc-t:#8A5A00;--vk-acc-bg:rgba(239,159,39,.16);
--vk-ok-bg:rgba(29,158,117,.14);--vk-ok:#0F7A59;--vk-bad:var(--text-danger,#b42324);--vk-force:#D85A30;
--vk-ink:var(--vk-fg);--vk-t-a:#F8DBAE;--vk-t-b:#C3DCF5;--vk-t-c:#F3C7B6;--vk-t-t:#BDE3D5;--vk-t-g:#DEDDDA;
--vk-neutral:var(--bg-neutral,rgba(11,11,11,.05));--vk-hover:var(--fill-ghost-hover,rgba(11,11,11,.05));--vk-r:var(--radius,8px);
--vk-tint:1;--k:3%;--l:8%;--r:16%;
--eo:cubic-bezier(.23,1,.32,1);--eio:cubic-bezier(.77,0,.175,1)}
.vk[data-dark]{--vk-fg:var(--text-primary,#efefef);--vk-fg2:var(--text-secondary,#a3a3a3);--vk-bg:var(--surface-1,#191919);--vk-bg2:var(--surface-2,#1f1f1f);
--vk-line:var(--border,rgba(255,255,255,.1));--vk-line2:var(--border-strong,rgba(255,255,255,.2));--vk-line3:var(--border-stronger,rgba(255,255,255,.4));
--vk-pri:var(--fill-primary,#efefef);--vk-onpri:var(--on-primary,#191919);--vk-acc:#EF9F27;--vk-acc-s:#F2B45A;--vk-acc-t:#F2C36B;--vk-acc-bg:rgba(239,159,39,.18);
--vk-ok-bg:rgba(29,158,117,.2);--vk-ok:#6FD0AE;--vk-bad:var(--text-danger,#f09595);--vk-force:#EC8A63;
--vk-ink:#E8E1D3;--vk-t-a:#C9913D;--vk-t-b:#4E7EB0;--vk-t-c:#C66A4C;--vk-t-t:#3A957C;--vk-t-g:#6A6862;
--vk-neutral:var(--bg-neutral,rgba(255,255,255,.06));--vk-hover:var(--fill-ghost-hover,rgba(255,255,255,.075));--k:14%;--l:7%;--r:0%}
.vk *,.vk *::before,.vk *::after{box-sizing:border-box}
.vk button{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;min-width:44px;padding:0 16px;
border-radius:var(--vk-r);border:.5px solid var(--vk-line2);font:inherit;font-size:14px;line-height:1.2;color:var(--vk-fg);cursor:pointer;
-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;white-space:nowrap}
.vk button:focus-visible{outline:2px solid var(--vk-fg);outline-offset:2px}
.vk button[aria-disabled=true]{opacity:.4;cursor:default}
.vk .pri{background:var(--vk-pri);color:var(--vk-onpri);border-color:var(--vk-pri)}
@media(hover:hover){.vk button:not(.pri):not([aria-disabled=true]):hover{background:var(--vk-hover)}.vk .pri:hover{opacity:.88}}
.vk button svg{width:18px;height:18px;flex:none}
.vk .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.vk .muted{color:var(--vk-fg2)}
.vk .hdr{font-size:16px;font-weight:500;line-height:1.35;margin:0 0 8px}
.vk .fail{font-size:14px;line-height:1.5}.vk .fail ol{margin:6px 0 0;padding-left:22px}.vk .fail small{color:var(--vk-fg2)}
.vk .num{font-variant-numeric:tabular-nums}
.vk svg{overflow:visible}
.vk svg text{font-family:inherit}
.vk svg .t,.vk svg .th{font-size:calc(var(--f,14)*1px);fill:var(--vk-fg)}.vk svg .th{font-weight:500}
.vk svg .ts{font-size:calc(var(--fs,12)*1px);fill:var(--vk-fg2)}
.vk svg .box{fill:var(--vk-bg);stroke:var(--vk-line2);stroke-width:.5}
.vk svg .arr{stroke:var(--vk-fg2);stroke-width:1.5;fill:none}
.vk svg .leader{stroke:var(--vk-fg2);stroke-width:.5;stroke-dasharray:3 3;fill:none}
.vk svg .e{stroke:var(--vk-fg);stroke-opacity:.55;stroke-width:.8;stroke-linejoin:round}.vk svg :where(.e){fill:none}
.vk svg .vk-head{fill:none!important;stroke-dasharray:none!important;stroke-linecap:round;stroke-linejoin:round}
.vk svg .w{fill:none;stroke:var(--vk-fg);stroke-opacity:.3;stroke-width:.8}
.vk svg .k{fill:color-mix(in srgb,var(--vk-fg) var(--k),var(--vk-bg))}
.vk svg .l{fill:color-mix(in srgb,var(--vk-fg) var(--l),var(--vk-bg))}
.vk svg .r{fill:color-mix(in srgb,var(--vk-fg) var(--r),var(--vk-bg))}
.vk svg .ice{fill:color-mix(in srgb,#378ADD 12%,var(--vk-bg))}
/* Плоские сцены: wall — стенка тела (корпус, бак, насос), liq — жидкость. Заливка через :where, чтобы vk-tint стадии её перекрывал. */
.vk svg .wall{stroke:var(--vk-fg);stroke-opacity:.5;stroke-width:1.2;stroke-linejoin:round}.vk svg :where(.wall){fill:var(--vk-bg)}
.vk svg .liq{stroke:none}.vk svg :where(.liq){fill:color-mix(in srgb,#378ADD 24%,var(--vk-bg))}.vk[data-dark] svg :where(.liq){fill:color-mix(in srgb,#378ADD 38%,var(--vk-bg))}
.vk svg .p{fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
@media(prefers-reduced-motion:reduce){.vk *,.vk *::before,.vk *::after{transition-duration:0s!important;transition-delay:0s!important}}
`;

/* Маркер стрелки внутри каждой нашей SVG (в Shadow DOM маркер хоста не виден). */
/* Маркер стрелки внутри каждой нашей SVG — только запасной путь (явный серый цвет, без context-stroke: WebKit его не знает).
   Основной путь — heads(): наконечник рисуется самим путём того же класса и стиля, поэтому он есть в любом движке и красится тем же цветом. */
const DEFS = '<defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M2 1L8 5L2 9" fill="none" style="stroke:var(--vk-fg2)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>';
const SVGNS = 'http://www.w3.org/2000/svg';
const HEAD_COPY = ['class', 'style', 'stroke', 'stroke-width', 'stroke-opacity', 'opacity', 'transform', 'data-s', 'data-a', 'data-on'];
function heads(svg) {
  svg.querySelectorAll('[marker-end],[marker-start]').forEach(p => {
    if (p.closest('defs,marker') || !p.getTotalLength) return;
    const ends = ['end', 'start'].filter(w => /#arrow\b/.test(p.getAttribute('marker-' + w) || ''));
    if (!ends.length) return;
    let len; try { len = p.getTotalLength(); } catch (e) { return; }
    if (!(len > 0)) return;
    /* Длина уса: от толщины линии, но на экране не короче 8 px (на телефоне сцена ужата вдвое — наконечник не должен исчезать). */
    const m = p.getScreenCTM && p.getScreenCTM(), k = m ? Math.hypot(m.a, m.b) || 1 : 1;
    const sw = parseFloat(getComputedStyle(p).strokeWidth) || 1.5, a = Math.max(6, sw * 3 + 2, 8 / k), dl = Math.min(1.5, len / 3);
    let d = '';
    ends.forEach(w => {
      const P = p.getPointAtLength(w == 'end' ? len : 0), Q = p.getPointAtLength(w == 'end' ? len - dl : dl), u = Math.atan2(P.y - Q.y, P.x - Q.x);
      const arm = s => (P.x - a * Math.cos(u + s)).toFixed(1) + ' ' + (P.y - a * Math.sin(u + s)).toFixed(1);
      d += `M${arm(0.6)}L${P.x.toFixed(1)} ${P.y.toFixed(1)}L${arm(-0.6)}`;
      p.removeAttribute('marker-' + w);
    });
    const h = document.createElementNS(SVGNS, 'path');
    HEAD_COPY.forEach(k => p.hasAttribute(k) && h.setAttribute(k, p.getAttribute(k)));
    h.setAttribute('d', d); h.classList.add('vk-head');
    p.after(h);
  });
}

const lum = c => { const m = String(c).match(/[\d.]+/g); if (!m) return 0; const [r, g, b] = m.map(Number); return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255; };

const INSTANCES = [];
/* Монтирует компонент в Shadow DOM: стили хоста (Tabler, button{...}, *{font-family}) внутрь не проходят. */
function mount(target, css, label) {
  const el = typeof target == 'string' ? D.querySelector(target) : target;
  if (!el) throw new Error('vkui: не найден элемент ' + target);
  if (el.vk) { el.vk.dead = true; const k = INSTANCES.indexOf(el.vk); if (k >= 0) INSTANCES.splice(k, 1); el.vk.off && el.vk.off(); }
  const sr = el.shadowRoot || el.attachShadow({ mode: 'open' });
  sr.innerHTML = `<style>${BASE_CSS}${css || ''}</style><div class="vk" role="group"${label ? ` aria-label="${esc(label)}"` : ''}></div>`;
  const root = sr.querySelector('.vk');
  const probe = D.createElement('i');
  probe.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;color:var(--text-primary,rgb(1,2,3))';
  probe.setAttribute('aria-hidden', 'true');
  sr.appendChild(probe);
  const upd = () => {
    const c = getComputedStyle(probe).color;
    root.toggleAttribute('data-dark', c == 'rgb(1, 2, 3)' ? DKQ.matches : lum(c) > 0.5);
  };
  upd();
  DKQ.addEventListener && DKQ.addEventListener('change', upd);
  try { new MutationObserver(upd).observe(D.documentElement, { attributes: true }); D.body && new MutationObserver(upd).observe(D.body, { attributes: true }); } catch (e) { }
  return { el, sr, root };
}

/* Кегль SVG-текста не мельче 11 эффективных px: --f/--fs пересчитываются от реальной ширины. */
function fitText(svg, vbw, cb) {
  const run = () => {
    const w = svg.getBoundingClientRect().width;
    if (!w) return;
    const k = w / vbw;
    svg.style.setProperty('--f', Math.max(14, Math.ceil(11.5 / k)));
    svg.style.setProperty('--fs', Math.max(12, Math.ceil(11.5 / k)));
    cb && cb(k);
  };
  run();
  if (typeof ResizeObserver == 'function') new ResizeObserver(run).observe(svg);
  return run;
}

/* Хранилище: всегда память; localStorage — только если задан ключ store и он доступен (артефакт). */
function store(key) {
  const mem = {};
  const ok = (() => { if (!key) return false; try { const s = window.localStorage; const t = '__vk'; s.setItem(t, '1'); s.removeItem(t); return true; } catch (e) { return false; } })();
  return {
    get() { if (ok) try { return JSON.parse(localStorage.getItem('vk:' + key) || 'null') || mem; } catch (e) { } return mem; },
    set(v) { Object.assign(mem, v); if (ok) try { localStorage.setItem('vk:' + key, JSON.stringify(mem)); } catch (e) { } },
    persistent: ok,
  };
}

const ICON = {
  back: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5L7 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  next: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5L13 10l-5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  check: '<svg viewBox="0 0 16 16" aria-hidden="true"><path class="ck-p" d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" pathLength="14"/></svg>',
  arrowOut: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11L11 5M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  plus: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.5v9M3.5 8h9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  minus: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8h9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
};
const ask = t => { if (typeof window.sendPrompt == 'function') window.sendPrompt(t); };

/* Запасной вид: любая ошибка в данных или отрисовке — не пустая карточка, а читаемый текст. */
function guard(name, target, o, fn) {
  try { return fn(); } catch (e) {
    console.error('vkui.' + name + ':', e);
    try {
      const { root } = mount(target, '', o && o.label);
      const list = (o && (o.steps || o.items || o.inputs)) || [];
      const txt = x => Array.isArray(x) ? x[0] : x && (x.t || x.name || x[0]);
      root.innerHTML = `<div class="fail">${o && o.title ? `<div class="hdr">${esc(o.title)}</div>` : ''}${list.length ? `<ol>${list.map(x => `<li>${esc(txt(x))}${Array.isArray(x) && typeof x[1] == 'string' && x[1] ? ' — ' + esc(x[1]) : ''}</li>`).join('')}</ol>` : ''}<small>Интерактив не построился: ${esc(e.message)}</small></div>`;
    } catch (e2) { }
    return null;
  }
}
const raf = f => (typeof requestAnimationFrame == 'function' ? requestAnimationFrame(f) : setTimeout(f, 16));

/* things — маленькие предметы для шагов в своём облике «тушь + смещённая заливка».
   Рисунки свои (visual-kit, MIT). Перо — perfect-freehand (MIT), см. выше.
   Язык фигур (одна фигура — одна команда, разделитель «;»):
     L x,y x,y …            ломаная;            S x,y x,y …   сглаженная кривая через точки
     R x y w h r            прямоугольник со скруглением
     C cx cy rx ry [u0 u1]  эллипс или дуга (углы в радианах, 0 — вправо, по часовой)
   Буква перед фигурой — заливка вместо линии: a янтарь (деньги, дерево, картон, тепло), b синий (вода, стекло, экран),
   c коралл (опасность, важное), t бирюза (растения, «готово»), g серый (металл), w бумага (перекрывает то, что позади).
   Цветная заливка печатается со сдвигом 3,3 — как неточная приводка в печати; это и есть облик. */
const TINT = { a: '#EF9F27', b: '#378ADD', c: '#D85A30', t: '#1D9E75', g: '#878787' };

const SET = {
  doc: 'wL50,14 96,14 110,28 110,104 50,104;L50,14 96,14 110,28 110,104 50,104 50,14;L96,15 96,28 109,28;L60,46 100,46;L60,60 100,60;L60,74 88,74',
  contract: 'wL44,12 104,12 104,106 44,106;L44,12 104,12 104,106 44,106 44,12;L54,30 94,30;L54,42 94,42;L54,54 82,54;L52,88 58,80 63,90 70,82 76,88;L82,92 98,92;aL112,104 136,48 146,52 122,108;L112,104 136,48 146,52 122,108 112,104;L136,48 140,40 148,43 146,52;L112,104 113,112 122,108',
  receipt: 'wL46,10 106,10 106,102 98,96 90,102 82,96 74,102 66,96 58,102 46,96;L46,10 106,10 106,102 98,96 90,102 82,96 74,102 66,96 58,102 46,96 46,10;L58,30 94,30;L58,44 94,44;L58,58 84,58;aR56 72 40 12 2;L58,78 70,78;L82,78 94,78',
  coins: 'aC80 92 22 8 0 6.3;aR58 56 44 36 0;aC80 56 22 8 0 6.3;C80 56 22 8;C80 68 22 8 0 3.14;C80 80 22 8 0 3.14;C80 92 22 8 0 3.14;L58,56 58,92;L102,56 102,92;C80 56 8 3',
  cash: 'aR28 26 84 48 5;R28 26 84 48 5;wR46 44 86 50 5;aR46 44 86 50 5;R46 44 86 50 5;C89 69 12 12;L56,54 66,54;L112,84 122,84',
  wallet: 'aR30 32 96 66 9;R30 32 96 66 9;L38,32 46,20 104,20 112,32;wR94 52 40 28 7;R94 52 40 28 7;C110 66 4 4',
  card: 'bR30 28 100 64 7;R30 28 100 64 7;gR30 42 100 11 0;L30,42 130,42;L30,53 130,53;R44 62 18 13 2;L44,82 84,82',
  tape: 'aR34 30 66 60 16;R34 30 66 60 16;C67 60 17 17;C67 60 5 5;L58,30 58,22 78,22 78,30;bL100,72 148,72 148,84 100,84;L100,72 148,72 148,84 100,84;L148,68 154,68 154,88 148,88;L112,72 112,78;L124,72 124,80;L136,72 136,78',
  hammer: 'aR74 46 13 64 5;R74 46 13 64 5;gR38 20 84 26 7;R38 20 84 26 7;L50,20 50,46;L110,20 110,46',
  screwdriver: 'cR20 46 56 28 12;R20 46 56 28 12;L34,52 34,68;L48,52 48,68;L62,52 62,68;R76 53 10 14 2;L86,57 126,57;L86,63 126,63;L126,55 140,60 126,65 126,55',
  wrench: 'gR40 53 66 14 7;L42,53 104,53;L42,67 104,67;C32 60 14 14;C32 60 6 6;C120 60 20 20 0.75 5.53;L135,47 122,55 122,65 135,73',
  key: 'aC46 60 22 22 0 6.3;C46 60 22 22;C40 60 6 6;L68,55 134,55;L68,65 104,65;L104,65 104,76 112,76 112,65;L112,65 118,65 118,73 126,73 126,65 134,65 134,55',
  lock: 'C80 54 22 26 3.14 6.28;C80 54 13 17 3.14 6.28;L58,54 58,58;L102,54 102,58;L67,54 67,58;L93,54 93,58;aR50 56 60 50 9;R50 56 60 50 9;C80 76 6 6;L80,82 80,92',
  phone: 'R54 8 52 104 11;bR60 22 40 72 3;R60 22 40 72 3;L74,15 86,15;C80 102 3 3',
  calendar: 'wR34 24 92 82 8;aR34 24 92 22 8;R34 24 92 82 8;L34,46 126,46;R52 14 8 20 4;R100 14 8 20 4;R46 58 16 13 3;R68 58 16 13 3;R90 58 16 13 3;R46 80 16 13 3;cR68 80 16 13 3;C76 86.5 15 12;R90 80 16 13 3;L112,64 116,64;L112,86 116,86',
  clock: 'gC80 60 42 42 0 6.3;C80 60 42 42;L80,60 80,32;L80,60 100,70;C80 60 3 3;L80,22 80,28;L118,60 112,60;L80,98 80,92;L42,60 48,60',
  suitcase: 'aR28 38 104 66 9;R28 38 104 66 9;L62,38 62,24 98,24 98,38;L68,30 68,38;L92,30 92,38;L54,38 54,104;L106,38 106,104',
  box: 'aL40,58 120,58 120,108 40,108;L40,58 120,58 120,108 40,108 40,58;L120,58 142,46 142,94 120,108;L40,58 24,40 64,36 80,58;L120,58 108,36 142,34 142,46;L72,58 72,78 88,78 88,58',
  tiles: 'wR32 56 52 52 5;bR32 56 52 52 5;R32 56 52 52 5;L32,82 84,82;L58,56 58,108;wR62 40 52 52 5;bR62 40 52 52 5;R62 40 52 52 5;L62,66 114,66;L88,40 88,92;wR92 24 52 52 5;bR92 24 52 52 5;R92 24 52 52 5;L92,50 144,50;L118,24 118,76',
  valve: 'bR14 70 132 14 0;L14,66 62,66;L98,66 146,66;L14,88 62,88;L98,88 146,88;wR62 54 36 46 9;R62 54 36 46 9;C80 77 7 7;L80,54 80,30;cR62 20 36 10 5;R62 20 36 10 5',
  faucet: 'gL40,30 40,50 92,50 104,58 104,74 92,74 92,64 40,64 28,64 28,30;L40,30 40,50 92,50 104,58 104,74 92,74 92,64 28,64 28,30 40,30;R22 20 24 10 4;bS98,80 96,90 98,98 100,90 98,80;L24,104 136,104',
  bulb: 'aC80 48 28 28 0 6.3;C80 48 28 28 2.25 7.17;L63,70 68,86;L97,70 92,86;R66 86 28 18 4;L66,92 94,92;L66,98 94,98;L74,104 80,110 86,104;L70,54 75,44 80,54 85,44 90,54',
  socket: 'gR42 22 76 76 12;R42 22 76 76 12;wC80 60 25 25 0 6.3;C80 60 25 25;R70 52 5 16 2.5;R85 52 5 16 2.5',
  roller: 'bR34 22 80 28 9;R34 22 80 28 9;L114,36 128,36 128,62 82,62 82,74;aR75 74 14 38 6;R75 74 14 38 6',
  cart: 'aL44,42 132,42 122,82 54,82;L20,26 36,26 54,82 122,82 132,42 44,42;L50,62 126,62;L76,42 80,82;L102,42 100,82;wC62 98 7 7 0 6.3;C62 98 7 7;wC112 98 7 7 0 6.3;C112 98 7 7',
  house: 'aL44,56 80,26 116,56 116,104 44,104;L32,62 80,22 128,62;L44,54 44,104 116,104 116,54;L102,40 102,22 112,22 112,48;R68 74 22 30 3;C85 90 2 2;bR94 66 14 14 2;R94 66 14 14 2',
  car: 'bL20,82 24,62 48,56 62,38 104,38 120,56 138,62 142,82;L20,82 24,62 48,56 62,38 104,38 120,56 138,62 142,82 20,82;L66,44 80,44 80,56 56,56 66,44;L86,44 100,44 112,56 86,56 86,44;wC50 84 13 13 0 6.3;C50 84 13 13;C50 84 4 4;wC114 84 13 13 0 6.3;C114 84 13 13;C114 84 4 4',
  passport: 'cR48 12 66 96 7;R48 12 66 96 7;L54,12 54,108;C83 50 16 16;C83 50 16 6;L83,34 83,66;L68,84 98,84;L74,94 92,94',
  ticket: 'aL22,34 138,34 138,50 128,60 138,70 138,86 22,86 22,70 32,60 22,50;L22,34 138,34 138,50;C138 60 10 10 1.57 4.71;L138,70 138,86 22,86 22,70;C22 60 10 10 -1.57 1.57;L22,50 22,34;L102,40 102,46;L102,52 102,58;L102,64 102,70;L102,76 102,82;L40,50 84,50;L40,62 76,62;L40,74 84,74',
  envelope: 'bR28 28 104 66 6;R28 28 104 66 6;L30,32 80,68 130,32;L30,92 66,60;L130,92 94,60',
  search: 'bC66 52 30 30 0 6.3;C66 52 30 30;S50,40 56,32 66,30;L88,74 96,82;aL96,76 132,104 124,112 88,84;L96,76 132,104 124,112 88,84 96,76',
  checklist: 'wR40 16 80 96 7;aR40 16 80 96 7;R40 16 80 96 7;R62 10 36 14 5;L52,42 56,47 64,37;L72,42 108,42;L52,64 56,69 64,59;L72,64 108,64;R51 80 13 13 3;L72,86 108,86',
  laptop: 'R34 18 92 62 7;bR41 25 78 48 2;R41 25 78 48 2;gL34,80 126,80 142,96 18,96;L34,80 126,80 142,96 18,96 34,80;L66,90 94,90',
  pencil: 'aR30 50 80 20 2;R30 50 80 20 2;L30,56 110,56;L30,64 110,64;L110,50 136,60 110,70;L128,57 136,60 128,63;cR16 50 14 20 5;R16 50 14 20 5',
  firstaid: 'wR28 34 104 70 9;R28 34 104 70 9;L62,34 62,22 98,22 98,34;cL72,50 88,50 88,60 98,60 98,76 88,76 88,86 72,86 72,76 62,76 62,60 72,60;L72,50 88,50 88,60 98,60 98,76 88,76 88,86 72,86 72,76 62,76 62,60 72,60 72,50',
  shield: 'bL80,12 120,26 116,70 80,106 44,70 40,26;L80,12 120,26 116,70 80,106 44,70 40,26 80,12;L62,58 75,71 100,44',
  person: 'aC80 40 18 18 0 6.3;C80 40 18 18;aS46,106 50,80 80,70 110,80 114,106;S46,106 50,80 80,70 110,80 114,106;L46,106 114,106',
  chat: 'bR26 22 108 62 16;R26 22 108 62 16;L54,84 46,104 76,84;C58 53 4 4;C80 53 4 4;C102 53 4 4',
  drop: 'bC80 74 28 28 -0.4 3.54;C80 74 28 28 -0.42 3.56;L105.7,63 80,14 54.3,63;L64,74 66,82',
  plant: 'aL52,74 108,74 100,108 60,108;L52,74 108,74 100,108 60,108 52,74;L80,74 80,40;tS80,56 62,52 52,36 70,36 80,50;S80,56 62,52 52,36 70,36 80,50;tS80,46 94,30 112,26 108,44 80,46;S80,46 94,30 112,26 108,44 80,46',
  truck: 'aR18 36 80 52 4;R18 36 80 52 4;L98,50 124,50 140,66 140,88 98,88;L104,56 122,56 132,66 104,66 104,56;wC42 90 11 11 0 6.3;C42 90 11 11;wC120 90 11 11 0 6.3;C120 90 11 11',
  fire: 'cS80,108 54,96 50,74 60,50 70,62 74,36 84,14 96,40 108,56 110,80 100,100 80,108;S80,108 54,96 50,74 60,50 70,62 74,36 84,14 96,40 108,56 110,80 100,100 80,108;S80,104 70,96 70,84 78,74 82,82 88,74 92,88 88,100 80,104',
  cloud: 'bS40,84 26,74 32,58 48,56 54,40 72,34 88,42 98,30 118,34 124,50 138,56 138,74 124,84;S40,84 26,74 32,58 48,56 54,40 72,34 88,42 98,30 118,34 124,50 138,56 138,74 124,84;L40,84 124,84',
  drive: 'gR32 30 92 60 10;R32 30 92 60 10;C106 76 4 4;L46,44 90,44;L46,52 78,52;S124,60 138,66 140,82 132,98 116,104',
  server: 'gR44 12 72 96 6;R44 12 72 96 6;L44,44 116,44;L44,76 116,76;tC56 28 4 4 0 6.3;C56 28 3 3;C56 60 3 3;C56 92 3 3;L70,28 104,28;L70,60 104,60;L70,92 104,92',
  gear: 'gL107.0,60.0 113.6,65.3 112.3,70.5 104.1,72.3 101.8,75.9 99.1,79.1 100.0,87.5 95.4,90.3 88.3,85.7 84.2,86.7 80.0,87.0 74.7,93.6 69.5,92.3 67.7,84.1 64.1,81.8 60.9,79.1 52.5,80.0 49.7,75.4 54.3,68.3 53.3,64.2 53.0,60.0 46.4,54.7 47.7,49.5 55.9,47.7 58.2,44.1 60.9,40.9 60.0,32.5 64.6,29.7 71.7,34.3 75.8,33.3 80.0,33.0 85.3,26.4 90.5,27.7 92.3,35.9 95.9,38.2 99.1,40.9 107.5,40.0 110.3,44.6 105.7,51.7 106.7,55.8 107.0,60.0;L107.0,60.0 113.6,65.3 112.3,70.5 104.1,72.3 101.8,75.9 99.1,79.1 100.0,87.5 95.4,90.3 88.3,85.7 84.2,86.7 80.0,87.0 74.7,93.6 69.5,92.3 67.7,84.1 64.1,81.8 60.9,79.1 52.5,80.0 49.7,75.4 54.3,68.3 53.3,64.2 53.0,60.0 46.4,54.7 47.7,49.5 55.9,47.7 58.2,44.1 60.9,40.9 60.0,32.5 64.6,29.7 71.7,34.3 75.8,33.3 80.0,33.0 85.3,26.4 90.5,27.7 92.3,35.9 95.9,38.2 99.1,40.9 107.5,40.0 110.3,44.6 105.7,51.7 106.7,55.8 107.0,60.0;C80 60 11 11',
  bike: 'wC40 78 22 22 0 6.3;C40 78 22 22;wC120 78 22 22 0 6.3;C120 78 22 22;L40,78 72,78 104,46 62,46 72,78;L62,46 58,34;cR46 28 22 7 3;R46 28 22 7 3;L104,46 120,78;L104,46 100,32 114,30;C72 78 5 5',
  wheel: 'gC80 60 40 40 0 6.3;C80 60 40 40;C80 60 32 32;C80 60 6 6;L80,28 80,92;L48,60 112,60;L57,37 103,83;L57,83 103,37',
  blueprint: 'wR26 16 108 88 4;bR26 16 108 88 4;R26 16 108 88 4;L40,30 120,30 120,90 40,90 40,30;L84,30 84,62;L84,62 120,62;L60,90 60,76;C60 90 14 14 3.14 4.71;R92 70 20 12 4',
  snow: 'bC80 60 34 34 0 6.3;L80,18 80,102;L44,39 116,81;L44,81 116,39;L72,24 80,32 88,24;L72,96 80,88 88,96;L46,50 56,46 52,36;L114,70 104,74 108,84;L46,70 56,74 52,84;L114,50 104,46 108,36',
};

const NUM = /-?\d*\.?\d+/g;
function parseCmd(s) {
  s = s.trim();
  let fill = null;
  if (/^[abctgw][LRCS]/.test(s)) { fill = s[0]; s = s.slice(1); }
  const t = s[0], a = (s.slice(1).match(NUM) || []).map(Number);
  let p = [];
  if (t == 'L' || t == 'S') { for (let k = 0; k + 1 < a.length; k += 2) p.push([a[k], a[k + 1]]); if (t == 'S') p = spline(p); }
  else if (t == 'C') {
    const [x, y, rx, ry] = a; const u0 = a[4] ?? (fill ? 0 : 0.3), u1 = a[5] ?? (fill ? 6.2832 : 6.7);
    const n = Math.max(12, Math.ceil(Math.abs(u1 - u0) * Math.max(rx, ry) / 4));
    for (let k = 0; k <= n; k++) { const u = u0 + k / n * (u1 - u0); p.push([x + rx * Math.cos(u), y + ry * Math.sin(u)]); }
  } else if (t == 'R') {
    const [x, y, w, h, r0 = 0] = a, r = Math.min(r0, w / 2, h / 2);
    [[x + w - r, y + r, -Math.PI / 2], [x + w - r, y + h - r, 0], [x + r, y + h - r, Math.PI / 2], [x + r, y + r, Math.PI]].forEach(([cx, cy, u0]) => {
      for (let k = 0; k <= 6; k++) { const u = u0 + k / 6 * Math.PI / 2; p.push([cx + r * Math.cos(u), cy + r * Math.sin(u)]); }
    });
    p.push(p[0].slice());
  }
  return { fill, p };
}
function spline(p) {
  if (p.length < 3) return p;
  const o = [];
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
    for (let k = 0; k < 8; k++) {
      const t = k / 8, t2 = t * t, t3 = t2 * t;
      o.push([0, 1].map(j => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)));
    }
  }
  o.push(p[p.length - 1]);
  return o;
}
/* Детерминированная «рука»: точки через 5 единиц с лёгким дрожанием — одинаково при каждом показе. */
function hand(p, seed) {
  const o = [];
  for (let k = 0; k < p.length - 1; k++) {
    const [a, b] = [p[k], p[k + 1]], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 5));
    for (let j = 0; j < n; j++) { const t = j / n, m = o.length + seed; o.push([a[0] + (b[0] - a[0]) * t + Math.sin(m * 1.7) * 0.45, a[1] + (b[1] - a[1]) * t + Math.cos(m * 1.3) * 0.45]); }
  }
  o.push(p[p.length - 1]);
  return o;
}
const P2 = p => 'M' + p.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z';

/* src: имя из набора, «имя+имя» (рядом), или своя строка на языке фигур. */
const isDSL = s => String(s).includes(';') || /^[abctgw]?[LRCS]\s*-?\d/.test(String(s).trim());
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
/* Нормализация оптической массы: каждый предмет вписывается по площади (не по габариту), центр — в центре поля 160×120.
   Поэтому рулетка и «чек+монеты» при смене шага не «прыгают» по размеру. */
const AREA = 7600;
function thingParts(src, ink = 2.8) {
  const names = isDSL(src) ? [String(src)] : String(src).split('+').map(n => n.trim().toLowerCase());
  const out = []; let x = 0;
  const parts = names.map((nm, idx) => {
    if (!isDSL(nm) && !has(SET, nm)) { console.warn('vkui: нет предмета «' + nm + '» — шаг без картинки. Есть: ' + Object.keys(SET).join(', ')); return null; }
    const cmds = (isDSL(nm) ? nm : SET[nm]).split(';').filter(c => c.trim()).map(parseCmd).filter(c => c.p.length > 1 && c.p.every(q => isFinite(q[0]) && isFinite(q[1])));
    if (!cmds.length) return null;
    const xs = cmds.flatMap(c => c.p.map(q => q[0])), ys = cmds.flatMap(c => c.p.map(q => q[1]));
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const w = Math.max(x1 - x0, 1), h = Math.max(y1 - y0, 1);
    let k = Math.sqrt(AREA / (w * h)); k = Math.min(k, 1.5, 136 / w, 104 / h); k = Math.max(k, 0.6);
    if (names.length > 1) k *= 0.82;
    return { cmds, k, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, w: w * k, h: h * k, idx };
  }).filter(Boolean);
  if (!parts.length) return null;
  const one = parts.length == 1, gap = -2;
  const W = one ? 160 : parts.reduce((a, q) => a + q.w + 12, 0) - 12 + gap + 16, Hh = one ? 120 : Math.max(120, ...parts.map(q => q.h + 20));
  x = one ? 80 : 8;
  parts.forEach(q => {
    const ox = one ? 80 : x + q.w / 2, oy = Hh / 2;
    q.cmds.forEach((c, k) => {
      const p = c.p.map(r => [(r[0] - q.cx) * q.k + ox, (r[1] - q.cy) * q.k + oy]);
      if (c.fill == 'w') out.push(`<path style="fill:var(--vk-bg,var(--surface-1,#fff));stroke:none" d="${P2(p)}"/>`);
      else if (c.fill) out.push(`<path style="fill:var(--vk-t-${c.fill},${TINT[c.fill]});fill-opacity:var(--vk-tint,.35);stroke:none" transform="translate(3 3)" d="${P2(p)}"/>`);
      else out.push(`<path style="fill:var(--vk-ink,currentColor);stroke:none" d="${P2(getStroke(hand(p, k * 7 + q.idx * 31), { size: ink, thinning: 0.55, smoothing: 0.6, streamline: 0.4 }))}"/>`);
    });
    x += q.w + 12;
  });
  return { inner: out.join(''), w: W, y0: 0, h: Hh };
}
function thing(src, o = {}) {
  const t = thingParts(src, o.ink);
  if (!t) return '';
  const mx = Math.max(24, Math.min(400, +o.max || 200)) * (t.w / 160 > 1.3 ? 1.25 : 1);
  return `<svg viewBox="0 0 ${t.w.toFixed(0)} ${t.h.toFixed(0)}" role="img" aria-label="${esc(o.label || '')}" style="display:block;width:100%;max-width:${mx.toFixed(0)}px;margin:auto;color:var(--vk-fg,var(--text-primary,currentColor))">${t.inner}</svg>`;
}
/* Предмет внутри чужой SVG (сцена «потрогай»): центр (x,y), высота поля h. */
function thingAt(src, x, y, h, ink = 2.8) {
  const t = thingParts(src, ink); if (!t) return '';
  const k = h / t.h;
  return `<g transform="translate(${(x - t.w * k / 2).toFixed(1)} ${(y - h / 2).toFixed(1)}) scale(${k.toFixed(3)})">${t.inner}</g>`;
}
/* Фигуры на языке предметов в координатах сцены, без вписывания по площади: (x, y) — сдвиг, s — масштаб.
   Для плоских сцен: горшок, лейка, поддон рисуются там, где нужно, и стыкуются точно. */
function shapeAt(src, x = 0, y = 0, s = 1, ink = 2.8) {
  const cmds = String(src).split(';').filter(c => c.trim()).map(parseCmd).filter(c => c.p.length > 1 && c.p.every(q => isFinite(q[0]) && isFinite(q[1])));
  return '<g>' + cmds.map((c, k) => {
    const p = c.p.map(r => [x + r[0] * s, y + r[1] * s]);
    if (c.fill == 'w') return `<path style="fill:var(--vk-bg,var(--surface-1,#fff));stroke:none" d="${P2(p)}"/>`;
    if (c.fill) return `<path style="fill:var(--vk-t-${c.fill},${TINT[c.fill]});fill-opacity:var(--vk-tint,.35);stroke:none" transform="translate(3 3)" d="${P2(p)}"/>`;
    return `<path style="fill:var(--vk-ink,currentColor);stroke:none" d="${P2(getStroke(hand(p, k * 7), { size: ink, thinning: 0.55, smoothing: 0.6, streamline: 0.4 }))}"/>`;
  }).join('') + '</g>';
}
/* Линия «тушью» по точкам — для своих рисунков в том же облике. */
function inkLine(pts, size = 2.8, seed = 1) {
  return `<path style="fill:var(--vk-ink,currentColor);stroke:none" d="${P2(getStroke(hand(pts, seed), { size, thinning: 0.55, smoothing: 0.6, streamline: 0.4 }))}"/>`;
}
const things = { get list() { return Object.keys(SET); }, svg: thing, at: thingAt, shape: shapeAt, ink: inkLine, add(name, code) { SET[String(name).toLowerCase()] = code; } };

/* steps — степпер для планов и циклов.
   План: рельс 1…N сверху, предмет шага слева, текст и чек-боксы справа, «Готово шагов» и Назад/Далее внизу; на последнем шаге «Сначала».
   Цикл: общая сцена (SVG) с подсветкой стадии, подпись, рельс и Назад/Далее внизу; «Далее» с последней стадии — на первую.
   Хореография (Emil Kowalski, choreograph): ведущий — предмет/стадия (уходит 120 мс, входит 280 мс со сдвигом 10 px по ходу),
   поддержка — текст (уходит 80 мс, входит 220 мс с +100 мс, сдвиг 4 px); предмет входит с +50 мс, чуть внахлёст с уходом старого — без «пустого кадра», декор — рельс (150 мс), галочка рисуется 160 мс.
   Старый и новый текст никогда не видны одновременно (последовательно, не внахлёст). Всё на CSS-переходах — прерывается.
   Частые нажатия (< 140 мс) и автоповтор клавиш — без анимации. prefers-reduced-motion — мгновенно, комета стоит. */
const STEPS_CSS = `
.rail{display:flex;align-items:center;min-width:0}
.rail>i{flex:1 1 4px;min-width:4px;height:1px;background:var(--vk-line2)}
.rail.short>i{flex:1 1 4px;min-width:4px;max-width:20px}
.foot .rail{flex:1 1 auto}.wrap .foot .rail{flex:1 0 100%}
.top .rail{margin:-6px -8px 6px}
.vk .dot{position:relative}.nm{position:absolute;top:40px;left:50%;transform:translateX(-50%);font-style:normal;font-size:12px;line-height:1.3;white-space:nowrap;color:var(--vk-fg2);display:none;pointer-events:none}
.named .nm,.named1 .dot[aria-current=step] .nm{display:block}.named .top,.named1 .top{padding-bottom:16px}.dot[aria-current=step] .nm{color:var(--vk-fg)}
.dot:first-child .nm{left:6px;transform:none}.dot:last-child .nm{left:auto;right:6px;transform:none}
.dot{width:44px;height:44px;min-width:44px;padding:0!important;border:0!important;border-radius:50%!important;background:none!important;flex:none}
.dot>span{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-size:13px;line-height:1;font-variant-numeric:tabular-nums;
border:.5px solid var(--vk-line3);color:var(--vk-fg2);background:var(--vk-bg)}
.dot>span svg{width:15px;height:15px}
.dot[aria-current=step]>span{background:var(--vk-pri);color:var(--vk-onpri);border-color:var(--vk-pri)}
.dot.done>span{background:var(--vk-ok-bg);color:var(--vk-ok);border-color:transparent}.dot.done[aria-current=step]>span{background:var(--vk-ok);color:var(--vk-bg)}
.dot:focus-visible{outline:none}.dot:focus-visible>span{outline:2px solid var(--vk-fg);outline-offset:2px}
.prog{display:none;gap:3px;align-items:center;height:44px;min-width:0}.foot .prog{flex:1;min-width:96px}.prog>b{flex:1;height:4px;border-radius:2px;background:var(--vk-line2)}
.prog>b.on{background:var(--vk-pri)}.prog>b.done{background:var(--vk-ok)}
.compact .rail{display:none}.compact .prog{display:flex}
.bd{display:grid;min-width:0;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:4px 24px;align-items:center}
.stk{display:grid;min-width:0}.stk>*{grid-area:1/1;min-width:0;opacity:0;visibility:hidden}.stk>.on{opacity:1;visibility:visible}
.ill{justify-items:center;align-items:center}.ill>*{width:100%;max-width:210px}.narrow .ill>*{max-width:170px}
.ttl{font-size:16px;font-weight:500;line-height:1.35;margin:0 0 2px}
.why{font-size:14px;line-height:1.5;color:var(--vk-fg2);margin:0 0 4px}
.st8{font-size:13px;line-height:1.5;margin-top:2px}
.ck{display:flex;gap:10px;align-items:center;min-height:44px;padding:2px 0;font-size:14px;line-height:1.4;cursor:pointer;position:relative;-webkit-tap-highlight-color:transparent}
.ck input{position:absolute;opacity:0;width:1px;height:1px;margin:0;left:0;top:50%}
.ck svg{flex:none;width:20px;height:20px}
.ck rect{fill:none;stroke:var(--vk-line3);stroke-width:1}
.ck path{fill:none;stroke:var(--vk-onpri);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:14;stroke-dashoffset:14}
.ck input:checked+svg rect{fill:var(--vk-pri);stroke:var(--vk-pri)}.ck input:checked+svg path{stroke-dashoffset:0}
.ck input:checked~span{color:var(--vk-fg2)}
.ck input:focus-visible+svg rect{stroke:var(--vk-fg);stroke-width:2}
.foot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px;flex-wrap:wrap}
.foot .nav{display:flex;gap:8px;margin-left:auto}
.cnt{font-size:13px;color:var(--vk-fg2);font-variant-numeric:tabular-nums;display:inline-flex;align-items:center;gap:6px;min-width:0}
.cnt svg{width:15px;height:15px}.cnt.all{color:var(--vk-ok);font-weight:500}
.nav[hidden]{display:none}.one .rail,.one .prog,.one .top{display:none}.one .cap .hd i{display:none}
.cap .hd{display:flex;align-items:center;gap:8px}.cap .hd i{flex:none;width:10px;height:10px;border-radius:50%}
.scene svg{display:block;width:100%;height:auto}
.scene [data-s]:not(.vk-body){opacity:.28}.scene [data-s].on{opacity:1}
.scene [data-s][data-a]:not(.on){opacity:0}.scene .lbls [data-s]{opacity:1}.scene [data-on].off{opacity:0;visibility:hidden}
.scene .vk-tint{fill:color-mix(in srgb,var(--c,#D85A30) var(--h,0%),var(--vk-bg))}.scene .vk-tint.on,.scene .on .vk-tint{--h:30%}
.scene .vk-cm,.scene .vk-ct{fill:none;stroke-linecap:round;opacity:0;pointer-events:none}
.scene .vk-cm{stroke-width:7;stroke-dasharray:3 197;stroke-dashoffset:-58.8}.scene .vk-ct{stroke-width:5;stroke-dasharray:14 186;stroke-dashoffset:-44.8}
.scene .on .vk-cm{opacity:1}.scene .on .vk-ct{opacity:.35}
.scene .lb{fill:var(--vk-fg2)}.scene .lb.on{fill:var(--vk-fg);font-weight:500}
.scene .bdg circle{fill:var(--vk-bg);stroke:var(--vk-line3);stroke-width:1}.scene .bdg text{fill:var(--vk-fg2);font-weight:500}
.scene .bdg.on circle{fill:var(--vk-pri);stroke:var(--vk-pri)}.scene .bdg.on text{fill:var(--vk-onpri)}
.scene.vk-badges .lbl{display:none}.scene:not(.vk-badges) .bdg{display:none}
@media(prefers-reduced-motion:no-preference){
.vk:not(.fast) .ill>*{transition:opacity .12s var(--eo),transform 0s .12s,visibility 0s .12s;transform:translateX(calc(var(--d,1)*10px))}
.vk:not(.fast) .ill>.on{transition:opacity .28s var(--eo) .05s,transform .28s var(--eo) .05s,visibility 0s .05s;transform:none}
.vk:not(.fast) .txt>*{transition:opacity .08s var(--eo),transform 0s .08s,visibility 0s .08s;transform:translateY(4px)}
.vk:not(.fast) .txt>.on{transition:opacity .22s var(--eo) .1s,transform .22s var(--eo) .1s,visibility 0s .1s;transform:none}
.vk:not(.fast) .scene [data-s]{transition:opacity .16s var(--eo)}.vk:not(.fast) .scene [data-s].on{transition:opacity .26s var(--eo) .04s}
.vk:not(.fast) .scene [data-on]{transition:opacity .26s var(--eo) .04s,visibility 0s}.vk:not(.fast) .scene [data-on].off{transition:opacity .16s var(--eo),visibility 0s .16s}
.vk:not(.fast) .scene [data-s][data-a]{transition:opacity .1s}.vk:not(.fast) .scene [data-s][data-a].on{transition:opacity .2s var(--eo) .18s}
.vk:not(.fast) .scene .vk-tint,.vk:not(.fast) .scene .lb{transition:fill .16s var(--eo)}
.scene .on .vk-cm{animation:vk-cm 1.8s linear .3s 2.6 both}.scene .on .vk-ct{animation:vk-ct 1.8s linear .3s 2.6 both}
@keyframes vk-cm{from{stroke-dashoffset:3}to{stroke-dashoffset:-100}}@keyframes vk-ct{from{stroke-dashoffset:17}to{stroke-dashoffset:-86}}
.vk:not(.fast) .dot>span{transition:background-color .15s,color .15s,border-color .15s}
.ck path{transition:stroke-dashoffset .16s var(--eo)}.ck rect{transition:fill .12s,stroke .12s}
.dot:active>span{transform:scale(.94)}.dot>span{transition:transform .1s var(--eo)}
.vk button:active{transform:scale(.97)}.vk button{transition:background-color .15s,transform .1s var(--eo),opacity .15s}}
`;

const ckBox = '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="1.5" y="1.5" width="17" height="17" rx="4"/><path d="M5.5 10.5l3 3 6-7"/></svg>';

function normStep(s, kind) {
  if (!Array.isArray(s)) return s;
  return kind == 'cycle' ? { t: s[0], why: s[1], state: s[2], color: s[3] } : { t: s[0], why: s[1], items: s[2], icon: s[3] };
}

function _steps(target, o) {
  const kind = o.kind || (o.scene ? 'cycle' : 'plan');
  if (!Array.isArray(o.steps) || !o.steps.length) throw new Error('нет шагов (steps)');
  const S = o.steps.map(s => normStep(s, kind)), N = S.length;
  S.forEach((s, k) => { if (!s || s.t == null) throw new Error('у шага ' + (k + 1) + ' нет названия'); });
  const plan = kind != 'cycle', check = plan && o.check !== false;
  const { el, root } = mount(target, STEPS_CSS, o.label || o.title || (plan ? 'План по шагам' : 'Цикл по стадиям'));
  const st = store(o.store);
  const saved = st.get();
  const done = S.map((s, k) => (s.items && s.items.length ? s.items : [null]).map((_, j) => !!(saved.done && saved.done[k] && saved.done[k][j])));
  let i = Math.min(N - 1, Math.max(0, saved.i ?? o.start ?? 0)), last = 0;

  const railHTML = `<div class="rail${plan ? '' : ' short'}">${S.map((s, k) => `${k ? '<i aria-hidden="true"></i>' : ''}<button class="dot" data-k="${k}" aria-label="${plan ? 'Шаг' : 'Стадия'} ${k + 1}: ${esc(s.t)}"><span>${k + 1}</span>${plan ? `<em class="nm" aria-hidden="true">${esc(s.t)}</em>` : ''}</button>`).join('')}</div>
    <div class="prog" aria-hidden="true">${S.map(() => '<b></b>').join('')}</div>`;
  const nav = `<div class="nav"${N == 1 ? ' hidden' : ''}><button class="back" aria-label="Назад">${ICON.back}</button><button class="next pri"></button></div>`;
  const items = (s, k) => !check ? '' : (s.items && s.items.length ? s.items : ['Сделано']).map((c, j) =>
    `<label class="ck"><input type="checkbox" data-k="${k}" data-j="${j}"${done[k][j] ? ' checked' : ''}>${ckBox}<span>${esc(c)}</span></label>`).join('');
  const nb = k => N > 1 ? k + 1 + '. ' : '';
  const txt = S.map((s, k) => `<div${plan ? '' : ' class="cap"'}>${plan ? `<div class="ttl">${nb(k)}${esc(s.t)}</div>` :
    `<div class="hd ttl"><i style="background:${col(s.color)}"></i>${nb(k)}${esc(s.t)}</div>`}${s.why ? `<div class="why">${esc(s.why)}</div>` : ''}${s.state ? `<div class="st8">${esc(s.state)}</div>` : ''}${items(s, k)}</div>`).join('');
  const hdr = o.title ? `<div class="hdr">${esc(o.title)}</div>` : '';
  if (plan) {
    const art = s => s.svg ? s.svg : (s.icon || s.art) ? thing(s.icon || s.art, { label: s.t }) : '';
    const hasArt = S.some(s => s.svg || s.icon || s.art);
    root.innerHTML = `${hdr}<div class="top">${railHTML}</div><div class="bd">${hasArt ? `<div class="stk ill">${S.map(s => `<div>${art(s)}</div>`).join('')}</div>` : ''}
      <div class="stk txt">${txt}</div></div><div class="foot"><span class="cnt" aria-live="polite"></span>${nav}</div>`;
  } else {
    root.innerHTML = `${hdr}<div class="scene"></div><div class="stk txt" aria-live="polite">${txt}</div><div class="foot">${railHTML}${nav}</div>`;
    buildScene(root.querySelector('.scene'), o.scene || {}, S);
  }
  root.classList.add(plan ? 'plan' : 'cycle');
  if (N == 1) root.classList.add('one');
  const $ = s => [...root.querySelectorAll(s)];
  const dots = $('.dot'), bars = $('.prog>b'), cnt = root.querySelector('.cnt'), next = root.querySelector('.next'), back = root.querySelector('.back');
  const layers = [...$('.stk.txt>*'), ...$('.stk.ill>*')];

  const stepDone = k => done[k].every(Boolean);
  function paint() {
    dots.forEach((b, k) => {
      const ok = check && stepDone(k);
      b.classList.toggle('done', ok);
      b.setAttribute('aria-current', k == i ? 'step' : 'false');
      const sp = b.firstElementChild, want = ok ? 'ok' : String(k + 1);
      if (sp.dataset.v != want) { sp.dataset.v = want; sp.innerHTML = ok ? ICON.check : k + 1; }
    });
    bars.forEach((b, k) => { b.className = k == i ? 'on' : check && stepDone(k) ? 'done' : ''; });
    layers.forEach(e => { const on = [...e.parentNode.children].indexOf(e) == i; e.classList.toggle('on', on); e.setAttribute('aria-hidden', !on); e.inert = !on; });
    root.querySelectorAll('.scene [data-s]').forEach(e => e.classList.toggle('on', stagesOf(e.getAttribute('data-s')).includes(i)));
    root.querySelectorAll('.scene [data-on]').forEach(e => e.classList.toggle('off', !stagesOf(e.getAttribute('data-on')).includes(i)));
    if (cnt) {
      const n = done.filter((d, k) => stepDone(k)).length, left = S.map((_, k) => k).filter(k => !stepDone(k)).map(k => k + 1);
      cnt.innerHTML = !check ? `Шаг ${i + 1} из ${N}` : n == N ? `${ICON.check}Готово: все ${N} ${plural(N, ['шаг', 'шага', 'шагов'])}` :
        i == N - 1 && N > 1 ? `Не отмечены шаги: ${left.join(', ')}` : `Готово шагов: ${n} из ${N}`;
      cnt.classList.toggle('all', check && n == N);
    }
    next.textContent = plan && i == N - 1 ? 'Сначала' : 'Далее';
    back.setAttribute('aria-disabled', plan && i == 0);
  }
  function go(n, how) {
    if (api.dead) return;
    const now = performance.now();
    const fast = how == 'fast' || how == 'init' || how == 'repeat' || reduced() || now - last < 140;
    last = now;
    const j = plan ? (n > N - 1 ? 0 : Math.max(0, n)) : ((n % N) + N) % N;
    if (j == i && how != 'init') return;
    const fwd = n > i || (j == 0 && i == N - 1);
    root.classList.toggle('fast', fast);
    /* Быстрый переход: незаконченные уходы досрочно завершаются, иначе старый текст ещё 80 мс виден рядом с новым. */
    if (fast && root.getAnimations) root.getAnimations({ subtree: true }).forEach(a => { if (a.transitionProperty) try { a.finish(); } catch (e) { } });
    root.style.setProperty('--d', fwd ? 1 : -1);
    i = j;
    paint();
    st.set({ i, done });
    o.onStep && o.onStep(i);
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    active = api;
    if (b.classList.contains('dot')) go(+b.dataset.k);
    else if (b === next) go(i + 1);
    else if (b === back && b.getAttribute('aria-disabled') != 'true') go(i - 1);
  });
  root.addEventListener('change', e => {
    const t = e.target; if (!t.dataset || t.dataset.j == null) return;
    done[+t.dataset.k][+t.dataset.j] = t.checked; st.set({ i, done }); paint();
  });
  root.addEventListener('pointerdown', () => { active = api; });
  root.addEventListener('focusin', () => { active = api; });
  /* Клавиши ←/→: свой обработчик у каждого степпера. Не из полей ввода хоста, не с модификаторами (Alt/Cmd+← — «назад» браузера).
     Листает тот степпер, внутри которого фокус; иначе — последний, где кликали; иначе — единственный на странице. */
  const onKey = e => {
    if (api.dead || e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (e.key != 'ArrowRight' && e.key != 'ArrowLeft') return;
    const path = e.composedPath ? e.composedPath() : [e.target], inner = path[0];
    if (inner && inner.nodeType == 1 && (inner.isContentEditable || /^(TEXTAREA|SELECT)$/.test(inner.tagName) || (inner.tagName == 'INPUT' && inner.type != 'checkbox'))) return;
    const live = INSTANCES.filter(x => x.go && !x.dead), owner = live.find(x => path.includes(x.el));
    if (owner ? owner !== api : !(active === api || (!live.includes(active) && live.length == 1))) return;
    if (inner && inner.tagName == 'INPUT' && !path.includes(el)) return;
    go(i + (e.key == 'ArrowRight' ? 1 : -1), e.repeat ? 'repeat' : 'key'); e.preventDefault();
  };
  D.addEventListener('keydown', onKey);
  const api = { el, root, kind, get i() { return i; }, n: N, go, done, persistent: st.persistent, off() { D.removeEventListener('keydown', onKey); if (active === api) active = null; } };
  INSTANCES.push(api);
  /* Рельс: компактный вид — по расчёту (N×44 + связки), а не по scrollWidth (WebKit считает его иначе). Переключение — в следующем кадре (без цикла ResizeObserver). */
  const fit = () => raf(() => {
    if (api.dead) return;
    const r = root.querySelector('.rail'), foot = root.querySelector('.foot'), navW = root.querySelector('.nav').getBoundingClientRect().width;
    const need = N * 44 + (N - 1) * 4, have = plan ? root.clientWidth + 16 : foot.clientWidth - navW - 12;
    /* Цикл: точки не влезают рядом с кнопками — рельс на своей строке (номера стадий остаются); полоска — только если не влезают и так. */
    /* Рядом с кнопками — только если связки между точками выйдут не короче 12 px (иначе «1 - 2 - 3» чёрточками). */
    const wrap = !plan && need + (N - 1) * 8 > have && need <= foot.clientWidth;
    root.classList.toggle('wrap', wrap);
    root.classList.toggle('compact', need > have && !wrap);
    root.classList.toggle('narrow', root.clientWidth < 440);
    if (plan && r) {
      root.classList.remove('named', 'named1');
      if (N > 1 && root.clientWidth >= 520 && !root.classList.contains('compact')) {
        root.classList.add('named');
        const gapPx = (root.clientWidth + 16 - 44) / Math.max(1, N - 1), ws = $('.nm').map(x => x.getBoundingClientRect().width);
        if (!ws.every((w, k) => w > 0 && w <= (k == 0 || k == N - 1 ? gapPx / 2 + 22 - 10 : gapPx - 10))) { root.classList.remove('named'); root.classList.add('named1'); }
      }
    }
  });
  if (typeof ResizeObserver == 'function') new ResizeObserver(fit).observe(root); else fit();
  el.vk = api;
  go(i, 'init');
  return api;
}
const steps = (t, o) => guard('steps', t, o, () => _steps(t, o));
let active = null;

/* Список стадий из атрибута: «2», «0 1 2», «0-2», «0,3-4» (счёт с нуля). */
const stagesOf = v => String(v ?? '').split(/[\s,]+/).filter(Boolean).flatMap(t => { const m = t.match(/^(\d+)-(\d+)$/); if (!m) return isFinite(+t) ? [+t] : []; const o = []; for (let k = +m[1]; k <= +m[2]; k++) o.push(k); return o; });
/* Отметка «правильно» (галочка в кружке, зелёная) или «неправильно» (крест, коралл) — для плоских сцен «так / не так». */
const mark = (kind, x, y, r = 16) => { const ok = kind == 'ok' || kind === true, c = ok ? 'var(--vk-ok)' : 'var(--vk-force)', q = r * 0.42;
  return `<g class="vk-mark"><circle cx="${x}" cy="${y}" r="${r}" style="fill:color-mix(in srgb,${c} 14%,var(--vk-bg));stroke:${c};stroke-width:1.5"/><path d="${ok ? `M${x - q} ${y + q * 0.05}L${x - q * 0.25} ${y + q * 0.75}L${x + q} ${y - q * 0.7}` : `M${x - q * 0.8} ${y - q * 0.8}L${x + q * 0.8} ${y + q * 0.8}M${x + q * 0.8} ${y - q * 0.8}L${x - q * 0.8} ${y + q * 0.8}`}" style="fill:none;stroke:${c};stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round"/></g>`; };
/* Второй аргумент svg-функции сцены: предметы и линии тушью (как в touch), отметки «так / не так», цвета смыслов. */
const SK = { thing: (n, x, y, h, ink) => thingAt(n, x, y, h, ink), shape: (d, x, y, s, ink) => shapeAt(d, x, y, s, ink), ink: (p, w, s) => inkLine(p, w, s), mark, col };

/* Сцена цикла: SVG от Claude + слой подписей, который библиотека раскладывает сама.
   scene: {svg: строка или (iso)=>строка, w=680, h, labels:[[текст,[x,y],стадия|null,{at:[x,y],end:true}]], col: x колонки подписей}
   В SVG: data-s="k" — элемент стадии (тускнеет до .28, если не активен; тела с классом vk-body не тускнеют никогда),
   data-a — видно только на своей стадии, data-flow — у трубки появляется «комета» по ходу потока, vk-tint — тело подкрашивается цветом стадии. */
function buildScene(box, sc, S) {
  const W = sc.w || 680, H = sc.h || 340;
  const I = iso(sc.iso || {});
  const body = typeof sc.svg == 'function' ? sc.svg(I, SK) : sc.svg;
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(sc.title || '')}">${DEFS}<g class="art">${body}</g><g class="lbls"></g></svg>`;
  const svg = box.firstElementChild;
  svg.querySelectorAll('[data-flow]').forEach(p => {
    const d = p.getAttribute('d'), c = p.getAttribute('stroke') || getComputedStyle(p).stroke;
    if (p.hasAttribute('data-s')) {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('data-s', p.getAttribute('data-s')); p.removeAttribute('data-s');
      p.parentNode.insertBefore(g, p); g.appendChild(p);
    }
    p.insertAdjacentHTML('afterend', `<path class="vk-ct" pathLength="100" d="${d}" stroke="${c}"/><path class="vk-cm" pathLength="100" d="${d}" stroke="${c}"/>`);
  });
  heads(svg);
  svg.querySelectorAll('.vk-tint').forEach(e => { const s = stagesOf(e.getAttribute('data-s'))[0]; if (s != null && S[s]) e.style.setProperty('--c', col(S[s].color)); });
  const L = (sc.labels || []).map(([t, a, s, opt = {}]) => ({ t, a: a.length == 3 ? I.P(...a) : a, s, opt }));
  const lg = svg.querySelector('.lbls');
  lg.innerHTML = L.map((l, k) => `<g class="lbl"${l.s != null ? ` data-s="${l.s}" data-lab` : ''}><circle cx="${l.a[0]}" cy="${l.a[1]}" r="2.2" style="fill:var(--vk-fg2)"/><path class="leader vk-ld"/><text class="t lb${l.s != null ? '' : ' minor'}" dominant-baseline="central">${esc(l.t)}</text></g>`).join('')
    + L.map(l => l.s == null ? '' : `<g class="bdg" data-s="${l.s}" data-lab aria-hidden="true"><circle cx="${l.a[0]}" cy="${l.a[1]}"/><text x="${l.a[0]}" y="${l.a[1]}" text-anchor="middle" dominant-baseline="central" class="t">${l.s + 1}</text></g>`).join('');
  lg.querySelectorAll('[data-lab]').forEach(g => g.classList.add('vk-body'));
  lg.querySelectorAll('.lbl[data-s] text').forEach(t => t.setAttribute('data-s', t.parentNode.getAttribute('data-s')));
  const col0 = sc.col ?? W - 220;
  const layout = k => {
    const f = Math.max(14, Math.ceil(11.5 / k)), gap = f * 1.75;
    const gs = [...lg.querySelectorAll('.lbl')];
    const free = [], fixed = [];
    L.forEach((l, n) => (l.opt.at ? fixed : free).push([l, gs[n]]));
    free.sort((p, q) => p[0].a[1] - q[0].a[1]);
    let y = -1e9;
    const ys = free.map(([l]) => (y = Math.max(l.a[1], y + gap)));
    const over = ys.length ? ys[ys.length - 1] - (H - f) : 0;
    if (over > 0) for (let n = ys.length - 1, lim = H - f; n >= 0; n--) { ys[n] = Math.min(ys[n], lim); lim = ys[n] - gap; }
    free.forEach(([l, g], n) => {
      const [ax, ay] = l.a, ly = ys[n], t = g.querySelector('text');
      t.setAttribute('x', col0 + 8); t.setAttribute('y', ly); t.removeAttribute('text-anchor');
      g.querySelector('path').setAttribute('d', ly == ay ? `M${ax + 5} ${ay}H${col0}` : `M${ax + 5} ${ay}H${col0 - 14}L${col0} ${ly}`);
    });
    fixed.forEach(([l, g]) => {
      const [ax, ay] = l.a, [tx, ty] = l.opt.at, t = g.querySelector('text');
      t.setAttribute('x', tx); t.setAttribute('y', ty); t.setAttribute('text-anchor', l.opt.end ? 'end' : 'start');
      const lx = l.opt.end ? tx + 8 : tx - 8;
      g.querySelector('path').setAttribute('d', l.opt.leader === false ? '' : Math.abs(lx - ax) < 2 ? `M${ax} ${ay - 5}V${ty}` : `M${ax} ${ay - 5}V${ty}H${lx}`);
    });
    lg.querySelectorAll('.bdg circle').forEach(c => c.setAttribute('r', f * 0.78));
    /* Проверка раскладки: подписи в кадре, не друг на друге, не на рёбрах рисунка. Иначе — номера на рисунке. */
    box.classList.remove('vk-badges');
    const bb = gs.map(g => g.querySelector('text').getBBox());
    /* Причина номеров вместо подписей — в data-why у .scene (для отладки сцены). */
    const out = bb.findIndex(b => b.x < 2 || b.x + b.width > W - 2 || b.y < 0 || b.y + b.height > H);
    let bad = out >= 0 ? 'вне кадра: ' + gs[out].textContent : '';
    for (let p = 0; p < bb.length && !bad; p++) for (let q = p + 1; q < bb.length; q++) {
      const a = bb[p], b = bb[q];
      if (a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height) { bad = 'друг на друге: ' + gs[p].textContent + ' × ' + gs[q].textContent; break; }
    }
    if (!bad && textOnStrokes(svg.querySelector('.art'), bb)) bad = 'подпись на штрихе рисунка';
    box.classList.toggle('vk-badges', !!bad);
    if (bad) box.dataset.why = bad; else delete box.dataset.why;
  };
  fitText(svg, W, layout);
}

/* Пересекает ли рамка текста штрих рисунка (рёбра, трубки). Проба точками вдоль каждого штриха. */
function textOnStrokes(art, boxes) {
  if (!boxes.length) return false;
  const els = art.querySelectorAll('path,line,polyline,polygon,rect,circle,ellipse');
  for (const e of els) {
    const cs = getComputedStyle(e);
    if (cs.stroke == 'none' || parseFloat(cs.strokeWidth) == 0 || cs.visibility == 'hidden' || !e.getTotalLength) continue;
    let len; try { len = e.getTotalLength(); } catch (x) { continue; }
    const n = Math.min(400, Math.ceil(len / 3));
    for (let k = 0; k <= n; k++) {
      const p = e.getPointAtLength(len * k / n);
      for (const b of boxes) if (p.x > b.x + 1 && p.x < b.x + b.width - 1 && p.y > b.y + 1 && p.y < b.y + b.height - 1) return true;
    }
  }
  return false;
}

/* iso — помощник аксонометрии 2:1 для сцен цикла (приёмы diagram-design type-exploded и арены A4).
   Оси: x — влево-вниз, y — вправо-вниз, z — вверх. o — экранная точка начала координат.
   Грани: k — верх (светлая), l — бок по x, r — бок по y (тень); e — ребро. Тела (vk-body) всегда непрозрачны. */
function iso(o = {}) {
  const O = o.o || [168, 236];
  const P = (x, y, z) => [O[0] - x + y, O[1] + (x + y) / 2 - z];
  const q = a => P(...a).map(v => +v.toFixed(1)).join(' ');
  const poly = (c, a, extra = '') => `<polygon class="${c} e" points="${a.map(q).join(',')}"${extra}/>`;
  const path = s => s.map(([c, ...a]) => c + a.map(q).join(' ')).join('');
  const box = (x0, x1, y0, y1, z0, z1, c = '') =>
    poly('l ' + c, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]]) +
    poly('r ' + c, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]) +
    poly('k ' + c, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]);
  /* Змеевик в плоскости x = const: n прямых между y0 и y1, шаг h вниз по z. */
  const snake = (x, y0, y1, z0, n, h) => {
    const s = [['M', [x, y0, z0]]]; let y = y0, z = z0;
    for (let k = 0; k < n; k++) {
      const y2 = y == y0 ? y1 : y0, d = y2 > y ? 10 : -10;
      s.push(['L', [x, y2, z]]);
      if (k < n - 1) { s.push(['C', [x, y2 + d, z], [x, y2 + d, z - h], [x, y2, z - h]]); z -= h; }
      y = y2;
    }
    return s;
  };
  /* Трубка с потоком: цвет = состояние вещества; s — стадия; комета добавится сама (data-flow). */
  const tube = (segs, color, s, w) => `<path class="p" data-flow${s != null ? ` data-s="${+s}"` : ''} d="${path(segs)}" stroke="${col(color, 'var(--vk-fg2)')}"${w ? ` style="stroke-width:${w}"` : ''}/>`;
  /* Вертикальный цилиндр (компрессор, бак): непрозрачное тело, подкрашивается цветом стадии s. */
  const cyl = (x, y, r, h, s) => {
    const [a, b] = P(x, y, 0), [, t] = P(x, y, h), rx = +(r * 1.414).toFixed(1), ry = +(r * 0.707).toFixed(1);
    const ds = s != null ? ` data-s="${s}"` : '';
    return `<path class="vk-body vk-tint e"${ds} d="M${a - rx} ${t}V${b}A${rx} ${ry} 0 0 0 ${a + rx} ${b}V${t}Z"/>` +
      `<ellipse class="vk-body k e" cx="${a}" cy="${t}" rx="${rx}" ry="${ry}"/>`;
  };
  return { P, q, poly, path, box, snake, tube, cyl, O };
}

/* calc — «ползунки → пересчёт»: сверху итог (главное число на первом экране телефона), ниже ползунки, ниже график.
   calc('#id', {title, inputs:[[подпись,min,max,шаг,старт,формат]], fmt:'money', run:(v, f)=>({head, big, parts:[[подпись,число,цвет]], series:[{name,pts:[[x,y]],main|dash|area,color}], x:формат, y:формат, note})})
   Формат: 'money' | 'pct' | 'years' | 'months' | 'num' | 'compact' | 'кг' (единица) | функция. Пересчёт на каждое движение (input), без задержки.
   Цвет по смыслу (STYLE §1): деньги и главный ряд — янтарь, сила/давление — коралл, холод/вода — синий; синий хоста не берётся. */
const CALC_CSS = `
.ins{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:0 24px;margin-top:12px}
.sl{display:grid;grid-template-columns:minmax(50%,1fr) minmax(0,auto);align-items:baseline;gap:0 8px;font-size:14px;min-width:0}
.sl>span{color:var(--vk-fg2);min-width:0}.sl>b{font-weight:500;font-variant-numeric:tabular-nums;min-width:0;text-align:right}
.sl input{grid-column:1/-1}
input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:44px;margin:0;background:transparent;cursor:pointer;touch-action:pan-y;--p:50%}
input[type=range]:focus{outline:none}
input[type=range]::-webkit-slider-runnable-track{height:4px;border-radius:2px;background:linear-gradient(var(--vk-acc),var(--vk-acc)) 0/var(--p) 100% no-repeat,var(--vk-line2)}
input[type=range]::-moz-range-track{height:4px;border-radius:2px;background:var(--vk-line2)}
input[type=range]::-moz-range-progress{height:4px;border-radius:2px;background:var(--vk-acc)}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;margin-top:-9px;border-radius:50%;background:var(--vk-bg);border:1.5px solid var(--vk-ink)}
input[type=range]::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:var(--vk-bg);border:1.5px solid var(--vk-ink)}
input[type=range]:focus-visible::-webkit-slider-thumb{outline:2px solid var(--vk-fg);outline-offset:2px}
.hd{font-size:14px;color:var(--vk-fg2)}
.big{font-size:32px;font-weight:500;line-height:1.2;font-variant-numeric:tabular-nums;min-width:0}
.bar{display:flex;height:10px;margin:10px 0 6px;border-radius:5px;overflow:hidden;background:var(--vk-neutral)}
.bar>i{display:block;height:100%}
.pts{display:flex;justify-content:space-between;flex-wrap:wrap;gap:4px 16px;font-size:14px;font-variant-numeric:tabular-nums}
.pts>span{min-width:0}.pts b{font-weight:500}.pts i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:6px;vertical-align:-1px}
.ch{position:relative;margin-top:8px}.ch svg{display:block;width:100%;height:170px;touch-action:pan-y}
.ch text{font-size:12px;fill:var(--vk-fg2);font-variant-numeric:tabular-nums}
.rd{font-size:13px;color:var(--vk-fg2);min-height:20px;font-variant-numeric:tabular-nums}
.lg{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:13px;color:var(--vk-fg2)}
.lg s{display:inline-block;width:16px;height:0;border-top:2px solid;margin-right:6px;vertical-align:middle;text-decoration:none}
.note{font-size:13px;color:var(--vk-fg2);margin-top:6px}
@media(prefers-reduced-motion:no-preference){.bar>i{transition:width .15s var(--eo)}}
`;
const PART_COL = ['var(--vk-line3)', 'var(--vk-acc)', COL.hot, COL.cold];
const mxOf = a => a.reduce((m, v) => v > m ? v : m, -Infinity), mnOf = a => a.reduce((m, v) => v < m ? v : m, Infinity);
/* Крупное число без ложной точности: от миллиона — «≈ 2,63 млн ₽». */
fmt.moneyShort = (v, cur = 'RUB') => { if (Math.abs(v) < 1e6) return fmt.money(v, cur); const s = nf({ notation: 'compact', maximumFractionDigits: 2 }).format(v), e = Math.abs(v) >= 1e9 ? 1e9 : 1e6;
  return (Math.abs(Math.round(v / e * 100) / 100 * e - v) < 0.5 ? '' : '≈\u00a0') + s + '\u00a0' + (cur == 'RUB' ? '₽' : cur); };
/* «Круглый» шаг оси: 1 / 2 / 2,5 / 5 × 10ⁿ, не меньше v. */
const niceUp = v => { if (!(v > 0)) return 1; const p = Math.pow(10, Math.floor(Math.log10(v))); return [1, 2, 2.5, 5, 10].map(m => m * p).find(x => x >= v * (1 - 1e-9)); };
/* Слово подсказки графика — по формату оси x. */
const HINT = { years: 'любой год', months: 'любой месяц' };

function sliderHTML(x, k) {
  return `<label class="sl"><span>${esc(x[0])}</span><b class="num"></b><input type="range" data-k="${k}" min="${+x[1]}" max="${+x[2]}" step="${+x[3] || 1}" value="${+x[4]}" aria-label="${esc(x[0])}"></label>`;
}
function readSliders(ins, defs, outs) {
  return ins.map((e, k) => {
    const v = +e.value, s = toFmt(defs[k][5])(v), span = (+e.max - +e.min) || 1;
    outs[k].textContent = s; e.setAttribute('aria-valuetext', s);
    e.style.setProperty('--p', Math.max(0, Math.min(100, (v - e.min) / span * 100)) + '%');
    return v;
  });
}

function _calc(target, o) {
  if (!Array.isArray(o.inputs) || !o.inputs.length || typeof o.run != 'function') throw new Error('нужны inputs и run');
  const { el, root } = mount(target, CALC_CSS, o.label || o.title || 'Калькулятор');
  const F = toFmt(o.fmt || 'money'), BF = o.fmt && o.fmt != 'money' ? F : fmt.moneyShort;
  root.innerHTML = `${o.title ? `<div class="hdr">${esc(o.title)}</div>` : ''}<div class="hd" aria-live="polite"></div><div class="big num"></div><div class="bar" aria-hidden="true"></div><div class="pts"></div>
   <div class="ins">${o.inputs.map(sliderHTML).join('')}</div>
   <div class="ch"><div class="rd"></div><svg role="img" aria-label="${esc(o.chartLabel || 'График')}"></svg></div><div class="lg"></div><div class="note"></div>`;
  const $ = s => root.querySelector(s), ins = [...root.querySelectorAll('input')], outs = [...root.querySelectorAll('.sl>b')];
  let R = null, hover = null;
  const draw = () => {
    const svg = $('.ch svg'), W = svg.getBoundingClientRect().width || 600, H = 170, ser = (R.series || []).filter(s => s && Array.isArray(s.pts) && s.pts.length);
    $('.ch').style.display = ser.length ? '' : 'none'; $('.lg').style.display = ser.length ? '' : 'none';
    if (!ser.length) return;
    const xf = toFmt(R.x || 'num'), yf = toFmt(R.y || 'compact');
    const ys = ser.flatMap(s => s.pts.map(p => +p[1]).filter(isFinite)), xs = ser.flatMap(s => s.pts.map(p => +p[0]).filter(isFinite));
    let mx = Math.max(mxOf(ys), 0), mn = Math.min(mnOf(ys), 0); if (mx - mn < 1e-9) mx = mn + 1;
    /* Деления — круглые числа (не «761,8 тыс.»): верх и низ оси округляются вверх до шага 1 / 2 / 2,5 / 5 × 10ⁿ. */
    if (mn < 0) { mn = -niceUp(-mn); mx = mx > 0 ? niceUp(mx) : 0; } else mx = 2 * niceUp(mx / 2);
    const x0 = mnOf(xs), x1 = Math.max(mxOf(xs), x0 + 1e-9);
    const ticks = mn < 0 ? [mn, 0, mx] : [0, mx / 2, mx];
    const L = Math.max(...ticks.map(z => yf(z).length)) * 7 + 10, B = 20;
    const X = x => L + (x - x0) / (x1 - x0) * (W - L - 6), Y = v => H - B - (v - mn) / (mx - mn) * (H - B - 8);
    const line = p => p.map((q, n) => (n ? 'L' : 'M') + X(q[0]).toFixed(1) + ' ' + Y(q[1]).toFixed(1)).join('');
    const sc = s => s.main ? col(s.color, 'var(--vk-acc)') : s.area ? 'var(--vk-line3)' : col(s.color, 'var(--vk-fg2)');
    let g = ticks.map(z => `<path d="M${L} ${Y(z).toFixed(1)}H${W}" stroke="var(--vk-line)" stroke-width="1"/><text x="${L - 6}" y="${Y(z) + 4}" text-anchor="end">${esc(yf(z))}</text>`).join('');
    ser.forEach(s => {
      if (s.area) g += `<path d="${line(s.pts)}L${X(s.pts[s.pts.length - 1][0])} ${Y(Math.max(mn, 0))}L${X(s.pts[0][0])} ${Y(Math.max(mn, 0))}Z" fill="var(--vk-neutral)"/><path d="${line(s.pts)}" fill="none" stroke="var(--vk-line3)"/>`;
      else g += `<path d="${line(s.pts)}" fill="none" stroke="${sc(s)}" stroke-width="${s.main ? 2.5 : 1.25}"${s.dash ? ' stroke-dasharray="4 3"' : ''} stroke-linejoin="round"/>`;
    });
    g += `<text x="${L}" y="${H - 4}">${esc(xf(x0))}</text><text x="${W - 6}" y="${H - 4}" text-anchor="end">${esc(xf(x1))}</text>`;
    const main = ser.find(s => s.main) || ser[0];
    const hx = hover == null ? null : main.pts.reduce((b, p) => Math.abs(X(p[0]) - hover) < Math.abs(X(b[0]) - hover) ? p : b);
    if (hx) {
      g += `<path d="M${X(hx[0])} 8V${H - B}" stroke="var(--vk-line3)" stroke-width="1"/>` + ser.map(s => {
        const p = s.pts.find(q => q[0] == hx[0]); return p ? `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="3.5" fill="${s.main ? sc(s) : 'var(--vk-bg)'}" stroke="${sc(s)}"/>` : '';
      }).join('');
      $('.rd').textContent = xf(hx[0]) + ': ' + ser.map(s => { const p = s.pts.find(q => q[0] == hx[0]); return p ? s.name + ' ' + F(p[1]) : ''; }).filter(Boolean).join(' · ');
    } else $('.rd').textContent = R.hint || 'Проведите по графику, чтобы увидеть ' + (HINT[R.x] || 'любую точку');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = g;
    $('.lg').innerHTML = ser.map(s => `<span><s style="color:${sc(s)};${s.dash ? 'border-top-style:dashed' : ''}"></s>${esc(s.name)}</span>`).join('');
  };
  const up = () => {
    const v = readSliders(ins, o.inputs, outs);
    try { R = o.run(v, fmt) || {}; } catch (e) { console.error('vkui.calc run:', e); R = { head: 'Не получилось посчитать: ' + e.message }; }
    $('.hd').textContent = R.head || '';
    $('.big').textContent = typeof R.big == 'number' ? (isFinite(R.big) ? BF(R.big) : '—') : (R.big ?? '');
    const P = (R.parts || []).filter(p => Array.isArray(p) && isFinite(p[1])), tot = P.reduce((a, p) => a + Math.max(0, p[1]), 0) || 1;
    $('.bar').style.display = P.length ? '' : 'none';
    $('.bar').innerHTML = P.map((p, k) => `<i style="width:${Math.max(0, p[1]) / tot * 100}%;background:${col(p[2], PART_COL[k] || 'var(--vk-fg2)')}"></i>`).join('');
    /* Доли — с той же точностью, что итог: итог «≈ 2,63 млн ₽» — и доли в миллионах, а не «1 330 426 ₽». */
    const PF = typeof R.big == 'number' && Math.abs(R.big) >= 1e6 ? BF : F;
    $('.pts').innerHTML = P.map((p, k) => `<span><i style="background:${col(p[2], PART_COL[k] || 'var(--vk-fg2)')}"></i><span class="muted">${esc(p[0])}</span> <b>${esc(PF(p[1]))}</b></span>`).join('');
    $('.note').textContent = R.note || '';
    draw();
  };
  root.addEventListener('input', up);
  const svg = $('.ch svg');
  svg.addEventListener('pointermove', e => { hover = e.clientX - svg.getBoundingClientRect().left; draw(); });
  svg.addEventListener('pointerleave', () => { hover = null; draw(); });
  up();
  if (typeof ResizeObserver == 'function') new ResizeObserver(() => raf(() => R && draw())).observe(svg);
  const api = { el, root, set(k, v) { ins[k].value = v; up(); }, get values() { return ins.map(e => +e.value); }, result: () => R };
  el.vk = api; INSTANCES.push(api);
  return api;
}
const calc = (t, o) => guard('calc', t, o, () => _calc(t, o));

/* cards — сравнение 2–4 вариантов колонками одного листа (не «карточки в карточке»): тонкие разделители, предмет вверху,
   факты выровнены строками, плюсы ✓ и минусы × цветом текста. Рекомендованный вариант — янтарная метка и слово, на телефоне он первый.
   Один вопрос-продолжение внизу (sendPrompt).
   cards('#id', {title, items:[{name, sub, icon, facts:[[подпись,значение]], pros:[], cons:[], ask:'Расскажи подробнее про …', best:true}], ask}) */
const CARDS_CSS = `
.cds{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr))}
.cd{display:flex;flex-direction:column;gap:8px;padding:2px 16px 4px;border-left:.5px solid var(--vk-line2);min-width:0;position:relative}
.cd:first-child{border-left:0;padding-left:0}.cd:last-child{padding-right:0}
.cd .nm{font-size:16px;font-weight:500;line-height:1.3}
.cd .rec{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--vk-acc-t);font-weight:500;margin-top:-4px}.cd .rec i{width:8px;height:8px;border-radius:50%;background:var(--vk-acc)}
.cd .sb{font-size:14px;color:var(--vk-fg2)}
.cd .ic{height:64px;display:flex;align-items:center;justify-content:flex-start}.cd .ic svg{height:64px!important;width:auto!important;max-width:100%!important;margin:0!important}
.cd dl{margin:0;display:grid;gap:2px;font-size:14px}.cd dl>div{display:flex;justify-content:space-between;gap:8px;border-top:.5px solid var(--vk-line);padding-top:4px;min-width:0}
.cd dt{color:var(--vk-fg2);min-width:0}.cd dd{margin:0;font-weight:500;text-align:right;font-variant-numeric:tabular-nums;min-width:0}
.cd ul{list-style:none;margin:0;padding:0;font-size:14px;line-height:1.45;flex:1}
.cd li{display:flex;gap:8px;margin:5px 0;min-width:0}.cd li svg{flex:none;width:14px;height:14px;margin-top:3px;color:var(--vk-fg)}.cd li.m svg{color:var(--vk-fg2)}
.stack .cds{grid-template-columns:minmax(0,1fr)}.stack .cd{border-left:0;padding:14px 0;border-top:.5px solid var(--vk-line2)}.stack .cd:first-child{border-top:0;padding-top:0}
.stack .rec[style]{display:none}.stack .cd.best{order:-1;border-top:0;padding-top:0}.stack .cd.best~.cd:first-child{border-top:.5px solid var(--vk-line2);padding-top:14px}
.ask{margin-top:14px;display:flex;min-width:0}.ask button{white-space:normal;text-align:left;padding:10px 16px;max-width:100%}
`;
const OK_ICON = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const NO_ICON = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
function _cards(target, o) {
  if (!Array.isArray(o.items) || !o.items.length) throw new Error('нет вариантов (items)');
  const { el, root } = mount(target, CARDS_CSS, o.label || o.title || 'Сравнение вариантов');
  const It = o.items.map(d => Array.isArray(d) ? { name: d[0], sub: d[1], pros: d[2], cons: d[3], ask: d[4], best: d[5] } : d);
  const np = Math.max(...It.map(d => (d.pros || []).length)), nm = Math.max(...It.map(d => (d.cons || []).length));
  const best = It.find(d => d.best), q = o.ask || (best && best.ask), qLabel = o.askLabel || (best ? `Подробнее про «${best.name}»` : 'Спросить подробнее');
  const pad = n => '<li aria-hidden="true" style="visibility:hidden"><svg></svg><span>.</span></li>'.repeat(Math.max(0, n));
  root.innerHTML = `${o.title ? `<div class="hdr">${esc(o.title)}</div>` : ''}<div class="cds" style="--n:${It.length}">${It.map(d => `<div class="cd${d.best ? ' best' : ''}">
    ${d.icon ? `<div class="ic">${thing(d.icon, { label: d.name, ink: 3.4 })}</div>` : ''}
    <div class="nm">${esc(d.name)}</div>${best ? `<div class="rec"${d.best ? '' : ' aria-hidden="true" style="visibility:hidden"'}><i></i>${esc(o.bestLabel || 'Рекомендуем')}</div>` : ''}
    ${d.sub ? `<div class="sb">${esc(d.sub)}</div>` : ''}
    ${d.facts ? `<dl>${d.facts.map(f => `<div><dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join('')}</dl>` : ''}
    <ul>${(d.pros || []).map(x => `<li class="p">${OK_ICON}<span><span class="sr">Плюс: </span>${esc(x)}</span></li>`).join('')}${pad(np - (d.pros || []).length)}${(d.cons || []).map(x => `<li class="m">${NO_ICON}<span><span class="sr">Минус: </span>${esc(x)}</span></li>`).join('')}${pad(nm - (d.cons || []).length)}</ul></div>`).join('')}</div>
    ${q ? `<div class="ask"><button class="pri" data-ask="${esc(q)}">${esc(qLabel)}</button></div>` : ''}`;
  root.addEventListener('click', e => { const b = e.target.closest('button[data-ask]'); if (b) ask(b.dataset.ask); });
  if (best) root.classList.add('hasbest');
  const fitC = () => raf(() => root.classList.toggle('stack', root.clientWidth < It.length * 175));
  if (typeof ResizeObserver == 'function') new ResizeObserver(fitC).observe(root); else fitC();
  const api = { el, root }; el.vk = api; INSTANCES.push(api);
  return api;
}
const cards = (t, o) => guard('cards', t, o, () => _cards(t, o));

/* touch — «потрогай и пойми»: один ползунок меняет рисунок, главное число и строку состояния.
   touch('#id', {title, input:[подпись,min,max,шаг,старт,формат,[левый край,правый край]], h:280,
     draw:(v,k)=>'<svg-разметка>' (k.thing(имя,x,y,высота), k.ink([[x,y],…],толщина) — предметы и линии тушью в облике набора),
     big:v=>[подпись,значение], facts:v=>[[подпись,значение]], status:v=>'строка'}) */
const TOUCH_CSS = CALC_CSS + `
.scn svg{display:block;width:100%;height:auto}
.rng{display:flex;align-items:center;gap:8px}.rng>span{font-size:13px;line-height:1.3;color:var(--vk-fg2);min-width:0;max-width:30%}.rng input{flex:1;min-width:0}
.res{display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:2px 16px;margin-top:6px}
.res>*{min-width:0}.res .big{font-size:26px}.res small{display:block;font-size:13px;color:var(--vk-fg2)}
.fx{font-size:13px;color:var(--vk-fg2);font-variant-numeric:tabular-nums}
.sta{margin-top:8px;font-size:14px;line-height:1.45;min-height:42px}
.tl{display:grid;grid-template-columns:repeat(auto-fit,minmax(96px,1fr));gap:8px;font-variant-numeric:tabular-nums;margin-top:6px}
.tl>div{border-top:.5px solid var(--vk-line2);padding-top:4px;min-width:0}.tl small{display:block;font-size:12px;color:var(--vk-fg2)}.tl b{font-size:16px;font-weight:500}
`;
function _touch(target, o) {
  const x = o.input; if (!Array.isArray(x) || typeof o.draw != 'function') throw new Error('нужны input и draw');
  const { el, root } = mount(target, TOUCH_CSS, o.label || o.title || 'Модель с ползунком');
  const W = o.w || 680, H = o.h || 280, ends = x[6] || [];
  root.innerHTML = `${o.title ? `<div class="hdr">${esc(o.title)}</div>` : ''}<div class="scn"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.desc || o.title || x[0])}">${DEFS}<g></g></svg></div>
    <div class="sl" style="margin-top:4px"><span>${esc(x[0])}</span><b class="num"></b></div>
    <div class="rng">${ends[0] ? `<span>${esc(ends[0])}</span>` : ''}<input type="range" min="${+x[1]}" max="${+x[2]}" step="${+x[3] || 1}" value="${+x[4]}" aria-label="${esc(x[0])}">${ends[1] ? `<span>${esc(ends[1])}</span>` : ''}</div>
    <div class="res"><div><small></small><div class="big num"></div></div><div class="fx"></div></div><div class="tl"></div><div class="sta" aria-live="polite"></div>`;
  const $ = s => root.querySelector(s), inp = $('input'), g = $('.scn g'), out = $('.sl b');
  const K = { thing: thingAt, shape: shapeAt, ink: inkLine, col, mark };
  fitText($('.scn svg'), W);
  const up = () => {
    const [v] = readSliders([inp], [x], [out]);
    try {
      g.innerHTML = o.draw(v, K); heads(g);
      const B = o.big ? o.big(v) : null;
      $('.res small').textContent = B ? B[0] : ''; $('.res .big').textContent = B ? B[1] : '';
      $('.fx').textContent = o.facts ? o.facts(v).map(f => f[0] + ' ' + f[1]).join(' · ') : '';
      $('.tl').innerHTML = (o.tiles ? o.tiles(v) : []).map(t => `<div><small>${esc(t[0])}</small><b>${esc(t[1])}</b></div>`).join('');
      $('.sta').textContent = o.status ? o.status(v) : '';
    } catch (e) { console.error('vkui.touch:', e); $('.sta').textContent = 'Не получилось нарисовать: ' + e.message; }
  };
  inp.addEventListener('input', up); up();
  const api = { el, root, set(v) { inp.value = v; up(); } }; el.vk = api; INSTANCES.push(api);
  return api;
}
const touch = (t, o) => guard('touch', t, o, () => _touch(t, o));

export { steps, calc, cards, touch, things, iso, fmt, COL as colors, VERSION };
if (typeof window != "undefined") window.vkui = { steps, calc, cards, touch, things, iso, fmt, colors: COL, VERSION };
