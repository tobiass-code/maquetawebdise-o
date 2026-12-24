/* Quiénes somos: a la izquierda quiénes somos, a la derecha tres columnas de retratos; abajo, todo el equipo por sucursal.
   Fotos: img/equipo/NN.webp (NN = su orden en equipo-datos.js), las publicadas en deturista.com con el fondo cambiado por un gris claro. */
window.EQUIPO = h => {
const { esc, ic, plural } = h; const PAUSA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>', SIGUE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.500v13l10.500-6.500z"/></svg>'; const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const ORDEN = ['CABA', 'Pilar', 'La Plata', 'Córdoba', 'Paraná', 'Mendoza'];
const guion = src => new Promise((si, no) => { const s = document.createElement('script'); s.src = src; s.onload = si; s.onerror = () => { s.remove(); no(new Error(src)); }; document.head.append(s); });
let datos; const traerDatos = () => datos ||= (window.EQUIPO_DATOS ? Promise.resolve() : guion('equipo-datos.js')).then(() => window.EQUIPO_DATOS.map((d, i) => ({ i, suc: d[0], area: d[1], n: d[2], p: d[3], m: d[4] + '@deturista.com', f: `img/equipo/${String(i).padStart(2, '0')}.webp` }))).catch(e => { datos = null; throw e; });
const DICE = ['Somos una empresa consolidada en la industria de los viajes. Vendemos paquetes turísticos por la web, en las sucursales y en redes, y te asesoramos de punta a punta.', 'Sabemos que nos confiás una ilusión, un reencuentro o un descanso. Por eso queremos que el viaje empiece cuando lo planeás con nosotros.'];
/* en la portada va una muestra repartida: la dirección y gente de cada sucursal */
const muestra = L => { const por = ORDEN.map(s => L.filter(x => x.suc === s)), r = []; for (let k = 0; r.length < 18; k++) for (const g of por) if (g[k] && r.length < 18) r.push(g[k]); return r; };
const retrato = p => `<figure class="eq-r"><img src="${p.f}" alt="" width="560" height="700"><figcaption><b>${esc(p.n)}</b><span>${esc(p.p)}</span><em>${esc(p.suc)}</em></figcaption></figure>`;

function pagina(app) {
  app.innerHTML = `<div class="eq"><section class="envase eq-t"><div class="eq-dice"><h1 class="titulo-k">Quiénes somos</h1>${DICE.map(x => `<p>${x}</p>`).join('')}
      <a class="boton primario" href="#/contacto">Hablar con el equipo ${ic('flecha', 'ch')}</a>
      <ul class="eq-datos"><li>${ic('check')} <span class="eq-cuantos">Un equipo</span> en ${ORDEN.length} sucursales</li><li>${ic('check')} Agencia de viajes habilitada, legajo 16952</li><li>${ic('check')} Atención de lunes a sábados</li></ul></div>
    <div class="eq-muro"><div class="eq-cols" aria-hidden="true"></div><button class="eq-pausa" type="button" aria-label="Pausar el movimiento">${PAUSA}</button></div></section>
  <section class="envase eq-todos" aria-labelledby="eq-h2"><h2 class="titulo-k" id="eq-h2">El equipo, sucursal por sucursal</h2>
    <div class="eq-suc" role="group" aria-label="Sucursal">${ORDEN.map(s => `<button type="button" data-suc="${esc(s)}">${esc(s)}</button>`).join('')}</div><div class="eq-areas" role="group" aria-label="Área" hidden></div>
    <p class="eq-pista" role="status"></p><ul class="eq-grilla"></ul></section></div>`;
  const el = app.querySelector('.eq'), $ = s => el.querySelector(s), areas = $('.eq-areas'); let L = [], suc = 'CABA', area = '';
  const mostrar = () => { const de = L.filter(x => x.suc === suc), as = [...new Set(de.map(x => x.area).filter(Boolean))], g = de.filter(x => !area || x.area === area);
    el.querySelectorAll('.eq-suc button').forEach(b => b.setAttribute('aria-pressed', b.dataset.suc === suc)); areas.hidden = !as.length; areas.innerHTML = as.length ? ['', ...as].map(a => `<button type="button" data-area="${esc(a)}" aria-pressed="${a === area}">${esc(a || 'Todas las áreas')}</button>`).join('') : '';
    $('.eq-pista').textContent = `${plural(g.length, 'persona', 'personas')} en ${suc}${area ? ', ' + area : ''}`;
    $('.eq-grilla').innerHTML = g.map(p => `<li><img src="${p.f}" alt="Retrato de ${esc(p.n)}" width="560" height="700" loading="lazy"><b>${esc(p.n)}</b><span>${esc(p.p)}</span><a href="mailto:${esc(p.m)}">${esc(p.m)}</a></li>`).join(''); };
  $('.eq-todos').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || !L.length) return; if (b.dataset.suc) { suc = b.dataset.suc; area = ''; mostrar(); } else { area = b.dataset.area; mostrar(); [...areas.children].find(x => x.dataset.area === area)?.focus({ preventScroll: true }); } });
  const pausa = $('.eq-pausa'); pausa.hidden = quieto(); pausa.onclick = () => { const q = $('.eq-cols').classList.toggle('quieta'); pausa.innerHTML = q ? SIGUE : PAUSA; pausa.setAttribute('aria-label', q ? 'Seguir el movimiento' : 'Pausar el movimiento'); };
  traerDatos().then(x => { if (!el.isConnected) return; L = x; $('.eq-cuantos').textContent = plural(L.length, 'persona', 'personas');
    /* cada columna va dos veces, para que el recorrido no tenga corte */
    const m = muestra(L); $('.eq-cols').innerHTML = [0, 1, 2].map(c => { const g = m.filter((_, i) => i % 3 === c).map(retrato).join(''); return `<div class="eq-col"><div class="eq-tira">${g}${g}</div></div>`; }).join(''); mostrar(); })
    .catch(() => { $('.eq-pista').textContent = 'No se pudo cargar el equipo. Probá de nuevo en un rato.'; });
}
return { pagina, limpiar: () => {} };
};
