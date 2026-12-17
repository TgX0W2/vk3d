/*! vkui 2.0.0 — визуал-кит v2: степпер, ползунки, карточки, «потрогай», предметы. MIT. https://github.com/TgX0W2/vk3d */
/* perfect-freehand 1.2.3 — (c) 2021 Stephen Ruiz Ltd, MIT License, https://github.com/steveruizok/perfect-freehand
   Встроен без изменений логики (обёрнут в функцию). Полный текст лицензии: lib/LICENSES.md */
const getStroke=(()=>{const{PI:e}=Math,t=e+1e-4,n=.5,r=[1,1];function i(e,t,n,r=e=>e){return e*r(.5-t*(.5-n))}const{min:a}=Math;function o(e,t,n){let r=a(1,t/n);return a(1,e+(a(1,1-r)-e)*(r*.275))}function s(e){return[-e[0],-e[1]]}function c(e,t){return[e[0]+t[0],e[1]+t[1]]}function l(e,t,n){return e[0]=t[0]+n[0],e[1]=t[1]+n[1],e}function u(e,t){return[e[0]-t[0],e[1]-t[1]]}function d(e,t,n){return e[0]=t[0]-n[0],e[1]=t[1]-n[1],e}function f(e,t){return[e[0]*t,e[1]*t]}function p(e,t,n){return e[0]=t[0]*n,e[1]=t[1]*n,e}function m(e,t){return[e[0]/t,e[1]/t]}function h(e){return[e[1],-e[0]]}function g(e,t){let n=t[0];return e[0]=t[1],e[1]=-n,e}function ee(e,t){return e[0]*t[0]+e[1]*t[1]}function _(e,t){return e[0]===t[0]&&e[1]===t[1]}function v(e){return Math.hypot(e[0],e[1])}function y(e,t){let n=e[0]-t[0],r=e[1]-t[1];return n*n+r*r}function b(e){return m(e,v(e))}function x(e,t){return Math.hypot(e[1]-t[1],e[0]-t[0])}function S(e,t,n){let r=Math.sin(n),i=Math.cos(n),a=e[0]-t[0],o=e[1]-t[1],s=a*i-o*r,c=a*r+o*i;return[s+t[0],c+t[1]]}function C(e,t,n,r){let i=Math.sin(r),a=Math.cos(r),o=t[0]-n[0],s=t[1]-n[1],c=o*a-s*i,l=o*i+s*a;return e[0]=c+n[0],e[1]=l+n[1],e}function w(e,t,n){return c(e,f(u(t,e),n))}function te(e,t,n,r){let i=n[0]-t[0],a=n[1]-t[1];return e[0]=t[0]+i*r,e[1]=t[1]+a*r,e}function T(e,t,n){return c(e,f(t,n))}const E=[0,0],D=[0,0],O=[0,0];function k(e,n){let r=T(e,b(h(u(e,c(e,[1,1])))),-n),i=[],a=1/13;for(let n=a;n<=1;n+=a)i.push(S(r,e,t*2*n));return i}function A(e,n,r){let i=[],a=1/r;for(let r=a;r<=1;r+=a)i.push(S(n,e,t*r));return i}function j(e,t,n){let r=u(t,n),i=f(r,.5),a=f(r,.51);return[u(e,i),u(e,a),c(e,a),c(e,i)]}function M(e,n,r,i){let a=[],o=T(e,n,r),s=1/i;for(let n=s;n<1;n+=s)a.push(S(o,e,t*3*n));return a}function ne(e,t,n){return[c(e,f(t,n)),c(e,f(t,n*.99)),u(e,f(t,n*.99)),u(e,f(t,n))]}function N(e,t,n){return e===!1||e===void 0?0:e===!0?Math.max(t,n):e}function re(e,t,n){return e.slice(0,10).reduce((e,r)=>{let i=r.pressure;return t&&(i=o(e,r.distance,n)),(e+i)/2},e[0].pressure)}function P(e,n={}){let{size:r=16,smoothing:a=.5,thinning:f=.5,simulatePressure:m=!0,easing:_=e=>e,start:v={},end:b={},last:x=!1}=n,{cap:S=!0,easing:w=e=>e*(2-e)}=v,{cap:T=!0,easing:P=e=>--e*e*e+1}=b;if(e.length===0||r<=0)return[];let F=e[e.length-1].runningLength,I=N(v.taper,r,F),L=N(b.taper,r,F),R=(r*a)**2,z=[],B=[],V=re(e,m,r),H=i(r,f,e[e.length-1].pressure,_),U,W=e[0].vector,G=e[0].point,K=G,q=G,J=K,Y=!1;for(let n=0;n<e.length;n++){let{pressure:a}=e[n],{point:s,vector:h,distance:v,runningLength:b}=e[n],x=n===e.length-1;if(!x&&F-b<3)continue;f?(m&&(a=o(V,v,r)),H=i(r,f,a,_)):H=r/2,U===void 0&&(U=H);let S=b<I?w(b/I):1,T=F-b<L?P((F-b)/L):1;H=Math.max(.01,H*Math.min(S,T));let k=(x?e[n]:e[n+1]).vector,A=x?1:ee(h,k),j=ee(h,W)<0&&!Y,M=A!==null&&A<0;if(j||M){g(E,W),p(E,E,H);for(let e=0;e<=1;e+=.07692307692307693)d(D,s,E),C(D,D,s,t*e),q=[D[0],D[1]],z.push(q),l(O,s,E),C(O,O,s,t*-e),J=[O[0],O[1]],B.push(J);G=q,K=J,M&&(Y=!0);continue}if(Y=!1,x){g(E,h),p(E,E,H),z.push(u(s,E)),B.push(c(s,E));continue}te(E,k,h,A),g(E,E),p(E,E,H),d(D,s,E),q=[D[0],D[1]],(n<=1||y(G,q)>R)&&(z.push(q),G=q),l(O,s,E),J=[O[0],O[1]],(n<=1||y(K,J)>R)&&(B.push(J),K=J),V=a,W=h}let X=[e[0].point[0],e[0].point[1]],Z=e.length>1?[e[e.length-1].point[0],e[e.length-1].point[1]]:c(e[0].point,[1,1]),Q=[],$=[];if(e.length===1){if(!(I||L)||x)return k(X,U||H)}else{I||L&&e.length===1||(S?Q.push(...A(X,B[0],13)):Q.push(...j(X,z[0],B[0])));let t=h(s(e[e.length-1].vector));L||I&&e.length===1?$.push(Z):T?$.push(...M(Z,t,H,29)):$.push(...ne(Z,t,H))}return z.concat($,B.reverse(),Q)}const F=[0,0];function I(e){return e!=null&&e>=0}function L(e,t={}){let{streamline:i=.5,size:a=16,last:o=!1}=t;if(e.length===0)return[];let s=.15+(1-i)*.85,l=Array.isArray(e[0])?e:e.map(({x:e,y:t,pressure:r=n})=>[e,t,r]);if(l.length===2){let e=l[1];l=l.slice(0,-1);for(let t=1;t<5;t++)l.push(w(l[0],e,t/4))}l.length===1&&(l=[...l,[...c(l[0],r),...l[0].slice(2)]]);let u=[{point:[l[0][0],l[0][1]],pressure:I(l[0][2])?l[0][2]:.25,vector:[...r],distance:0,runningLength:0}],f=!1,p=0,m=u[0],h=l.length-1;for(let e=1;e<l.length;e++){let t=o&&e===h?[l[e][0],l[e][1]]:w(m.point,l[e],s);if(_(m.point,t))continue;let r=x(t,m.point);if(p+=r,e<h&&!f){if(p<a)continue;f=!0}d(F,m.point,t),m={point:t,pressure:I(l[e][2])?l[e][2]:n,vector:b(F),distance:r,runningLength:p},u.push(m)}return u[0].vector=u[1]?.vector||[0,0],u}function R(e,t={}){return P(L(e,t),t)}var z=R;return R})();

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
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

export { things, thing };
