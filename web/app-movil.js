/* La versión app (app.html), para mostrar cómo quedaría en el celular. Usa los mismos paquetes, piezas y cuenta que la web; acá están solo sus pantallas.
   app.js la llama con sus herramientas (U) y sus módulos (K) y no sigue: ni encabezado, ni pie, ni pop-ups. */
window.APP_MOVIL = (U, K) => {
const { P, porId, esc, ic, ars, plural, imagen, fotoDe, fotosDe, lugar, ruta, desde, baseDe, proxima, salidasVigentes, precioSalida, saleDe, textoNoches, iconosIncluye, cuotasDe, fechaLarga, fechaCorta, mesDe, nombreMes, REGIONES, filtrar, WA, enRegion } = U, { VJ, RV, PR, CU } = K, icp = window.icp;
const $ = document.getElementById('app'), $b = document.getElementById('ap-barra');
const tit = p => esc(p.titulo.replace(/\s*-\s*$/, ''));
const REG_IC = { Europa: 'europa', Argentina: 'argentina', 'Sudamérica': 'sudamerica', Brasil: 'brasil', Caribe: 'caribe', 'Norteamérica': 'norteamerica', 'Exóticos': 'exoticos', Experiencias: 'experiencias' };
const SERV = [['paquetes', 'Paquetes', 'valija'], ['vuelos', 'Vuelos', 'vuelo'], ['hoteles', 'Hoteles', 'hotel'], ['traslados', 'Traslados', 'traslado']];
U.aviso = t => { document.querySelector('.toast')?.remove(); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.innerHTML = t; document.body.append(d); setTimeout(() => d.remove(), 3000); };

const FOTO_REG = r => { const [d, i] = { Europa: ['Santorini', 0], Argentina: ['El Calafate', 0], 'Sudamérica': ['Machu Picchu', 0], Brasil: ['Río de Janeiro', 0], Caribe: ['Aruba', 0], 'Norteamérica': ['Nueva York', 0], 'Exóticos': ['Bangkok', 0], Experiencias: [U.HAY_SHOWS ? 'Eventos Musicales' : 'Kathmandú', 0] }[r] || []; return (U.FOTOS[d] || [])[i]; };
const cab = (t, volver) => `<header class="ap-cab">${volver ? `<button type="button" data-atras aria-label="Volver">${ic('atras')}</button>` : ''}<h1>${t}</h1></header>`;
const precio = p => { const x = desde(p); return x.ars ? `<small>Por persona, desde</small><b>${ars(x.ars)}</b>` : '<b>Consultá el precio</b>'; };
const servicios = act => `<nav class="ap-serv" aria-label="Qué buscás">${SERV.map(([k, t, i]) => `<a href="#/buscar${k === 'paquetes' ? '' : '?que=' + k}" ${k === act ? 'aria-current="page"' : ''}>${icp(i)}<span>${t}</span></a>`).join('')}</nav>`;

function inicio() {
  const gru = P.filter(p => p.categorias.includes('Salidas Grupales') && proxima(p) && fotoDe(p)).sort((a, b) => (proxima(a).fecha || '9').localeCompare(proxima(b).fecha || '9')).slice(0, 8);
  const vistos = window.GUSTOS.vistos().map(id => porId[id]).filter(p => p && proxima(p)).slice(0, 6);
  const fila = (t, ps, u) => ps.length ? `<section class="ap-sec"><div class="ap-tit"><h2>${t}</h2>${u ? `<a href="${u}">Ver todos</a>` : ''}</div><div class="ap-riel">${ps.map(p => `<a class="ap-foto" href="#/paquete/${p.id}">${imagen(fotoDe(p), '260px')}<div><h3>${esc(lugar(p))}</h3><p>${proxima(p).fecha ? 'Sale el ' + fechaCorta(proxima(p).fecha) : esc(textoNoches(p))}</p>${desde(p).ars ? `<b>${ars(desde(p).ars)}</b>` : ''}</div></a>`).join('')}</div></section>` : '';
  $.innerHTML = `<header class="ap-top"><a href="#/" class="logo"><span class="sr">DeTurista</span></a><a href="${CU.E.sesion ? '#/cuenta' : '#/ingresar'}" class="ap-yo" aria-label="${CU.E.sesion ? 'Mi cuenta' : 'Iniciar sesión'}">${CU.E.sesion ? `<span class="cu-ini">${CU.inicial()}</span>` : ic('usuario')}</a></header>
    <div class="ap-hola"><h1>${CU.E.sesion ? `Hola, ${esc(CU.E.nombre)}` : '¿A dónde vamos?'}</h1><a class="ap-busca" href="#/buscar?foco=1">${ic('buscar')}<span>Destino, ciudad o región</span></a></div>${servicios('')}
    ${CU.E.sesion ? `<div class="cu ap-pad">${CU.proximo()}</div>` : ''}
    ${fila('Lo último que miraste', vistos, '')}${fila('Salidas grupales', gru, '#/buscar?cat=Salidas%20Grupales')}
    <section class="ap-sec"><div class="ap-tit"><h2>Destinos</h2></div><div class="ap-regs">${REGIONES.map(r => { const ps = filtrar({ region: r }), f = FOTO_REG(r) || ps.map(fotoDe).find(Boolean); return `<a href="#/buscar?region=${encodeURIComponent(r)}">${imagen(f, '200px')}<span>${esc(r)}</span></a>`; }).join('')}</div></section>
    <section class="ap-sec"><div class="ap-tit"><h2>Videos</h2></div><div class="ap-riel videos">${RV.videoCards(5)}</div></section>`;
}

function explorar(q) {
  const que = PR.TODO.includes(q.que) ? q.que : 'paquetes'; let ver = 12, txt = q.q || '', reg = q.region || '';
  const filas = () => que === 'paquetes' ? filtrar({ q: txt, region: reg, cat: q.cat }).filter(proxima) : PR.datos()[que].filter(x => (!reg || x.reg === reg) && (!txt || K.quitarTildes(x.ciudad + ' ' + (x.nombre || '')).includes(K.quitarTildes(txt.trim()))));
  const una = x => que === 'paquetes' ? `<a class="ap-res" href="#/paquete/${x.id}">${imagen(fotoDe(x), '140px')}<div><h3>${tit(x)}</h3><p>${esc([textoNoches(x), cuotasDe(x)].filter(Boolean).join(' · '))}</p><div class="ap-pre">${precio(x)}</div></div></a>` : (() => { const f = PR.ficha(x); return `<a class="ap-res" href="${WA(`Hola, quiero consultar por ${f.t}`)}" target="_blank" rel="noopener">${imagen(x.f, '140px')}<div><h3>${esc(f.t)}</h3><p>${esc(f.pin[1])}</p><p>${esc(f.trae)}</p><div class="ap-pre"><small class="ap-con">${ic('whatsapp')} Consultar</small></div></div></a>`; })();
  $.innerHTML = `${cab(q.cat ? esc(q.cat) : 'Explorar')}<div class="ap-fijo"><label class="ap-busca">${ic('buscar')}<input type="search" placeholder="Destino, ciudad o región" value="${esc(txt)}" aria-label="Buscar"></label></div>${q.cat ? '' : servicios(que)}<div class="ap-chips" role="group" aria-label="Región"><button type="button" data-reg="" aria-pressed="${!reg}">Todas</button>${(que === 'paquetes' ? REGIONES : PR.regiones(que)).map(r => `<button type="button" data-reg="${esc(r)}" aria-pressed="${r === reg}">${icp(REG_IC[r])}${esc(r)}</button>`).join('')}</div><p class="ap-cuantos" role="status"></p><div class="ap-lista"></div>`;
  const l = $.querySelector('.ap-lista'), pintar = () => { const r = filas(); $.querySelector('.ap-cuantos').textContent = r.length ? plural(r.length, 'resultado', 'resultados') : ''; l.innerHTML = r.length ? r.slice(0, ver).map(una).join('') + (r.length > ver ? '<button type="button" class="boton borde ancho" data-mas>Ver más</button>' : '') : `<div class="ap-nada"><p>No encontramos nada con «${esc(txt)}»${reg ? ` en ${esc(reg)}` : ''}.</p><a class="boton oscuro" target="_blank" rel="noopener" href="${WA(`Hola, busco un viaje a ${txt || reg}`)}">Preguntarle a un asesor</a></div>`; };
  $.querySelector('input').addEventListener('input', e => { txt = e.target.value; ver = 12; pintar(); });
  $.addEventListener('click', pantalla.oye = e => { const b = e.target.closest('[data-reg]'); if (b) { reg = b.dataset.reg; ver = 12; $.querySelectorAll('[data-reg]').forEach(x => x.setAttribute('aria-pressed', x === b)); pintar(); } else if (e.target.closest('[data-mas]')) { ver += 12; pintar(); } });
  const act = $.querySelector('[data-reg][aria-pressed=true]'); if (act) act.parentElement.scrollLeft = act.offsetLeft - 16; pintar();
  if (q.foco) { history.replaceState(history.state, '', '#/buscar'); $.querySelector('input').focus({ preventScroll: true }); }
}

/* reservar sin salir a la ficha de la web: salida, opción y cuántos viajan. Con eso elegido se pasa directo a «Tu viaje» */
function reservar(p) {
  const sal = salidasVigentes(p).filter(s => s.opciones.some(o => Object.keys(o.montos).length)); if (!sal.length) return; const d = document.createElement('dialog'); d.className = 'ap-hoja'; d.setAttribute('aria-label', 'Reservar');
  const valor = s => precioSalida(s)?.ars || Infinity; let s = sal.reduce((a, b) => valor(b) < valor(a) ? b : a), op = 0, n = 2;
  const pintar = foco => { const o = s.opciones[op] || s.opciones[0], cu = U.armarCuartos(o, n), t = U.totalItem({ pid: p.id, salida: s.id, opcion: op, cuartos: cu });
    d.innerHTML = `<header><h2>Tu reserva</h2><button type="button" class="ap-x" data-x aria-label="Cerrar">${ic('cerrar')}</button></header>
      <div class="cp"><label for="ar-s">Salida</label><select id="ar-s">${sal.map(x => `<option value="${x.id}" ${x === s ? 'selected' : ''}>${esc(U.conVuelta(x))} · ${ars(valor(x))}</option>`).join('')}</select></div>
      ${s.opciones.length > 1 ? `<div class="cp"><label for="ar-o">${s.opciones.some(U.esEntrada) ? 'Entrada' : /cabina/i.test(s.opciones[0]?.hoteles[0]?.nombre) ? 'Cabina' : 'Hotel'}</label><select id="ar-o">${s.opciones.map((x, i) => `<option value="${i}" ${i === op ? 'selected' : ''}>${esc(x.hoteles[0]?.nombre || 'Opción ' + (i + 1))}</option>`).join('')}</select></div>` : ''}
      <div class="ar-n"><span>Personas</span><button type="button" data-n="-1" aria-label="Una persona menos" ${n < 2 ? 'disabled' : ''}>${ic('menos')}</button><b role="status">${n}</b><button type="button" data-n="1" aria-label="Una persona más" ${n > 7 ? 'disabled' : ''}>${ic('mas')}</button></div>
      ${t.pers !== n ? `<p class="ar-av">Con las habitaciones de esta salida no se puede armar para ${n}. Lo más cercano es para ${t.pers}.</p>` : ''}
      <p class="ar-h">${esc(U.textoCuartos(cu))}</p><footer><div class="ap-pre"><small>Total ${plural(t.pers, 'persona', 'personas')}</small><b>${ars(t.total)}</b>${t.sena ? `<small>Se reserva con ${ars(t.sena)}</small>` : ''}</div><button type="button" class="boton primario" data-seguir>Seguir</button></footer>`;
    d.querySelector('#ar-s').onchange = e => { s = sal.find(x => x.id === +e.target.value); op = 0; pintar('#ar-s'); }; const so = d.querySelector('#ar-o'); if (so) so.onchange = e => { op = +e.target.value; pintar('#ar-o'); };
    d.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { n += +b.dataset.n; pintar(`[data-n="${b.dataset.n}"]`); }); d.querySelector('[data-x]').onclick = () => d.close();
    d.querySelector('[data-seguir]').onclick = () => { U.sumarAlCarrito({ pid: p.id, salida: s.id, opcion: op, cuartos: cu }); location.replace('./?app=1#/carrito'); };
    if (foco) (d.querySelector(foco + ':not(:disabled)') || d.querySelector('[data-seguir]')).focus(); };
  const chau = () => d.close(), ev = ['hashchange', 'popstate']; history.pushState({ ...history.state, hoja: 1 }, ''); // «atrás» cierra la hoja
  d.addEventListener('close', () => { ev.forEach(x => removeEventListener(x, chau)); d.remove(); if (history.state?.hoja) history.back(); }); ev.forEach(x => addEventListener(x, chau)); d.addEventListener('click', e => { if (e.target === d) d.close(); });
  pintar(); document.body.append(d); d.showModal();
}

function paquete(p) {
  if (!p) { $.innerHTML = `${cab('Viaje', 1)}<div class="ap-nada"><p>Este viaje ya no está publicado.</p><a class="boton oscuro" href="#/buscar">Ver otros</a></div>`; return; }
  const sal = salidasVigentes(p).filter(s => s.fecha || s.evento), meses = [...new Set(sal.map(s => mesDe(s.fecha || s.evento)))], fs = fotosDe(p).slice(0, 5), d = p.descripcion || {}, corte = (d.incluye || []).findIndex(x => /^D[IÍ]A\s*\d/i.test(x)), incluye = corte < 0 ? d.incluye : d.incluye.slice(0, corte), diario = corte < 0 ? [] : d.incluye.slice(corte); let mes = meses[0], todas = false;
  window.GUSTOS.anotar(p.region, 2, p.categorias.includes('Salidas Grupales') ? 1 : 0, p.id);
  const inc = [['vuelo', 'Vuelos', p.vuelo], ['hotel', 'Hotel', p.incluye_hotel], ['traslado', 'Traslados', p.incluye_traslado], ['excursion', 'Excursiones', p.incluye_excursiones], ['asistencia', 'Asistencia', p.incluye_asistencia]].filter(x => x[2]);
  $.innerHTML = `<div class="ap-gal"><div class="ap-gal-r" tabindex="0" aria-label="Fotos">${(fs.length ? fs.map(x => x.f) : [fotoDe(p)]).map((f, i) => imagen(f, '100vw', !i)).join('')}</div><button type="button" class="ap-vuelve" data-atras aria-label="Volver">${ic('atras')}</button>${CU.corazon(p)}</div>
    <div class="ap-pq"><h1>${tit(p)}</h1><p class="ap-donde">${esc(ruta(p))}${p.noches ? ` · ${esc(textoNoches(p))}` : ''}</p><ul class="ap-inc">${inc.map(([i, t]) => `<li>${icp(i)}${t}</li>`).join('')}</ul>
    ${sal.length ? `<h2>Salidas</h2><div class="ap-chips" role="group" aria-label="Mes">${meses.map(m => `<button type="button" data-mes="${m}" aria-pressed="${m === mes}">${nombreMes(m)}</button>`).join('')}</div><ul class="ap-sal"></ul>` : ''}
    ${VJ.conMapa(p) ? VJ.mapaHTML(p) : ''}
    ${VJ.diasHTML(p)}${diario.length ? `<details><summary>Día por día</summary>${diario.map(x => `<p class="${/^D[IÍ]A\s*\d/i.test(x) ? 'dia' : ''}">${esc(x)}</p>`).join('')}</details>` : ''}${incluye?.length ? `<details><summary>Qué incluye</summary><ul>${incluye.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>` : ''}${d.no_incluye?.length ? `<details><summary>Qué no incluye</summary><ul>${d.no_incluye.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>` : ''}${d.pagos?.length ? `<details><summary>Cómo se paga</summary><ul>${d.pagos.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>` : ''}</div>
    <div class="ap-compra"><div class="ap-pre">${sal.length ? precio(p) : '<small>Ahora no hay salidas publicadas</small><b>Consultá fechas</b>'}</div>${p.se_compra && sal.length ? `<button type="button" class="boton primario" data-reservar>Reservar</button>` : `<a class="boton primario" href="${WA(`Hola, quiero consultar por ${p.titulo}`)}" target="_blank" rel="noopener">Consultar</a>`}</div>`;
  document.body.classList.add('ap-con-compra');
  const ul = $.querySelector('.ap-sal'); const pintar = () => { const l = sal.filter(s => mesDe(s.fecha || s.evento) === mes); ul.innerHTML = l.slice(0, todas ? 99 : 4).map(s => `<li><div><b>${s.fecha ? fechaLarga(s.fecha) : esc(U.cuandoSale(s))}</b><span>${s.vuelta ? `Volvés el ${fechaLarga(s.vuelta)}` : ''}${p.vuelo ? `${s.vuelta ? ' · ' : ''}desde ${esc(saleDe(p, s))}` : ''}</span></div><strong>${precioSalida(s)?.ars ? ars(precioSalida(s).ars) : 'Consultar'}</strong></li>`).join('') + (l.length > 4 && !todas ? `<li class="mas"><button type="button" data-todas>Ver las ${l.length} fechas</button></li>` : ''); }; if (ul) pintar();
  $.addEventListener('click', pantalla.oye = e => { const b = e.target.closest('[data-mes]'); if (b) { mes = b.dataset.mes; todas = false; $.querySelectorAll('[data-mes]').forEach(x => x.setAttribute('aria-pressed', x === b)); pintar(); } else if (e.target.closest('[data-reservar]')) reservar(p); else if (e.target.closest('[data-todas]')) { todas = true; pintar(); } });
  VJ.activarMapa($, p); VJ.activarDias($);
}

function cuenta(sec) {
  if (!CU.E.sesion) return location.replace('#/ingresar');
  if (CU.SECCIONES[sec]) { $.innerHTML = `${cab(CU.SECCIONES[sec][1], !/^(viajes|beneficios)$/.test(sec))}<div class="cu ap-pad">${CU.cuerpo(sec)}</div>`; return; }
  $.innerHTML = `<div class="cu"><header class="ap-perfil"><span class="cu-ini grande" aria-hidden="true">${CU.inicial()}</span><h1>${esc(CU.E.nombre)}</h1><p>${esc(CU.E.mail)}</p></header><div class="ap-pad">${CU.menu()}<p class="cu-nota">Cuenta de ejemplo: los datos no son de nadie y se borran al cerrar la pestaña.</p></div></div>`;
}

const TABS = [['Inicio', '#/', 'todos', h => h === '#/'], ['Explorar', '#/buscar', 'mundo', h => /^#\/(buscar|paquete)/.test(h)], ['Viajes', '#/cuenta/viajes', 'valija', h => h === '#/cuenta/viajes'], ['Beneficios', '#/cuenta/beneficios', 'oferta', h => h === '#/cuenta/beneficios'], ['Perfil', '#/cuenta', 'gente', h => /^#\/(ingresar|cuenta($|\/(?!viajes|beneficios)))/.test(h)]];
const alturas = new Map(); let antes = '', pasos = 0;
function pantalla(quieta) {
  const h = location.hash || '#/', [camino, qs = ''] = h.slice(1).split('?'), q = Object.fromEntries(new URLSearchParams(qs)), pt = camino.split('/').filter(Boolean);
  if (q.region && !REGIONES.includes(q.region)) delete q.region;
  if (pantalla.oye) { $.removeEventListener('click', pantalla.oye); pantalla.oye = null; } document.body.classList.remove('ap-con-compra');
  if (pt[0] === 'buscar') explorar(q); else if (pt[0] === 'paquete') paquete(porId[+pt[1]]); else if (pt[0] === 'cuenta') cuenta(pt[1]); else if (pt[0] === 'ingresar') $.innerHTML = CU.ingreso(); else if (!pt.length) inicio(); else $.innerHTML = `<div class="ap-404">${icp('todos')}<h1 class="titulo-k">No está esta pantalla</h1><p>Puede que el enlace esté mal escrito.</p><a class="boton primario" href="#/buscar">Explorar viajes</a></div>`;
  $b.innerHTML = TABS.map(([t, u, i, es]) => `<a href="${u}" ${es(h) ? 'aria-current="page"' : ''}>${icp(i)}<span>${t}</span></a>`).join('');
  if (quieta === true) return; $.classList.remove('entra'); void $.offsetWidth; $.classList.add('entra'); scrollTo({ top: alturas.get(h) && pantalla.vuelve ? alturas.get(h) : 0, behavior: 'instant' }); pantalla.vuelve = false; antes = h;
}
addEventListener('scroll', () => alturas.set(location.hash || '#/', scrollY), { passive: true });
document.addEventListener('click', e => { if (!e.target.closest('[data-atras]')) return; pantalla.vuelve = true; if (pasos > 0) { pasos -= 2; history.back(); } else location.hash = /^#\/cuenta/.test(location.hash) ? '#/cuenta' : '#/buscar'; });
addEventListener('hashchange', () => { pasos++; pantalla(); });
CU.alRepintar(() => { const y = scrollY; pantalla(true); scrollTo({ top: y, behavior: 'instant' }); });
pantalla();
};
