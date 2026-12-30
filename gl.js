// Живая фигура: нули и единицы на WebGL, без библиотек. Всё движение считает видеокарта.
// fig.go(ключ, части) перестраивает фигуру, fig.anchors: блоки страницы [data-fig], за которыми она летает при прокрутке.
window.makeFigure = (cv, anchors, tagBox, still) => {
const rnd = Math.random, TAU = 6.2832, small = innerWidth < 820, N = small ? 11000 : 30000;
const gl = cv.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'high-performance' });
const api = { ok: !!gl, n: N, fps: 0, id: '', go() {}, color() {}, turn() {}, rain() {} };
if (!gl) return api;
// ---- силуэты: рисуем на холсте, непрозрачные точки становятся местами для цифр
const poly = (c, p) => { c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.fill() };
const SHAPE = {
  '00': (c, cut) => { c.beginPath(); c.roundRect(6, 28, 188, 144, 10); c.fill(); cut(); [20, 34, 48].forEach(a => { c.beginPath(); c.arc(a, 43, 4.5, 0, 7); c.fill() }); c.fillRect(6, 56, 188, 4); c.fillRect(22, 74, 82, 52); [76, 94, 112].forEach(b => c.fillRect(118, b, 58, 8)); c.fillRect(22, 142, 154, 12) },
  '01': (c, cut) => { poly(c, [6, 96, 194, 18, 158, 178, 100, 136, 72, 166, 64, 116]); cut(); poly(c, [66, 116, 166, 46, 84, 126, 76, 152]) },
  '11': (c, cut) => { c.beginPath(); c.roundRect(14, 48, 172, 84, 42); c.fill(); poly(c, [16, 90, 74, 124, 48, 168, 24, 172, 8, 150]); poly(c, [184, 90, 126, 124, 152, 168, 176, 172, 192, 150]); cut(); c.fillRect(38, 80, 38, 12); c.fillRect(51, 67, 12, 38); [[142, 70], [158, 86], [126, 86], [142, 102]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 7, 0, 7); c.fill() }) },
};
const memo = {};
function points(k) {
  if (memo[k]) return memo[k]; const out = new Float32Array(N * 3); if (k[0] !== '=') memo[k] = out;
  if (k === '10') { for (let i = 0; i < N; i++) { const a = rnd() * TAU, cap = rnd() < .45, r = cap ? Math.sqrt(rnd()) * .74 : .74; out.set([Math.cos(a) * r, -.62 + i % 3 * .46 + (cap ? (rnd() < .5 ? 0 : .32) : rnd() * .32), Math.sin(a) * r], i * 3) } return out }
  const Q = 300, o = document.createElement('canvas'); o.width = o.height = Q; const c = o.getContext('2d', { willReadFrequently: true });
  if (k[0] === '=') { const f = z => c.font = `800 ${z}px Onest, system-ui, sans-serif`; const rows = k.length > 9 ? k.slice(1).split(' ') : [k.slice(1)]; f(100); const z = Math.min(210, 290 / rows.length, ...rows.map(w => 29200 / c.measureText(w).width)); f(z); c.textAlign = 'center'; c.textBaseline = 'middle'; rows.forEach((w, i) => c.fillText(w, Q / 2, Q / 2 + (i - (rows.length - 1) / 2) * z * .95)) }
  else { c.scale(Q / 200, Q / 200); SHAPE[k](c, () => c.globalCompositeOperation = 'destination-out') }
  const d = c.getImageData(0, 0, Q, Q).data, on = (a, b) => a >= 0 && b >= 0 && a < Q && b < Q && d[(b * Q + a) * 4 + 3] > 120, fill = [], edge = [];
  for (let b = 0; b < Q; b++) for (let a = 0; a < Q; a++) if (on(a, b)) (on(a - 3, b) && on(a + 3, b) && on(a, b - 3) && on(a, b + 3) ? fill : edge).push(a, b);
  if (!edge.length) return points('00');
  for (let i = 0; i < N; i++) { const e = i % 5 < 2 || !fill.length, s = e ? edge : fill, q = (rnd() * s.length / 2 | 0) * 2; out.set([(s[q] + rnd()) / Q * 2 - 1, (s[q + 1] + rnd()) / Q * 2 - 1, e ? rnd() * .32 - .16 : rnd() < .5 ? -.16 : .16], i * 3) }
  return out;
}
const PART = [ // части идеи: шесть тел на орбите
  () => { const v = [rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1]; v[rnd() * 3 | 0] = rnd() < .5 ? -1 : 1; return v.map(n => n * .8) },
  () => { const a = rnd() * TAU, z = rnd() * 2 - 1, r = Math.sqrt(1 - z * z); return [Math.cos(a) * r, z, Math.sin(a) * r] },
  () => { const a = rnd() * TAU, b = rnd() * TAU, r = .8 + .3 * Math.cos(b); return [Math.cos(a) * r, Math.sin(a) * r, .3 * Math.sin(b)] },
  () => { const h = Math.sqrt(rnd()), a = rnd() * TAU; return [Math.cos(a) * h, h * 1.8 - 1, Math.sin(a) * h] },
  () => { const t = rnd() * 2 - 1, w = rnd() * .5 - .25, z = rnd() * .5 - .25; return rnd() < .5 ? [t, w, z] : [w, t, z] },
  () => { const t = rnd() * 2 - 1, s = rnd() < .5 ? 0 : 3.14; return [Math.cos(t * 5 + s) * .7, t, Math.sin(t * 5 + s) * .7] },
];
// ---- программа для видеокарты
const VS = `attribute vec3 a,b;attribute vec4 r;uniform vec2 res,cen,cur,rot,hit;uniform float m,t,S,spread,age,dpr,fall,push,big,lit;varying float al,gx,wh;
void main(){float k=clamp(m*1.7-r.x*.7,0.,1.);k=k*k*(3.-2.*k);vec3 p=mix(a,b,k)+(r.yzw-.5)*sin(k*3.1416)*1.1;
p.xy+=vec2(sin(t*.9+r.w*40.),cos(t*.8+r.y*40.))*.006;
float cy=cos(rot.y),sy=sin(rot.y),cx=cos(rot.x),sx=sin(rot.x);float X=p.x*cy+p.z*sy,Z0=p.z*cy-p.x*sy,Y=p.y*cx+Z0*sx,Z=Z0*cx-p.y*sx,f=3./max(.6,3.-Z);
vec2 q=cen+vec2(X,Y)*S*f;vec2 st=vec2(r.x,fract(r.w+fall*(.25+r.z*.75)))*res;float far=smoothstep(r.y*.35,.65+r.y*.35,spread);q=mix(q,st,far);
vec2 d=q-cur;float l=length(d)+.001,near=exp(-l*l/(1.2e4*dpr*dpr))*push;q+=vec2(-d.y,d.x)/l*near*12.*dpr*sin(t*4.+r.w*6.3);
vec2 h=q-hit;float hl=length(h)+.001,ring=(hl-age*1100.*dpr)/(70.*dpr),wave=exp(-ring*ring)*exp(-age*1.8);q+=h/hl*wave*70.*dpr;near=min(1.,near+wave);
gl_Position=vec4(q.x/res.x*2.-1.,1.-q.y/res.y*2.,0.,1.);
gl_PointSize=max(3.,big*dpr*mix(f,.6+r.z,far)*(.75+r.z*.5+near*.3));al=mix(clamp(.5+Z*.75,.13,1.),mix(step(.55,r.y)*(.03+r.z*.12),.12+r.z*.5,lit),far);al=min(1.,al+near*.15);gx=mod(floor(t*(.5+r.z)+near*sin(t*9.+r.w*40.)*2.+r.w*9.),2.);wh=max(step(.9,r.z),near*.28+wave*.4);}`;
const FS = `precision mediump float;uniform sampler2D tex;uniform vec3 col;varying float al,gx,wh;void main(){float v=texture2D(tex,vec2((gl_PointCoord.x+gx)*.5,gl_PointCoord.y)).a*al;gl_FragColor=vec4(mix(col,vec3(1.),wh)*v,v*.55);}`;
const P = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const h = gl.createShader(k); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(h)); gl.attachShader(P, h) }
gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) { api.ok = false; return api } gl.useProgram(P);
const U = {}; 'res cen cur rot hit m t S spread age dpr fall push big lit col tex'.split(' ').forEach(n => U[n] = gl.getUniformLocation(P, n));
const buf = (n, z, data) => { const b = gl.createBuffer(), l = gl.getAttribLocation(P, n); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, z, gl.FLOAT, false, 0, 0); return b };
const R4 = Float32Array.from({ length: N * 4 }, rnd), from = Float32Array.from({ length: N * 3 }, () => (rnd() - .5) * 6); let to = from.slice();
const A = buf('a', 3, from), B = buf('b', 3, to); buf('r', 4, R4); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
(() => { const o = document.createElement('canvas'); o.width = 128; o.height = 64; const c = o.getContext('2d'); c.font = 'bold 58px Consolas, Menlo, monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('0', 32, 35); c.fillText('1', 96, 35); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, o); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(w => gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE)) })();
// ---- кадр
let mix = 1, key = '00', tags = [], raf = 0, last = 0, t = 0, rx = 0, ry = 0, spin = 0, drag = null, px = -9e3, py = -9e3, mx = 0, my = 0, push = 0, cx = innerWidth * .7, cy = innerHeight * .5, S = 200, spread = 1, hx = 0, hy = 0, hitAt = -1e5, fall = 0, rainT = 0, dpr = 1, frames = 0, mark = 0, slow = 0, col = [.4, .7, 1], want = [.4, .7, 1], first = true, asleep = false, glow = 0, at = null, shown = null;
function size() { dpr = Math.min(devicePixelRatio || 1, small ? 2 : 1.5); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; gl.viewport(0, 0, cv.width, cv.height); if (still) draw(0) }
function draw(now) {
  raf = 0; const dt = Math.min(3, Math.max(.2, (now - last) / 16.7)); last = now; const e = still ? 1 : 1 - .9 ** dt; t += still ? 0 : dt / 60;
  // к какому блоку лететь: тот, чей центр ближе к центру экрана
  let best = null, bd = 1e9; for (const a of anchors) { const r = a.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - innerHeight / 2); if (r.height && d < bd) { bd = d; best = r; at = a } } if (at !== shown && bd < innerHeight * .75) { shown = at; api.onscene?.(at) }
  let aim = 1; if (best) { const full = at.dataset.wide ? best.width * .5 : Math.min(best.width * .46, best.height * .47); aim = Math.max(0, Math.min(1, (bd - innerHeight * .42) / (innerHeight * .4))); const k = first ? 1 : aim < 1 ? Math.min(1, e * 2.4) : e; cx += (best.left + best.width / 2 - cx) * k; cy += (best.top + best.height / 2 - cy) * (first ? 1 : aim < 1 ? .6 + .4 * e : e); S += (full - S) * k; first = false }
  const rain = now < rainT; if (rain) aim = 1; spread += (aim - spread) * e * .8; mix = Math.min(1, mix + dt / 95); push += ((px > -1e3 ? 1 : 0) - push) * e; fall += dt * (rain ? .012 : .0004);
  if (!drag) { spin *= .95 ** dt; } const word = key[0] === '=', T1 = (word ? .22 : tags.length ? .28 : .5) * Math.sin(t * .42) + mx * .7 + spin, T0 = (key === '10' ? .42 : word ? 0 : .1) + my * .35; ry += (T1 - ry) * e; rx += (T0 - rx) * e; if (still) { ry = .3 + spin; rx = T0 }
  for (let i = 0; i < 3; i++) col[i] += (want[i] - col[i]) * e * .7;
  gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(U.res, cv.width, cv.height); gl.uniform2f(U.cen, cx * dpr, cy * dpr); gl.uniform2f(U.cur, px * dpr, py * dpr); gl.uniform2f(U.rot, rx, ry);
  gl.uniform1f(U.m, still ? 1 : mix); gl.uniform1f(U.t, t); gl.uniform1f(U.S, S * dpr); gl.uniform1f(U.spread, spread); gl.uniform2f(U.hit, hx * dpr, hy * dpr); gl.uniform1f(U.age, Math.min(9, (now - hitAt) / 1000)); gl.uniform1f(U.dpr, dpr); gl.uniform1f(U.fall, fall); gl.uniform1f(U.push, still ? 0 : push); gl.uniform1f(U.big, Math.max(6, Math.min(10.5, S / 33))); gl.uniform1f(U.lit, glow += ((rain ? 1 : 0) - glow) * e); gl.uniform3fv(U.col, col);
  gl.drawArrays(gl.POINTS, 0, api.n);
  // подписи частей
  tagBox.style.opacity = tags.length && spread < .3 && mix > .6 ? 1 : 0;
  tags.forEach((g, i) => { const c = Math.cos(ry), s = Math.sin(ry), X = g.x * c, Z0 = -g.x * s, Y = g.y * Math.cos(rx) + Z0 * Math.sin(rx), f = 3 / (3 - Z0), el = tagBox.children[i]; if (!el) return; const h = el.offsetWidth / 2 + 8; el.style.transform = `translate(${Math.max(h, Math.min(innerWidth - h, cx + X * S * f))}px,${cy + Y * S * f + S * .22}px) translate(-50%,0)` });
  frames++; if (now - mark > 1000) { if (mark && now - mark < 1600) { api.fps = Math.round(frames * 1000 / (now - mark)); if (api.fps < 40 && document.hasFocus() && ++slow > 1 && api.n > 5000) { api.n = api.n * .7 | 0; slow = 0 } else if (api.fps >= 40) slow = 0 } mark = now; frames = 0 }
  if (!still) kick();
}
const kick = () => { if (!raf && !asleep) raf = requestAnimationFrame(draw) };
addEventListener('resize', size); size();
document.addEventListener('visibilitychange', () => { mark = 0 });
if (still) addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(draw) }, { passive: true });
addEventListener('pointermove', e => { if (e.pointerType !== 'touch') { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5 } px = e.clientX; py = e.clientY; if (drag !== null) { spin += (e.clientX - drag) * .008; drag = e.clientX; if (still) draw(last) } }, { passive: true });
addEventListener('pointerup', () => { drag = null }); addEventListener('pointercancel', () => { drag = null; px = -9e3 }); addEventListener('touchend', () => { px = -9e3 }, { passive: true }); document.addEventListener('mouseleave', () => { px = -9e3 });
anchors.forEach(a => { let x0 = 0; a.addEventListener('pointerdown', e => { drag = x0 = e.clientX }); a.addEventListener('click', e => { if (Math.abs(e.clientX - x0) < 6) { hx = e.clientX; hy = e.clientY; hitAt = performance.now(); api.onhit?.() } }) });
Object.assign(api, {
  onscene: null,
  go(k, parts = []) {
    const id = k + parts.map(p => p.i); tagBox.innerHTML = ''; parts.forEach(p => { const s = document.createElement('span'); s.textContent = p.t; tagBox.append(s) });
    if (api.id === id) { if (still) draw(last); return } api.id = id; key = k;
    for (let i = 0; i < N; i++) { let q = Math.max(0, Math.min(1, mix * 1.7 - R4[i * 4] * .7)); q = q * q * (3 - 2 * q); for (let j = i * 3; j < i * 3 + 3; j++) from[j] += (to[j] - from[j]) * q } // отсюда продолжаем, даже если прошлая сборка не закончилась
    const base = points(k), n = parts.length, per = n ? Math.min(N * .09, N * .45 / n) | 0 : 0, M = N - per * n, z = n ? .58 : 1; to = new Float32Array(N * 3); for (let j = 0; j < N * 3; j++) to[j] = base[j] * z;
    tags = parts.map((p, q) => ({ x: Math.cos(q / n * TAU - 1.571) * .95, y: Math.sin(q / n * TAU - 1.571) * .82 - .04 }));
    for (let i = 0; i < per * n; i++) { const q = i % n, g = tags[q], w = i % 9 === 0, r = .5 + rnd() * .28, v = w ? [g.x * r, g.y * r, 0] : PART[parts[q].i % 6]().map((c, d) => c * .15 + [g.x, g.y, 0][d]); to.set(v, (i * 7919 % N) * 3) } // части разбросаны по номерам, чтобы не пропасть на слабом устройстве
    gl.bindBuffer(gl.ARRAY_BUFFER, A); gl.bufferSubData(gl.ARRAY_BUFFER, 0, from); gl.bindBuffer(gl.ARRAY_BUFFER, B); gl.bufferSubData(gl.ARRAY_BUFFER, 0, to); mix = 0; if (still) draw(last);
  },
  color(c) { want = c; if (still) { col = [...c]; draw(last) } }, turn() { if (!still) ry += TAU }, rain() { if (!still) rainT = performance.now() + 6000 },
  sleep(on) { asleep = on; mark = 0; if (!on) kick() },
});
if (!still) kick(); return api;
};
