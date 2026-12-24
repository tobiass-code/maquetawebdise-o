/* Quiénes somos: a la izquierda el texto y los filtros (sucursal y área), a la derecha los retratos; abajo, la lista con los mails. Los dos siguen el mismo filtro.
   Fotos: img/equipo/NN.webp (NN = su orden en equipo-datos.js), las publicadas en deturista.com con el fondo cambiado por un gris claro. */
window.EQUIPO = h => {
const { esc, ic, plural } = h; const PAUSA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>', SIGUE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.500v13l10.500-6.500z"/></svg>'; const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const ORDEN = ['CABA', 'Pilar', 'La Plata', 'Córdoba', 'Paraná', 'Mendoza'];
const guion = src => new Promise((si, no) => { const s = document.createElement('script'); s.src = src; s.onload = si; s.onerror = () => { s.remove(); no(new Error(src)); }; document.head.append(s); });
/* fuera de Pilar la lista no trae el área: sale del puesto */
const AREAS = ['Dirección', 'Producto', 'Ventas', 'Atención al cliente', 'Marketing', 'Administración', 'Operaciones', 'Recursos Humanos', 'Recepción'];
const areaDe = p => /^Responsable/.test(p) ? 'Producto' : /Vent|Vendedor/.test(p) ? 'Ventas' : /Diseñ|Marketing/.test(p) ? 'Marketing' : /Admin|Cobranzas/.test(p) ? 'Administración' : p;
let datos; const traerDatos = () => datos ||= (window.EQUIPO_DATOS ? Promise.resolve() : guion('equipo-datos.js')).then(() => window.EQUIPO_DATOS.map((d, i) => ({ i, suc: d[0], area: d[1] || areaDe(d[3]), n: d[2], p: d[3], m: d[4] + '@deturista.com', f: `img/equipo/${String(i).padStart(2, '0')}.webp` }))).catch(e => { datos = null; throw e; });
const DICE = ['Somos una empresa consolidada en la industria de los viajes. Vendemos paquetes turísticos por la web, en las sucursales y en redes, y te asesoramos de punta a punta.', 'Sabemos que nos confiás una ilusión, un reencuentro o un descanso. Por eso queremos que el viaje empiece cuando lo planeás con nosotros.'];
/* en la portada va una muestra repartida: gente de cada sucursal */
const muestra = L => { const por = ORDEN.map(s => L.filter(x => x.suc === s)), r = []; for (let k = 0; r.length < 30; k++) for (const g of por) if (g[k] && r.length < 30) r.push(g[k]); return r; };
const retrato = p => `<figure class="eq-r"><img src="${p.f}" alt="" width="560" height="700"><figcaption><b>${esc(p.n)}</b><span>${esc(p.p)}</span><em>${esc(p.suc)}</em></figcaption></figure>`;

function pagina(app) {
  const chips = (k, xs, todas) => ['', ...xs].map(x => `<button type="button" data-${k}="${esc(x)}" aria-pressed="${!x}">${esc(x || todas)}</button>`).join('');
  app.innerHTML = `<div class="eq"><section class="envase eq-t"><div class="eq-dice"><h1 class="titulo-k">Quiénes somos</h1>${DICE.map(x => `<p>${x}</p>`).join('')}
      <div class="eq-filtro" role="group" aria-labelledby="eq-fs"><b id="eq-fs">Sucursal</b><div class="eq-suc">${chips('suc', ORDEN, 'Todas')}</div></div>
      <div class="eq-filtro" role="group" aria-labelledby="eq-fa"><b id="eq-fa">Área</b><div class="eq-areas">${chips('area', AREAS, 'Todas')}</div></div>
      <p class="eq-pista" role="status"></p></div>
    <div class="eq-muro"><div class="eq-cols" aria-hidden="true"></div><button class="eq-pausa" type="button" aria-label="Pausar el movimiento">${PAUSA}</button></div></section>
  <section class="envase eq-todos" aria-labelledby="eq-h2"><h2 class="titulo-k" id="eq-h2">Escribinos</h2><ul class="eq-grilla"></ul><button class="eq-mas" type="button" hidden></button></section></div>`;
  const el = app.querySelector('.eq'), $ = s => el.querySelector(s), cols = $('.eq-cols'), pausa = $('.eq-pausa'), grilla = $('.eq-grilla'), mas = $('.eq-mas'); let L = [], suc = '', area = '', turno = 0, enCols = 0;
  const filtrar = (s, a) => L.filter(x => (!s || x.suc === s) && (!a || x.area === a));
  /* si entran todos, quedan quietos y centrados; si no, las columnas se mueven y cada una va dos veces para que no haya corte */
  const muro = () => { const n = enCols = innerWidth <= 600 ? 2 : 3, g = suc || area ? filtrar(suc, area) : muestra(L); if (!g.length) return;
    const alto = cols.clientHeight, paso = (cols.clientWidth - 16 * (n - 1)) / n * 1.25 + 16, fijo = Math.ceil(g.length / n) * paso - 16 <= alto * .96;
    cols.classList.toggle('fija', fijo); pausa.hidden = fijo || quieto();
    if (fijo) { cols.innerHTML = g.map(retrato).join(''); return; }
    cols.innerHTML = Array.from({ length: n }, (_, c) => { let x = g.filter((_, i) => i % n === c); while (x.length * paso < alto) x = x.concat(x); const h = x.map(retrato).join(''); return `<div class="eq-col"><div class="eq-tira" style="animation-duration:${x.length * (11 + c)}s">${h}${h}</div></div>`; }).join(''); };
  const ficha = p => `<li><img src="${p.f}" alt="Retrato de ${esc(p.n)}" width="560" height="700" loading="lazy"><b>${esc(p.n)}</b><span>${esc(p.p)}</span><a href="mailto:${esc(p.m)}">${esc(p.m)}</a></li>`;
  const lista = todo => { const g = filtrar(suc, area), v = todo || g.length <= 15 ? g : g.slice(0, 10); grilla.innerHTML = v.map(ficha).join(''); mas.hidden = v.length === g.length; mas.textContent = `Ver las ${g.length} personas`; };
  const marcar = () => { el.querySelectorAll('[data-suc]').forEach(b => b.setAttribute('aria-pressed', b.dataset.suc === suc)); el.querySelectorAll('[data-area]').forEach(b => { b.setAttribute('aria-pressed', b.dataset.area === area); b.disabled = !filtrar(suc, b.dataset.area).length; });
    $('.eq-pista').textContent = `${plural(filtrar(suc, area).length, 'persona', 'personas')}${area ? ' de ' + area : ''} en ${suc || ORDEN.length + ' sucursales'}`; };
  const cambiar = () => { marcar(); const t = ++turno; el.classList.add('cambia'); setTimeout(() => { if (t !== turno || !el.isConnected) return; muro(); lista(); void cols.offsetHeight; el.classList.remove('cambia'); }, quieto() ? 0 : 380); };
  el.addEventListener('click', e => { const b = e.target.closest('[data-suc], [data-area]'); if (!b || !L.length) return; const s = b.dataset.suc ?? suc; let a = b.dataset.area ?? area; if (!filtrar(s, a).length) a = ''; if (s === suc && a === area) return; suc = s; area = a; cambiar(); });
  mas.onclick = () => { const n = grilla.children.length; lista(true); grilla.children[n]?.querySelector('a').focus({ preventScroll: true }); };
  pausa.onclick = () => { const q = cols.classList.toggle('quieta'); pausa.innerHTML = q ? SIGUE : PAUSA; pausa.setAttribute('aria-label', q ? 'Seguir el movimiento' : 'Pausar el movimiento'); };
  const ro = new ResizeObserver(() => { if (!el.isConnected) return ro.disconnect(); if (L.length && (innerWidth <= 600 ? 2 : 3) !== enCols) muro(); }); ro.observe(cols);
  traerDatos().then(x => { if (!el.isConnected) return; L = x; marcar(); muro(); lista(); }).catch(() => { $('.eq-pista').textContent = 'No se pudo cargar el equipo. Probá de nuevo en un rato.'; });
}
return { pagina, limpiar: () => {} };
};
