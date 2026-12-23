/* Los personajes del equipo: figuras modeladas por fórmula (volúmenes que se funden, como plastilina) y una ficha corta por persona.
   Medidas en «cabezas»: la cabeza está en el origen con radio 1, mira hacia +z y los pies quedan en y = -4.6. */
window.PERSONAJES = T => {
/* ---------- volúmenes ---------- */
const { min, max, abs, hypot, sin, cos, atan2, sqrt } = Math;
const elip = (x, y, z, a, b, c) => { const k = hypot(x / a, y / b, z / c), g = hypot(x / (a * a), y / (b * b), z / (c * c)); return g < 1e-6 ? -min(a, b, c) : k * (k - 1) / g; };
const caps = (x, y, z, A, B, ra, rb = ra) => { const dx = B[0] - A[0], dy = B[1] - A[1], dz = B[2] - A[2]; const t = max(0, min(1, ((x - A[0]) * dx + (y - A[1]) * dy + (z - A[2]) * dz) / (dx * dx + dy * dy + dz * dz))); return hypot(x - A[0] - dx * t, y - A[1] - dy * t, z - A[2] - dz * t) - ra - (rb - ra) * t; };
const une = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; }, saca = (a, b, k) => -une(-a, b, k), cruza = (a, b, k) => -une(-a, -b, k);
/* de fórmula a malla (surface nets): un vértice por celda que toca la superficie, normales por gradiente */
function malla(f, a, b, p) {
  const nx = Math.ceil((b[0] - a[0]) / p) + 1, ny = Math.ceil((b[1] - a[1]) / p) + 1, nz = Math.ceil((b[2] - a[2]) / p) + 1; const v = new Float32Array(nx * ny * nz), id = new Int32Array(nx * ny * nz).fill(-1); const I = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) v[I(i, j, k)] = f(a[0] + i * p, a[1] + j * p, a[2] + k * p);
  const pos = [], nor = [], idx = []; const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]]; const c = new Float32Array(8);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let m = 0; for (let q = 0; q < 8; q++) { c[q] = v[I(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]; if (c[q] < 0) m |= 1 << q; } if (!m || m === 255) continue;
    let x = 0, y = 0, z = 0, n = 0; for (const [s, t] of E) if ((m >> s & 1) !== (m >> t & 1)) { const u = c[s] / (c[s] - c[t]); x += (s & 1) + ((t & 1) - (s & 1)) * u; y += (s >> 1 & 1) + ((t >> 1 & 1) - (s >> 1 & 1)) * u; z += (s >> 2) + ((t >> 2) - (s >> 2)) * u; n++; }
    const X = a[0] + (i + x / n) * p, Y = a[1] + (j + y / n) * p, Z = a[2] + (k + z / n) * p, e = .012; let gx = f(X + e, Y, Z) - f(X - e, Y, Z), gy = f(X, Y + e, Z) - f(X, Y - e, Z), gz = f(X, Y, Z + e) - f(X, Y, Z - e); const l = hypot(gx, gy, gz) || 1;
    id[I(i, j, k)] = pos.length / 3; pos.push(X, Y, Z); nor.push(gx / l, gy / l, gz / l); }
  const cara = (A, B, C, D, r) => { if (A < 0 || B < 0 || C < 0 || D < 0) return; r ? idx.push(A, C, B, A, D, C) : idx.push(A, B, C, A, C, D); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const d = v[I(i, j, k)] < 0;
    if (d !== v[I(i + 1, j, k)] < 0) cara(id[I(i, j - 1, k - 1)], id[I(i, j, k - 1)], id[I(i, j, k)], id[I(i, j - 1, k)], !d);
    if (d !== v[I(i, j + 1, k)] < 0) cara(id[I(i - 1, j, k - 1)], id[I(i - 1, j, k)], id[I(i, j, k)], id[I(i, j, k - 1)], !d);
    if (d !== v[I(i, j, k + 1)] < 0) cara(id[I(i - 1, j - 1, k)], id[I(i, j - 1, k)], id[I(i, j, k)], id[I(i - 1, j, k)], !d); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(nor), 3)); g.setIndex(idx); return g;
}
const guardado = new Map(); const una = (k, f) => { if (!guardado.has(k)) guardado.set(k, f()); return guardado.get(k); };

/* ---------- cabeza ---------- */
const craneo = (x, y, z) => { const X = abs(x); let d = elip(x, y - .06, z + .04, .9, 1, .92); d = une(d, elip(x, y + .46, z - .14, .6, .52, .62), .35); return une(d, elip(X - .42, y + .3, z - .46, .34, .3, .34), .22); };
const cabeza = (x, y, z) => { const X = abs(x); let d = craneo(x, y, z); d = saca(d, elip(X - .34, y - .08, z - 1.0, .22, .24, .16), .16); d = une(d, elip(x, y + .2, z - .96, .125, .11, .13), .1); d = une(d, caps(x, y, z, [0, .12, .82], [0, -.14, .94], .05, .07), .12); d = une(d, saca(elip(X - .95, y + .08, z + .02, .12, .23, .15), elip(X - 1.04, y + .06, z - .06, .07, .13, .08), .05), .06); return une(d, caps(x, y, z, [0, -.7, -.12], [0, -1.35, -.1], .3, .32), .12); };
const frente = (x, y) => { let z = 1.5; for (let i = 0; i < 40; i++) { const d = cabeza(x, y, z); if (d < .001) break; z -= d * .8; } return z; };

/* ---------- pelo ---------- */
const surcos = (x, y, z, n = 15, a = .018) => sin(atan2(x, z + .15) * n + y * 1.2) * a * min(1, hypot(x, z) * 1.6);
const casco = (x, y, z, g = .1) => { let d = elip(x, y - .1, z + .1, .94 + g, 1.0 + g, .95 + g); d = saca(d, elip(x, y + .3, z - 1.02, .8, 1.0, .72), .14); return d; };
const PELO = {
  C: (x, y, z) => { const X = abs(x); let d = casco(x, y, z, .07); d = cruza(d, -(y + .34 - z * .38 - (X > .7 ? .0 : 0)), .1); d = saca(d, elip(X - .98, y + .22, z - .02, .16, .3, .26), .06); d = une(d, elip(x + .1, y - .98, z - .42, .66, .22, .42), .2); return d + surcos(x, y + z * 3, z, 13, .022); },
  U: (x, y, z) => { let d = casco(x, y, z, .1); d = cruza(d, -(y - .02 - z * .22), .1); d = une(d, elip(x, y - .92, z - .2, .82, .42, .74), .2); return d + sin(x * 9.5) * sin(y * 9.5 + 1) * sin(z * 9.5) * .1; },
  Q: (x, y, z) => { const X = abs(x); let d = elip(x, y - .06, z + .08, .96, 1.0, .96); d = cruza(d, y - .38 + z * .25, .08); d = cruza(d, -(y + .4 - z * .3), .08); d = cruza(d, z - .28, .1); return saca(d, elip(X - .98, y + .16, z - .02, .16, .3, .24), .06); },
  R: (x, y, z) => { let d = casco(x, y, z, .05); d = cruza(d, -(y + .42 - z * .5), .12); d = saca(d, elip(abs(x) - .98, y + .22, z - .02, .15, .3, .24), .06); d = une(d, caps(x, y, z, [0, .1, -.98], [0, -.95, -1.05], .26, .12), .14); return d + sin(atan2(x, y - .1) * 16) * .012; },
  L: (x, y, z, fin = -2.05, r = .3) => { const X = abs(x); let d = casco(x, y, z, .11); const t = max(0, min(1, (.3 - y) / (.3 - fin))), cx = .84 - t * t * .2, cz = -.05 + t * t * .5; const m = elip(X - cx, y - (.3 + fin) / 2, z - cz, r * (1.05 - t * .3), (.3 - fin) / 2 + .16, r * 1.35); d = une(d, m, .22); d = une(d, elip(x, y - fin * .34, z + .6, .95, .35 - fin * .7, .4), .22); d = saca(d, elip(x - .16, y - 1.22, z - .3, .035, .16, .9), .1); return d + surcos(x, y * .5, z, 17, .026) + sin((X + z * .7) * 24 + y * 1.5) * .014 * min(1, max(0, .5 - y)); },
  M: (x, y, z) => PELO.L(x, y, z, -1.1, .3),
  O: (x, y, z) => { const d = PELO.L(x, y, z, -1.9, .36); const b = max(0, min(1, (.75 - y) * 1.1)); return d + sin(y * 6.5 + atan2(x, z) * 3) * .06 * b + sin(atan2(x, z + .2) * 9 + y * 3) * .035 * b; },
  E: (x, y, z) => { const d = PELO.L(x, y, z, -1.55, .42); const b = max(0, min(1, (1.05 - y) * 1.1)); return d + sin(x * 8) * sin(y * 8 + 1) * sin(z * 8) * .11 * b; },
  T: (x, y, z) => { const X = abs(x); let d = casco(x, y, z, .07); d = cruza(d, -(y + .3 - z * .2), .12); const t = max(0, min(1, (-.35 - y) / 1.55)); d = une(d, caps(X, y, z, [.86, -.35, .1], [.62, -1.95, .62], .2, .12) + sin(t * 32) * .045, .12); return d + surcos(x, y, z, 15, .015); },
  /* todo para un costado */
  S: (x, y, z) => { let d = casco(x, y, z, .09); d = cruza(d, -(y + .5 - z * .3), .14); const t = max(0, min(1, (.2 - y) / 2.2)); d = une(d, elip(x + .84 - t * t * .2, y + .9, z + .05 - t * t * .55, .36, 1.25, .42), .22); d = une(d, elip(x + .2, y + .5, z + .72, .75, .62, .3), .2); return d + surcos(x, y * .5, z, 16, .024) + sin((x - z * .7) * 24 + y * 1.5) * .014 * min(1, max(0, .5 - y)); },
};
const flequillo = (x, y, z) => elip(x, y - .66, z - .74, .66, .27, .24) + sin(x * 21) * .022;
const mechon = (x, y, z) => elip(x + .3, y - .74, z - .66, .46, .2, .26);
const pelo = k => una('pelo' + k, () => { const [e, f] = k; const base = PELO[e]; const extra = f === 'f' ? flequillo : 'LMOS'.includes(e) ? mechon : null; const fn = extra ? (x, y, z) => une(base(x, y, z), extra(x, y, z), .12) : base; const largo = { L: -2.4, O: -2.4, E: -2.2, T: -2.3, S: -2.4, M: -1.5, R: -1.3 }[e] || -.8; return malla(fn, [-1.4, largo, -1.5], [1.4, 1.55, 1.2], .06); });
const BARBA = {
  b: (x, y, z) => { let d = craneo(x, y, z) - .055; d = cruza(d, y + .3 - max(0, abs(x) - .45) * .8, .08); d = cruza(d, -(z + .05), .08); d = saca(d, elip(x, y + .47, z - .95, .27, .1, .3), .06); return cruza(d, -(y + 1.02), .06) + sin(x * 24) * sin(y * 20) * .008; },
  k: (x, y, z) => { const X = abs(x); let d = craneo(x, y, z) - .05; d = cruza(d, X - .32, .06); d = cruza(d, y + .3, .06); d = cruza(d, -z, .06); return saca(d, elip(x, y + .47, z - .95, .24, .1, .3), .05); },
  m: (x, y, z) => { const X = abs(x); return caps(X, y, z, [.03, -.34, .95], [.27, -.42, .82], .06, .03); },
};
const sombra = (x, y, z) => { let d = max(y + .34 - max(0, abs(x) - .45) * .8, -(z + .05), -(y + .98)); d = max(d, -elip(x, y + .5, z - .95, .29, .11, .3)); return max(0, min(1, .5 - d / .09)); };
const suave = (a, b, v) => { v = max(0, min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
/* la piel va pintada por vértice: rubor en cachetes, nariz y orejas, y la barba corta */
const caraPintada = (pi, tono) => una('piel' + pi + tono, () => { const base = una('cabeza', () => malla(cabeza, [-1.15, -1.45, -1.1], [1.15, 1.2, 1.2], .05)); const p = base.attributes.position, c = new Float32Array(p.count * 3); const a = new T.Color(PIEL[pi]), ru = new T.Color(PIEL[pi]).lerp(new T.Color('#D8433F'), .34), bo = new T.Color(PIEL[pi]).lerp(new T.Color(TONO[tono] || '#000'), .52), q = new T.Color();
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), X = abs(x); const r = max(1 - suave(.05, .34, hypot(X - .5, y + .26, z - .72)), .75 * (1 - suave(.05, .2, hypot(x, y + .2, z - 1.05))), .6 * (1 - suave(.05, .26, hypot(X - 1.02, y + .08, z)))); q.copy(a).lerp(ru, r); if (tono) q.lerp(bo, sombra(x, y, z)); c.set([q.r, q.g, q.b], i * 3); }
  const g = new T.BufferGeometry(); g.setAttribute('position', p); g.setAttribute('normal', base.attributes.normal); g.setAttribute('color', new T.BufferAttribute(c, 3)); g.setIndex(base.index); return g; });
const barba = k => una('barba' + k, () => malla(BARBA[k], [-.95, -1.1, -.2], [.95, .15, 1.2], .042));

/* ---------- cuerpo ---------- */
const torso = (x, y, z) => { const X = abs(x); let d = elip(x, y + 1.9, z + .04, .64, .72, .44); d = une(d, elip(x, y + 2.55, z + .04, .57, .5, .41), .3); d = une(d, caps(X, y, z, [0, -1.42, -.08], [.52, -1.5, -.08], .2, .2), .24); return max(d, -(y + 2.86)); };
const CUERPO = {
  torso: () => malla((x, y, z) => cruza(torso(x, y, z), y + 1.24 - z * .1 + (.35 - min(.35, hypot(x, z + .1))) * .5, .04), [-1.05, -3, -.7], [1.05, -1, .7], .05),
  saco: () => malla((x, y, z) => { let d = torso(x, y, z) - .06; d = saca(d, max(abs(x) - .03 - max(0, y + 2.75) * .26, -z), .05); return cruza(d, y + 1.2, .05); }, [-1.15, -3.05, -.8], [1.15, -1, .8], .045),
  cuello: () => malla((x, y, z) => { const r = hypot(x, (z + .1) * 1.05); let d = hypot(r - .37 - (y + 1.2) * -.35, max(0, abs(y + 1.2) - .1)) - .045; return saca(d, elip(x, y + 1.2, z - .42, .12, .3, .3), .03); }, [-.7, -1.5, -.75], [.7, -.95, .6], .032),
  piernas: () => malla((x, y, z) => { const X = abs(x); let d = elip(x, y + 2.86, z + .04, .62, .36, .42); return cruza(une(d, caps(X, y, z, [.3, -3.0, -.02], [.3, -4.3, -.02], .27, .2), .1), -(y + 4.36), .04); }, [-.8, -4.5, -.6], [.8, -2.45, .6], .07),
  zapatos: () => malla((x, y, z) => { const X = abs(x); return max(une(elip(X - .31, y + 4.46, z - .16, .22, .17, .38), elip(X - .31, y + 4.38, z + .06, .19, .2, .2), .1), -(y + 4.6)); }, [-.7, -4.7, -.4], [.7, -4.05, .7], .055),
  manga: () => malla((x, y, z) => une(caps(x, y, z, [0, 0, 0], [.13, -.62, 0], .2, .165), caps(x, y, z, [.13, -.62, 0], [.12, -1.12, .16], .165, .145), .08), [-.3, -1.4, -.3], [.4, .3, .4], .055),
  corta: () => malla((x, y, z) => cruza(caps(x, y, z, [0, 0, 0], [.13, -.62, 0], .22, .2), -(y + .5), .03), [-.35, -.7, -.35], [.45, .35, .35], .055),
  brazo: () => malla((x, y, z) => une(caps(x, y, z, [0, -.1, 0], [.13, -.62, 0], .13, .12), caps(x, y, z, [.13, -.62, 0], [.12, -1.2, .16], .12, .09), .06), [-.2, -1.4, -.2], [.35, .1, .4], .055),
  mano: () => malla((x, y, z) => { let d = elip(x - .12, y + 1.36, z - .19, .085, .15, .13); d = une(d, caps(x, y, z, [.1, -1.3, .27], [.07, -1.42, .36], .045, .04), .05); return une(d, caps(x, y, z, [.12, -1.15, .14], [.12, -1.28, .17], .085), .06); }, [-.1, -1.65, -.05], [.35, -1.0, .5], .04),
};
const pieza = k => una('c' + k, CUERPO[k]);

/* ---------- cara ---------- */
const lienzo = (w, a, f) => { const c = document.createElement('canvas'); c.width = w; c.height = a; f(c.getContext('2d')); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
const ojoTex = una('ojo', () => lienzo(1024, 512, x => { x.fillStyle = '#FBF8F5'; x.fillRect(0, 0, 1024, 512); const c = (r, f, dx = 0, dy = 0) => { x.fillStyle = f; x.beginPath(); x.arc(256 + dx, 256 + dy, r, 0, 7); x.fill(); }; c(86, '#2C170F'); c(78, '#5B331D'); c(62, '#7A4A2A'); c(43, '#120A08'); c(17, '#fff', 26, -32); c(8, 'rgba(255,255,255,.75)', -26, 26); }));
const ojoGeo = una('ojoG', () => new T.SphereGeometry(1, 40, 28)), parpadoGeo = una('parp', () => new T.SphereGeometry(1.055, 32, 14, 0, 6.2832, 0, 1.5708));
const sonrisa = abierta => una('boca' + abierta, () => { /* parche pegado a la cara: labio, dientes y fondo por color de vértice */
  const N = 28, M = 9, pos = [], col = [], idx = []; const w = abierta ? .3 : .25; const labio = [.5, .13, .13], diente = [1, .98, .95], fondo = [.3, .06, .1];
  for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const u = i / N * 2 - 1, v = j / M; const x = u * w, arco = -.52 + u * u * .1, alto = (abierta ? .17 : .045) * sqrt(max(0, 1 - u * u)) + .004; const y = arco - v * alto; pos.push(x, y, frente(x, y) + .012); col.push(...(abierta ? v < .1 || v > .93 ? labio : v < .62 ? diente : fondo : labio)); }
  for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + 1, c = a + N + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('color', new T.BufferAttribute(new Float32Array(col), 3)); g.setIndex(idx); g.computeVertexNormals(); return g; });
const ceja = s => una('ceja' + s, () => new T.TubeGeometry(new T.CatmullRomCurve3([[.13, .45], [.31, .515], [.55, .42]].map(([x, y]) => new T.Vector3(s * x, y, frente(s * x, y) + .015))), 14, .033, 8));
const PIEL = { 1: '#EDB898', 2: '#DFA17C', 3: '#C98A62', 4: '#A96C47' }, TONO = { n: '#231A1C', o: '#3B2620', c: '#5F3B28', l: '#8B5F3D', r: '#CDA05C', p: '#E0CDA9', j: '#9A3F1D', g: '#77716F' };
const mats = new Map(); const mat = (c, r = .62, o = {}) => { const k = c + r + JSON.stringify(o); if (!mats.has(k)) mats.set(k, new T.MeshStandardMaterial({ color: c, roughness: r, ...o })); return mats.get(k); };
const ojoMat = new T.MeshStandardMaterial({ map: ojoTex, roughness: .12 }), pielMat = new T.MeshStandardMaterial({ vertexColors: true, roughness: .56 }), bocaMat = new T.MeshStandardMaterial({ vertexColors: true, roughness: .4 });

/* ficha: «pelo tono piel extras ropa [saco]». Extras: a sonrisa con dientes · g anteojos · G anteojos gruesos · b barba · s barba corta · k candado · m bigote · c manga corta · v camisa o chomba con cuello. - = nada */
function crear(ficha) {
  const [pe, tono, pi, ex, ropa, saco] = ficha.split(' '); const g = new T.Group(), cab = new T.Group(); const piel = mat(PIEL[pi], .58), p = mat(TONO[tono], .5), tela = mat('#' + ropa, .85);
  const pon = (geo, m, a = g, sombra = true) => { const o = new T.Mesh(geo, m); o.castShadow = sombra; o.receiveShadow = true; a.add(o); return o; };
  g.add(cab); pon(caraPintada(pi, ex.includes('s') ? tono : ''), pielMat, cab);
  const ojos = [], parpados = []; for (const s of [-1, 1]) { const o = new T.Group(); o.position.set(s * .335, .07, .665); o.scale.set(.205, .235, .2); cab.add(o); const b = pon(ojoGeo, ojoMat, o, false); ojos.push(b); const pa = pon(parpadoGeo, piel, o, false); pa.rotation.x = -.62; parpados.push(pa); pon(una('pest', () => new T.TorusGeometry(1.06, .045, 6, 36, 3.1416)), mat('#2A1A1C', .6), pa, false).rotation.x = 1.5708; pon(ceja(s), p, cab, false); }
  const boca = pon(sonrisa(ex.includes('a')), bocaMat, cab, false); boca.castShadow = false;
  if (pe[0] !== 'P') pon(pelo(pe), p, cab);
  for (const k of 'bkm') if (ex.includes(k)) pon(barba(k), mat(TONO[tono], .75), cab, false);
  if (/g/i.test(ex)) { const gr = ex.includes('G'), m = mat(gr ? '#2A1B2B' : '#B98F6B', .35); for (const s of [-1, 1]) { const a = pon(una('aro' + gr, () => new T.TorusGeometry(.275, gr ? .034 : .02, 10, 40)), m, cab, false); a.position.set(s * .335, .05, .93); a.rotation.y = s * .16; pon(una('pata' + s + gr, () => new T.TubeGeometry(new T.CatmullRomCurve3([[.58, .1, .9], [.86, .1, .5], [1.0, .06, 0]].map(([x, y, z]) => new T.Vector3(s * x, y, z))), 12, gr ? .028 : .018, 6)), m, cab, false); } const n = pon(una('puente', () => new T.CylinderGeometry(.02, .02, .14, 6)), m, cab, false); n.position.set(0, .08, .985); n.rotation.z = 1.5708; }
  pon(pieza('torso'), tela); if (saco) pon(pieza('saco'), mat('#' + saco, .85)); if (ex.includes('v')) pon(pieza('cuello'), mat(saco ? '#F6F3F0' : '#' + new T.Color('#' + ropa).lerp(new T.Color('#fff'), .12).getHexString(), .8));
  pon(pieza('piernas'), mat('#2B2340', .85)); pon(pieza('zapatos'), mat('#F3EDF8', .6));
  const brazos = [1, -1].map(s => { const b = new T.Group(); b.position.set(s * .64, -1.54, -.08); b.scale.x = s; b.rotation.z = s * .1; g.add(b); if (ex.includes('c')) { pon(pieza('corta'), tela, b); pon(pieza('brazo'), piel, b); } else pon(pieza('manga'), saco ? mat('#' + saco, .85) : tela, b); pon(pieza('mano'), piel, b); return b; });
  return { g, cab, ojos, parpados, brazos };
}
return { crear, mat, lienzo, malla, elip, caps, une, saca, cruza };
};
