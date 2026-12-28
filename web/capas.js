/* Lo que une las secciones: el fondo continuo del inicio y el fichero de Detupaper */
window.CAPAS = (U) => {
const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- fondo continuo ----------
   Una sola foto desenfocada detrás de todas las secciones: es la del viaje o el destino elegido, y cambia al pasar de sección o de card.
   El desenfoque se dibuja una vez en un lienzo chico (box blur) y se estira: al bajar no se recalcula nada. */
function borrosa(img) {
  const c = document.createElement('canvas'), W = 240, H = Math.round(W * Math.min(1.9, Math.max(.6, innerHeight / innerWidth))); c.width = W; c.height = H; const x = c.getContext('2d');
  const k = Math.max(W / img.naturalWidth, H / img.naturalHeight) * 1.14, w = img.naturalWidth * k, h = img.naturalHeight * k, a = (W - w) / 2, b = (H - h) / 2;
  if ('filter' in x) { x.filter = 'blur(9px) saturate(1.25)'; x.drawImage(img, a, b, w, h); return c; }
  const m = document.createElement('canvas'); m.width = 24; m.height = Math.round(24 * H / W); m.getContext('2d').drawImage(img, a * 24 / W, b * 24 / W, w * 24 / W, h * 24 / W);
  for (let i = -3, n = 0; i <= 3; i++) for (let j = -3; j <= 3; j++) { x.globalAlpha = 1 / ++n; x.drawImage(m, i * 4 - 12, j * 4 - 12, W + 24, H + 24); }
  return c;
}
let caja = null, activa = null, turno = 0, puesta = ''; let FOTO = new WeakMap();
function mostrar(url) {
  if (!caja || !url || url === puesta) return; const n = ++turno, img = new Image(); puesta = url; img.decoding = 'async';
  img.onload = () => { if (n !== turno || !caja?.isConnected) return; const c = borrosa(img), viejas = [...caja.children]; caja.append(c);
    if (quieto() || !viejas.length) return viejas.forEach(v => v.remove());
    c.animate({ opacity: [0, 1], transform: ['scale(1.12)', 'none'] }, { duration: 900, easing: 'cubic-bezier(.3,.6,.2,1)' }).finished.then(() => viejas.forEach(v => v.remove())).catch(() => {}); };
  img.onerror = () => { if (n === turno) puesta = ''; }; img.src = url;
}
const poner = (sec, url) => { if (!sec) return; FOTO.set(sec, url); if (sec === activa) mostrar(url); };
/* «envolver» se llama una vez por pantalla; «mirar», cada vez que se pintan las secciones */
function envolver(segun) { const c = document.createElement('div'); c.className = 'continuo'; c.innerHTML = '<div class="amb" aria-hidden="true"><div></div></div>'; segun.before(c); c.append(segun); caja = c.querySelector('.amb > div'); activa = null; puesta = ''; }
let ojo = null;
function mirar(segun) {
  ojo?.disconnect(); activa = null; ojo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { activa = e.target; mostrar(FOTO.get(activa)); } }), { rootMargin: '-45% 0px -54% 0px' });
  const S = [...segun.children].filter(s => s.tagName === 'SECTION');
  S.forEach(s => { const chica = im => im && (im.currentSrc || im.src).replace(/([?&]w=)\d+/, '$1400'); if (!FOTO.has(s)) FOTO.set(s, chica(s.querySelector('.g-fondo.activa .im, .im')));
    s.querySelectorAll('.riel .tarjeta').forEach(t => t.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') poner(s, chica(t.querySelector('.im'))); }));
    ojo.observe(s); });
  if (S[0] && !puesta) mostrar(FOTO.get(S[0]));
}

/* ---------- el fichero de Detupaper: la pestaña a la derecha se abre como una carpeta y adentro está el diario ---------- */
const DONDE_NO = /^#\/(revista|carrito|compra|listo|ingresar|cuenta|equipo|mobile)/;
document.body.insertAdjacentHTML('beforeend', '<a class="fichero" href="#/revista" aria-label="Abrir Detupaper, la revista de DeTurista"><span class="fc-hojas" aria-hidden="true"></span><span class="fc-pestana" aria-hidden="true"><i></i></span></a>');
const ficha = document.querySelector('.fichero'); let abriendo = false;
const ver = () => { ficha.hidden = DONDE_NO.test(location.hash); }; ver(); addEventListener('hashchange', ver);
let y0 = scrollY; addEventListener('scroll', () => { const d = scrollY - y0; if (Math.abs(d) < 6) return; ficha.classList.toggle('guardada', d > 0 && scrollY > 200); y0 = scrollY; }, { passive: true }); // en pantallas angostas se guarda al bajar, para no tapar
const logo = new Image(); ficha.addEventListener('pointerenter', () => { logo.src = 'img/logo-detupaper.png'; }, { once: true });
async function abrir() {
  if (abriendo) return; abriendo = true; const raiz = document.documentElement;
  document.body.insertAdjacentHTML('beforeend', '<div class="fc-abre" aria-hidden="true"><div class="fc-cuerpo"><div class="fc-tapa"><b></b><i class="fc-logo"></i></div></div></div>');
  const o = document.querySelector('.fc-abre'), cuerpo = o.querySelector('.fc-cuerpo'), tapa = o.querySelector('.fc-tapa'); ficha.style.visibility = 'hidden';
  try {
    await cuerpo.animate({ transform: ['translateX(100%)', 'none'] }, { duration: 560, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'both' }).finished;
    raiz.classList.add('fichero-abre'); const llego = new Promise(r => addEventListener('hashchange', () => setTimeout(r, 60), { once: true })); location.hash = '#/revista'; await Promise.race([llego, new Promise(r => setTimeout(r, 900))]);
    /* la tapa queda cerrada hasta que el diario esté armado atrás, con sus fotos a la vista: al abrirse ya aparece completo */
    const enVista = [...document.querySelectorAll('#app img')].filter(m => { const r = m.getBoundingClientRect(); return r.width && r.top < innerHeight && r.bottom > 0; });
    await Promise.all([new Promise(r => setTimeout(r, 420)), Promise.race([Promise.all(enVista.map(m => { m.loading = 'eager'; return m.decode().catch(() => {}); })), new Promise(r => setTimeout(r, 2500))])]);
    o.querySelector('b').animate({ opacity: [1, 0] }, { duration: 180, fill: 'both' });
    const a = tapa.animate({ transform: ['rotateY(0deg)', 'rotateY(-104deg)'] }, { duration: 1000, easing: 'cubic-bezier(.6,0,.25,1)', fill: 'both' });
    await a.finished;
  } finally { o.remove(); raiz.classList.remove('fichero-abre'); ficha.style.visibility = ''; abriendo = false; }
}
ficha.addEventListener('click', e => { if (quieto() || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); abrir(); });

return { envolver, mirar, poner };
};
