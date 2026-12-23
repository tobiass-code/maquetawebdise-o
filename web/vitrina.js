/* Piezas de vitrina: banners que rotan, cards en 3D, regiones a pantalla completa y la card que se da vuelta y muestra las salidas.
   app.js le pasa sus utilidades y usa lo que devuelve. Los datos son siempre los del paquete: nada inventado. */
window.VITRINA = h => {
const { P, porId, esc, ic, ars, usd, plural, imagen, urlFoto, FOTOS, fotoDe, lugarFoto, desde, proxima, salidasVigentes, precioSalida, cuotasDe, textoNoches, iconosIncluye, avisos, urlP, ruta, lugar, fechaCorta, fechaLarga, mesDe, nombreMes, REGIONES, NOMBRE_REGION, WA } = h;
const MOV = window.MOV || {};
const quieto = () => MOV.quieto ? MOV.quieto() : matchMedia('(prefers-reduced-motion: reduce)').matches;
const dos = n => String(n).padStart(2, '0');

/* ---------- cards ---------- */
const datos3 = p => { const d = desde(p), px = proxima(p), n = salidasVigentes(p).length; return [[textoNoches(p).replace(/ noches?$/, ''), /^1$/.test(p.noches) ? 'Noche' : 'Noches'], px && px.fecha ? [fechaCorta(px.fecha), 'Sale'] : null, n > 1 ? [n, 'Salidas'] : null, d.cuotas > 1 ? [d.cuotas, 'Cuotas, hasta'] : null].filter(x => x && x[0]).slice(0, 3); };
const tres = p => `<dl class="tres">${datos3(p).map(([v, t]) => `<div><dt>${t}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const precio = p => { const d = desde(p); return `<div class="pre"><small>Por persona en base doble, desde</small><b>${ars(d.ars)}</b>${d.usd ? `<small>o ${usd(d.usd)} en efectivo</small>` : ''}</div>`; };
const fotoCard = (p, tam, cls = '') => { const f = fotoDe(p); return `<div class="foto reg-${p.region} ${f ? 'con-foto' : ''} ${cls}">${imagen(f, tam)}<div class="marcas">${avisos(p).slice(0, 2).map(([t, c]) => `<span class="sello ${c}">${t}</span>`).join('')}</div>${f ? '' : `<span class="nombre" aria-hidden="true">${esc(lugar(p))}</span>`}</div>`; };
const trae = (p, n = 3) => { const i = iconosIncluye(p); return `<ul class="trae" aria-label="Incluye">${i.slice(0, n).map(([k, t]) => `<li>${ic(k, 'ch')}${t}</li>`).join('')}${i.length > n ? `<li class="mas-inc" title="${i.slice(n).map(x => x[1]).join(', ')}">+${i.length - n}<span class="solo-lector"> ${i.slice(n).map(x => x[1]).join(', ')}</span></li>` : ''}</ul>`; };
const masInfo = (p, t = 'Más info') => `<button class="boton oscuro chico" data-salidas="${p.id}" aria-label="${t}: ver las salidas de ${esc(p.titulo)}">${t} ${ic('flecha', 'ch')}</button>`;
function tarjeta(p) {
  return `<article class="tarjeta">
    <a class="foto-link" href="${urlP(p)}" tabindex="-1" aria-hidden="true">${fotoCard(p, '(max-width:900px) 76vw, 300px')}</a>
    <div class="cuerpo"><p class="ceja">${esc(ruta(p))}</p>
      <h3><a href="${urlP(p)}">${esc(p.titulo)}</a></h3>
      <p class="linea-d">${[textoNoches(p), proxima(p)?.fecha && `Sale el ${fechaCorta(proxima(p).fecha)}`].filter(Boolean).map(x => `<span>${x}</span>`).join('')}</p>
      ${trae(p, 2)}
      <div class="pie-card">${precio(p)}${cuotasDe(p) ? `<span class="cuo">${cuotasDe(p)}</span>` : ''}${masInfo(p)}</div>
    </div></article>`;
}
function fila(p) {
  const n = salidasVigentes(p).length;
  return `<article class="fila" data-cambia>
    <a class="foto-link" href="${urlP(p)}" tabindex="-1" aria-hidden="true">${fotoCard(p, '(max-width:900px) 100vw, 300px')}</a>
    <div class="cuerpo-fila"><p class="ceja">${esc(ruta(p))}</p>
      <h3><a href="${urlP(p)}">${esc(p.titulo)}</a></h3>
      <p class="sub">${esc(p.subtitulo)}</p>
      ${tres(p)}
      ${trae(p, 5)}
      <p class="mini suave sale-de">${ic('avion', 'ch')} Sale desde ${esc(p.ciudades_salida.join(', '))}</p></div>
    <div class="lado">${precio(p)}${cuotasDe(p) ? `<span class="cuo">${cuotasDe(p)}</span>` : ''}${masInfo(p, n ? `Ver ${plural(n, 'salida', 'salidas')}` : 'Más info')}</div></article>`;
}

/* ---------- la card que cambia por sus salidas ---------- */
function panelSalidas(p) {
  const sal = salidasVigentes(p); const f = fotoDe(p); const min = Math.min(...sal.map(s => (precioSalida(s) || {}).ars || Infinity));
  const meses = [...new Set(sal.map(s => mesDe(s.fecha)))];
  const pase = s => { const u = urlP(p); return `${u}${u.includes('?') ? '&' : '?'}salida=${s.id}`; };
  return `<section class="cambio" tabindex="-1" aria-label="Salidas de ${esc(p.titulo)}">
    <div class="cambio-foto foto reg-${p.region} ${f ? 'con-foto' : ''}">${imagen(f, '(max-width:900px) 100vw, 380px')}<div class="cambio-tit"><p class="ceja">${esc(ruta(p))}</p><h3>${esc(p.titulo)}</h3>${tres(p)}</div></div>
    <div class="cambio-cuerpo">
      <header><div><p class="volanta">${sal.length ? 'Elegí cuándo salís' : 'Sin fechas publicadas'}</p><h4 class="titulo-k">${sal.length ? plural(sal.length, 'salida', 'salidas') : 'Consultá fechas'}</h4></div><button class="redondo" data-volver aria-label="Volver a las cards">${ic('cerrar')}</button></header>
      ${sal.length > 4 ? `<div class="c-atajos">${isFinite(min) ? `<button class="chip c-min" data-a-min>Menor precio: ${ars(min)}</button>` : ''}${meses.length > 1 ? meses.map(m => `<button class="chip" data-a-mes="${m}">${m ? nombreMes(m).replace(/ 20(..)$/, " ’$1") : 'A confirmar'}</button>`).join('') : ''}</div>` : ''}
      <div class="cambio-lista" tabindex="0" role="group" aria-label="Fechas de salida">${meses.map(m => `<div class="c-mes" data-mes="${m}"><h5>${m ? nombreMes(m) : 'Fecha a confirmar'}</h5><div class="c-fechas">${sal.filter(s => mesDe(s.fecha) === m).map(s => { const pr = precioSalida(s); return `<a href="${pase(s)}" class="c-fecha ${pr && pr.ars === min && sal.length > 1 ? 'mejor' : ''}"><span class="c-dia"><b>${fechaLarga(s.fecha)}</b><small>${s.vuelta ? `vuelve ${fechaCorta(s.vuelta)}` : ''}</small></span><span class="c-pr">${pr ? ars(pr.ars) : 'Consultar'}${pr && pr.ars === min && sal.length > 1 ? '<small>Menor precio</small>' : ''}</span></a>`; }).join('')}</div></div>`).join('') || `<p class="suave">Este viaje no tiene salidas publicadas ahora. Un asesor te pasa las próximas.</p>`}</div>
      <footer><p class="mini suave">Por persona en base doble.</p><a class="boton primario chico" href="${urlP(p)}">Ver el viaje completo ${ic('flecha', 'ch')}</a></footer>
    </div></section>`;
}
const conPaso = (f, foto, sigue) => {
  if (quieto() || !document.startViewTransition) { f(); return; }
  if (foto) foto.style.viewTransitionName = 'foto-viaje';
  const vt = document.startViewTransition(() => { if (foto) foto.style.viewTransitionName = ''; f(); const n = sigue(); if (n) n.style.viewTransitionName = 'foto-viaje'; });
  vt.ready.catch(() => {}); vt.finished.catch(() => {}).then(() => { const n = sigue(); if (n) n.style.viewTransitionName = ''; });
};
function abrir(boton) {
  const p = porId[+boton.dataset.salidas]; const host = boton.closest('[data-cambia]'); if (!p || !host) return;
  const foto = boton.closest('.tarjeta, .fila, .fl-card, .flujo')?.querySelector('.fl-card.activa .foto, .foto'); const x = host.scrollLeft; let panel;
  conPaso(() => { host.insertAdjacentHTML('afterend', panelSalidas(p)); panel = host.nextElementSibling; host.hidden = true; panel.focus({ preventScroll: true }); const r = panel.getBoundingClientRect(); if (r.top < 170 || r.top > innerHeight * .6) scrollBy({ top: r.top - 190, behavior: 'instant' }); }, foto, () => panel?.querySelector('.cambio-foto'));
  const volver = () => { if (!panel?.isConnected) return; conPaso(() => { host.hidden = false; panel.remove(); host.scrollLeft = x; boton.focus({ preventScroll: true }); const r = host.getBoundingClientRect(); if (r.top < 100) scrollBy({ top: r.top - 190, behavior: 'instant' }); }, panel.querySelector('.cambio-foto'), () => foto?.isConnected ? foto : null); };
  setTimeout(() => { const v = document.querySelectorAll('[data-volver]'); v.forEach(b => { if (!b.onclick) b.onclick = volver; }); }, 0);
  const alLlegar = () => { if (!panel) return setTimeout(alLlegar, 16); panel.querySelector('[data-volver]').onclick = volver; panel.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); volver(); } }); };
  alLlegar();
}
document.addEventListener('click', e => { const at = e.target.closest?.('[data-a-min], [data-a-mes]'); if (at) { const L = at.closest('.cambio').querySelector('.cambio-lista'); const d = at.dataset.aMes ? L.querySelector(`[data-mes="${at.dataset.aMes}"]`) : L.querySelector('.mejor'); if (d) L.scrollTo({ top: d.getBoundingClientRect().top - L.getBoundingClientRect().top + L.scrollTop - (at.dataset.aMes ? 0 : 44), behavior: quieto() ? 'auto' : 'smooth' }); return; }
  const b = e.target.closest?.('[data-salidas]'); if (b) { e.preventDefault(); abrir(b); } });

/* ---------- gestos y teclado, iguales en todos los carruseles ---------- */
function manejar(el, mover) {
  let x0 = null, y0;
  el.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button === 0) { x0 = e.clientX; y0 = e.clientY; el._arrastro = false; } });
  const suelta = e => { if (x0 == null) return; const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { el._arrastro = true; mover(dx < 0 ? 1 : -1); setTimeout(() => el._arrastro = false, 50); } };
  addEventListener('pointerup', function f(e) { if (!el.isConnected) return removeEventListener('pointerup', f); suelta(e); });
  el.addEventListener('dragstart', e => e.preventDefault());
  el.addEventListener('click', e => { if (el._arrastro) { e.preventDefault(); e.stopPropagation(); } }, true);
  el.addEventListener('keydown', e => { if (e.target.closest('input, select, textarea')) return; if (e.key === 'ArrowRight') { e.preventDefault(); mover(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); mover(-1); } });
}
const flechas = (a = 'Anterior', b = 'Siguiente') => `<button class="redondo" data-ir-a="-1" aria-label="${a}">${ic('atras')}</button><button class="redondo" data-ir-a="1" aria-label="${b}">${ic('flecha')}</button>`;

/* ---------- 1 · banners que rotan ---------- */
function portada(slides, buscador) {
  return `<section class="hero rota" aria-roledescription="carrusel" aria-label="Destacados">
    <div class="r-fondos">${slides.map((s, i) => `<div class="r-fondo ${i ? '' : 'activa'}">${imagen(s.foto, '100vw', !i)}</div>`).join('')}</div>
    <div class="envase r-cont">
      <div class="r-textos">${slides.map((s, i) => `<div class="r-texto ${i ? '' : 'activa'}" role="group" aria-roledescription="banner" aria-label="${i + 1} de ${slides.length}" ${i ? 'inert' : ''}>
        <p class="r-pildoras">${s.pildoras.map(x => `<span>${esc(x)}</span>`).join('')}</p>
        <${i ? 'h2' : 'h1'} class="titulo-k">${s.titulo}</${i ? 'h2' : 'h1'}><p class="r-bajada">${esc(s.texto)}</p>
        <a class="boton blanco" href="${s.href}">${esc(s.cta)} ${ic('flecha', 'ch')}</a></div>`).join('')}</div>
      <div class="r-control"><div class="r-minis">${slides.map((s, i) => `<button class="r-mini ${i ? '' : 'activa'}" data-slide="${i}" aria-label="Ver: ${esc(s.corto)}" ${i ? '' : 'aria-current="true"'}>${imagen(s.foto, '130px')}<span>${esc(s.corto)}</span></button>`).join('')}</div>
        <div class="r-linea"><span class="r-num"><b>01</b> — ${dos(slides.length)}</span><span class="r-barra"><i></i></span><button class="redondo" data-pausa aria-label="Pausar los banners">${PAUSA}</button>${flechas()}</div></div>
    </div></section><div class="envase buscador">${buscador}</div>`;
}
const PAUSA = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>', SEGUIR = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>';
function activarPortada(raiz) {
  const el = raiz.querySelector('.rota'); if (!el) return; const DURA = 7000;
  const F = [...el.querySelectorAll('.r-fondo')], T = [...el.querySelectorAll('.r-texto')], M = [...el.querySelectorAll('.r-mini')]; const barra = el.querySelector('.r-barra i'); const bp = el.querySelector('[data-pausa]');
  let i = 0, parado = quieto(), reloj = null, encima = false;
  const correr = () => { reloj?.cancel(); reloj = barra.animate({ transform: ['scaleX(0)', 'none'] }, { duration: DURA, fill: 'both' }); reloj.onfinish = () => { if (el.isConnected) ir(i + 1); }; estado(); };
  const estado = () => { if (!reloj) return; parado || encima || document.hidden || scrollY > innerHeight * .8 ? reloj.pause() : reloj.playState !== 'finished' && reloj.play(); };
  const pinta = () => { bp.innerHTML = parado ? SEGUIR : PAUSA; bp.setAttribute('aria-label', parado ? 'Reanudar los banners' : 'Pausar los banners'); };
  function ir(n) {
    const antes = i; i = (n + F.length) % F.length; if (i === antes) return correr();
    F.forEach((f, k) => { f.classList.toggle('activa', k === i); f.classList.toggle('sale', k === antes); }); T.forEach((t, k) => { t.classList.toggle('activa', k === i); t.inert = k !== i; });
    M.forEach((m, k) => { m.classList.toggle('activa', k === i); k === i ? m.setAttribute('aria-current', 'true') : m.removeAttribute('aria-current'); });
    el.querySelector('.r-num b').textContent = dos(i + 1);
    if (!quieto()) { F[i].animate({ clipPath: ['inset(0 0 0 100%)', 'inset(0)'] }, { duration: 800, easing: 'cubic-bezier(.7,0,.2,1)' }); [...T[i].children].forEach((c, k) => c.animate({ opacity: [0, 1], transform: ['translateY(22px)', 'none'] }, { duration: 560, delay: 260 + k * 80, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' })); }
    correr();
  }
  el.addEventListener('click', e => { const s = e.target.closest('[data-slide]'), f = e.target.closest('[data-ir-a]'); if (s) ir(+s.dataset.slide); else if (f) ir(i + +f.dataset.irA); else if (e.target.closest('[data-pausa]')) { parado = !parado; pinta(); estado(); } });
  el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { encima = true; estado(); } }); el.addEventListener('pointerleave', () => { encima = false; estado(); });
  el.addEventListener('focusin', () => { encima = true; estado(); }); el.addEventListener('focusout', () => { encima = false; estado(); });
  const ver = () => { if (!el.isConnected) { document.removeEventListener('visibilitychange', ver); removeEventListener('scroll', ver); reloj?.cancel(); return; } estado(); };
  document.addEventListener('visibilitychange', ver); addEventListener('scroll', ver, { passive: true });
  manejar(el.querySelector('.r-textos'), d => ir(i + d)); pinta(); correr();
}

/* ---------- 2 · cards en 3D ---------- */
/* tipo «blanca»: card con ficha y precio. tipo «foto»: foto alta y el destino gigante por delante */
function flujo(id, ps, tipo) {
  return `<div class="flujo ${tipo}" id="${id}" data-tipo="${tipo}" data-cambia aria-roledescription="carrusel">
    <div class="fl-escena">${ps.map((p, i) => tipo === 'blanca'
    ? `<article class="fl-card" data-i="${i}">${fotoCard(p, '330px')}<div class="fl-cuerpo"><h3><a href="${urlP(p)}">${esc(p.titulo)}</a></h3><p class="fl-pin">${ic('pin', 'ch')}${esc(ruta(p))}</p>${tres(p)}<div class="pie-card">${precio(p)}<button class="redondo negro" data-salidas="${p.id}" aria-label="Más info: ver las salidas de ${esc(p.titulo)}">${ic('avion')}</button></div></div></article>`
    : `<article class="fl-card" data-i="${i}">${fotoCard(p, '360px')}</article>`).join('')}</div>
    ${tipo === 'foto' ? `<div class="fl-frente">${ps.map((p, i) => `<div class="fl-texto" data-i="${i}"><p class="fl-gigante" style="--n:${lugar(p).length}" aria-hidden="true">${esc(lugar(p))}</p><h3><a href="${urlP(p)}">${esc(p.titulo)}</a></h3>${tres(p)}<div class="fl-acc">${precio(p)}${masInfo(p, 'Ver salidas').replace('oscuro', 'blanco')}</div></div>`).join('')}</div>` : ''}
    <div class="fl-mando">${flechas('Viaje anterior', 'Viaje siguiente')}<span class="fl-num" aria-live="polite"><b>1</b> de ${ps.length}</span></div></div>`;
}
function activarFlujo(el, ps, fondo, inicio = 0) {
  if (!el) return; const C = [...el.querySelectorAll('.fl-card')], T = [...el.querySelectorAll('.fl-texto')]; const n = C.length; let i = inicio;
  const pintar = () => {
    C.forEach((c, k) => { let d = ((k - i) % n + n) % n; if (d > n / 2) d -= n; const a = Math.abs(d); c.style.setProperty('--d', d); c.style.setProperty('--a', Math.min(a, 3)); c.style.setProperty('--s', Math.sign(d)); c.style.zIndex = 10 - a; c.classList.toggle('activa', !d); c.classList.toggle('lejos', a > 2); c.querySelectorAll('a, button').forEach(x => { x.tabIndex = d ? -1 : 0; }); d ? c.setAttribute('aria-hidden', 'true') : c.removeAttribute('aria-hidden'); });
    T.forEach((t, k) => { t.classList.toggle('activa', k === i); t.inert = k !== i; });
    el.querySelector('.fl-num b').textContent = i + 1;
    const f = fotoDe(ps[i]); if (fondo && f) { const v = fondo.lastElementChild; fondo.insertAdjacentHTML('beforeend', `<img src="${urlFoto(f, 400)}" alt="">`); const nuevo = fondo.lastElementChild; if (!quieto()) nuevo.animate({ opacity: [0, 1] }, { duration: 700 }); setTimeout(() => { if (v && fondo.lastElementChild !== v) v.remove(); }, 720); }
  };
  const mover = d => { i = (i + d + n) % n; pintar(); };
  el.addEventListener('click', e => { const f = e.target.closest('[data-ir-a]'), c = e.target.closest('.fl-card'); if (f) mover(+f.dataset.irA); else if (c && +c.dataset.i !== i) { e.preventDefault(); e.stopPropagation(); i = +c.dataset.i; pintar(); } else if (c && el.dataset.tipo === 'foto') location.hash = urlP(ps[i]); });
  manejar(el, mover); pintar();
}

/* ---------- 3 · regiones ---------- */
const COLOR = { Caribe: '#0E8C97', Europa: '#B4552D', 'Sudamérica': '#23794A', Argentina: '#2A6FAE' };
const FRASE = { Caribe: 'Playa, all inclusive y agua tibia todo el año.', Europa: 'Muchas ciudades en un solo viaje, con todo coordinado.', 'Sudamérica': 'Brasil y más, a pocas horas de vuelo.', Argentina: 'Del glaciar a la Quebrada, en pesos y en cuotas.' };
const FONDO = { Caribe: ['Aruba', 'Punta Cana'], Europa: ['Santorini', 'Paris'], 'Sudamérica': ['Río de Janeiro', 'Búzios'], Argentina: ['El Calafate', 'Bariloche'] };
function regiones() {
  const R = REGIONES.map(r => { const ps = P.filter(p => p.region === r); const m = new Map(); ps.filter(p => p.tipo !== 'Evento').forEach(p => p.destinos.forEach(d => { if (FOTOS[d] && !p.ciudades_salida.includes(d)) m.set(d, [...(m.get(d) || []), p]); })); const fondo = FONDO[r].find(d => FOTOS[d]); return { r, n: ps.length, fondo, ds: [...m].filter(([d]) => d !== 'Buenos Aires').sort((a, b) => b[1].length - a[1].length).slice(0, 5) }; });
  return `<section class="regiones" aria-roledescription="carrusel" aria-label="Viajes por región" style="--reg:${COLOR[R[0].r]}">
    <div class="g-fondos">${R.map((x, i) => `<div class="g-fondo ${i ? '' : 'activa'}">${imagen((FOTOS[x.fondo] || [])[0], '100vw')}</div>`).join('')}</div>
    <div class="envase g-cont"><div class="g-izq"><p class="volanta">¿A dónde vamos?</p>
        <div class="g-nombres" role="tablist" aria-label="Regiones">${R.map((x, i) => `<button role="tab" id="g-t${i}" aria-controls="g-p${i}" aria-selected="${!i}" tabindex="${i ? -1 : 0}" data-reg="${i}" class="${i ? '' : 'activa'}">${x.r === 'Sudamérica' ? 'Sudamérica' : x.r}</button>`).join('')}</div>
        ${R.map((x, i) => `<div class="g-dato ${i ? '' : 'activa'}" ${i ? 'inert' : ''}><p>${FRASE[x.r]}</p><a class="boton g-ver" href="#/buscar?region=${encodeURIComponent(x.r)}">Ver ${plural(x.n, 'viaje', 'viajes')} ${ic('flecha', 'ch')}</a></div>`).join('')}</div>
      <div class="g-der">${R.map((x, i) => `<div class="g-cards ${i ? '' : 'activa'}" id="g-p${i}" role="tabpanel" aria-labelledby="g-t${i}" ${i ? 'inert' : ''}>${x.ds.map(([d, ps], k) => { const m = Math.min(...ps.map(p => desde(p).ars || Infinity)); return `<a class="g-card" href="#/buscar?q=${encodeURIComponent(d)}">${imagen(FOTOS[d][d === x.fondo ? 1 % FOTOS[d].length : 0], k ? '220px' : '300px')}<span class="g-pie"><b>${esc(d)}</b><small>${plural(ps.length, 'viaje', 'viajes')} · desde ${ars(m)}</small></span></a>`; }).join('')}</div>`).join('')}</div>
      <div class="g-mando">${flechas('Región anterior', 'Región siguiente')}<span class="r-num"><b>01</b> — ${dos(R.length)}</span></div></div></section>`;
}
function activarRegiones(raiz) {
  const el = raiz.querySelector('.regiones'); if (!el) return; const g = c => [...el.querySelectorAll(c)]; const F = g('.g-fondo'), N = g('[data-reg]'), D = g('.g-dato'), K = g('.g-cards'); let i = 0;
  const ir = (n, foco) => {
    const antes = i; i = (n + F.length) % F.length; if (antes === i) return;
    F.forEach((f, k) => { f.classList.toggle('activa', k === i); f.classList.toggle('sale', k === antes); }); [D, K].forEach(L => L.forEach((x, k) => { x.classList.toggle('activa', k === i); x.inert = k !== i; }));
    N.forEach((b, k) => { b.classList.toggle('activa', k === i); b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; }); if (foco) N[i].focus();
    el.style.setProperty('--reg', COLOR[REGIONES[i]]); el.style.setProperty('--gi', i); el.querySelector('.g-mando b').textContent = dos(i + 1); K[i].scrollLeft = 0;
    if (quieto()) return;
    F[i].animate({ clipPath: ['circle(0% at 78% 60%)', 'circle(120% at 78% 60%)'] }, { duration: 900, easing: 'cubic-bezier(.6,0,.2,1)' });
    [...K[i].children].forEach((c, k) => c.animate({ opacity: [0, 1], transform: [`translateX(${60 + k * 24}px)`, 'none'] }, { duration: 620, delay: 160 + k * 70, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' }));
  };
  el.style.setProperty('--gi', 0);
  el.addEventListener('click', e => { const b = e.target.closest('[data-reg]'), f = e.target.closest('[data-ir-a]'); if (b) ir(+b.dataset.reg); else if (f) ir(i + +f.dataset.irA); });
  el.querySelector('.g-nombres').addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); ir(i + d, true); } });
}
return { tarjeta, fila, portada, activarPortada, flujo, activarFlujo, regiones, activarRegiones, tres };
};
