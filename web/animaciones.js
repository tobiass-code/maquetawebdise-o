/* Movimiento de la web. app.js llama a window.MOV en pocos puntos; si este archivo no carga, todo se ve igual, quieto.
   Regla de oro: nada queda escondido esperando. Lo que entra se anima en el momento con fill «backwards»
   y termina en el estado normal, así una captura, una impresión o un error nunca dejan huecos.
   Lo que lleva precio aparece sin desplazarse; los legales no se animan. */
window.MOV = (() => {
const menos = matchMedia('(prefers-reduced-motion: reduce)');
const puede = () => !menos.matches && 'animate' in Element.prototype;
const raiz = getComputedStyle(document.documentElement);
const ms = (n, d) => parseFloat(raiz.getPropertyValue(n)) || d;
const T = { corta: ms('--t-corta', 160), media: ms('--t-media', 300), larga: ms('--t-larga', 560), trazo: ms('--t-trazo', 2600) };
const curva = (n, d) => raiz.getPropertyValue(n).trim() || d;
const C = { entra: curva('--curva', 'ease-out'), sale: curva('--curva-sale', 'ease-in'), viaje: curva('--curva-viaje', 'ease-in-out') };
const $app = document.getElementById('app');
const animar = (el, cuadros, dur = T.larga, retraso = 0, mas = {}) => el.animate(cuadros, { duration: dur, delay: retraso, easing: C.entra, fill: 'backwards', ...mas });
/* un error acá nunca corta la navegación ni la compra */
const seguro = f => (...a) => { try { return f(...a); } catch (e) { console.warn('animaciones:', e); } };
const aLaVista = (el, minimo = .25) => { if (!el || !el.isConnected) return false; const r = el.getBoundingClientRect(); return r.width > 0 && Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) > r.height * minimo && r.left < innerWidth && r.right > 0; };

/* ---------- entradas al bajar ---------- */
const QUE_ENTRA = '.cab-seccion, .carrusel, .beneficio, .boletin, .resultados > *, .bloque:not(.ok), .dia, .nota-card, .sec-t, .sec-ds a, .sec-puertas a, .gl-txt > *, .gc-casa .envase > *, .gc-pasos li, .gc-arma section, .re-muro > *, .us-intro, .tq-txt dl div, .pp-indice > a';
const QUIETO = '#info, #pagos, .b-dias, .compra *, .vitrina .cab-seccion';
function entrar(el, i = 0) {
  if (el.matches('.carrusel')) return tarjetas(el, i);
  const espera = Math.min(i, 6) * 60;
  animar(el, /\$|USD/.test(el.textContent) ? { opacity: [0, 1] } : { opacity: [0, 1], transform: ['translateY(18px)', 'none'] }, T.larga, espera);
  const im = el.querySelector('.im'); if (im) animar(im, { transform: ['scale(1.1)', 'none'] }, T.larga * 1.7, espera);
}
function tarjetas(cont, desde = 0) {
  if (!puede()) return;
  [...cont.children].filter(x => x.getBoundingClientRect().left < innerWidth).forEach((x, i) => entrar(x, desde + i));
}
let mira;
function entradas() {
  mira?.disconnect();
  /* avisa apenas antes de asomar; si llegó de golpe (salto o scroll rápido) queda como está, sin parpadeo */
  mira = new IntersectionObserver((es, o) => {
    const van = es.filter(e => e.isIntersecting); van.forEach(e => o.unobserve(e.target));
    if (puede()) van.filter(e => e.boundingClientRect.top > innerHeight * .75).forEach((e, i) => entrar(e.target, i));
  }, { rootMargin: '0px 0px 48px 0px' });
  let i = 0;
  $app.querySelectorAll(QUE_ENTRA).forEach(el => {
    if (el.matches(QUIETO)) return;
    if (el.getBoundingClientRect().top < innerHeight) entrar(el, i++); else mira.observe(el);
  });
}

/* fotos que llegan tarde: se funden sobre el color de fondo, una sola vez cada una */
const yaVistas = new Set();
document.addEventListener('load', seguro(e => {
  const im = e.target; if (!im.classList?.contains('im') || yaVistas.has(im.currentSrc)) return;
  yaVistas.add(im.currentSrc);
  if (puede() && aLaVista(im, 0)) animar(im, { opacity: [0, 1] }, T.media);
}), true);

/* ---------- la ruta y el avión ---------- */
const AVION = 'M23 0C23-2 18-3.2 14-3.2H5L-6-18.5H-10.5L-5-3.2-13-2.7-17.5-8H-21L-18.8 0-21 8H-17.5L-13 2.7-5 3.2-10.5 18.5H-6L5 3.2H14C18 3.2 23 2 23 0Z';
const SVG = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const pose = (camino, largo, k, esc) => { const a = camino.getPointAtLength(largo * k), p = camino.getPointAtLength(Math.max(0, largo * k - 1)), q = camino.getPointAtLength(Math.min(largo, largo * k + 1)); return `translate(${a.x.toFixed(1)}px,${a.y.toFixed(1)}px) rotate(${(Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI).toFixed(1)}deg) scale(${esc})`; };
const vuelo = (camino, largo, hasta, esc) => Array.from({ length: 49 }, (_, i) => ({ transform: pose(camino, largo, hasta * i / 48, esc) }));
/* ruta con avión, suelta: MOV.ruta(contenedor, { clase, caja, d, pines: [[x, y, avance 0–1]], esc, pin, trazo, puntos, hasta }, anima).
   Agrega el SVG ya terminado (clase única por página: nombra la máscara) y, si anima, lo dibuja una vez. Lo ubica el CSS de quien la use. */
function ruta(cont, r, anima = puede()) {
  const id = 'ruta-' + r.clase;
  const svg = SVG(`<svg class="ruta-hero ${r.clase}" viewBox="${r.caja}" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">
    <mask id="${id}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="600" height="340"><path d="${r.d}" fill="none" stroke="#fff" stroke-width="12"/></mask>
    <path class="camino" d="${r.d}" mask="url(#${id})" stroke-width="${r.trazo}" stroke-dasharray="${r.puntos}"/>
    ${r.pines.map(([x, y]) => `<g transform="translate(${x} ${y}) scale(${r.pin})"><g class="p"><path class="pin" stroke-width="2" d="M0 0S-12-13-12-22A12 12 0 0 1 12-22C12-13 0 0 0 0Z"/><circle class="ojo" cy="-22" r="4.4"/></g></g>`).join('')}
    <path class="avion-linea" d="${AVION}"/></svg>`);
  cont.append(svg);
  const camino = svg.querySelector('mask path'), avion = svg.querySelector('.avion-linea'); const largo = camino.getTotalLength();
  avion.style.transform = pose(camino, largo, r.hasta, r.esc);
  if (!anima || getComputedStyle(svg).display === 'none') return svg;
  const espera = 420, sigue = { easing: C.viaje };
  animar(avion, vuelo(camino, largo, r.hasta, r.esc), T.trazo, espera, sigue);
  animar(avion, { opacity: [0, 1] }, T.media, espera);
  /* el trazo va con el avión y después completa el tramo que falta hasta el último pin */
  const dash = `${largo} ${largo}`;
  animar(camino, [{ strokeDasharray: dash, strokeDashoffset: largo, easing: C.viaje }, { strokeDasharray: dash, strokeDashoffset: largo * (1 - r.hasta), offset: T.trazo / (T.trazo + 500) }, { strokeDasharray: dash, strokeDashoffset: 0 }], T.trazo + 500, espera, { easing: 'linear' });
  svg.querySelectorAll('.p').forEach((p, i) => { const k = r.pines[i][2]; animar(p, { transform: ['scale(0)', 'none'] }, T.media, espera + (k === 1 ? T.trazo + 380 : k ? T.trazo * (.12 + k * .85) : -120)); });
  return svg;
}
/* ---------- ficha ---------- */
/* el total cambió: número nuevo completo desde el primer cuadro, sin contar ni desplazarse */
const totales = new WeakMap();
function total(...cajas) {
  cajas.forEach(c => {
    const n = c.querySelector('.total b') || c.querySelector('.monto'); if (!n) return;
    const antes = totales.get(c); totales.set(c, n.textContent);
    if (antes == null || antes === n.textContent || !puede()) return;
    const fila = n.parentElement; fila.classList.add('con-pasada');
    const s = document.createElement('span'); s.className = 'pasada'; s.setAttribute('aria-hidden', 'true'); fila.append(s);
    s.animate([{ transform: 'scaleX(0)', opacity: 1, easing: C.entra }, { transform: 'none', opacity: 1, offset: .45 }, { transform: 'none', opacity: 0 }], 700).onfinish = () => { s.remove(); fila.classList.remove('con-pasada'); };
  });
}
/* acordeones: el texto se descubre y lo de abajo acompaña con transform (el alto cambia una sola vez) */
const enCurso = new WeakMap();
function acordeon(d) {
  enCurso.get(d)?.();
  const abre = !d.open; const cont = [...d.children].find(x => x.tagName !== 'SUMMARY');
  const base = d.getBoundingClientRect().bottom - 1; const siguen = [], crecen = [];
  for (let n = d; n && n !== document.body && n.id !== 'app'; n = n.parentElement) {
    if (n !== d && n.classList.contains('bloque')) crecen.push(n);
    for (let h = n.nextElementSibling; h; h = h.nextElementSibling) if (h.getBoundingClientRect().top >= base) siguen.push(h);
  }
  siguen.push(document.getElementById('pie'));
  const medir = () => [siguen.map(x => x.getBoundingClientRect().top), crecen.map(x => x.offsetHeight)];
  const [t0, h0] = medir(); d.open = abre; const [t1, h1] = medir(); if (!abre) d.open = true;
  /* k: distancia al lugar que ocupa cada cosa mientras el acordeón está abierto */
  const s = abre ? 1 : -1; const orden = a => abre ? a : a.reverse(); const op = { duration: T.media, easing: C.entra, fill: 'both' }; const van = [];
  const borde = v => `inset(-30px -30px ${v}px -30px)`;
  siguen.forEach((x, i) => { const k = (t1[i] - t0[i]) * s; if (k && Math.min(t0[i], t1[i]) < innerHeight) van.push(x.animate({ transform: orden([`translateY(${-k}px)`, 'none']) }, op)); });
  crecen.forEach((x, i) => { const k = (h1[i] - h0[i]) * s; if (k) van.push(x.animate({ clipPath: orden([borde(k), borde(-30)]) }, op)); });
  if (cont) van.push(cont.animate({ clipPath: orden(['inset(0 0 100% 0)', 'inset(0 0 0 0)']), opacity: orden([0, 1]) }, op));
  if (!abre) d.classList.add('cerrando');
  const fin = () => { if (enCurso.get(d) !== fin) return; enCurso.delete(d); if (!abre) { d.open = false; d.classList.remove('cerrando'); } van.forEach(a => a.cancel()); };
  enCurso.set(d, fin); if (van.length) van[0].onfinish = fin; else fin();
}
document.addEventListener('click', e => {
  const s = e.target.closest?.('summary'); if (!s || e.defaultPrevented || !puede()) return;
  e.preventDefault(); try { acordeon(s.parentElement); } catch { s.parentElement.open = !s.parentElement.open; }
});

/* ---------- hojas en celular ---------- */
/* la caja de compra sube desde abajo y se va por donde vino */
function caja(aside, abre) {
  const c = aside.firstElementChild; const estaba = aside._abierta; aside._abierta = abre;
  if (abre === !!estaba || !puede() || innerWidth > 900) return;
  if (abre) { aside._sale?.(); animar(aside, { opacity: [0, 1] }, T.corta); animar(c, { transform: ['translateY(100%)', 'none'] }, T.media * 1.2); return; }
  aside.classList.add('saliendo');
  const van = [c.animate({ transform: ['none', 'translateY(100%)'] }, { duration: 220, easing: C.sale, fill: 'forwards' }), aside.animate({ opacity: [1, 0] }, { duration: 220, easing: C.sale, fill: 'forwards' })];
  aside._sale = () => { aside._sale = null; aside.classList.remove('saliendo'); van.forEach(a => a.cancel()); };
  van[0].onfinish = () => aside._sale?.();
}
/* menú y filtros: al cerrar, el panel se muda a una copia de la hoja que sale sola; la real queda cerrada en el acto */
let fantasma = null;
const sacarFantasma = () => { fantasma?.remove(); fantasma = null; };
function hojaAbre(h) {
  const reabre = fantasma?.dataset.espera; sacarFantasma();
  if (reabre || !puede()) return; /* cambió un filtro: la hoja sigue donde estaba */
  animar(h, { opacity: [0, 1] }, T.corta); animar(h.firstElementChild, { transform: ['translateX(100%)', 'none'] }, T.media * 1.2);
}
function hojaCierra(h) {
  const panel = h.firstElementChild; if (h.hidden || !panel || !puede()) return;
  sacarFantasma(); const y = panel.scrollTop;
  const f = fantasma = document.createElement('div'); f.className = 'hoja saliendo'; f.setAttribute('aria-hidden', 'true'); f.inert = true;
  f.append(panel); document.body.append(f); panel.scrollTop = y;
  if (window._reabrir) { f.dataset.espera = '1'; setTimeout(() => { if (fantasma === f) sacarFantasma(); }, 500); return; }
  panel.animate({ transform: ['none', 'translateX(100%)'] }, { duration: 240, easing: C.sale, fill: 'forwards' });
  f.animate({ opacity: [1, 0] }, { duration: 240, easing: C.sale, fill: 'forwards' }).onfinish = () => { f.remove(); if (fantasma === f) fantasma = null; };
}

/* ---------- compra ---------- */
const dibujar = (svg, dur, retraso) => svg.querySelectorAll('path, circle').forEach(p => { const l = Math.ceil(p.getTotalLength()) + 3; animar(p, { strokeDasharray: [`${l} ${l}`, `${l} ${l}`], strokeDashoffset: [l, 0] }, dur, retraso, { easing: C.viaje }); });
let pasoAntes = -1, viajesAntes = null;
function avance() {
  const ps = [...$app.querySelectorAll('.paso')]; const n = ps.findIndex(p => p.classList.contains('actual'));
  if (n > pasoAntes && pasoAntes >= 0) {
    animar(ps[n - 1].querySelector('i'), { transform: ['scale(.6)', 'none'] }, T.media, 120); dibujar(ps[n - 1].querySelector('.ic'), T.media, 200);
    ps[n].animate({ clipPath: ['inset(0 100% 0 0)', 'inset(0 0 0 0)'] }, { duration: T.media, delay: 180, easing: C.entra, fill: 'backwards', pseudoElement: '::before' });
    animar(ps[n].querySelector('i'), { transform: ['scale(.6)', 'none'] }, T.media, 260);
  }
  pasoAntes = n;
}
function burbuja() {
  const b = document.querySelector('.burbuja'); const n = b ? +b.textContent : 0;
  if (viajesAntes != null && n > viajesAntes && puede()) {
    animar(b, { transform: ['scale(0)', 'none'] }, T.media, 260);
    b.animate({ transform: ['scale(1)', 'scale(3)'], opacity: [.45, 0] }, { duration: 700, delay: 420, easing: C.entra, pseudoElement: '::after' });
  }
  viajesAntes = n;
}
function tilde(ok, fiesta) {
  const circ = ok?.querySelector('.circ'); if (!circ || !puede()) return;
  animar(circ, { clipPath: ['circle(0%)', 'circle(75%)'] }, T.larga, 120); dibujar(circ.querySelector('.ic'), T.larga, 420);
  if (!fiesta) return;
  /* cierre: unos trazos cortos alrededor del tilde y el avión que sale hacia el próximo viaje. Después se borra. */
  const cx = 260, cy = circ.offsetTop + 38; const pt = (a, r) => `${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
  const ruta = `M${cx + 46} ${cy + 6}C${cx + 110} ${cy + 22} ${cx + 150} ${cy - 26} ${cx + 236} ${cy - 40}`;
  const svg = SVG(`<svg class="festejo" viewBox="0 0 520 190" aria-hidden="true"><mask id="ruta-ok" maskUnits="userSpaceOnUse" x="0" y="-60" width="560" height="260"><path style="stroke:#fff;stroke-width:12" d="${ruta}"/></mask>
    ${Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (.86 + i * .128); /* en abanico hacia arriba: abajo hay texto */ return `<path class="r ${i % 2 ? 'm' : ''}" d="M${pt(a, 48)}L${pt(a, i % 2 ? 60 : 66)}"/>`; }).join('')}
    <path class="via" stroke-dasharray=".5 8" mask="url(#ruta-ok)" d="${ruta}"/><path class="avion-linea" d="${AVION}"/></svg>`);
  if (innerWidth < 600) svg.style.clipPath = `inset(-20px ${Math.max(0, 260 - ok.clientWidth / 2)}px)`; /* no se sale de la tarjeta */
  ok.append(svg);
  svg.querySelectorAll('.r').forEach((p, i) => { const l = p.getTotalLength() + 4; p.animate([{ strokeDasharray: `${l} 99`, strokeDashoffset: l }, { strokeDasharray: `${l} 99`, strokeDashoffset: 0, offset: .45 }, { strokeDasharray: `${l} 99`, strokeDashoffset: -l }], { duration: 700, delay: 760 + (i % 2) * 70, easing: C.entra, fill: 'both' }); });
  const camino = svg.querySelector('mask path'), l = camino.getTotalLength(); const op = { duration: 1300, delay: 900, easing: C.viaje, fill: 'both' };
  svg.querySelector('.avion-linea').animate(vuelo(camino, l, 1, .62), op);
  svg.querySelector('.avion-linea').animate([{ opacity: 0 }, { opacity: 1, offset: .15 }, { opacity: 1, offset: .85 }, { opacity: 0 }], { ...op, easing: 'linear' });
  camino.animate({ strokeDasharray: [`${l} ${l}`, `${l} ${l}`], strokeDashoffset: [l, 0] }, op);
  svg.animate({ opacity: [1, 0] }, { duration: 500, delay: 2300, fill: 'forwards' }).onfinish = () => svg.remove();
}

/* ---------- paso entre pantallas ---------- */
const idDe = h => (h.match(/^#\/paquete\/(\d+)/) || [])[1];
/* la foto de un paquete que está a la vista: la grande de su ficha o la de su tarjeta, fila o renglón del carrito */
function fotoDe(id, hash) {
  if (!id) return null;
  if (idDe(hash) === id) return [$app.querySelector('.galeria .foto')].find(f => aLaVista(f)) || null;
  const es = new RegExp(`^#/paquete/${id}(\\?|$)`); const de = tocada; tocada = null;
  if (de && aLaVista(de) && es.test(de._href)) return de;
  for (const a of $app.querySelectorAll(`a[href^="#/paquete/${id}"]`)) { const f = es.test(a.getAttribute('href')) && a.closest('.tarjeta, .fila, .item-carrito')?.querySelector('.foto'); if (f && aLaVista(f)) return f; }
  return null;
}
let tocada = null;
document.addEventListener('click', e => { const a = e.target.closest?.('a[href^="#/paquete/"]'); tocada = a?.closest('.tarjeta, .fila, .item-carrito')?.querySelector('.foto') || null; if (tocada) tocada._href = a.getAttribute('href'); }, true);
const cajaVisible = () => { const c = $app.querySelector('#caja, .resumen .caja'); return aLaVista(c) ? c : null; };

const vistas = new Set(); let hashAntes = null, festejada = null, enPaso = null, ultima = -1e3;
/* después de pintar una pantalla: las entradas van solo la primera vez que se ve (volver atrás la muestra lista) */
const montar = seguro((clave, mismo, llega) => {
  const nueva = !mismo && location.hash === clave.real && !vistas.has(clave.k); if (!mismo && location.hash === clave.real) vistas.add(clave.k);
  burbuja(); if (!puede()) return;
  if (nueva) entradas(); else mira?.disconnect();
  avance();
  if (clave.k === '#/listo') { const ok = $app.querySelector('.ok'); const nro = ok?.querySelector('.volanta')?.textContent; if (ok && nro !== festejada) { festejada = nro; if (!llega) tilde(ok, !ok.querySelector('.pend')); } }
});
/* el paso con transición es para lo que pidió una persona (toque, teclado, atrás); lo que cambia un script se pinta en el acto */
let toque = -1e4, historial = false;
['click', 'submit', 'keydown'].forEach(t => document.addEventListener(t, () => { toque = performance.now(); }, true));
window.navigation?.addEventListener('navigate', e => { historial = e.navigationType === 'traverse'; });
function pasar(pintar) {
  const real = location.hash; const clave = { real, k: real || '#/' }; const antes = hashAntes; hashAntes = clave.k;
  const mismo = !!window._mismoListado; const cambiar = () => { pintar(); montar(clave, mismo, antes == null); }; /* al recargar la confirmación no se festeja de nuevo */
  /* cambio de filtros, primera carga, hoja saliendo, dos pantallas seguidas, un script o «reducir movimiento»: directo */
  const seguidas = performance.now() - ultima < 350; ultima = performance.now(); if (seguidas) enPaso?.skipTransition();
  if (mismo || antes == null || fantasma || seguidas || !(historial || performance.now() - toque < 1500) || !puede() || document.hidden) return cambiar();
  if (!document.startViewTransition) { cambiar(); animar($app, { opacity: [0, 1] }, T.media); return; }
  const id = idDe(clave.k) || idDe(antes); const compra = /^#\/(paquete|carrito|compra)/;
  const foto = seguro(fotoDe)(id, antes); const cj = compra.test(antes) && compra.test(clave.k) ? cajaVisible() : null;
  const src = foto?.querySelector('.im')?.currentSrc; const puestos = [];
  const nombrar = (el, n) => { if (el) { el.style.viewTransitionName = n; puestos.push(el); } };
  const limpiar = () => { puestos.forEach(el => el.style.viewTransitionName = ''); puestos.length = 0; };
  nombrar(foto, 'foto-viaje'); nombrar(cj, 'caja-viaje');
  const vt = document.startViewTransition(() => {
    limpiar(); if (location.hash !== real) return; /* ya se fue a otra: la pinta su propio paso */
    cambiar();
    const f = foto && seguro(fotoDe)(id, clave.k);
    if (f) { nombrar(f, 'foto-viaje'); if (src) Object.assign(f.style, { backgroundImage: `url("${src}")`, backgroundSize: 'cover', backgroundPosition: 'center' }); } /* mientras baja la grande, se ve la que ya está */
    if (cj) nombrar(cajaVisible(), 'caja-viaje');
  });
  enPaso = vt; vt.ready.catch(() => {}); vt.finished.catch(() => {}).then(() => { limpiar(); if (enPaso === vt) enPaso = null; });
}
/* un cambio dentro de la misma pantalla (quitar un viaje) */
function fundir(f) { if (!puede() || !document.startViewTransition) return f(); const vt = document.startViewTransition(f); vt.ready.catch(() => {}); vt.finished.catch(() => {}); }

return { pasar, fundir, quieto: () => menos.matches, tarjetas: seguro(tarjetas), total: seguro(total), caja: seguro(caja), hojaAbre: seguro(hojaAbre), hojaCierra: seguro(hojaCierra), tilde: seguro(tilde), ruta: seguro(ruta) };
})();
