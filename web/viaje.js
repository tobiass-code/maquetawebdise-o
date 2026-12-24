/* El viaje por dentro: mapa con el recorrido y línea de tiempo día por día.
   Las paradas salen de web/recorridos.js (scripts/mapa.py, del itinerario o de los hoteles); la tierra, de web/mapa.js, que se baja recién cuando el mapa está por verse. */
window.VIAJE = h => {
const { esc, ic, plural, FOTOS, imagen } = h; const MOV = window.MOV || {};
const quieto = () => MOV.quieto ? MOV.quieto() : false;
const R = window.RECORRIDOS || { lugares: {}, rutas: {} };
const AVION = 'M23 0C23-2 18-3.2 14-3.2H5L-6-18.5H-10.5L-5-3.2-13-2.7-17.5-8H-21L-18.8 0-21 8H-17.5L-13 2.7-5 3.2-10.5 18.5H-6L5 3.2H14C18 3.2 23 2 23 0Z';
const nombre = l => (R.lugares[l] || [])[2] || l.replace(/^./, c => c.toUpperCase());
const merc = la => -Math.log(Math.tan(Math.PI / 4 + la * Math.PI / 360)) * 180 / Math.PI;
const COLOR = { Caribe: '#0E8C97', Europa: '#B4552D', Brasil: '#23794A', 'Sudamérica': '#8F5A12', 'Exóticos': '#5A4AA6', Argentina: '#2A6FAE', 'Norteamérica': '#A8323E', Experiencias: '#A3195B' };

/* las paradas donde se duerme (o se marca destino) van numeradas; las de paso, con un punto chico */
function paradas(p) {
  const r = R.rutas[p.id]; if (!r) return null; let n = 0; const vistos = {};
  const ps = r.p.map(x => ({ ...x, la: R.lugares[x.l][0], lo: R.lugares[x.l][1], paso: !!x.paso })).map(x => { if (!x.paso) x.n = ++n; return x; });
  ps.forEach(x => { if (!x.paso) (vistos[x.l] ||= []).push(x.n); }); ps.forEach(x => { x.todos = vistos[x.l] || []; });
  return { tipo: r.t, ps, linea: r.t !== 'puntos' && ps.length > 1 };
}
const cuando = x => x.n == null ? '' : 'a' in x ? (x.a === x.b ? `Día ${x.a}` : `Días ${x.a} a ${x.b}`) : x.n && x.noches ? plural(x.noches, 'noche', 'noches') : '';
const conMapa = p => { const r = paradas(p); return !!r && new Set(r.ps.filter(x => !x.paso).map(x => x.l)).size >= 3; }; // con una o dos ciudades el mapa no suma
function mapaHTML(p) {
  if (!conMapa(p)) return ''; const r = paradas(p);
  if (r.tipo === 'hoteles') R.rutas[p.id].p.forEach((x, i) => { r.ps[i].noches = x.n; });
  const fijas = r.ps.filter(x => !x.paso);
  const t = r.linea ? 'El recorrido' : fijas.length > 1 ? 'A dónde podés ir' : 'Dónde queda';
  const nota = r.tipo === 'dias' ? 'Armado con el itinerario día por día. Los puntos chicos son lugares de paso.' : r.tipo === 'hoteles' ? 'En el orden en que dormís en cada lugar.' : fijas.length > 1 ? 'Son los destinos de este paquete: el orden, o cuál elegís, depende de la salida.' : '';
  return `<section class="bloque b-mapa" id="recorrido"><h2>${t}</h2>
    <div class="mapa" data-mapa="${p.id}" style="--reg:${COLOR[p.region]}" role="group" aria-label="Mapa: ${esc(fijas.map(x => nombre(x.l)).join(r.linea ? ', después ' : ', '))}"><div class="mapa-carga">Cargando el mapa…</div></div>
    ${fijas.length > 1 ? `<div class="m-pie"><ol class="m-paradas">${fijas.map(x => `<li><button data-parada="${x.n}">${r.linea ? `<i>${x.n}</i>` : ic('pin', 'ch')}<span><b>${esc(nombre(x.l))}</b>${cuando(x) ? `<small>${cuando(x)}</small>` : ''}</span></button></li>`).join('')}</ol></div>` : ''}
    ${nota ? `<p class="mini suave m-nota">${nota}</p>` : ''}</section>`;
}
let carga; const traerTierra = () => window.TIERRA ? Promise.resolve() : carga ||= new Promise((si, no) => { const s = document.createElement('script'); s.src = 'mapa.js'; s.onload = si; s.onerror = () => { carga = null; s.remove(); no(); }; document.head.append(s); });
const dentro = (x, y, f) => { let c = false; let px = f[f.length - 1][0], py = f[f.length - 1][1]; for (const [qx, qy] of f) { if ((qy > y) !== (py > y) && x < (px - qx) * (y - qy) / (py - qy) + qx) c = !c; px = qx; py = qy; } return c; };
let paises; const armar = () => paises ||= window.TIERRA.map(c => c.map(f => { const r = []; let x = 0, y = 0; for (let i = 0; i < f.length; i += 2) { x += f[i]; y += f[i + 1]; r.push([x / 100, y / 100]); } let a = 999, b = 999, c2 = -999, d = -999; for (const [u, v] of r) { if (u < a) a = u; if (u > c2) c2 = u; if (v < b) b = v; if (v > d) d = v; } return { r, caja: [a, b, c2, d] }; }));

function dibujar(cont, p) {
  const r = paradas(p); const ps = r.ps.map(x => ({ ...x, x: x.lo, y: merc(x.la) }));
  /* si el viaje cruza el Pacífico, se corre el corte del mapa */
  const W = () => cont.clientWidth, H = () => cont.clientHeight;
  const encuadre = (pts, minimo) => { const xs = pts.map(q => q.x), ys = pts.map(q => q.y); const a = Math.min(...xs), b = Math.max(...xs), c = Math.min(...ys), d = Math.max(...ys); const w = W(), hh = H(), mx = Math.min(90, w * .14), my = 58; const k = Math.min((w - mx * 2) / Math.max(b - a, minimo), (hh - my * 2) / Math.max(d - c, minimo * hh / w)); return { k, cx: (a + b) / 2, cy: (c + d) / 2 }; };
  const minimo = p.region === 'Caribe' ? 8 : 7; const todo = encuadre(ps, ps.length > 1 ? minimo * .6 : minimo * 1.5); let v = { ...todo };
  /* tierra: sólo lo que puede llegar a verse */
  const margen = 1.7, mx = W() / todo.k * margen, my = H() / todo.k * margen; const ve = c => c[2] > todo.cx - mx && c[0] < todo.cx + mx && merc(Math.max(-84, c[1])) > todo.cy - my && merc(Math.min(84, c[3])) < todo.cy + my;
  let otros = '', propios = '';
  for (const pais of armar()) { const es = ps.some(q => [[0, 0], [0, .25], [0, -.25], [.25, 0], [-.25, 0]].some(([ex, ey]) => pais.some(f => q.lo + ex >= f.caja[0] && q.lo + ex <= f.caja[2] && q.la + ey >= f.caja[1] && q.la + ey <= f.caja[3] && dentro(q.lo + ex, q.la + ey, f.r)))); let d = ''; for (const f of pais) if (ve(f.caja)) d += 'M' + f.r.map(([x, y]) => `${x.toFixed(2)} ${merc(Math.max(-84, Math.min(84, y))).toFixed(2)}`).join('L') + 'Z'; if (es) propios += d; else otros += d; }
  const tramos = []; if (r.linea) for (let i = 1; i < ps.length; i++) if (ps[i].l !== ps[i - 1].l) tramos.push([ps[i - 1], ps[i]]);
  /* avión sólo si ese tramo figura entre los vuelos del paquete; si no, viaja un punto */
  const sinT = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); const vuelos = new Set((p.salidas || []).flatMap(s => (s.vuelos || []).map(x => sinT(x.de) + '>' + sinT(x.a)))); const vuela = tramos.map(([a, b]) => vuelos.has(sinT(a.l) + '>' + sinT(b.l))); const PUNTO = 'M-9 0A9 9 0 1 0 9 0A9 9 0 1 0-9 0Z';
  const unicas = []; ps.forEach(q => { const y = unicas.find(u => u.l === q.l); if (!y) unicas.push({ ...q }); else if (!q.paso && y.paso) Object.assign(y, { paso: false, n: q.n, todos: q.todos }); });
  cont.innerHTML = `<svg aria-hidden="true"><g class="m-tierra"><path class="otros" d="${otros}"/><path class="propios" d="${propios}"/></g><g class="m-vias"><path class="base"/><path class="via"/></g><path class="m-avion" d="${AVION}"/><g class="m-pines">${unicas.map(q => q.paso ? `<g class="m-paso" data-l="${esc(q.l)}"><circle r="3.6"/><text>${esc(nombre(q.l))}</text></g>` : `<g class="m-pin" data-n="${q.n}" data-l="${esc(q.l)}">${r.linea ? `<rect class="chapa" height="24" rx="12"/><text class="nro">${q.todos.join('·')}</text>` : '<path class="gota" d="M0 0S-11-12-11-21A11 11 0 0 1 11-21C11-12 0 0 0 0Z"/><circle cy="-21" r="4" class="ojo"/>'}<text class="nom">${esc(nombre(q.l))}</text></g>`).join('')}</g></svg>
    <div class="m-zoom"><button class="redondo" data-z="1.7" aria-label="Acercar el mapa">${ic('mas')}</button><button class="redondo" data-z=".59" aria-label="Alejar el mapa">${ic('menos')}</button><button class="redondo m-todo" data-z="0" hidden aria-label="Ver todo el recorrido">${ic('mapa')}</button></div>`;
  const svg = cont.querySelector('svg'), tierra = svg.querySelector('.m-tierra'), base = svg.querySelector('.base'), via = svg.querySelector('.via'), avion = svg.querySelector('.m-avion'); const G = [...svg.querySelectorAll('.m-pines > g')];
  G.forEach(g => { const c = g.querySelector('.chapa'); if (c) { const w = Math.max(24, g.querySelector('.nro').getComputedTextLength() + 14); c.setAttribute('width', w); c.setAttribute('x', -w / 2); c.setAttribute('y', -12); g._w = w; } else g._w = g.matches('.m-paso') ? 8 : 22; const t = g.querySelector('.nom, .m-paso text') || g.querySelector('text'); g._t = t; g._tw = t.getComputedTextLength(); });
  const pant = q => [(q.x - v.cx) * v.k + W() / 2, (q.y - v.cy) * v.k + H() / 2];
  function pintar() {
    const w = W(), hh = H(); tierra.setAttribute('transform', `translate(${w / 2 - v.cx * v.k} ${hh / 2 - v.cy * v.k}) scale(${v.k})`);
    let d = ''; tramos.forEach(([a, b], i) => { const [x1, y1] = pant(a), [x2, y2] = pant(b); const l = Math.hypot(x2 - x1, y2 - y1), c = Math.min(l * .16, 60) * (x2 >= x1 ? 1 : -1); d += `${i ? 'L' : 'M'}${x1.toFixed(1)} ${y1.toFixed(1)}Q${((x1 + x2) / 2 + (y2 - y1) / (l || 1) * c).toFixed(1)} ${((y1 + y2) / 2 - (x2 - x1) / (l || 1) * c).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`; });
    base.setAttribute('d', d); via.setAttribute('d', d);
    /* nombres: primero las paradas, después los de paso; el que no entra se guarda hasta acercar */
    const puntos = unicas.map(pant); /* dos paradas pegadas se corren lo justo para que se lean las dos */ for (let v2 = 0; v2 < 6; v2++) for (let a = 0; a < puntos.length; a++) for (let b = a + 1; b < puntos.length; b++) { if (unicas[a].paso || unicas[b].paso) continue; const m = (G[a]._w + G[b]._w) / 2 + 2, dx = puntos[b][0] - puntos[a][0] || .1, dy = puntos[b][1] - puntos[a][1], l = Math.hypot(dx, dy); if (l < m) { const e = (m - l) / 2 / l; puntos[a][0] -= dx * e; puntos[a][1] -= dy * e; puntos[b][0] += dx * e; puntos[b][1] += dy * e; } } const cajas = unicas.map((q, i) => { const a = G[i]._w / 2 + 2; return r.linea || q.paso ? [puntos[i][0] - a, puntos[i][1] - 13, puntos[i][0] + a, puntos[i][1] + 13] : [puntos[i][0] - 12, puntos[i][1] - 34, puntos[i][0] + 12, puntos[i][1] + 2]; });
    const puestos = []; const orden = unicas.map((_, i) => i).sort((a, b) => unicas[a].paso - unicas[b].paso);
    orden.forEach(i => { const g = G[i], q = unicas[i], [x, y] = puntos[i]; g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); const a = g._w / 2 + 5, tw = g._tw; const oy = r.linea || q.paso ? 4.5 : -17; let puesto = false;
      for (const [dx, dy] of [[a, oy], [-a - tw, oy], [-tw / 2, 26], [-tw / 2, r.linea || q.paso ? -18 : -40], [a - 4, 20], [a - 4, -12], [-a - tw + 4, 20], [-a - tw + 4, -12]]) { const c = [x + dx - 2, y + dy - 12, x + dx + tw + 2, y + dy + 4]; if (c[0] < 4 || c[2] > w - 4 || c[1] < 4 || c[3] > hh - 4) continue; if ([...puestos, ...cajas.filter((_, k) => k !== i)].some(o => c[0] < o[2] && c[2] > o[0] && c[1] < o[3] && c[3] > o[1])) continue; g._t.setAttribute('x', dx); g._t.setAttribute('y', dy); puestos.push(c); puesto = true; break; }
      g._t.style.display = puesto ? '' : 'none'; });
    if (r.linea) { const L = via.getTotalLength(); const m = tramos.reduce((x, t, i) => { if (!vuela[i]) return x; const a = pant(t[0]), b = pant(t[1]); const l = Math.hypot(a[0] - b[0], a[1] - b[1]); return l > x[0] ? [l, i] : x; }, [0, 0]); avion.setAttribute('d', AVION); avion._k = kDe(m[1], .5, L); poner(avion._k); avion.style.display = m[0] > 70 ? '' : 'none'; } else avion.style.display = 'none';
  }
  /* avance (0–1) del punto medio del tramo i */
  const kDe = (i, f, L) => { let s = 0; const largo = ([a, b]) => { const A = pant(a), B = pant(b); return Math.hypot(A[0] - B[0], A[1] - B[1]); }; const ls = tramos.map(largo), T = ls.reduce((a, b) => a + b, 0) || 1; for (let j = 0; j < i; j++) s += ls[j]; return (s + ls[i] * f) / T; };
  const poner = k => { const L = via.getTotalLength(); const a = via.getPointAtLength(L * k), q = via.getPointAtLength(Math.max(0, L * k - 1)), t = via.getPointAtLength(Math.min(L, L * k + 1)); avion.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${Math.atan2(t.y - q.y, t.x - q.x) * 180 / Math.PI}) scale(.72)`); };
  let cuadro; const irA = (n, dur = 700) => { cancelAnimationFrame(cuadro); cont.querySelector('.m-todo').hidden = Math.abs(n.k - todo.k) < 1e-6 && n.cx === todo.cx; if (quieto()) { v = n; return pintar(); } const de = { ...v }, t0 = performance.now(); (function paso(t) { const e = Math.min(1, Math.max(0, (t - t0) / dur)), f = 1 - (1 - e) ** 3; const k = de.k * (n.k / de.k) ** f; const g = n.k === de.k ? f : (1 / de.k - 1 / k) / (1 / de.k - 1 / n.k); v = { k, cx: de.cx + (n.cx - de.cx) * g, cy: de.cy + (n.cy - de.cy) * g }; pintar(); if (e < 1 && cont.isConnected) cuadro = requestAnimationFrame(paso); else v = n; })(t0); };
  pintar(); cont.classList.add('listo');
  const marcar = n => { const x = ps.find(q => q.n === n); G.forEach((g, i) => g.classList.toggle('marcada', !!x && unicas[i].l === x.l)); cont.parentElement.querySelectorAll('[data-parada]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.parada === n)); };
  cont.querySelector('.m-zoom').onclick = e => { const b = e.target.closest('[data-z]'); if (!b) return; const z = +b.dataset.z; if (!z) { marcar(null); return irA(todo); } irA({ ...v, k: Math.max(todo.k * .75, Math.min(todo.k * 9, v.k * z)) }, 350); };
  const elegir = n => { const x = ps.find(q => q.n === n); if (!x) return; marcar(n); irA({ k: Math.max(todo.k * 1.9, 22), cx: x.x, cy: x.y }); };
  cont.parentElement.querySelectorAll('[data-parada]').forEach(b => b.onclick = () => { b.getAttribute('aria-pressed') === 'true' ? (marcar(null), irA(todo)) : elegir(+b.dataset.parada); });
  svg.querySelectorAll('.m-pin').forEach(g => g.onclick = () => elegir(+g.dataset.n));
  /* arrastrar con el mouse; con el dedo el gesto sigue siendo del scroll de la página */
  svg.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; let x = e.clientX, y = e.clientY, movio = false; const m = f => { if (!movio && Math.hypot(f.clientX - x, f.clientY - y) < 4) return; movio = true; cancelAnimationFrame(cuadro); v = { ...v, cx: v.cx - (f.clientX - x) / v.k, cy: v.cy - (f.clientY - y) / v.k }; x = f.clientX; y = f.clientY; cont.querySelector('.m-todo').hidden = false; pintar(); }; const s = () => { removeEventListener('pointermove', m); removeEventListener('pointerup', s); }; addEventListener('pointermove', m); addEventListener('pointerup', s); });
  let ancho = W(); new ResizeObserver((_, o) => { if (!cont.isConnected) return o.disconnect(); if (W() === ancho) return; ancho = W(); Object.assign(todo, encuadre(ps, ps.length > 1 ? minimo * .6 : minimo * 1.5)); v = { ...todo }; pintar(); }).observe(cont);
  /* el avión hace el viaje una vez */
  if (r.linea && !quieto()) { const dur = Math.min(5200, 1400 + tramos.length * 330), t0 = performance.now(); via.style.strokeDasharray = 'none'; const L = via.getTotalLength(); const oc = avion.style.display; avion.style.display = ''; if (!vuela.every(Boolean)) avion.setAttribute('d', PUNTO);
    (function viaja(t) { const e = Math.min(1, Math.max(0, (t - t0) / dur)), f = e < .5 ? 2 * e * e : 1 - (-2 * e + 2) ** 2 / 2; if (v.k !== todo.k || !cont.isConnected || e >= 1) { via.style.cssText = ''; avion.style.display = oc; pintar(); return; } via.style.strokeDasharray = `${L * f} ${L}`; poner(f); requestAnimationFrame(viaja); })(t0); }
}
function activarMapa(raiz, p) {
  const cont = raiz.querySelector('[data-mapa]'); if (!cont) return;
  const ya = () => traerTierra().then(() => { if (cont.isConnected) dibujar(cont, p); }).catch(e => { console.warn('mapa:', e); cont.classList.add('sin'); cont.querySelector('.mapa-carga').textContent = 'No pudimos cargar el mapa. Las paradas están abajo.'; });
  new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { o.disconnect(); ya(); } }, { rootMargin: '500px' }).observe(cont);
}

/* ---------- día por día ---------- */
const PRIMEROS = 6;
function diasHTML(p) {
  const it = p.descripcion?.itinerario; if (!it) return ''; const r = R.rutas[p.id]; const uso = {};
  const lugarDia = d => { if (!r || r.t !== 'dias') return null; const c = r.p.filter(x => x.a <= d && x.b >= d); return (c.filter(x => FOTOS[x.l]).pop() || {}).l; };
  const usadas = new Set(); const fotoDia = l => { if (!l) return null; const f = FOTOS[l].find(x => !usadas.has(x.u)); if (f) usadas.add(f.u); return f; };
  let lado = 0, antes = null;
  return `<section class="bloque b-dias" id="itinerario"><h2>Día por día</h2><ol class="dias ${it.length > PRIMEROS + 2 ? 'corto' : ''}">${it.map((x, i) => { const l = lugarDia(x.dia); const f = l !== antes ? fotoDia(l) : null; antes = l; lado++; const largo = (x.texto || '').length > 230;
    return `<li class="dia-it ${f ? '' : 'sin-im'} ${lado % 2 ? 'der' : 'izq'} ${i >= PRIMEROS && it.length > PRIMEROS + 2 ? 'resto' : ''}"><i class="d-punto" aria-hidden="true"></i><div class="d-texto"><p class="d-num">Día ${x.dia}</p><h3>${esc(limpio(x.titulo))}</h3>${x.texto ? `<p class="d-cuerpo ${largo ? 'cortado' : ''}">${esc(x.texto)}</p>${largo ? '<button class="enlace d-mas" aria-expanded="false">Leer todo</button>' : ''}` : ''}</div>${f ? `<figure class="d-foto">${imagen(f, '(max-width:900px) 90vw, 330px')}<figcaption>${ic('pin', 'ch')}${esc(nombre(l))}</figcaption></figure>` : ''}</li>`; }).join('')}</ol>${it.length > PRIMEROS + 2 ? `<button class="boton borde ancho d-todos" aria-expanded="false">Ver los ${it.length} días ${ic('abajo', 'ch')}</button>` : ''}</section>`;
}
const limpio = t => t.replace(/^[›|,\s]+/, '').replace(/\s*\|\s*/g, ' · ').replace(/\s*[→]\s*/g, ' → ');
function activarDias(raiz) {
  const s = raiz.querySelector('.b-dias'); if (!s) return;
  s.addEventListener('click', e => {
    const m = e.target.closest('.d-mas'); if (m) { const a = m.previousElementSibling.classList.toggle('cortado'); m.textContent = a ? 'Leer todo' : 'Leer menos'; m.setAttribute('aria-expanded', !a); }
    const t = e.target.closest('.d-todos'); if (t) { s.querySelector('.dias').classList.remove('corto'); const n = s.querySelector('.resto'); t.remove(); n.tabIndex = -1; n.focus({ preventScroll: true }); if (!quieto()) s.querySelectorAll('.resto').forEach((x, i) => x.animate({ opacity: [0, 1] }, { duration: 420, delay: Math.min(i, 5) * 70, fill: 'backwards' })); }
  });
}
/* el mismo mapa, quieto, para el PDF */
async function lienzo(p, w, hh) {
  try { await traerTierra(); await document.fonts.load('600 30px Poppins'); } catch { return null; } const r = paradas(p), ps = r.ps.map(q => ({ ...q, x: q.lo, y: merc(q.la) })), c = Object.assign(document.createElement('canvas'), { width: w, height: hh }), x = c.getContext('2d');
  const xs = ps.map(q => q.x), ys = ps.map(q => q.y), a = Math.min(...xs), b = Math.max(...xs), u = Math.min(...ys), d = Math.max(...ys), k = Math.min(w * .7 / Math.max(b - a, 4.5), hh * .68 / Math.max(d - u, 2.2)), px = ([X, Y]) => [(X - (a + b) / 2) * k + w / 2, (Y - (u + d) / 2) * k + hh / 2];
  x.fillStyle = '#E3EEF0'; x.fillRect(0, 0, w, hh); x.lineJoin = 'round'; x.strokeStyle = '#fff'; x.lineWidth = 3;
  for (const pais of armar()) { const es = ps.some(q => [[0, 0], [0, .25], [0, -.25], [.25, 0], [-.25, 0]].some(([ex, ey]) => pais.some(f => q.lo + ex >= f.caja[0] && q.lo + ex <= f.caja[2] && q.la + ey >= f.caja[1] && q.la + ey <= f.caja[3] && dentro(q.lo + ex, q.la + ey, f.r)))); x.beginPath();
    for (const f of pais) { const [i, t] = px([f.caja[0], merc(Math.min(84, f.caja[3]))]), [e, v] = px([f.caja[2], merc(Math.max(-84, f.caja[1]))]); if (e < 0 || i > w || Math.max(t, v) < 0 || Math.min(t, v) > hh) continue; f.r.forEach(([X, Y], n) => x[n ? 'lineTo' : 'moveTo'](...px([X, merc(Math.max(-84, Math.min(84, Y)))]))); x.closePath(); }
    x.fillStyle = es ? COLOR[p.region] : '#C3D3D3'; x.fill(); x.stroke(); }
  if (r.linea) { x.beginPath(); for (let i = 1; i < ps.length; i++) { const [x1, y1] = px([ps[i - 1].x, ps[i - 1].y]), [x2, y2] = px([ps[i].x, ps[i].y]), l = Math.hypot(x2 - x1, y2 - y1), g = Math.min(l * .16, 110) * (x2 >= x1 ? 1 : -1); if (l) { x.moveTo(x1, y1); x.quadraticCurveTo((x1 + x2) / 2 + (y2 - y1) / l * g, (y1 + y2) / 2 - (x2 - x1) / l * g, x2, y2); } } x.strokeStyle = '#1D1626'; x.lineWidth = 6; x.stroke(); }
  const fijas = []; ps.forEach(q => { if (!q.paso && !fijas.some(z => z.l === q.l)) fijas.push(q); }); const cajas = []; const choca = (q, z) => q[0] < z[2] && q[2] > z[0] && q[1] < z[3] && q[3] > z[1];
  x.textBaseline = 'middle'; const pines = fijas.map(q => { const [X, Y] = px([q.x, q.y]), n = r.linea ? q.todos.join('·') : ''; x.font = '600 28px Poppins'; const an = Math.max(48, x.measureText(n).width + 28); return { q, X, Y, n, an }; });
  for (let v = 0; v < 8; v++) for (const m of pines) for (const o of pines) if (m !== o) { const f = (m.an + o.an) / 2 + 3, dx = o.X - m.X || .1, dy = o.Y - m.Y, l = Math.hypot(dx, dy); if (l < f) { const e = (f - l) / 2 / l; m.X -= dx * e; m.Y -= dy * e; o.X += dx * e; o.Y += dy * e; } }
  pines.forEach(m => cajas.push([m.X - m.an / 2, m.Y - 24, m.X + m.an / 2, m.Y + 24]));
  for (const m of pines) { x.fillStyle = '#1D1626'; x.beginPath(); x.roundRect(m.X - m.an / 2, m.Y - 24, m.an, 48, 24); x.fill(); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '600 28px Poppins'; if (m.n) x.fillText(m.n, m.X, m.Y + 2); else { x.beginPath(); x.arc(m.X, m.Y, 8, 0, 7); x.fill(); }
    const t = nombre(m.q.l); x.font = '600 32px Poppins'; const tw = x.measureText(t).width; const sitio = [[m.X + m.an / 2 + 10, m.Y], [m.X - m.an / 2 - 10 - tw, m.Y], [m.X - tw / 2, m.Y + 46], [m.X - tw / 2, m.Y - 46]].map(([i, y]) => [i, y - 20, i + tw, y + 20]).find(z => z[0] > 8 && z[2] < w - 8 && z[1] > 4 && z[3] < hh - 4 && !cajas.some(o => choca(z, o))); if (!sitio) continue; cajas.push(sitio); x.textAlign = 'left'; x.lineWidth = 9; x.strokeStyle = '#fff'; x.strokeText(t, sitio[0], sitio[1] + 22); x.fillStyle = '#1D1626'; x.fillText(t, sitio[0], sitio[1] + 22); }
  return c;
}
return { lienzo, limpio, conMapa, mapaHTML, activarMapa, diasHTML, activarDias };
};
