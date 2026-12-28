/* Maqueta de la web nueva de DeTurista: una sola página con rutas por hash.
   Datos reales (window.DATOS, armado por scripts/construir.py). Sin fotos. */
(() => {
const P = window.DATOS.paquetes;
/* nombres como se escriben; los de la API vienen sin tilde o en minúscula */
const LINDO = { Paris: 'París', Amsterdam: 'Ámsterdam', Berlin: 'Berlín', Milan: 'Milán', Napoles: 'Nápoles', Dublin: 'Dublín', Munich: 'Múnich', Tanger: 'Tánger', Asis: 'Asís', Atitlan: 'Atitlán', Curacao: 'Curazao', Dubai: 'Dubái', 'Sao Paulo': 'San Pablo', 'Joao Pessoa': 'João Pessoa', 'San Martin de los Andes': 'San Martín de los Andes', Male: 'Malé', Zurich: 'Zúrich', 'Tromsö': 'Tromsø', 'Xi´an': 'Xi’an', MUMBAI: 'Mumbai', 'Hoi an': 'Hoi An', 'Chiang rai': 'Chiang Rai', 'Playa Del Carmen': 'Playa del Carmen', 'Cape Town': 'Ciudad del Cabo', Imbassai: 'Imbassaí', athlone: 'Athlone', belfast: 'Belfast', clonmacnoise: 'Clonmacnoise', galway: 'Galway', liverpool: 'Liverpool', oxford: 'Oxford', stratford: 'Stratford' };
P.forEach(p => { p.destinos = [...new Set(p.destinos.map(d => LINDO[d] || d))]; p.ciudades_salida = p.ciudades_salida.map(d => LINDO[d] || d); });
Object.entries(LINDO).forEach(([a, b]) => { if (window.FOTOS?.[a] && !window.FOTOS[b]) window.FOTOS[b] = window.FOTOS[a]; });
/* el catálogo todavía carga estos viajes en Sudamérica o Europa: acá se les da su región (en la API sería un campo del paquete) */
const EEUU = [2011, 2160, 2247, 2260, 2271, 2291, 2331, 2345], AVENTURA = [2333, 2381, 2387, 2388, 2407], CON_DESTINO = [2261, 2277, 2287, ...AVENTURA],
  BRASIL = [146, 770, 1506, 1514, 1585, 1631, 1662, 1962, 2196, 2210, 2231, 2253, 2277, 2278, 2290, 2296], EXOTICOS = [1959, 2072, 2122, 2127, 2170, 2200, 2224, 2234, 2237, 2256, 2258, 2259, 2261, 2274, 2287, 2321]; // CON_DESTINO: recitales y deporte afuera, que siguen también en su región
const esExperiencia = p => p.id === 2172 || AVENTURA.includes(p.id) || p.categorias.some(c => c === 'Eventos musicales' || c === 'Experiencias deportivas');
P.forEach(p => { if (EEUU.includes(p.id)) p.region = 'Norteamérica'; else if (BRASIL.includes(p.id)) p.region = 'Brasil'; else if (EXOTICOS.includes(p.id)) p.region = 'Exóticos'; else if (esExperiencia(p) && !CON_DESTINO.includes(p.id)) p.region = 'Experiencias'; });
const HAY_SHOWS = P.some(p => p.categorias.includes('Eventos musicales')); // sin recitales publicados, Experiencias habla de lo que sí hay
const enRegion = (p, r) => p.region === r || (r === 'Experiencias' && esExperiencia(p));
/* fotos de Unsplash para lo que el Catálogo Meta todavía no tiene */
const deUnsplash = l => l.map(([u, a]) => ({ u: 'https://images.unsplash.com/photo-' + u, a, p: 'unsplash' }));
if (window.FOTOS) { window.FOTOS['Eventos Musicales'] ||= deUnsplash([['1470229722913-7c0e2dbbafd3', 'Yvette de Wit'], ['1459749411175-04bf5292ceea', 'Nainoa Shizuru'], ['1524368535928-5b5e00ddc76b', 'Vishnu R Nair'], ['1540039155733-5bb30b53aa14', 'ActionVance'], ['1522158637959-30385a09e0da', 'Rachel Coyne'], ['1506157786151-b8491531f063', 'Hanny Naibaho'], ['1603190287605-e6ade32fa852', 'Tijs van Leur'], ['1533174072545-7a4b6ad7a6c3', 'Danny Howe'], ['1514525253161-7a46d19cd819', 'Aditya Chinchure']]);
  window.FOTOS.Vancouver ||= deUnsplash([['1660143158587-bddffa026e06', 'Anthony Maw'], ['1730661906876-18bfc6e95f2f', 'Luke Lawreszuk'], ['1553855804-5ccc88ae0a2b', 'Alejandro Luengo']]); }
/* más fotos de esos destinos, del catálogo de fotos de marketing */
const dePexels = l => l.map(([u, a]) => ({ u: `https://images.pexels.com/photos/${u}/pexels-photo-${u}.jpeg`, a, p: 'pexels' }));
const DEL_CATALOGO = {
  Arenal: deUnsplash([['1705351978871-2b3316c25e6d', 'Daniel Ingersoll'], ['1707074111761-3f1db359269e', 'Vlad D'], ['1651261932254-fd342bc4d999', 'Sergey Gavrilyuk'], ['1644334703431-f804f5d9fbde', 'Christian Holzinger']]),
  'Arraial do Cabo': deUnsplash([['1585772888978-3abc3afb9372', 'Lucas Lima'], ['1633130172061-e539b61df05f', 'Willian Justen de Vasconcellos'], ['1706870614086-dffe36511316', 'Jean Carlos'], ['1633354080474-a5b1c433f0bd', 'Willian Justen de Vasconcellos']]),
  'Isla Margarita': deUnsplash([['1697562601152-676344ba1c79', 'Jorge Campos'], ['1697563045669-4931de224f54', 'Jorge Campos']]),
  'Porto Seguro': deUnsplash([['1790777121752-f511ff5a05df', 'Valdir A Krieger Jr'], ['1689369546133-c1b9086d3362', 'Tiago Celestino'], ['1734104528877-34c94b734ed8', 'Allan Rodrigues']]),
  "Arraial d'Ajuda": dePexels([['6134356', 'Caíco Gontijo'], ['15816991', 'Fernando B M'], ['35742001', 'Jerson Martins']]),
  'São Miguel dos Milagres': dePexels([['7037620', 'Matheus Alves'], ['7037632', 'Matheus Alves'], ['17667517', 'Giovanni lucas ft']]),
};
/* las que ya publica deturista.com en esos paquetes, para los destinos que todavía no están en el catálogo de fotos */
if (window.FOTOS) Object.entries({ 'Porto Seguro': 'porto-seguro', 'Lago Nakuru': 'nakuru', Arenal: 'arenal', 'Isla Margarita': 'margarita', "Arraial d'Ajuda": 'arraial-dajuda', 'São Miguel dos Milagres': 'milagres', 'Arraial do Cabo': 'arraial-do-cabo' }).forEach(([l, n]) => { window.FOTOS[l] ||= [{ u: `img/destinos/${n}.webp`, a: 'DeTurista', p: 'propia' }, ...(DEL_CATALOGO[l] || [])]; });
const porId = Object.fromEntries(P.map(p => [p.id, p]));
const $app = document.getElementById('app');
const ic = window.ic;
const MOV = window.MOV || { pasar: f => f(), fundir: f => f() }; // animaciones.js; si no carga, todo anda igual sin movimiento

/* ---------- utilidades ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ars = n => n == null ? '' : '$ ' + Math.round(n).toLocaleString('es-AR');
const usd = n => n ? 'USD ' + Math.round(n).toLocaleString('es-AR') : '';
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const fechaLarga = f => { if (!f) return 'Fecha a confirmar'; const d = new Date(f + 'T12:00'); return d.toLocaleDateString('es-AR', { weekday: 'short', day: 'numeric', month: 'short' }).replace('.', ''); };
const fechaCorta = f => { if (!f) return '—'; const d = new Date(f + 'T12:00'); return d.toLocaleDateString('es-AR', { day: 'numeric', month: 'short' }).replace('.', ''); };
const mesDe = f => f ? f.slice(0, 7) : null;
const nombreMes = m => { const [a, mm] = m.split('-'); return `${MESES[+mm - 1]} ${a}`; };
const hora = s => s ? s.slice(11, 16) : '';
const quitarTildes = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
const HAB = { DOUBLE: ['Doble', 2], SINGLE: ['Single', 1], TRIPLE: ['Triple', 3], QUADRUPLE: ['Cuádruple', 4], DOUBLE_SHARED: ['Doble a compartir', 1], FAMILIY_1: ['Family Plan 2+1', 3], FAMILIY_2: ['Family Plan 2+2', 4] };
const ORDEN_HAB = ['DOUBLE', 'SINGLE', 'TRIPLE', 'QUADRUPLE', 'DOUBLE_SHARED', 'FAMILIY_1', 'FAMILIY_2'];
const REGIONES = ['Europa', 'Argentina', 'Sudamérica', 'Brasil', 'Caribe', 'Norteamérica', 'Exóticos', 'Experiencias'];
const NOMBRE_REGION = {}; // por si alguna se muestra con otro nombre
const WA = texto => 'https://wa.me/?text=' + encodeURIComponent(texto); // número a completar
const hoy = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Argentina/Buenos_Aires' }); // las salidas que ya pasaron no se ofrecen
const esGrupal = p => p.categorias.includes('Salidas Grupales'); // el tipo «Salida grupal» de la API también viene en paquetes que no lo son
const tipoDe = p => esGrupal(p) ? 'Salida grupal' : p.tipo === 'Salida grupal' ? 'Paquete' : p.tipo;
const DOCE = 'Argentina en 12 cuotas sin interés'; const cuotasDe = p => p.categorias.includes(DOCE) ? 'Hasta 12 cuotas sin interés' : desde(p).cuotas > 1 ? `Hasta ${desde(p).cuotas} cuotas en dólares` : '';

/* los datos no cambian mientras la página está abierta: cada cuenta por paquete se hace una sola vez */
const unaVez = f => { const m = new Map(); return p => { if (!m.has(p)) m.set(p, f(p)); return m.get(p); }; };
const salidasVigentes = unaVez(p => p.salidas.filter(s => (s.fecha || s.evento || '9') > hoy));
const cuandoSale = s => s?.fecha ? fechaLarga(s.fecha) : s?.cuando || 'Fecha a confirmar'; // los eventos tienen la fecha del show, no la del viaje
const esCabina = s => /cabina/i.test(s?.opciones[0]?.hoteles[0]?.nombre);
const conVuelta = s => s.vuelta && s.fecha ? `${fechaLarga(s.fecha)} → ${fechaCorta(s.vuelta)}` : cuandoSale(s);
const esEntrada = o => /^GP |sector|tribuna|campo|categor[ií]a \d|platea|\bpass\b|entrada|lollapalooza/i.test(o?.hoteles?.[0]?.nombre || ''); // en los eventos, las opciones son entradas
function precioSalida(s, hab = 'DOUBLE') {
  let mejor = null;
  for (const o of s.opciones) { const m = o.montos[hab] || o.montos.DOUBLE || Object.values(o.montos)[0]; if (m && m.ars && (!mejor || m.ars < mejor.ars)) mejor = m; }
  return mejor;
}
/* no toda tarifa es en base doble: hay salidas que solo tienen single, y vuelos sin hotel */
const HAB_DE = new WeakMap(); P.forEach(p => p.salidas.forEach(s => s.opciones.forEach(o => Object.entries(o.montos).forEach(([k, m]) => HAB_DE.set(m, k)))));
const enBase = (p, hab = 'DOUBLE') => hab === 'SINGLE' ? (p.incluye_hotel ? 'Por persona en habitación single' : 'Por persona') : `Por persona en base ${HAB[hab][0].toLowerCase()}`;
const baseDe = p => enBase(p, desde(p).hab);
const soloSingle = (p, m) => p.incluye_hotel && HAB_DE.get(m) === 'SINGLE'; // para marcar la fecha
const notaBase = p => { const hs = salidasVigentes(p).map(s => precioSalida(s)).filter(Boolean).map(m => HAB_DE.get(m)); return hs.every(h => h === 'SINGLE') ? enBase(p, 'SINGLE') + '.' : `Precio por persona, compartiendo habitación doble${hs.includes('SINGLE') ? ', salvo donde dice «single»' : ''}.`; };
const desde = unaVez(p => {
  const v = salidasVigentes(p).map(s => precioSalida(s)).filter(Boolean);
  if (!v.length) return { ars: p.desde_ars, usd: p.desde_usd, cuotas: p.cuotas };
  const m = v.reduce((a, b) => (b.ars < a.ars ? b : a));
  return { ars: m.ars, usd: m.usd, cuotas: m.cuotas, cuota: m.cuota, hab: HAB_DE.get(m) };
});
function proxima(p) { return salidasVigentes(p)[0]; }
/* de qué ciudad sale cada fecha: manda el primer vuelo cargado; la lista del paquete a veces nombra ciudades sin ninguna salida */
const saleDe = (p, s) => { const v = [...(s.vuelos || [])].sort((a, b) => (a.sale || '').localeCompare(b.sale || ''))[0]; return v?.de ? LINDO[v.de] || (v.de === 'Cordoba' ? 'Córdoba' : v.de) : p.ciudades_salida[0]; };
const CIUDADES_SALIDA = [...new Set(P.flatMap(p => p.vuelo ? salidasVigentes(p).filter(s => s.vuelos.length).map(s => saleDe(p, s)) : []))].sort((a, b) => (b === 'Buenos Aires') - (a === 'Buenos Aires') || a.localeCompare(b));
const saleTexto = unaVez(p => { if (/crucero/i.test(p.titulo) && !p.vuelo) return 'Zarpa de Buenos Aires'; if (!p.vuelo) return 'Sin vuelo incluido'; const c = [...new Set(salidasVigentes(p).map(s => saleDe(p, s)))]; return `Sale desde ${(c.length ? c : p.ciudades_salida).join(', ')}`; });
const salidasDesde = (p, ciudad) => salidasVigentes(p).filter(s => saleDe(p, s) === ciudad);
function avisos(p) {
  const s = salidasVigentes(p); const a = [];
  if (esGrupal(p)) a.push(['Salida grupal', 'morado']);
  if (p.family) a.push(['Family Plan', 'verde']);
  if (p.se_compra && s.length) a.push(['Reservá online', 'rosa']);
  return a;
}
function claseRegion(p) { return 'reg-' + p.region; }
function iconosIncluye(p) {
  const i = [];
  if (p.vuelo) i.push(['vuelo', 'Vuelos']); if (p.incluye_hotel) i.push(['hotel', 'Hotel']);
  if (p.incluye_traslado) i.push(['traslado', 'Traslados']); if (p.incluye_excursiones) i.push(['excursion', 'Excursiones']);
  if (p.incluye_asistencia) i.push(['asistencia', 'Asistencia']);
  return i;
}
const lugar = p => p.destinos.find(d => !p.ciudades_salida.includes(d) && !/eventos/i.test(d)) || p.destinos[0] || p.titulo;
const ruta = p => { const l = p.destinos.filter(d => !/^(eventos|experiencias|cruceros)/i.test(d)), ds = l.length ? l : p.destinos; return ds.slice(0, 4).join(' · ') + (ds.length > 4 ? ` +${ds.length - 4}` : ''); };
/* fotos del Catálogo Meta (web/fotos.js, lo arma scripts/fotos.py) */
const FOTOS = window.FOTOS || {};
const urlFoto = (f, w) => f.p === 'unsplash' ? `${f.u}?w=${w}&q=70&auto=format&fit=max` : f.p === 'pexels' ? `${f.u}?auto=compress&cs=tinysrgb&w=${w}` : f.u;
const imagen = (f, tam = '(max-width:900px) 100vw, 33vw', pronto = false) => f ? `<img class="im" src="${urlFoto(f, 640)}" srcset="${f.p === 'propia' ? '' : [400, 640, 960, 1600].map(w => `${urlFoto(f, w)} ${w}w`).join(', ')}" sizes="${tam}" alt="" ${pronto ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" onerror="this.closest('.foto')?.classList.remove('con-foto');this.remove()">` : '';
/* el lugar que representa al paquete: el primero, y si no tiene foto, otro del recorrido */
const PRINCIPAL = { 2200: 'Parque Nacional Kruger', 2202: 'Levi', 2211: 'Dubrovnik', 2240: 'Monza', 2256: 'Queenstown', 2259: 'Agra' }; // la foto que vende el viaje, cuando no es la de la primera ciudad
const lugarBase = p => p.region === 'Experiencias' && p.categorias.includes('Eventos musicales') && FOTOS['Eventos Musicales'] ? 'Eventos Musicales' : PRINCIPAL[p.id] ? PRINCIPAL[p.id] : FOTOS[lugar(p)] ? lugar(p) : p.destinos.find(d => FOTOS[d] && !p.ciudades_salida.includes(d)) || lugar(p);
/* en una misma región, un lugar es tapa de dos paquetes como mucho (si no, media Europa es la torre Eiffel). Si está en el título se queda; si no, pasa a otra ciudad del recorrido */
const TAPA = {}; { const van = {}, k = (p, d) => p.region + '|' + d; P.forEach(p => { let l = lugarBase(p); if (FOTOS[l] && l !== 'Eventos Musicales' && !PRINCIPAL[p.id] && (van[k(p, l)] || 0) >= 2 && !quitarTildes(p.titulo).includes(quitarTildes(l))) l = p.destinos.filter(d => FOTOS[d] && !p.ciudades_salida.includes(d)).sort((a, b) => (van[k(p, a)] || 0) - (van[k(p, b)] || 0))[0] || l; van[k(p, l)] = (van[k(p, l)] || 0) + 1; TAPA[p.id] = l; }); }
const lugarFoto = p => TAPA[p.id] || lugarBase(p);
/* dos paquetes al mismo lugar no repiten foto mientras haya otra */
const TURNO = {}; { const van = {}; P.forEach(p => { const l = lugarFoto(p); TURNO[p.id] = van[l] = (van[l] ?? -1) + 1; }); }
const fotoDe = p => { const l = FOTOS[lugarFoto(p)]; return l && l[TURNO[p.id] % l.length]; };
function foto(p, extra = '', marcas = true, pie = '', titulo = '', tam) {
  const nombre = titulo || lugarFoto(p); const f = titulo ? (FOTOS[titulo] || [])[0] : fotoDe(p);
  return `<div class="foto ${claseRegion(p)} ${f ? 'con-foto' : ''} ${extra}" style="--tono:${tono(nombre)}deg">${imagen(f, tam)}
    ${marcas ? `<div class="marcas">${avisos(p).slice(0, 2).map(([t, c]) => `<span class="sello ${c}">${t}</span>`).join('')}</div>` : ''}
    <span class="nombre" aria-hidden="true">${esc(nombre)}${pie}</span></div>`;
}
function fotosDe(p) {
  const ls = [lugarFoto(p), ...p.destinos.filter(d => d !== lugarFoto(p) && FOTOS[d] && !p.ciudades_salida.includes(d))]; const fs = [];
  for (let v = 0; v < 5 && fs.length < 5; v++) for (const l of ls) { const f = (FOTOS[l] || [])[(v + (l === ls[0] ? TURNO[p.id] : 0)) % (FOTOS[l] || [1]).length]; if (f && fs.length < 5 && !fs.some(x => x.f.u === f.u)) fs.push({ l, f }); }
  return fs;
}
/* las fotos del viaje a pantalla completa: flechas, teclado, deslizar y Escape */
function verFotos(p, i, boton) {
  const fs = fotosDe(p), d = document.createElement('dialog'); d.className = 'visor'; d.setAttribute('aria-label', 'Fotos de ' + p.titulo);
  d.innerHTML = `<div class="vi-fotos">${fs.map(({ f }) => imagen(f, '100vw')).join('')}</div><p class="vi-pie" role="status"></p>${fs.length > 1 ? `<button type="button" class="redondo vi-ant" data-paso="-1" aria-label="Foto anterior">${ic('atras')}</button><button type="button" class="redondo vi-sig" data-paso="1" aria-label="Foto siguiente">${ic('flecha')}</button>` : ''}<button type="button" class="redondo vi-cerrar" aria-label="Cerrar las fotos">${ic('cerrar')}</button>`;
  const ims = [...d.querySelectorAll('.im')], ir = n => { i = (n + fs.length) % fs.length; ims.forEach((m, k) => { m.classList.toggle('ve', k === i); if (Math.abs(k - i) < 2) m.loading = 'eager'; }); d.querySelector('.vi-pie').innerHTML = `<b>${esc(fs[i].l)}</b><span>${i + 1} de ${fs.length}</span>`; };
  const chau = () => d.close(); let x0 = null;
  d.addEventListener('click', e => { const b = e.target.closest('[data-paso]'); if (b) ir(i + +b.dataset.paso); else if (e.target.closest('.vi-cerrar') || e.target.matches('.visor, .vi-fotos')) chau(); });
  d.addEventListener('keydown', e => { if (e.key === 'ArrowRight') ir(i + 1); if (e.key === 'ArrowLeft') ir(i - 1); });
  d.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true }); d.addEventListener('touchend', e => { const x = e.changedTouches[0].clientX - x0; if (Math.abs(x) > 45) ir(i + (x < 0 ? 1 : -1)); });
  history.pushState({ ...history.state, visor: 1 }, ''); // «atrás» cierra las fotos, no la ficha
  d.addEventListener('close', () => { ['hashchange', 'popstate'].forEach(x => removeEventListener(x, chau)); d.remove(); document.body.style.overflow = ''; boton.focus({ preventScroll: true }); if (history.state?.visor) history.back(); }); ['hashchange', 'popstate'].forEach(x => addEventListener(x, chau));
  document.body.append(d); document.body.style.overflow = 'hidden'; ir(i); d.showModal(); d.querySelector('.vi-cerrar').focus();
}
function galeria(p) {
  const fs = fotosDe(p);
  if (!fs.length) return `<div class="galeria n1">${foto(p, '', false)}</div>`;
  const n = fs.length >= 5 ? 5 : fs.length >= 3 ? 3 : 1;
  return `<div class="gal-marco"><div class="galeria n${n}">${fs.slice(0, n).map(({ l, f }, i) => `<button type="button" class="foto con-foto ${claseRegion(p)}" data-foto="${i}" aria-label="Ver la foto ${i + 1} de ${fs.length}: ${esc(l)}">${imagen(f, i ? '(max-width:900px) 91vw, 25vw' : '(max-width:900px) 100vw, 50vw', !i)}<span class="nombre" aria-hidden="true">${esc(l)}</span></button>`).join('')}</div>${fs.length > 1 ? `<button type="button" class="gal-todas" data-foto="0">Ver las ${fs.length} fotos</button>` : ''}</div><p class="credito">Fotos: ${[...new Set(fs.slice(0, n).map(x => x.f.a).filter(Boolean))].map(esc).join(', ')}</p>`;
}
const textoNoches = p => {
  if (!p.noches) return '';
  const ns = String(p.noches).split(/[,\s]+/).map(Number).filter(Boolean);
  if (ns.length > 1) { const a = Math.min(...ns), b = Math.max(...ns); return a === b ? plural(a, 'noche', 'noches') : `${a} a ${b} noches`; }
  return plural(ns[0] || p.noches, 'noche', 'noches');
};
const nRango = p => { const ns = String(p.noches || '').split(/[,\s]+/).map(Number).filter(Boolean); return ns.length ? [Math.min(...ns), Math.max(...ns)] : [0, 0]; };
const tono = t => { let h = 0; for (const c of String(t)) h = (h * 31 + c.charCodeAt(0)) % 997; return (h % 5) * 12 - 24; };

/* cuando el vuelo llega otro día. Hay llegadas mal cargadas (un mes o un año corrido): esas no dicen nada */
const otroDia = v => { const n = v.sale && v.llega ? Math.round((Date.parse(v.llega.slice(0, 10)) - Date.parse(v.sale.slice(0, 10))) / 864e5) : 0; return n === 1 ? '<div class="mas-dia">Al día siguiente</div>' : n === 2 ? '<div class="mas-dia">Dos días después</div>' : ''; };

/* ---------- carrito (en el navegador) ---------- */
const MEMORIA = {}; // si el navegador bloquea el guardado, la reserva igual se puede terminar sin recargar
const cajon = k => k === 'dt_datos' ? sessionStorage : localStorage; // los datos personales (documento, nacimiento) se van al cerrar la pestaña
const guardar = (k, v) => { MEMORIA[k] = v; try { cajon(k).setItem(k, JSON.stringify(v)); } catch {} };
const leer = (k, d) => { try { const t = cajon(k).getItem(k); if (t != null) return JSON.parse(t) ?? d; } catch {} return MEMORIA[k] ?? d; };
const leerFicha = k => { const v = leer(k, null); return v && typeof v === 'object' && !Array.isArray(v) ? v : null; };
try { localStorage.removeItem('dt_datos'); } catch {} // quedaba guardado de versiones anteriores
/* cuartos = las habitaciones elegidas, una por una: ['DOUBLE', 'DOUBLE', 'SINGLE']. Hasta 4, sin pasar el máximo de pasajeros de la tarifa */
const MAX_CUARTOS = 4;
const persDe = c => c.reduce((a, h) => a + HAB[h][1], 0);
const entran = (o, c) => c.length > 0 && c.length <= MAX_CUARTOS && c.every(h => o.montos[h]) && (c.length === 1 || persDe(c) <= Math.min(...c.map(h => o.montos[h].max || 99)));
const cuentaCuartos = c => ORDEN_HAB.map(h => [h, c.filter(x => x === h).length]).filter(x => x[1]);
const textoCuartos = c => cuentaCuartos(c).map(([h, n]) => `${n} ${n > 1 && !h.startsWith('FAM') ? HAB[h][0].toLowerCase().replace(/^\S+/, x => x + 's') : h.startsWith('FAM') ? HAB[h][0] : HAB[h][0].toLowerCase()}`).join(', ').replace(/, ([^,]*)$/, ' y $1');
const sumaCuartos = (o, c) => c.reduce((a, h) => a + o.montos[h].ars * HAB[h][1], 0);
/* la combinación para n personas: justa si se puede, con la mayor cantidad de dobles y, si empatan, la más barata.
   Family Plan y «doble a compartir» no se proponen solas: dependen de las edades y de con quién se viaja */
function armarCuartos(o, n) {
  const tipos = ['DOUBLE', 'SINGLE', 'TRIPLE', 'QUADRUPLE'].filter(h => o.montos[h]); const todas = [];
  const sumar = (c, desde) => { if (c.length && entran(o, c)) todas.push(c); if (c.length < MAX_CUARTOS) for (let i = desde; i < tipos.length; i++) sumar([...c, tipos[i]], i); }; sumar([], 0);
  const nota = c => { const f = persDe(c) - n; return [f < 0 ? 1 : 0, Math.abs(f), c.filter(h => h !== 'DOUBLE').length, sumaCuartos(o, c)]; };
  return todas.map(c => [nota(c), c]).sort(([a], [b]) => { const i = a.findIndex((x, k) => x !== b[k]); return i < 0 ? 0 : a[i] - b[i]; })[0]?.[1] || [ORDEN_HAB.find(h => o.montos[h])];
}
/* los carritos guardados antes traían una sola clase de habitación: { hab, habs } */
const cuartosDe = it => Array.isArray(it.cuartos) ? it.cuartos : Number.isInteger(it.habs) && it.habs > 0 && it.habs <= MAX_CUARTOS ? Array(it.habs).fill(it.hab) : [];
/* lo guardado puede venir roto, de otra versión o de una salida que ya pasó: solo queda lo que hoy se puede reservar */
const itemVale = it => { if (!it || !Number.isInteger(it.pid)) return false; const c = cuartosDe(it); if (!c.length || !c.every(h => typeof h === 'string' && Object.hasOwn(HAB, h))) return false; const t = totalItem(it); return !!t && t.p.se_compra && salidasVigentes(t.p).includes(t.s) && entran(t.o, c); };
let sacados = []; // lo que estaba guardado y ya no se puede reservar: se avisa una vez
const leerCarrito = () => { const c = leer('dt_carrito', []); if (!Array.isArray(c)) return []; const van = c.filter(itemVale); sacados = c.filter(x => x && porId[x.pid] && !van.includes(x)).map(x => ({ p: porId[x.pid], s: porId[x.pid].salidas.find(s => s.id === x.salida) })); return van; };
const avisoSacados = () => { if (!sacados.length) return ''; const t = `<div class="sacados" role="status">${ic('info')}<div>${sacados.map(({ p, s }) => `<p>Sacamos <b>${esc(p.titulo)}</b> de tu viaje: ${s?.fecha ? s.fecha <= hoy ? `la salida del ${fechaCorta(s.fecha)} ya pasó` : `la salida del ${fechaCorta(s.fecha)} ya no se puede reservar online así como la habías elegido` : 'esa salida ya no está publicada'}. <a class="enlace" href="#/paquete/${p.id}">${proxima(p) ? 'Ver otras fechas' : 'Ver el paquete'}</a></p>`).join('')}</div></div>`; sacados = []; guardar('dt_carrito', carrito); return t; };
let carrito = leerCarrito();
function totalItem(it) {
  const p = porId[it.pid]; const s = p && p.salidas.find(x => x.id === it.salida); if (!s) return null;
  const o = s.opciones[it.opcion] || s.opciones[0]; const c = cuartosDe(it); if (!o || !c.length || !c.every(h => o.montos[h])) return null;
  const suma = f => c.reduce((a, h) => a + f(o.montos[h]) * HAB[h][1], 0); const conSena = c.some(h => o.montos[h].sena);
  return { p, s, o, c, pers: persDe(c), total: suma(m => m.ars), sena: conSena ? suma(m => m.sena || m.ars) : 0 }; // la habitación que no acepta seña se paga entera
}
/* la seña de todo: el viaje que no acepta seña se paga entero para reservarlo */
const senaDe = items => items.some(x => x.t.sena) ? items.reduce((a, x) => a + (x.t.sena || x.t.total), 0) : 0;
function setCarrito(c) { carrito = c; guardar('dt_carrito', c); pintarEncabezado(); }

/* ---------- encabezado y pie ---------- */
const PESTANAS = [
  ['Todos los paquetes', '#/buscar', 'todos'], ['Salidas grupales', '#/buscar?cat=Salidas%20Grupales', 'grupo'], ['Travel Sale', '#/buscar?cat=Travel%20Sale', 'oferta'],
  ...[['Europa', 'europa'], ['Argentina', 'argentina'], ['Sudamérica', 'sudamerica'], ['Brasil', 'brasil'], ['Caribe', 'caribe'], ['Norteamérica', 'norteamerica'], ['Exóticos', 'exoticos'], ['Experiencias', 'experiencias']].map(([r, i]) => [r, '#/buscar?region=' + encodeURIComponent(r), i]),
];
const EXTRAS = [['Giftcards', '#/giftcards', 'regalo'], ['Mapa de destinos', '#/mundo', 'mundo']];
const GRUPOS = [['Viajes', PESTANAS.slice(0, 3)], ['Destinos', PESTANAS.slice(3)], ['Revista', [['Detupaper', '#/revista', 'diario']]]]; // cómo viajar / a dónde
function pintarEncabezado() {
  const h = (location.hash || '#/').replace(/\+/g, '%20');
  const n = carrito.length; document.querySelector('.enc-velo')?.setAttribute('hidden', '');
  const actual = (u, c) => h === u || (u.includes('?') && h.startsWith(u + '&')) ? `${c ? ' class="activa"' : ''} aria-current="page"` : '';
  document.getElementById('encabezado').innerHTML = `
  <div class="envase">
    <div class="enc-1">
      <a href="#/" class="logo" aria-label="DeTurista, inicio"><span class="sr">DeTurista</span></a>
      <nav class="enc-nav" aria-label="Principal"><button type="button" data-destinos aria-expanded="false" aria-controls="enc-panel" class="${/^#\/(buscar\?region=|mundo)/.test(h) ? 'activa' : ''}">Destinos ${ic('flecha')}</button>${[...PESTANAS.slice(1, 3), EXTRAS[0]].map(([t, u]) => `<a href="${u}"${actual(u, 1)}>${t}</a>`).join('')}</nav>
      <div class="enc-acc">
        <a href="tel:08102202222" class="solo-esc enc-tel" aria-label="Llamar al 0810 220 2222">${icp('tel')} 0810 220 2222</a>
        <a href="tel:08102202222" class="solo-cel" aria-label="Llamar al 0810 220 2222">${icp('tel')}</a>
        <button type="button" class="enc-cuenta" data-cuenta aria-expanded="false" aria-controls="enc-menu" aria-label="${CU.E.sesion ? `Tu cuenta, ${esc(CU.E.nombre)}` : 'Tu cuenta: iniciar sesión'}${n ? `. ${plural(n, 'viaje elegido', 'viajes elegidos')}` : ''}">${CU.E.sesion ? `<span class="cu-ini" aria-hidden="true">${CU.inicial()}</span><span class="solo-esc enc-nom">${esc(CU.E.nombre)}</span>` : `${ic('usuario')}<span class="solo-esc">Iniciar sesión</span>`}${n ? `<span class="burbuja" aria-hidden="true">${n}</span>` : ''}</button>
        <button class="solo-cel" data-accion="menu" aria-label="Abrir menú">${ic('menu')}</button>
      </div>
    </div>
  </div>
  <div class="enc-panel" id="enc-panel" hidden><div class="envase">
    <nav class="ep-reg" aria-label="Destinos">${PESTANAS.slice(3).map(([t, u, i]) => `<a href="${u}"${actual(u)}>${icp(i)}${t}</a>`).join('')}</nav>
    <nav class="ep-mas" aria-label="Más formas de elegir"><a href="#/buscar"${actual('#/buscar')}>${icp('todos')}Todos los paquetes</a><a href="#/mundo"${actual('#/mundo')}>${icp('mundo')}Mapa de destinos</a></nav>
  </div></div>
  <nav class="enc-menu" id="enc-menu" aria-label="Tu cuenta" hidden>
    <a href="#/carrito" class="em-viaje">${icp('valija')}<span><b>Tu viaje</b><small>${n ? plural(n, 'viaje elegido', 'viajes elegidos') : 'Todavía no elegiste ninguno'}</small></span></a>
    ${CU.E.sesion ? `${Object.entries(CU.SECCIONES).map(([k, [i, t]]) => `<a href="#/cuenta/${k}"${actual("#/cuenta/" + k)}>${icp(i)}${t}</a>`).join('')}<button type="button" data-cu-salir>${ic('atras')}Cerrar sesión</button>` : `<a href="#/ingresar">${ic('usuario')}Iniciar sesión</a>`}
  </nav>`;
}
{ /* el usuario abre su menú: ahí vive «Tu viaje», con el número a la vista en el ícono */
  const enc = document.getElementById('encabezado'), b = () => enc.querySelector('[data-cuenta]'), abierto = () => b()?.getAttribute('aria-expanded') === 'true';
  const poner = si => { if (!b() || si === abierto()) return; const m = enc.querySelector('.enc-menu'); b().setAttribute('aria-expanded', si); m.hidden = !si; if (si) { const q = b().getBoundingClientRect(), z = enc.getBoundingClientRect(); m.style.right = Math.max(12, z.right - q.right) + 'px'; m.style.top = q.bottom - z.top + 8 + 'px'; } };
  document.addEventListener('click', e => { if (e.target.closest('[data-cuenta]')) poner(!abierto()); else if (abierto() && (!e.target.closest('.enc-menu') || e.target.closest('a'))) poner(false); });
  enc.addEventListener('pointerover', e => { if (e.target.closest('[data-destinos]')) poner(false); }); enc.addEventListener('focusout', e => { if (abierto() && e.relatedTarget && !e.relatedTarget.closest('.enc-menu, [data-cuenta]')) poner(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && abierto()) { poner(false); b().focus(); } }); addEventListener('scroll', () => { if (abierto() && innerWidth > 900) poner(false); }, { passive: true });
}
{ /* «Destinos» abre un panel con las regiones y desenfoca lo de atrás: con un clic, el teclado o dejando el mouse */
  const enc = document.getElementById('encabezado'); enc.insertAdjacentHTML('beforebegin', '<div class="enc-velo" hidden></div>'); const velo = document.querySelector('.enc-velo'); let reloj = 0, porMouse = 0;
  const b = () => enc.querySelector('[data-destinos]'), abierto = () => b()?.getAttribute('aria-expanded') === 'true';
  const poner = si => { clearTimeout(reloj); if (!b() || si === abierto()) return; b().setAttribute('aria-expanded', si); enc.querySelector('.enc-panel').hidden = velo.hidden = !si; if (si) porMouse = 0; };
  const luego = (si, t) => { clearTimeout(reloj); reloj = setTimeout(() => { poner(si); if (si) porMouse = performance.now(); }, t); };
  enc.addEventListener('click', e => { if (e.target.closest('[data-destinos]')) { if (abierto() && performance.now() - porMouse < 700) return; poner(!abierto()); } else if (e.target.closest('a')) poner(false); });
  enc.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; if (e.target.closest('[data-destinos], .enc-panel')) { if (abierto()) clearTimeout(reloj); else luego(true, 160); } else luego(false, 220); });
  enc.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') luego(false, 260); }); velo.addEventListener('click', () => poner(false)); addEventListener('scroll', () => { if (abierto()) poner(false); }, { passive: true });
  enc.addEventListener('focusout', e => { if (abierto() && e.relatedTarget && !enc.contains(e.relatedTarget)) poner(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && abierto()) { poner(false); b().focus(); } });
}
document.querySelector('[data-saltar]')?.addEventListener('click', e => { e.preventDefault(); const m = document.getElementById('app'); m.focus({ preventScroll: true }); m.scrollIntoView(); }); // las rutas van con #: el salto no puede cambiar la dirección
{ // el alto real del encabezado: las anclas de la ficha se pegan justo debajo
  const enc = document.getElementById('encabezado'); new ResizeObserver(() => enc.offsetHeight && document.documentElement.style.setProperty('--enc', enc.offsetHeight + 'px')).observe(enc);
}
function pintarPie() {
  const li = (h, t, x = '') => `<li><a href="${h}"${x}>${t}</a></li>`, fuera = ' target="_blank" rel="noopener"';
  const red = (h, n, d) => `<a href="${h}"${fuera} aria-label="${n}"><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg></a>`;
  document.getElementById('pie').innerHTML = `
  <div class="pie-borde" id="pie-borde"></div>
  <div class="envase pie-tres">
    <nav class="pie-izq" aria-label="Pie de página"><ul>${li('#/quienes-somos', 'Quiénes somos')}${li('#/revista', 'Detupaper, la revista')}${li('#/giftcards', 'Giftcards')}${li('#/mundo', 'Mapa de destinos')}${li('#/ayuda/preguntas-frecuentes', 'Preguntas frecuentes')}${li('#/contacto', 'Contacto')}</ul>
      <div class="pie-redes">${red('https://www.instagram.com/deturista.argentina', 'Instagram', '<rect x="4" y="4" width="16" height="16" rx="4.500"/><circle cx="12" cy="12" r="3.700"/><path d="M16.600 7.400h.01"/>')}${red('https://www.facebook.com/deturista.com.ar', 'Facebook', '<path d="M14 21v-7.500h2.700l.5-3.300H14V8.300c0-1.100.5-1.800 1.900-1.800h1.500V3.600C17 3.500 16.200 3.400 15.300 3.400c-2.600 0-4.300 1.500-4.300 4.300v2.500H8.300v3.300H11V21"/>')}${red('https://ar.linkedin.com/company/deturista.com', 'LinkedIn', '<path d="M6 10v8M6 6.300h.01M10.500 18v-8M10.500 13.500c0-2.200 1.500-3.700 3.700-3.700S18 11.300 18 13.500V18"/>')}</div></nav>
    <section class="pie-news" aria-labelledby="pie-t"><h2 class="titulo-k" id="pie-t">Enterate de las salidas nuevas</h2><p>Y también de las campañas y las notas de Detupaper.</p>
      <form id="f-boletin"><label class="oculto-v" for="b-mail">Tu mail</label><input id="b-mail" type="email" autocomplete="email" required placeholder="Tu mail"><button class="boton primario">Suscribirme</button></form></section>
    <div class="pie-der"><a class="pie-tel" href="tel:08102202222">0810 220 2222</a><p>Lunes a viernes de 9 a 20<br>Sábados de 9 a 18</p><a href="mailto:info@deturista.com">info@deturista.com</a>
      <h3><a href="#/sucursales">Sucursales ${ic('flecha', 'ch')}</a></h3><ul>${SU.LISTA.map(x => li(SU.enMapa(x), esc(x.n), `${fuera} aria-label="${esc(x.n)}, ver en Google Maps"`)).join('')}</ul></div>
  </div>
  <div class="envase pie-mas">
    <nav aria-label="Viajes"><b>Viajes</b><ul>${PESTANAS.slice(0, 3).map(([t, u]) => li(u, t)).join('')}${li('#/vuelos', 'Vuelos')}${li('#/hoteles', 'Hoteles')}${li('#/traslados', 'Traslados')}</ul></nav>
    <nav aria-label="Destinos, en el pie"><b>Destinos</b><ul>${PESTANAS.slice(3).map(([t, u]) => li(u, t)).join('')}</ul></nav>
  </div>
  <div class="pie-legal"><div class="envase"><a href="#/" class="logo"><span class="sr">DeTurista</span></a><p>DeTurista es una marca de Aterrizando S.A. · Agencia de viajes habilitada, legajo 16952 · CUIT 30-71486922-8 · © 2026<br>Maqueta de trabajo: los precios son los publicados el 28 de diciembre de 2026.</p><ul>${li('#/ayuda/arrepentimiento', 'Botón de arrepentimiento')}${li('#/ayuda/terminos', 'Términos y condiciones')}${li('#/ayuda/privacidad', 'Política de privacidad')}${li('#/ayuda/defensa-del-consumidor', 'Defensa del consumidor')}${li('#/equipo', 'Acceso del equipo')}</ul></div></div>`;
  document.getElementById('f-boletin').addEventListener('submit', e => { e.preventDefault(); POP.suscripto('si'); aviso('¡Listo! Te vamos a escribir cuando haya viajes nuevos.'); e.target.reset(); });
}

/* ---------- piezas (vitrina.js y viaje.js) ---------- */
const UTIL = { HAY_SHOWS, LINDO, P, porId, enRegion, esc, ic, ars, usd, plural, imagen, urlFoto, FOTOS, fotoDe, lugarFoto, desde, proxima, salidasVigentes, salidasDesde, precioSalida, cuotasDe, baseDe, notaBase, soloSingle, textoNoches, iconosIncluye, avisos, urlP: p => urlP(p), ruta, lugar, fechaCorta, fechaLarga, mesDe, nombreMes, REGIONES, NOMBRE_REGION, WA, filtrar: q => filtrar(q), HAB, ORDEN_HAB, HAB_DE, enBase, saleDe, saleTexto, cuandoSale, conVuelta, esEntrada, CIUDADES_SALIDA, fotosDe, introDe: p => introDe(p), frases: t => frases(t), acompanan, otroDia, paisajeDe: p => paisajeDe(['paquete', p.id], {}), aviso: t => aviso(t) };
const V = window.VITRINA(UTIL, (s, u) => CAPAS?.poner(s, u)), VJ = window.VIAJE(UTIL), RV = window.REVISTA(UTIL, V), GC = window.GIFTCARDS(UTIL), US = window.USTEDES(UTIL, RV.cabezal), GL = window.GLOBO(UTIL), SU = window.SUCURSALES(UTIL), EQ = window.EQUIPO(UTIL), POP = window.POPUPS(UTIL), PDF = window.PDFS({ ...UTIL, VJ }), PR = window.PRODUCTOS(UTIL), SV = window.SERVICIOS(UTIL, PR), CAPAS = window.CAPAS?.(UTIL), CU = window.CUENTA({ ...UTIL, icp: window.icp, hora, hoy, baseDe }, { V, GC }); const { tarjeta, fila } = V;

/* ---------- buscador ---------- */
function opcionesBusqueda() {
  const m = new Map();
  for (const p of P) {
    for (const d of p.destinos) m.set(d, (m.get(d) || 0) + 1);
  }
  const dest = [...m].map(([n, c]) => ({ t: n, c, tipo: /^(eventos|experiencias|cruceros)/i.test(n) ? 'Tema' : 'Destino', reg: (P.find(p => p.destinos.includes(n)) || {}).region }));
  const reg = REGIONES.map(r => ({ t: NOMBRE_REGION[r] || r, v: r, c: filtrar({ region: r }).length, tipo: 'Región' }));
  return [...reg, ...dest];
}
const OPC = opcionesBusqueda();
const MESES_CON_SALIDA = [...new Set(P.flatMap(p => salidasVigentes(p).map(s => mesDe(s.fecha))).filter(Boolean))].sort();
const rango = (o, t) => { const s = quitarTildes(o.t); return s === t ? 0 : s.startsWith(t) ? 1 : ` ${s}`.includes(` ${t}`) ? 2 : 3; }; // primero lo que es igual, después lo que empieza así
function buscadorHTML(q = {}) {
  return `<form class="buscar-form" role="search" autocomplete="off">
    <div class="campo" style="position:relative">
      <label for="b-q">${ic('pin', 'ch')} ¿A dónde querés ir?</label>
      <input id="b-q" name="q" placeholder="Destino, ciudad o región" value="${esc(q.q || (q.region ? (NOMBRE_REGION[q.region] || q.region) : ''))}" aria-autocomplete="list" aria-controls="b-sug">
      <div class="sugerencias" id="b-sug" role="listbox" hidden></div>
    </div>
    <div class="campo"><label for="b-mes">${ic('calendario', 'ch')} ¿Cuándo?</label>
      <select id="b-mes" name="mes"><option value="">Cualquier fecha</option>${MESES_CON_SALIDA.map(m => `<option value="${m}" ${q.mes === m ? 'selected' : ''}>${nombreMes(m)}</option>`).join('')}</select></div>
    <div class="campo"><label for="b-desde">${ic('avion', 'ch')} Saliendo desde</label>
      <select id="b-desde" name="desde"><option value="">Cualquier ciudad</option>${CIUDADES_SALIDA.map(c => `<option ${q.desde === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
    <div class="campo"><label for="b-pax">${ic('personas', 'ch')} Viajeros</label>
      <select id="b-pax" name="pax">${[1, 2, 3, 4, 5, 6].map(n => `<option value="${n}" ${(+q.pax || 2) === n ? 'selected' : ''}>${plural(n, 'persona', 'personas')}</option>`).join('')}</select></div>
    <button class="boton primario" type="submit">${ic('buscar')} Buscar</button>
  </form>`;
}
function activarBuscador(raiz) {
  const f = raiz.querySelector('.buscar-form'); if (!f) return;
  const inp = f.querySelector('[name=q]'); const sug = f.querySelector('.sugerencias'); let marcada = -1; let lista = [];
  const elegir = o => { inp.value = o.t; inp.dataset.region = o.v || ''; inp.dispatchEvent(new CustomEvent('destino', { bubbles: true, detail: o })); sug.hidden = true; inp.setAttribute('aria-expanded', 'false'); };
  const pintar = () => {
    const t = quitarTildes(inp.value.trim()); inp.dataset.region = '';
    lista = (t ? OPC.filter(o => quitarTildes(o.t).includes(t)).sort((a, b) => rango(a, t) - rango(b, t)) : OPC.filter(o => o.tipo === 'Región').concat(OPC.filter(o => o.tipo === 'Destino').sort((a, b) => b.c - a.c).slice(0, 5))).slice(0, 8);
    sug.innerHTML = lista.length ? lista.map((o, i) => `<button type="button" role="option" tabindex="-1" id="${sug.id}-${i}" aria-selected="${i === marcada}" data-i="${i}" class="${i === marcada ? 'marcada' : ''}">${icLugar(o.v || o.t, o.reg)}<span><b>${esc(o.t)}</b><br><span class="mini suave">${o.tipo}</span></span><span class="cant">${plural(o.c, 'paquete', 'paquetes')}</span></button>`).join('')
      : `<div class="chico suave" style="padding:12px">No tenemos paquetes para «${esc(inp.value)}». Probá con otro destino o <a class="enlace" href="${WA('Hola, busco un viaje a ' + inp.value)}" target="_blank" rel="noopener">preguntale a un asesor por WhatsApp</a>.</div>`;
    sug.hidden = false; inp.setAttribute('aria-expanded', 'true');
    if (marcada >= 0) inp.setAttribute('aria-activedescendant', `${sug.id}-${marcada}`); else inp.removeAttribute('aria-activedescendant');
  };
  sug.id = sug.id || 'sug-' + Math.random().toString(36).slice(2, 7);
  inp.setAttribute('role', 'combobox'); inp.setAttribute('aria-autocomplete', 'list'); inp.setAttribute('aria-controls', sug.id); inp.setAttribute('aria-expanded', 'false'); sug.setAttribute('role', 'listbox');
  const cerrarSug = () => { sug.hidden = true; inp.setAttribute('aria-expanded', 'false'); inp.removeAttribute('aria-activedescendant'); };
  inp.addEventListener('focus', pintar); inp.addEventListener('input', () => { marcada = -1; pintar(); });
  inp.addEventListener('keydown', e => {
    if (sug.hidden) return;
    if (e.key === 'ArrowDown') { marcada = Math.min(marcada + 1, lista.length - 1); pintar(); e.preventDefault(); }
    if (e.key === 'ArrowUp') { marcada = Math.max(marcada - 1, 0); pintar(); e.preventDefault(); }
    if (e.key === 'Enter' && marcada >= 0) { elegir(lista[marcada]); e.preventDefault(); }
    if (e.key === 'Escape') cerrarSug();
    if (e.key === 'Tab') cerrarSug();
  });
  inp.addEventListener('blur', () => setTimeout(() => { if (!f.contains(document.activeElement) || document.activeElement !== inp) cerrarSug(); }, 150));
  sug.addEventListener('mousedown', e => { const b = e.target.closest('button[data-i]'); if (b) { e.preventDefault(); elegir(lista[+b.dataset.i]); } });
  sug.addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) { elegir(lista[+b.dataset.i]); inp.focus(); } });
  document.addEventListener('click', function fuera(e) { if (!f.isConnected) return document.removeEventListener('click', fuera); if (!f.contains(e.target)) cerrarSug(); });
  f.addEventListener('submit', e => {
    e.preventDefault(); const d = new FormData(f); const qs = new URLSearchParams();
    const reg = inp.dataset.region || (REGIONES.find(r => quitarTildes(NOMBRE_REGION[r] || r) === quitarTildes(inp.value.trim())) || '');
    if (reg) qs.set('region', reg); else if (d.get('q').trim()) qs.set('q', d.get('q').trim());
    for (const k of ['mes', 'desde']) if (d.get(k)) qs.set(k, d.get(k));
    if (d.get('pax') && d.get('pax') !== '2') qs.set('pax', d.get('pax'));
    location.hash = '#/buscar' + (qs.toString() ? '?' + qs : '');
  });
}

let paxBuscado = 0;
const urlP = p => `#/paquete/${p.id}${paxBuscado && paxBuscado !== 2 ? '?pax=' + paxBuscado : ''}`;

/* la versión app (app.html) usa estos mismos datos y piezas, con sus propias pantallas */
if (window.APP_MOVIL) return window.APP_MOVIL({ ...UTIL, armarCuartos, textoCuartos, totalItem, sumarAlCarrito: it => { carrito = [...leerCarrito().filter(x => !(x.pid === it.pid && x.salida === it.salida)), it]; guardar('dt_carrito', carrito); } }, { V, VJ, RV, GC, PR, CU, quitarTildes, MESES_CON_SALIDA, nombreMes, icLugar });

/* ---------- pantallas ---------- */
function home(q = {}) {
  let que = q.que || 'paquetes'; // la pestaña del buscador: cambia todo lo que sigue
  const grupales = P.filter(p => p.categorias.includes('Salidas Grupales') && proxima(p)).sort((a, b) => (proxima(a).fecha || '9').localeCompare(proxima(b).fecha || '9')).slice(0, 8);
  const arg = P.filter(p => p.region === 'Argentina' && proxima(p)).slice(0, 8);
  const pestH = REGIONES.filter(r => r !== 'Experiencias');
  const enCat = c => filtrar({ cat: c }).length;
  /* «clip»: video/h-<clip>.mp4 y su primer cuadro en .webp (con «-cel» para el celular). «y»: qué altura del cuadro se ve cuando la portada es apaisada */
  const slides = [
    { clip: 'capadocia', y: 30, corto: 'Solo disfrutá', pildoras: ['Vuelo', 'Hotel', 'Traslados', 'En cuotas'], titulo: 'Viajes resueltos para que solo disfrutes', texto: 'Paquetes y salidas grupales desde Argentina, y un asesor que te ayuda a elegir.', cta: 'Ver paquetes', href: '#/buscar' },
    { clip: 'paris', y: 85, corto: 'Travel Sale', pildoras: ['Campaña activa', plural(enCat('Travel Sale'), 'paquete', 'paquetes')], titulo: 'Travel Sale', texto: 'Todos con fecha y precio. Elegí el tuyo.', cta: 'Ver los viajes', href: '#/buscar?cat=Travel%20Sale' },
    { clip: 'argentina', y: 12, corto: 'Argentina en 12 cuotas', pildoras: ['Sin interés', plural(enCat('Argentina en 12 cuotas sin interés'), 'escapada', 'escapadas')], titulo: 'Argentina en <span class="n-p">12</span> cuotas', texto: 'Escapadas en pesos, sin interés.', cta: 'Ver escapadas', href: '#/buscar?cat=Argentina%20en%2012%20cuotas%20sin%20inter%C3%A9s' },
    { clip: 'caribe', y: 75, corto: 'Caribe', pildoras: ['Todo el año', plural(filtrar({ region: 'Caribe' }).length, 'viaje', 'viajes')], titulo: 'Un rato largo en el Caribe', texto: 'Playa, all inclusive y agua tibia.', cta: 'Ver el Caribe', href: '#/buscar?region=Caribe' },
    { clip: 'copenhague', y: 0, corto: 'Salidas grupales', pildoras: ['Con fecha fija', plural(enCat('Salidas Grupales'), 'viaje', 'viajes')], titulo: 'Viajá en grupo', texto: 'Con otros viajeros, una fecha y el recorrido ya armado.', cta: 'Ver salidas', href: '#/buscar?cat=Salidas%20Grupales' },
    HAY_SHOWS && { clip: 'show', y: 35, corto: 'Experiencias', pildoras: ['Recitales', 'Festivales', 'Deporte'], titulo: 'Viajá a ver un show', texto: 'El recital o el partido, con el viaje ya armado.', cta: 'Ver experiencias', href: '#/buscar?region=Experiencias' },
    { clip: 'amalfi', y: 30, corto: 'Regalá un viaje', pildoras: ['Desde USD 50', 'Llega por mail'], titulo: 'Regalá un viaje', texto: 'Vos ponés el monto. Quien la recibe elige el viaje.', cta: 'Armar una giftcard', href: '#/giftcards' },
  ].filter(Boolean);
  /* según lo que miró en este navegador: qué va primero, con qué región abre y qué viajes se le sugieren */
  const primeroGru = GUSTOS.grupales() && grupales.length, vistos = GUSTOS.vistos().map(i => porId[i]).filter(Boolean), sugeridos = parecidos(vistos);
  const secGrupales = grupales.length ? `<section class="vitrina" id="grupales"><div class="v-fondo"></div><div class="envase">
    <div class="cab-seccion"><div><p class="volanta">Con fecha de salida</p><h2 class="titulo-k">Salidas grupales</h2></div><a class="enlace" href="#/buscar?cat=Salidas%20Grupales">Ver las ${enCat('Salidas Grupales')} ${ic('flecha', 'ch')}</a></div>
    ${V.flujo('fl-grupales', grupales, 'foto')}
  </div></section>` : '';
  const secParecidos = sugeridos.length > 2 ? `<section class="seccion" id="parecidos"><div class="envase">
    <div class="cab-seccion"><div><p class="volanta">Según lo que estuviste viendo</p><h2 class="titulo-k">Viajes parecidos</h2></div><button class="enlace" data-olvidar>Olvidar lo que miré</button></div>
    ${V.riel(sugeridos)}
  </div></section>` : '';
  const paquetes = () => `${primeroGru ? secGrupales + secParecidos : ''}

  <section class="vitrina" id="precios"><div class="v-fondo"></div><div class="envase">
    <div class="cab-seccion"><div><p class="volanta">De menor a mayor precio</p><h2 class="titulo-k">Paquetes por destino</h2></div>
      <div class="chips desliza" role="group" aria-label="Región">${pestH.map((r, i) => `<button class="chip ${i ? '' : 'activo'}" aria-pressed="${!i}" data-tab="${r}">${NOMBRE_REGION[r] || r}</button>`).join('')}</div></div>
    <div id="car-reg"></div>
    <p style="text-align:center;margin:18px 0 0"><a class="enlace" id="ver-reg" href="#/buscar?region=Europa">Ver todos ${ic('flecha', 'ch')}</a></p>
  </div></section>

  ${primeroGru ? '' : secParecidos}

  <section class="seccion"><div class="envase">
    <div class="cab-seccion"><div><p class="volanta">En pesos y en cuotas</p><h2 class="titulo-k">Escapadas por Argentina</h2></div><a class="enlace" href="#/buscar?region=Argentina">Ver todas ${ic('flecha', 'ch')}</a></div>
    ${V.riel(arg)}
  </div></section>

  ${V.regiones()}

  ${V.experiencias()}

  ${primeroGru ? '' : secGrupales}`;
  /* lo mismo para vuelos, hoteles o traslados */
  const productos = t => { const T = PR.TXT[t], rs = PR.regiones(t), par = PR.parecidos(t, vistos), hay = par.length > 2, lista = hay ? par : PR.elegidos(t), a = PR.deRegion(t, 'Argentina').slice(0, 8);
    return `<section class="vitrina" id="precios"><div class="v-fondo"></div><div class="envase">
    <div class="cab-seccion"><div><p class="volanta">${T.volanta}</p><h2 class="titulo-k">${T.donde}</h2></div>
      <div class="chips desliza" role="group" aria-label="Región">${rs.map(r => `<button class="chip" aria-pressed="false" data-tab="${r}">${NOMBRE_REGION[r] || r}</button>`).join('')}</div></div>
    <div id="car-reg"></div>
    <p class="p-nota">${T.nota} <a class="enlace" href="#/${t}">${T.todos} ${ic('flecha', 'ch')}</a></p>
  </div></section>
  <section class="seccion" id="parecidos"><div class="envase">
    <div class="cab-seccion"><div><p class="volanta">${hay ? 'Según lo que estuviste viendo' : T.porque}</p><h2 class="titulo-k">${hay ? T.par : T.rec}</h2></div>${hay ? '<button class="enlace" data-olvidar>Olvidar lo que miré</button>' : ''}</div>
    ${V.riel(lista, PR.tarjeta)}
  </div></section>
  ${V.regiones(t, PR)}
  <section class="seccion"><div class="envase">
    <div class="cab-seccion"><div><p class="volanta">${T.argV}</p><h2 class="titulo-k">${T.arg}</h2></div></div>
    ${V.riel(a, PR.tarjeta)}
  </div></section>`; };
  const html = `
  <section class="mundo" aria-label="Buscá tu viaje">${GL.mitad()}</section>
  <div class="arranque">${V.portada(slides, true)}</div>
  <div id="segun"></div>

  <section class="trio"><h2 class="sr">Cómo te acompañamos</h2><div class="envase">${[
    ['charla', 'Te ayudamos a elegir', 'Por WhatsApp, por teléfono o en la sucursal. Y seguimos tu reserva hasta que viajás.', 'Conocé al equipo', '#/quienes-somos'],
    ['lugar', 'Estamos cerca', 'Seis sucursales: CABA, Pilar, La Plata, Córdoba, Paraná y Mendoza.', 'Encontrá la tuya', '#/sucursales'],
    ['pago', 'Pagás como te sirva', 'Transferencia, online o en la sucursal, según el paquete. Algunos se reservan con una seña.', 'Formas de pago', '#/ayuda/preguntas-frecuentes'],
  ].map(([i, t, x, c, u]) => `<a href="${u}">${icp(i)}<h3>${t}</h3><p>${x}</p><span class="enlace">${c} ${ic('flecha', 'ch')}</span></a>`).join('')}</div></section>

  ${RV.inicio()}

  ${GC.inicio()}`;
  $app.innerHTML = html;
  /* el buscador va arriba de todo, con el mundo asomando debajo; los videos siguen después */
  const segun = document.getElementById('segun'), arranque = $app.querySelector('.arranque'), mundo = $app.querySelector('.mundo'), caja = document.createElement('div'); caja.className = 'busca-banda';
  caja.innerHTML = `<div class="envase buscador" data-buscador>${SV.pestanas(que)}<div class="b-hueco">${que === 'paquetes' ? buscadorHTML() : SV.form(que)}</div></div>`; mundo.prepend(caja); CAPAS.envolver(segun);
  new ResizeObserver(() => mundo.style.setProperty('--busca', caja.offsetHeight + 'px')).observe(caja);
  const pintarReg = r => {
    const prod = que !== 'paquetes', ps = prod ? PR.deRegion(que, r).slice(0, 9) : P.filter(p => p.region === r && proxima(p) && p.tipo !== 'Solo vuelo' && !/^vuelos/i.test(p.titulo)).sort((a, b) => (desde(a).ars || 0) - (desde(b).ars || 0)).slice(0, 9); const c = document.getElementById('car-reg');
    c.innerHTML = ps.length ? V.flujo('fl-precios', ps, 'blanca', prod ? PR.cinta : null) : ''; V.activarFlujo(c.firstElementChild, ps, segun.querySelector('#precios .v-fondo'));
    const v = document.getElementById('ver-reg'); if (v) v.href = '#/buscar?region=' + encodeURIComponent(r);
    segun.querySelectorAll('[data-tab]').forEach(b => { b.classList.toggle('activo', b.dataset.tab === r); b.setAttribute('aria-pressed', b.dataset.tab === r); });
  };
  const pintar = () => {
    segun.innerHTML = que === 'paquetes' ? paquetes() : productos(que);
    V.activarRegiones(segun); segun.querySelectorAll('.riel').forEach(V.activarRiel);
    if (que === 'paquetes') { V.activarFlujo(document.getElementById('fl-grupales'), grupales, segun.querySelector('#grupales .v-fondo')); V.activarExperiencias(segun); }
    const rs = que === 'paquetes' ? pestH : PR.regiones(que); pintarReg(rs.includes(GUSTOS.region()) ? GUSTOS.region() : rs[0]); CAPAS.mirar(segun);
  };
  pintar(); if (que === 'paquetes') activarBuscador(caja);
  /* cambio de pestaña: lo de abajo se desenfoca, se va y vuelve con lo elegido. La dirección guarda la pestaña, para volver con «atrás» o compartirla */
  let turno = 0; const unico = t => SV.PORTADA[t] && [SV.PORTADA[t]];
  const pintarPortada = t => { arranque.querySelector('.hero').outerHTML = V.portada(unico(t) || slides, true); arranque.querySelector('.hero').classList.toggle('sola', !!unico(t)); V.activarPortada($app); V.activarVideos(arranque); };
  if (que !== 'paquetes') { arranque.querySelector('.hero').outerHTML = V.portada(unico(que), true); arranque.querySelector('.hero').classList.add('sola'); }
  SV.activarPortada(caja, buscadorHTML, activarBuscador, t => {
    que = t; gira.limpio(); pintarPortada(t); const n = ++turno; history.replaceState(history.state, '', t === 'paquetes' ? '#/' : '#/?que=' + t); segun.classList.add('cambia');
    setTimeout(() => { if (n !== turno || !segun.isConnected) return; pintar(); void segun.offsetHeight; segun.classList.remove('cambia'); contar(t); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 320);
  });
  const contar = t => { decir.textContent = t === 'paquetes' ? 'Mostrando paquetes' : 'Mostrando ' + PR.TXT[t].mas; }; const decir = document.createElement('p'); decir.className = 'solo-lector'; decir.setAttribute('role', 'status'); segun.after(decir);
  segun.addEventListener('click', e => {
    const b = e.target.closest('[data-tab]'), v = e.target.closest('[data-ver-region]');
    if (b) { GUSTOS.anotar(b.dataset.tab, 1); pintarReg(b.dataset.tab); }
    else if (v) { pintarReg(v.dataset.verRegion); const s = segun.querySelector('#precios .cab-seccion'); s.querySelector(`[data-tab="${v.dataset.verRegion}"]`).focus({ preventScroll: true }); scrollTo({ top: s.getBoundingClientRect().top + scrollY - document.getElementById('encabezado').offsetHeight - 24, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
    else if (e.target.closest('[data-olvidar]')) { GUSTOS.olvidar(); router(); aviso('Listo, la web vuelve a verse como para todos.'); }
  });
  V.activarPortada($app); const gira = GL.activarMitad(mundo, filtrar); GC.activarInicio($app);
}

/* viajes parecidos a los que miró: suman el destino en común, la región, el tipo de viaje y un precio cercano. No repite los que ya vio */
function parecidos(vistos) {
  if (!vistos.length) return []; const ya = new Set(vistos.map(p => p.id)), ult = vistos.slice(0, 4);
  const punt = p => ult.reduce((a, v, i) => { const x = desde(p).ars, y = desde(v).ars; return a + (4 - i) * (p.destinos.filter(d => v.destinos.includes(d)).length * 2 + (p.region === v.region ? 3 : 0) + (p.tipo === v.tipo ? 1 : 0) + (x && y && Math.abs(x - y) < y * .3 ? 1 : 0)); }, 0);
  return P.filter(p => !ya.has(p.id) && proxima(p) && ult.some(v => v.region === p.region || v.destinos.some(d => p.destinos.includes(d)))).map(p => [punt(p), p]).sort((a, b) => b[0] - a[0]).slice(0, 8).map(x => x[1]);
}
function filtrar(q) {
  let r = P.filter(p => proxima(p) || q.q); // sin fechas publicadas, solo si lo buscan por su nombre
  if (q.region) r = r.filter(p => enRegion(p, q.region));
  if (q.cat) r = r.filter(p => p.categorias.includes(q.cat));
  if (q.q) { const t = quitarTildes(q.q.trim()); r = r.filter(p => quitarTildes(p.titulo + ' ' + p.destinos.join(' ') + ' ' + p.region).includes(t)); }
  if (q.mes) r = r.filter(p => salidasVigentes(p).some(s => mesDe(s.fecha || s.evento) === q.mes));
  if (q.desde) r = r.filter(p => salidasDesde(p, q.desde).length);
  if (q.tipo) r = r.filter(p => q.tipo.split(',').includes(tipoDe(p)));
  if (q.noches) { const [a, b] = q.noches.split('-').map(Number); r = r.filter(p => { const [x, y] = nRango(p); return x && x <= b && y >= a; }); }
  if (q.max) r = r.filter(p => (desde(p).ars || 0) <= +q.max);
  if (q.online) r = r.filter(p => p.se_compra);
  const o = q.orden || 'rec';
  if (o === 'precio') r.sort((a, b) => (desde(a).ars || 9e12) - (desde(b).ars || 9e12));
  if (o === 'precio-') r.sort((a, b) => (desde(b).ars || 0) - (desde(a).ars || 0));
  if (o === 'fecha') r.sort((a, b) => ((proxima(a) || {}).fecha || '9').localeCompare((proxima(b) || {}).fecha || '9'));
  if (o === 'noches') r.sort((a, b) => (nRango(a)[0] || 99) - (nRango(b)[0] || 99));
  if (o === 'rec') r.sort((a, b) => (salidasVigentes(b).length ? 1 : 0) - (salidasVigentes(a).length ? 1 : 0));
  return [...r.filter(proxima), ...r.filter(p => !proxima(p))]; // lo que no tiene fechas, al final
}
const mismoHash = u => new URL(u, location.href).hash === location.hash; // sin cambio de dirección no hay «hashchange»: las marcas quedarían puestas para la pantalla siguiente
let verHasta = 12; // cuántos resultados se ven (al volver atrás, los mismos que había)
function listado(q) {
  const r = filtrar(q);
  const titulo = q.cat || (q.region ? (NOMBRE_REGION[q.region] || q.region) : q.q ? `Viajes a ${q.q.trim().replace(/(^|\s)\S/g, x => x.toUpperCase())}` : 'Todos los paquetes');
  paxBuscado = +q.pax || 0;
  const base = filtrar({ region: q.region, cat: q.cat, q: q.q }); const seccion = V.seccion(q, filtrar({ region: q.region, cat: q.cat }));
  const cuenta = (k, f) => filtrar({ ...q, [k]: '' }).filter(f).length;
  const link = (cambios) => { const n = { ...q, ...cambios }; for (const k in n) if (!n[k]) delete n[k]; return '#/buscar?' + new URLSearchParams(n); };
  const precios = base.map(p => desde(p).ars).filter(Boolean); const pmax = precios.length ? Math.ceil(Math.max(...precios) / 50000) * 50000 : 0; const pmin = precios.length ? Math.floor(Math.min(...precios) / 50000) * 50000 : 0;
  const filtrosHTML = `
    ${(h => h ? `<div class="filtro"><h4>Tipo de viaje</h4>${h}</div>` : '')(['Paquete', 'Salida grupal', 'Argentina', 'Crucero', 'Evento', 'Solo vuelo'].map(t => { const n = cuenta('tipo', p => tipoDe(p) === t); const act = (q.tipo || '').split(',').includes(t); if ((!n || n === r.length) && !act) return ''; const nuevo = act ? (q.tipo || '').split(',').filter(x => x !== t).join(',') : [q.tipo, t].filter(Boolean).join(','); return `<label class="op"><input type="checkbox" ${act ? 'checked' : ''} data-ir="${link({ tipo: nuevo })}"> ${t}<span class="n">${n}</span></label>`; }).join(''))}
    <div class="filtro"><h4>Precio por persona hasta</h4><input class="rango" type="range" min="${pmin}" max="${pmax}" step="50000" value="${esc(q.max || pmax)}" data-rango aria-label="Precio máximo por persona" aria-valuetext="${ars(+(q.max || pmax))}"><div class="mini suave" style="display:flex;justify-content:space-between"><span>${ars(pmin)}</span><b data-valor>${ars(q.max || pmax)}</b></div></div>
    <div class="filtro"><h4>Duración</h4><label class="op"><input type="radio" name="noc" ${q.noches ? '' : 'checked'} data-ir="${link({ noches: '' })}"> Cualquiera</label>${[['1-5', 'Hasta 5 noches'], ['6-9', '6 a 9 noches'], ['10-14', '10 a 14 noches'], ['15-40', '15 noches o más']].map(([v, t]) => { const [a, b] = v.split('-').map(Number); const n = cuenta('noches', p => { const [x, y] = nRango(p); return x && x <= b && y >= a; }); return n || q.noches === v ? `<label class="op"><input type="radio" name="noc" ${q.noches === v ? 'checked' : ''} data-ir="${link({ noches: q.noches === v ? '' : v })}"> ${t}<span class="n">${n}</span></label>` : ''; }).join('')}</div>
    <div class="filtro"><h4>Saliendo desde</h4><label class="op"><input type="radio" name="des" ${q.desde ? '' : 'checked'} data-ir="${link({ desde: '' })}"> Cualquier ciudad</label>${CIUDADES_SALIDA.map(c => { const n = cuenta('desde', p => salidasDesde(p, c).length); return (n && n < r.length) || q.desde === c ? `<label class="op"><input type="radio" name="des" ${q.desde === c ? 'checked' : ''} data-ir="${link({ desde: q.desde === c ? '' : c })}"> ${c}<span class="n">${n}</span></label>` : ''; }).join('')}</div>
    ${(n => (n && n < r.length) || q.online ? `<div class="filtro"><h4>Cómo se reserva</h4><label class="op"><input type="checkbox" ${q.online ? 'checked' : ''} data-ir="${link({ online: q.online ? '' : '1' })}"> Se puede reservar online<span class="n">${n}</span></label></div>` : '')(cuenta('online', p => p.se_compra))}
    ${q.region ? '' : `<div class="filtro"><h4>Región</h4>${REGIONES.map(rg => { const n = cuenta('region', p => enRegion(p, rg)); return n ? `<label class="op"><input type="radio" name="reg" data-ir="${link({ region: rg })}"> ${NOMBRE_REGION[rg] || rg}<span class="n">${n}</span></label>` : ''; }).join('')}</div>`}`;
  const aplicados = [['mes', q.mes && nombreMes(q.mes)], ['desde', q.desde && `Desde ${q.desde}`], ['tipo', q.tipo && q.tipo.split(',').join(' o ')], ['noches', q.noches && (q.noches === '15-40' ? '15 noches o más' : `${q.noches.replace('-', ' a ')} noches`)], ['max', q.max && `Hasta ${ars(+q.max)}`], ['online', q.online && 'Reserva online']].filter(x => x[1]);
  const otras = P.filter(p => !r.includes(p)).sort((a, b) => salidasVigentes(b).length - salidasVigentes(a).length).slice(0, 4);
  let items = r.map(fila); setTimeout(() => { const b = $app.querySelector('.mas-res'); let n = verHasta; if (b) b.onclick = () => { b.insertAdjacentHTML('beforebegin', items.slice(n, n + 12).join('')); const nuevo = b.parentElement.children[n]; n += 12; verHasta = n; if (n >= items.length) b.remove(); nuevo?.querySelector('h3 a, a')?.focus({ preventScroll: true }); }; });
  if (items.length > 6) items.splice(6, 0, `<div class="ayuda-fila"><div><b>¿No encontrás lo que buscás?</b><div class="chico suave">Contanos a dónde y cuándo querés ir, y un asesor te pasa opciones.</div></div><a class="boton wa chico" href="${WA('Hola, estoy buscando ' + titulo)}" target="_blank" rel="noopener">${ic('whatsapp')} Hablar con un asesor</a></div>`);
  $app.innerHTML = `
  <div class="barra-busqueda"><div class="envase"><button class="busq-resumen" aria-expanded="false">${ic('buscar')}<span><b>${esc(q.region ? NOMBRE_REGION[q.region] || q.region : q.q || 'Todos los destinos')}</b><small>${q.mes ? nombreMes(q.mes) : 'Cualquier fecha'} · ${plural(+q.pax || 2, 'persona', 'personas')}</small></span><em>Cambiar</em></button></div><div class="envase buscador">${buscadorHTML(q)}</div></div>
  ${seccion}
  <div class="envase">
    <nav class="migas" aria-label="Estás en"><a href="#/">Inicio</a> › <a href="#/buscar">Paquetes</a>${q.region || q.cat || q.q ? ` › <span>${esc(titulo)}</span>` : ''}</nav>
    <div class="cab-listado" ${r.length || aplicados.length ? '' : 'hidden'}>
      <div>${seccion ? '' : `<h1 class="titulo-k" style="font-size:clamp(34px,4vw,48px)">${esc(titulo)}</h1>`}<p class="suave" style="margin:6px 0 0">${plural(r.length, 'paquete', 'paquetes')}${q.mes ? ` con salida en ${nombreMes(q.mes)}` : ''}</p></div>
      <div style="display:flex;gap:8px;align-items:center">
        <button class="boton borde chico solo-cel" data-accion="filtros">${ic('filtro')} Filtrar${aplicados.length ? ` (${aplicados.length})` : ''}</button>
        <label class="orden"><span class="solo-esc">Ordenar por</span><select data-orden aria-label="Ordenar por">${[['rec', 'Recomendados'], ['precio', 'Menor precio'], ['precio-', 'Mayor precio'], ['fecha', 'Salida más próxima'], ['noches', 'Menos noches']].map(([v, t]) => `<option value="${v}" ${(q.orden || 'rec') === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
      </div>
    </div>
    <div class="listado">
      <aside class="filtros" aria-label="Filtros">${filtrosHTML}</aside>
      <div>
        ${aplicados.length ? `<div class="aplicados">${aplicados.map(([k, t]) => `<button data-ir="${link({ [k]: '' })}">${esc(t)} ${ic('cruz', 'ch')}</button>`).join('')}<button data-ir="${link({ mes: '', desde: '', tipo: '', noches: '', max: '', online: '' })}" style="background:none">Limpiar todo</button></div>` : ''}
        <div class="resultados">${items.slice(0, verHasta).join('') + (items.length > verHasta ? `<button class="boton borde mas-res">Ver más paquetes</button>` : '') || `
          <div class="vacio">${ic('brujula')}<h2 class="titulo-k" style="margin:10px 0 6px">No encontramos paquetes${q.q ? ` para «${esc(q.q)}»` : ' con esos filtros'}</h2>
          <p class="suave">${aplicados.length ? 'Probá sacar algún filtro.' : q.q ? 'Por ahora no hay paquetes publicados a ese lugar.' : 'Por ahora no hay paquetes publicados.'} Contale a un asesor qué buscás o mirá las opciones de abajo.</p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:16px 0"><a class="boton borde chico" href="#/buscar">Ver todos los paquetes</a><a class="boton wa chico" href="${WA('Hola, busco un viaje' + (q.q ? ' a ' + q.q : ''))}" target="_blank" rel="noopener">${ic('whatsapp')} Consultar por WhatsApp</a></div></div>
          <h2 class="titulo-k" style="font-size:30px;margin:24px 0 12px">Te pueden interesar</h2>${otras.map(fila).join('')}`}</div>
      </div>
    </div>
  </div>`;
  activarBuscador($app);
  $app.querySelector('.listado').classList.toggle('sin-base', !base.length); if (!base.length) $app.querySelector('[data-accion=filtros]')?.remove();
  const ed = $app.querySelector('.busq-resumen'); ed.onclick = () => { const b = $app.querySelector('.barra-busqueda'); const si = b.classList.toggle('abierta'); ed.setAttribute('aria-expanded', si); if (si) b.querySelector('[name=q]').focus(); };
  const ir = e => { const t = e.target.closest('[data-ir]'); if (!t) return; if (mismoHash(t.dataset.ir)) return; window._mismoListado = true; window._foco = (t.closest('.filtro, .aplicados') ? t.closest('label, button')?.textContent.replace(/\d+\s*$/, '').trim() : null); location.hash = t.dataset.ir; };
  $app.querySelectorAll('[data-ir]').forEach(x => x.addEventListener(x.tagName === 'INPUT' ? 'change' : 'click', ir));
  $app.querySelector('[data-orden]').addEventListener('change', e => { window._mismoListado = true; window._foco = 'orden'; location.hash = link({ orden: e.target.value === 'rec' ? '' : e.target.value }); });
  const rg = $app.querySelector('[data-rango]');
  if (rg) {
    let t; const de = location.hash; const aplicar = () => { const u = link({ max: +rg.value >= pmax ? '' : rg.value }); if (location.hash !== de || !rg.isConnected || mismoHash(u)) return; window._mismoListado = true; window._foco = 'rango'; location.hash = u; }; // si ya te fuiste a otra pantalla, no te trae de vuelta
    rg.addEventListener('input', () => { $app.querySelector('[data-valor]').textContent = ars(+rg.value); rg.setAttribute('aria-valuetext', ars(+rg.value)); clearTimeout(t); t = setTimeout(aplicar, 700); });
  }
  if (window._foco) { const fo = window._foco; window._foco = null; const el = fo === 'orden' ? $app.querySelector('[data-orden]') : fo === 'rango' ? rg : [...$app.querySelectorAll('.filtro label, .aplicados button')].find(x => x.textContent.replace(/\d+\s*$/, '').trim() === fo)?.querySelector('input') || [...$app.querySelectorAll('.filtro label, .aplicados button')].find(x => x.textContent.replace(/\d+\s*$/, '').trim() === fo); if (el) setTimeout(() => el.focus({ preventScroll: true }), 0); }
  window._filtrosHTML = filtrosHTML; window._filtrosLink = link; window._nRes = r.length;
  if (window._reabrir) { window._reabrir = false; document.querySelector('[data-accion=filtros]')?.click(); }
}

/* quién acompaña: las líneas del paquete tal cual, sin sumar nada. Si no lo dice, el bloque no sale */
function acompanan(p) {
  if (!esGrupal(p)) return []; const d = p.descripcion || {}; const L = k => (d[k] || []).filter(x => typeof x === 'string' && !/propina|NOCHES|personal del crucero|embarcadero/i.test(x));
  const uno = (ks, e) => { for (const k of ks) { const x = L(k).find(t => e.test(t)); if (x) return x; } };
  const no = uno(['importante', 'intro'], /no (incluye acompañante|ser[aá] acompañada)/i);
  const quien = no || uno(['incluye'], /coordinador|^acompañante|acompañamiento desde/i) || uno(['importante', 'intro'], /(coordinador|acompañante).*desde buenos aires/i);
  const minimo = no ? '' : quien && /m[ií]nimo/i.test(quien) ? '' : uno(['importante', 'intro'], /acompañad.*m[ií]nimo|m[ií]nimo.*acompañada/i) || (quien && uno(['importante'], /salida garantizada.*m[ií]nimo/i));
  const lider = !quien && !minimo && JSON.stringify(d.itinerario || '').match(/Encuentro en [^.]*?Tour Leader[^.]*?regreso a Argentina/)?.[0];
  const guia = uno(['incluye'], /^(gu[ií]a (?!virtual)|bus con gu[ií]a|recorrido en (bus|autocar).*gu[ií]a|traslados, visitas.*gu[ií]a|autocar.*gu[ií]a|transporte.*gu[ií]a|visitas y excursiones.*gu[ií]a|entradas, visitas.*gu[ií]a|gu[ií]as locales)/i);
  return [...new Set([quien, minimo, lider, guia].filter(Boolean))].map(x => x.replace(/^[^\wÁÉÍÓÚ¿¡(]+|^\(\*\)\s*/gu, ''));
}
function quienAcompana(p) {
  const ls = acompanan(p);
  return ls.length ? `<section class="bloque" id="acompana"><h2>Quién te acompaña</h2><ul class="lista-ic info">${ls.map(x => `<li>${icp('guia')}<span>${esc(x)}</span></li>`).join('')}</ul></section>` : '';
}

/* las descripciones de hotel vienen cortadas a un largo fijo: se deja hasta la última frase completa */
const frases = t => { t = String(t || '').trim(); if (!t || /[.!?…)»"]$/.test(t)) return t; const i = Math.max(t.lastIndexOf('. '), t.lastIndexOf('! ')); return i > 40 ? t.slice(0, i + 1) : t + '…'; };
const introDe = p => (p.descripcion?.intro || []).filter(l => !/^(Tarifa|💵|🏨|Visitando)/i.test(l) && !/_-|:\s*$/.test(l) && l.length > 30 && l !== l.toUpperCase() && !/D[ÍI]AS\s*\/\s*\d+\s*NOCHES/i.test(l));
function ficha(id, q) {
  const p = porId[id]; if (!p) return noEncontrada(true);
  const sal = salidasVigentes(p); const d = p.descripcion || {};
  const meses = [...new Set(sal.map(s => mesDe(s.fecha)).filter(Boolean))];
  const valor = s => (precioSalida(s) || {}).ars || Infinity; const mejorOp = s => s ? Math.max(0, s.opciones.findIndex(o => Object.values(o.montos).includes(precioSalida(s)))) : 0; // la ficha abre en el mismo precio que la card
  const barata = sal.length ? sal.reduce((a, b) => valor(b) < valor(a) ? b : a) : null; const pedida = sal.find(s => s.id === +q.salida) || barata;
  const buscadas = +q.pax || 0; let estado = { salida: pedida && pedida.id, mes: null, opcion: mejorOp(pedida), cuartos: null };
  const sActual = () => sal.find(s => s.id === estado.salida);
  if (sActual()) estado.mes = mesDe(sActual().fecha); else estado.mes = meses[0];
  const minGlobal = Math.min(...sal.map(s => (precioSalida(s) || {}).ars || Infinity));
  const servicios = [['vuelo', 'Vuelos', p.vuelo], ['hotel', p.tipo === 'Crucero' ? 'Alojamiento a bordo' : 'Alojamiento', p.incluye_hotel], ['traslado', 'Traslados', p.incluye_traslado], ['excursion', 'Excursiones', p.incluye_excursiones], ['asistencia', 'Asistencia al viajero', p.incluye_asistencia]];
  const intro = introDe(p); const otros = P.filter(x => x.id !== p.id && x.region === p.region && proxima(x)).slice(0, 8);
  const conLinks = t => esc(t).replace(/(https?:\/\/|www\.)[^\s<]*[^\s<.,;:)]/g, u => `<a class="enlace" target="_blank" rel="noopener" href="${u.startsWith('http') ? u : 'https://' + u}">${u.replace(/^https?:\/\//, '').replace(/\/$/, '')}</a>`);
  const lista = (arr, icono, cls) => `<ul class="lista-ic ${cls}">${arr.map(x => /:\s*$/.test(x) ? `<li class="subt">${esc(x.replace(/^[^\wÁÉÍÓÚ¿¡(]+/, ''))}</li>` : `<li>${(cls === 'si' && icServicio(x)) || ic(icono)}<span>${conLinks(x.replace(/^[💰📌💳🧳💵👉]+\s*/u, ''))}</span></li>`).join('')}</ul>`;

  $app.innerHTML = `
  <div class="envase">
    <nav class="migas" aria-label="Estás en"><a href="#/">Inicio</a> › <a href="#/buscar?region=${encodeURIComponent(p.region)}">${NOMBRE_REGION[p.region] || p.region}</a> › <span>${esc(lugar(p))}</span></nav>
    ${galeria(p)}
    <div class="cab-ficha">
      <div class="chips">${avisos(p).map(([t, c]) => `<span class="sello ${c}">${t}</span>`).join('')}${p.tipo !== 'Paquete' && p.tipo !== 'Salida grupal' ? `<span class="sello morado">${esc(p.tipo)}</span>` : ''}</div>
      <h1 class="${p.titulo.length > 45 ? 'largo' : ''}">${esc(p.titulo)}</h1>
      <p class="sub">${esc(p.subtitulo)}</p>
      <div class="datos-mini" style="margin-top:12px;font-size:14.5px">${p.noches ? `<span>${icp('hotel')}${textoNoches(p)}</span>` : ''}<span>${icLugar(p.destinos[0], p.region)}${esc(ruta(p))}</span><span>${icp('vuelo')}${esc(saleTexto(p))}</span></div>
      <div class="fi-acc">${CU.corazon(p)}<button class="cu-fav b-pdf" data-pdf="paquete">${ic('bajar')}<span>Descargar PDF</span></button></div>
    </div>
  </div>
  <div class="anclas"><div class="envase"><nav aria-label="Secciones del paquete">${[['resumen', 'Resumen'], ['salidas', 'Fechas y precios'], ['incluye', 'Qué incluye'], d.pagos ? ['pagos', 'Cómo se paga'] : null, VJ.conMapa(p) ? ['recorrido', 'Mapa'] : null, d.itinerario ? ['itinerario', 'Itinerario'] : null, sal.length && (p.incluye_hotel || sal.some(s => s.opciones.some(o => o.hoteles.length))) ? ['hoteles', sal.some(s => s.opciones.some(esEntrada)) ? 'Entradas' : 'Hoteles'] : null, sal.length ? ['vuelos', 'Vuelos'] : null, ['info', 'Info importante']].filter(Boolean).map(([a, t]) => `<a href="#/paquete/${p.id}" data-ancla="${a}">${t}</a>`).join('')}</nav></div></div>
  <div class="envase ficha">
    <div>
      <section class="bloque" id="resumen"><h2>Resumen</h2>
        <div class="servicios">${servicios.map(([i, t, si]) => `<div class="servicio ${si ? '' : 'no'}">${si ? icp(i) : ic('cruz')}${si ? t : t + ': no incluye'}</div>`).join('')}</div>
        ${intro.length ? `<div class="chico suave" style="margin-top:16px">${intro.slice(0, 3).map(l => `<p style="margin:6px 0">${esc(l)}</p>`).join('')}</div>` : ''}
      </section>
      ${quienAcompana(p)}
      <section class="bloque" id="salidas"><h2>Fechas y precios</h2><div id="cal"></div>${sal.length ? `<div class="pdf-salida"><p id="pdf-que"></p><button class="boton borde chico" data-pdf="salida">${ic('bajar', 'ch')}<span>PDF de esta salida</span></button></div>` : ''}</section>
      <section class="bloque" id="incluye"><h2>Qué incluye</h2><div class="dos-col">
        <div><h3 style="margin-bottom:12px">Incluye</h3>${lista(d.incluye || ['Consultá con un asesor el detalle de servicios.'], 'check', 'si')}</div>
        <div><h3 style="margin-bottom:12px">No incluye</h3>${lista(d.no_incluye || ['Lo que no figure en «Incluye».'], 'cruz', 'no')}</div>
      </div></section>
      ${d.pagos ? `<details class="bloque plega" id="pagos" ${innerWidth > 900 ? 'open' : ''}><summary><h2>Cómo se paga</h2></summary>${lista(d.pagos, 'tarjeta', 'info')}</details>` : ''}
      ${VJ.mapaHTML(p)}
      ${VJ.diasHTML(p)}
      ${RV.deViaje(p)}
      <section class="bloque" id="hoteles" ${sal.length && (p.incluye_hotel || sal.some(s => s.opciones.some(o => o.hoteles.length))) ? '' : 'hidden'}><h2>Dónde dormís</h2><div id="hot"></div></section>
      <section class="bloque" id="vuelos" ${sal.length ? '' : 'hidden'}><h2>Vuelos</h2><div id="vue"></div></section>
      ${d.itinerario && d.opcionales ? `<section class="bloque"><h2>Opcionales y gastos en destino</h2>${lista(d.opcionales, 'info', 'info')}</section>` : ''}
      <details class="bloque plega" id="info" ${innerWidth > 900 ? 'open' : ''}><summary><h2>Información importante</h2></summary>
        ${lista(d.importante || ['Tarifas sujetas a disponibilidad al momento de reservar.'], 'info', 'info')}
      </details>
    </div>
    <aside aria-label="Reservá este viaje"><div class="caja" id="caja"></div><p class="solo-lector" aria-live="polite" id="caja-vivo"></p></aside>
  </div>
  ${otros.length > 2 ? `<section class="fi-otros"><div class="envase"><div class="cab-seccion"><h2 class="titulo-k">También te puede interesar</h2><a class="enlace" href="#/buscar?region=${encodeURIComponent(p.region)}">Ver ${esc(NOMBRE_REGION[p.region] || p.region)} ${ic('flecha', 'ch')}</a></div>${V.riel(otros)}</div></section>` : ''}
  <div class="barra-cel" id="barra"></div>`;
  document.body.classList.add('con-barra');

  const pintarCal = () => {
    const el = document.getElementById('cal');
    if (!sal.length) { el.innerHTML = `<p class="suave">Ahora no hay salidas publicadas para este viaje. Escribinos y un asesor te cuenta si hay fechas nuevas.</p><a class="boton wa chico" target="_blank" rel="noopener" href="${WA('Hola, quiero fechas para ' + p.titulo)}">${ic('whatsapp')} Consultar fechas</a>`; return; }
    const delMes = sal.filter(s => mesDe(s.fecha) === estado.mes);
    el.innerHTML = `${meses.length > 1 ? `<div class="meses" role="group" aria-label="Mes de salida">${meses.map(m => { const ss = sal.filter(s => mesDe(s.fecha) === m); const mn = Math.min(...ss.map(s => (precioSalida(s) || {}).ars || Infinity)); return `<button class="mes ${m === estado.mes ? 'activo' : ''}" data-mes="${m}" aria-pressed="${m === estado.mes}"><b>${nombreMes(m)}</b><span class="${mn === minGlobal ? 'barato' : ''}">${isFinite(mn) ? 'desde ' + ars(mn) : 'Consultar precio'}</span></button>`; }).join('')}</div>` : ''}
      <div class="fechas">${delMes.map(s => { const pr = precioSalida(s); return `<button class="fecha ${s.id === estado.salida ? 'activa' : ''}" data-salida="${s.id}" aria-pressed="${s.id === estado.salida}"><span class="dia">${esc(cuandoSale(s))}</span>${s.vuelta ? `<span class="mini suave">Vuelve ${fechaCorta(s.vuelta)}</span>` : ''}<span class="pr ${pr && pr.ars === minGlobal ? 'barato' : ''}">${pr ? ars(pr.ars) : 'Consultar'}</span>${soloSingle(p, pr) ? '<span class="mini suave">en single</span>' : ''}</button>`; }).join('')}</div>
      <p class="mini suave" style="margin:12px 0 0">${notaBase(p)} ${plural(sal.length, 'salida publicada', 'salidas publicadas')}.</p>`;
    el.querySelectorAll('[data-mes]').forEach(b => b.onclick = () => { estado.mes = b.dataset.mes; const pri = sal.filter(s => mesDe(s.fecha) === estado.mes).reduce((a, b) => !a || valor(b) < valor(a) ? b : a, null); if (pri) { estado.salida = pri.id; estado.opcion = mejorOp(pri); } todo(); document.querySelector(`[data-mes="${estado.mes}"]`)?.focus(); });
    el.querySelectorAll('[data-salida]').forEach(b => b.onclick = () => { estado.salida = +b.dataset.salida; estado.opcion = mejorOp(sActual()); todo(); });
  };
  const pintarHot = () => {
    const s = sActual(); const el = document.getElementById('hot');
    if (!s) { el.innerHTML = '<p class="suave">Elegí una fecha para ver los hoteles.</p>'; return; }
    const ops = s.opciones, entrada = ops.some(esEntrada); document.querySelector('#hoteles h2').textContent = entrada ? 'Elegí tu entrada' : /cabina/i.test(ops[0].hoteles[0]?.nombre) ? 'Elegí tu cabina' : 'Dónde dormís';
    el.innerHTML = `${ops.length > 1 ? `<p class="chico suave" style="margin:0 0 10px">${entrada ? `Hay ${ops.length} entradas para esta fecha:` : `Hay ${ops.length} opciones para esta fecha:`}</p><div class="opciones-hotel">${ops.map((o, i) => `<button class="chip ${i === estado.opcion ? 'activo' : ''}" data-op="${i}">${entrada ? esc(o.hoteles[0].nombre) : `Opción ${i + 1}`} · ${ars((o.montos.DOUBLE || Object.values(o.montos)[0] || {}).ars)}</button>`).join('')}</div>` : ''}
      ${d.hoteles ? `<p class="chico suave" style="margin:0 0 10px">Hoteles previstos o similares:</p><ul class="lista-ic info" style="margin-bottom:16px">${d.hoteles.map(h => { const [c, ...r] = h.split(':'); return `<li>${icp('hotel')}<span><b>${esc(c)}</b>${r.length ? ': ' + esc(r.join(':')) : ''}</span></li>`; }).join('')}</ul>` : ''}
      <div class="hoteles">${(ops[estado.opcion] || ops[0]).hoteles.map(h => `<div class="hotel"><div class="h-noches">${h.noches ? `${h.noches}<small>${h.noches === 1 ? 'noche' : 'noches'}</small>` : icp('hotel')}</div><div class="info"><h3>${esc(h.nombre)}</h3><div class="datos-mini" style="margin-top:4px">${h.estrellas ? `<span class="estrellas" aria-label="${h.estrellas} estrellas">${ic('estrella').repeat(h.estrellas)}</span>` : ''}${h.regimen ? `<span>${icServicio(h.regimen)}${esc(h.regimen)}</span>` : ''}${h.destino ? `<span>${icp('lugar')}${esc(h.destino)}</span>` : ''}</div>${h.texto ? `<p>${esc(frases(h.texto))}</p>` : ''}</div></div>`).join('') || '<p class="suave">Hoteles previstos o similares: los confirma el asesor al reservar.</p>'}</div>`;
    el.querySelectorAll('[data-op]').forEach(b => b.onclick = () => { estado.opcion = +b.dataset.op; todo(); });
  };
  const pintarVue = () => {
    const s = sActual(); const el = document.getElementById('vue');
    if (!s || !s.vuelos.length) { el.innerHTML = `<p class="suave">${p.vuelo ? 'Los vuelos se confirman al reservar.' : 'Este viaje no incluye vuelos. Si querés, un asesor te los cotiza aparte.'}</p>`; return; }
    const eq = (s.equipaje || '').split(',');
    el.innerHTML = `<div class="vuelos">${s.vuelos.map(v => `<div class="pasaje"><div class="p-cuerpo"><p class="p-tipo">${esc(v.tipo)} · ${fechaLarga(v.sale && v.sale.slice(0, 10))}</p><div class="p-ruta"><div><div class="cod">${esc(v.ap1)}</div><div class="hs">${hora(v.sale)}</div><div class="mini suave">${esc(v.de)}</div></div><div class="p-via">${ic('avion')}</div><div><div class="cod">${esc(v.ap2)}</div><div class="hs">${hora(v.llega)}</div>${otroDia(v)}<div class="mini suave">${esc(v.a)}</div></div></div></div><div class="p-talon"><div><small>Aerolínea</small><b>${esc(v.aerolinea || 'A confirmar')}</b></div>${v.vuelo ? `<div><small>Vuelo</small><b>${esc(v.vuelo)}</b></div>` : ''}</div></div>`).join('')}</div>
      <div class="equipaje">${eq.includes('HAND') ? `<span class="servicio">${icp('bolso')}Artículo personal</span>` : ''}${eq.includes('CARRY_ON') ? `<span class="servicio">${icp('equipaje')}Valija de cabina (carry on)</span>` : ''}${eq.includes('CHECKED') || eq.includes('BAGGAGE') ? `<span class="servicio">${icp('equipaje')}Valija despachada</span>` : `<span class="servicio no">${ic('cruz')}Sin valija despachada</span>`}</div>`;
  };
  const pintarCaja = () => {
    const ae = document.activeElement; const fid = ae && document.getElementById('caja')?.contains(ae) ? (ae.id ? '#' + ae.id : null) : null;
    setTimeout(() => { const c = document.getElementById('caja'); if (fid && c) { const el = c.querySelector(fid); (el && !el.disabled ? el : c.querySelector('#c-mas:not([disabled])') || c.querySelector('[id^="c-hab"]'))?.focus(); } }, 0);
    const s = sActual(); const caja = document.getElementById('caja'); const barra = document.getElementById('barra');
    const dd = desde(p); const o = s && (s.opciones[estado.opcion] || s.opciones[0]);
    if (!o || !Object.keys(o.montos).length) { // sin salidas, o una salida publicada sin tarifa
      if (caja.closest('aside').classList.contains('abierta')) abrirCaja(false);
      caja.innerHTML = `<div class="et">Ahora no hay salidas publicadas</div><div class="monto">Consultá fechas</div><a class="boton primario ancho" target="_blank" rel="noopener" href="${WA('Hola, quiero consultar por ' + p.titulo)}">${ic('whatsapp')} Consultar por WhatsApp</a>`;
      barra.innerHTML = `<div><div class="et">Sin salidas publicadas</div><div class="monto">Consultá fechas</div></div><a class="boton primario chico" target="_blank" rel="noopener" href="${WA('Hola, quiero consultar por ' + p.titulo)}">Consultar</a>`; document.getElementById('caja-vivo').textContent = ''; return;
    }
    const habs = ORDEN_HAB.filter(h => o.montos[h]);
    if (!estado.tocada || !entran(o, estado.cuartos)) { estado.tocada = false; estado.cuartos = buscadas ? armarCuartos(o, buscadas) : [habs[0]]; } // si otra fecha u hotel no tiene esa combinación, se arma de nuevo
    const soloVuelo = tipoDe(p) === 'Solo vuelo'; const cu = estado.cuartos; const t = totalItem({ pid: p.id, salida: s.id, opcion: estado.opcion, cuartos: cu }); const { pers, total } = t; const varias = cuentaCuartos(cu).length > 1;
    const hab = cu.reduce((a, b) => o.montos[b].ars < o.montos[a].ars ? b : a); const m = o.montos[hab]; const cuotas = Math.min(...cu.map(h => o.montos[h].cuotas || 1));
    const otra = [cu[cu.length - 1], ...habs].find(h => entran(o, [...cu, h])); // la que se suma al tocar «Sumar otra habitación»
    const texto = `Hola, quiero consultar por ${p.titulo} (ID ${p.id}), salida ${cuandoSale(s)}, ${textoCuartos(cu)} para ${plural(pers, 'persona', 'personas')}.`;
    caja.innerHTML = `
      <div><div class="et">${varias ? 'Por persona, según la habitación, desde' : enBase(p, hab)}</div><div class="monto">${ars(m.ars)}</div>${m.usd ? `<div class="usd">o ${usd(m.usd)} en efectivo</div>` : ''}${cuotas > 1 ? `<div class="cuotas">Hasta ${cuotas} cuotas</div>` : ''}</div>
      <div class="selector"><label for="c-sal">Fecha de salida</label><select id="c-sal">${sal.map(x => `<option value="${x.id}" ${x.id === s.id ? 'selected' : ''}>${esc(conVuelta(x))}${sal.filter(y => y.fecha === x.fecha && y.vuelta === x.vuelta).length > 1 ? ' · ' + ars((precioSalida(x) || {}).ars || 0) : ''}</option>`).join('')}</select></div>
      ${s.opciones.length > 1 ? `<div class="selector"><label for="c-op">${s.opciones.some(esEntrada) ? 'Entrada' : esCabina(s) ? 'Cabina' : 'Hotel'}</label><select id="c-op">${s.opciones.map((x, i) => `<option value="${i}" ${i === estado.opcion ? 'selected' : ''}>${esc((x.hoteles[0] || {}).nombre || 'Opción ' + (i + 1))}${x.hoteles.length > 1 ? ` +${x.hoteles.length - 1}` : ''}</option>`).join('')}</select></div>` : ''}
      <div class="selector cuartos" role="group" aria-label="Habitaciones"><span class="cu-l">${soloVuelo ? 'Pasajeros' : cu.length > 1 ? 'Habitaciones' : 'Habitación'}</span>${cu.map((c, i) => `<div class="cuarto"><select id="c-hab${i}" data-cu="${i}" aria-label="Habitación ${i + 1}">${habs.map(h => `<option value="${h}" ${h === c ? 'selected' : ''} ${h !== c && !entran(o, cu.map((x, k) => k === i ? h : x)) ? 'disabled' : ''}>${soloVuelo ? `Pasajero ${i + 1}` : HAB[h][0]} · ${ars(o.montos[h].ars)}${HAB[h][1] > 1 ? ' c/u' : ''}</option>`).join('')}</select>${cu.length > 1 ? `<button data-sacar="${i}" aria-label="Sacar la habitación ${i + 1}, ${HAB[c][0].toLowerCase()}">${ic('cerrar', 'ch')}</button>` : ''}</div>`).join('')}
        ${cu.length < MAX_CUARTOS && otra ? `<button class="cu-mas" id="c-mas">${ic('mas', 'ch')} ${soloVuelo ? 'Sumar un pasajero' : 'Sumar otra habitación'}</button>` : ''}</div>
      ${buscadas && !estado.tocada && (buscadas !== pers || cu.length > 1) ? `<p class="mini aviso-pax">${buscadas === pers ? `Para ${plural(buscadas, 'persona', 'personas')} armamos ${textoCuartos(cu)}. Podés cambiarlo.` : `Buscaste para ${plural(buscadas, 'persona', 'personas')} y esto es para ${pers}. Con las habitaciones de esta salida no podemos armar la cantidad justa: consultanos.`}</p>` : ''}
      <div class="total"><span class="chico">Total ${plural(pers, 'persona', 'personas')}</span><b>${ars(total)}</b></div>
      ${p.se_compra ? `<button class="boton primario ancho" data-agregar>${ic('carrito')}<span>Reservar online${t.sena ? `<small>Con seña de ${ars(t.sena)}</small>` : '<small>Con el pago total</small>'}</span></button>
        <a class="boton wa ancho" target="_blank" rel="noopener" href="${WA(texto)}">${ic('whatsapp')} Consultar por WhatsApp</a>`
      : `<a class="boton primario ancho" target="_blank" rel="noopener" href="${WA(texto)}">${ic('whatsapp')} Consultar por WhatsApp</a>
        <a class="boton borde ancho" href="#/contacto?paquete=${p.id}&salida=${s.id}">${ic('mail')} Pedir cotización por mail</a>
        <p class="mini suave" style="margin:0;text-align:center">Este viaje se reserva con un asesor: te confirma lugares, precio y formas de pago.</p>`}
      <div class="asesor"><span class="av">${ic('usuario')}</span><span>¿Dudas con este viaje? Hablá con un asesor: <a class="enlace" href="tel:08102202222">0810 220 2222</a>, lunes a viernes de 9 a 20 y sábados de 9 a 18.</span></div>`;
    barra.innerHTML = `<div><div class="et">${fechaCorta(s.fecha)} · total ${plural(pers, 'persona', 'personas')}</div><div class="monto">${ars(total)}</div></div><a class="boton wa-ic" target="_blank" rel="noopener" href="${WA(texto)}" aria-label="Consultar por WhatsApp">${ic('whatsapp')}</a>${p.se_compra ? `<button class="boton primario chico" data-elegir>Reservar</button>` : `<a class="boton primario chico" target="_blank" rel="noopener" href="${WA(texto)}">${ic('whatsapp')} Consultar</a>`}`;
    MOV.total?.(caja, barra);
    document.getElementById('caja-vivo').textContent = `Total ${plural(pers, 'persona', 'personas')}: ${ars(total)}`;
    caja.querySelector('#c-sal').onchange = e => { estado.salida = +e.target.value; estado.opcion = mejorOp(sActual()); estado.mes = mesDe(sActual().fecha); todo(); };
    const cop = caja.querySelector('#c-op'); if (cop) cop.onchange = e => { estado.opcion = +e.target.value; pintarHot(); pintarCaja(); };
    const cambiar = c => { estado.tocada = true; estado.cuartos = c; pintarCaja(); };
    caja.querySelectorAll('[data-cu]').forEach(x => x.onchange = () => cambiar(cu.map((h, i) => i === +x.dataset.cu ? x.value : h)));
    caja.querySelectorAll('[data-sacar]').forEach(x => x.onclick = () => cambiar(cu.filter((_, i) => i !== +x.dataset.sacar)));
    caja.querySelector('#c-mas')?.addEventListener('click', () => cambiar([...cu, otra]));
    barra.querySelectorAll('[data-elegir]').forEach(b => b.onclick = () => abrirCaja(true));
    caja.insertAdjacentHTML('afterbegin', `<div class="caja-cab"><b>Elegí tu salida</b><button data-cerrar-caja aria-label="Cerrar">${ic('cerrar')}</button></div>`);
    caja.querySelector('[data-cerrar-caja]').onclick = () => abrirCaja(false);
    document.querySelectorAll('[data-agregar]').forEach(b => b.onclick = () => {
      abrirCaja(false);
      setCarrito([...carrito.filter(x => !(x.pid === p.id && x.salida === s.id)), { pid: p.id, salida: s.id, opcion: estado.opcion, cuartos: estado.cuartos }]);
      location.hash = '#/carrito';
    });
  };
  const abrirCaja = si => { const a = document.getElementById('caja').closest('aside'); a.classList.toggle('abierta', si); MOV.caja?.(a, si); if (si) { a.setAttribute('role', 'dialog'); a.setAttribute('aria-modal', 'true'); window._cerrarCaja = () => abrirCaja(false); } else { a.removeAttribute('role'); a.removeAttribute('aria-modal'); window._cerrarCaja = null; document.querySelector('#barra [data-elegir]')?.focus(); } document.body.style.overflow = si ? 'hidden' : ''; if (si) a.querySelector('select')?.focus(); };
  document.getElementById('caja').closest('aside').addEventListener('click', e => { if (e.target.tagName === 'ASIDE') abrirCaja(false); });
  $app.querySelectorAll('[data-foto]').forEach(b => b.onclick = () => verFotos(p, +b.dataset.foto, b));
  $app.querySelectorAll('[data-pdf]').forEach(b => b.onclick = () => b.dataset.pdf === 'salida' ? PDF.deSalida(b, p, sActual()) : PDF.dePaquete(b, p));
  const todo = () => { if (sActual()) document.getElementById('pdf-que').innerHTML = sActual().fecha ? `<b>Salida del ${fechaLarga(sActual().fecha)}</b> con sus ${[p.vuelo && 'vuelos', p.tipo !== 'Solo vuelo' && p.incluye_hotel && (esCabina(sActual()) ? 'cabinas' : 'hoteles')].filter(Boolean).join(', ') || 'opciones'} y precios.` : `<b>${esc(cuandoSale(sActual()))}</b>, con sus opciones y precios.`; pintarCal(); pintarHot(); pintarVue(); pintarCaja(); };
  todo(); $app.querySelectorAll('.riel').forEach(V.activarRiel); VJ.activarMapa($app, p); VJ.activarDias($app);
  $app.querySelectorAll('[data-ancla]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const sec = document.getElementById(a.dataset.ancla); if (sec.matches('details')) sec.open = true; sec.scrollIntoView({ behavior: MOV.quieto?.() ? 'auto' : 'smooth' }); sec.tabIndex = -1; sec.focus({ preventScroll: true }); }));
  const secs = [...$app.querySelectorAll('.bloque[id]')];
  const arriba = () => { if (!secs[0]?.isConnected) return removeEventListener('scroll', arriba); if (secs[0].getBoundingClientRect().top > innerHeight * .45) $app.querySelectorAll('[data-ancla]').forEach((a, i) => a.classList.toggle('activa', !i)); }; addEventListener('scroll', arriba, { passive: true }); arriba(); // antes de la primera sección manda «Resumen»
  const obs = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) $app.querySelectorAll('[data-ancla]').forEach(a => { const si = a.dataset.ancla === e.target.id; a.classList.toggle('activa', si); if (si) { const n = a.closest('nav'), c = n.scrollWidth > n.clientWidth ? n : n.parentElement; c.scrollTo({ left: c.scrollLeft + a.getBoundingClientRect().left - c.getBoundingClientRect().left - (c.clientWidth - a.offsetWidth) / 2, behavior: MOV.quieto?.() ? 'auto' : 'smooth' }); } }); }, { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach(s => obs.observe(s));
  if (q.ver) setTimeout(() => $app.querySelector(`[data-ancla="${q.ver}"]`)?.click(), 60); // después de que el router deje la página arriba
}

function carritoPag() {
  const items = carrito.map((it, i) => ({ it, i, t: totalItem(it) })).filter(x => x.t);
  if (!items.length) {
    $app.innerHTML = `<div class="envase pagina p-vacia">${avisoSacados()}<div class="vacio">${icp('valija')}<h1 class="titulo-k">Todavía no elegiste un viaje</h1><p class="suave">Elegí un paquete y una fecha. Algunos se reservan online; el resto, con un asesor.</p><a class="boton primario" href="#/buscar">Ver paquetes</a></div></div>`; return;
  }
  const total = items.reduce((a, x) => a + x.t.total, 0); const sena = senaDe(items);
  $app.innerHTML = `<div class="envase pagina">
    ${pasos(0)}${avisoSacados()}
    <div class="compra"><div>
      <h1 class="titulo-k" style="font-size:44px;margin-bottom:16px">Tu viaje</h1>
      ${items.map(({ it, i, t }) => `<div class="bloque item-carrito">${foto(t.p, '', false)}<div><a href="#/paquete/${t.p.id}?salida=${t.s.id}"><h3>${esc(t.p.titulo)}</h3></a>
        <div class="datos-mini" style="margin-top:8px"><span>${icp('agenda')}${esc(conVuelta(t.s))}</span><span>${icp('hotel')}${textoCuartos(t.c)}</span><span>${icp('gente')}${plural(t.pers, 'persona', 'personas')}</span></div>
        ${t.o.hoteles.length ? `<p class="mini suave" style="margin:8px 0 0">${t.o.hoteles.map(h => esc(h.nombre)).join(' · ')}</p>` : ''}</div>
        <div style="text-align:right">${cuentaCuartos(t.c).map(([h, n]) => `<div class="mini suave">${t.c.length > n ? HAB[h][0] + ': ' : ''}${ars(t.o.montos[h].ars)} × ${n * HAB[h][1]}</div>`).join('')}<div style="font-size:20px;font-weight:700">${ars(t.total)}</div><button class="enlace" style="background:none;border:0;margin-top:8px" data-quitar="${i}">${ic('basura', 'ch')} Quitar</button></div></div>`).join('')}
      <p class="chico suave">${ic('info', 'ch')} La disponibilidad y el precio se confirman al reservar. Mirá las condiciones en ${items.length > 1 ? 'la sección «Cómo se paga» de ' : ''}${items.map(({ t }) => `<a class="enlace" href="#/paquete/${t.p.id}?salida=${t.s.id}&ver=pagos">${items.length > 1 ? esc(t.p.titulo) : '«Cómo se paga»'}</a>`).join(', ')}.</p>
    </div>
    ${resumenHTML(items, total, sena, `<a class="boton primario ancho" href="#/compra/datos">Cargar mis datos ${ic('flecha', 'ch')}</a>`)}</div></div>`;
  $app.querySelectorAll('[data-quitar]').forEach(b => b.onclick = () => { MOV.fundir(() => { setCarrito(carrito.filter(x => x !== items.find(y => y.i === +b.dataset.quitar).it)); carritoPag(); }); });
}
function resumenHTML(items, total, sena, accion) {
  return `<aside class="resumen"><div class="caja" style="position:static">
    <h3>Resumen</h3>
    ${items.map(({ t }) => `<div class="linea-res"><span>${esc(t.p.titulo)}</span><b class="num">${ars(t.total)}</b></div>`).join('')}
    <div class="total"><span>Total</span><b>${ars(total)}</b></div>
    <div class="linea-res" data-hoy style="color:var(--rosa-osc);font-weight:600">${sena ? `<span>Para reservar (seña)</span><span class="num">${ars(sena)}</span>` : ''}</div><div class="mini suave" data-resto ${sena ? '' : 'hidden'}>El resto lo pagás antes de viajar, en la fecha que indica el paquete.</div>
    ${accion.replace(/(<(button|a) class="boton primario[\s\S]*?<\/\2>)/, `<div class="fija"><div class="fija-t"><small>Total</small><b>${ars(total)}</b></div>$1</div>`)}
    <div class="mini suave" data-seguro style="display:flex;gap:8px;align-items:center;justify-content:center">${ic('candado', 'ch')} <span>Todavía no pagás nada. El medio de pago lo elegís en el último paso.</span></div>
  </div></aside>`;
}
function pasos(n) {
  const t = ['Tu viaje', 'Tus datos', 'Pasajeros', 'Pago'];
  return `<ol class="pasos" aria-label="Pasos de la reserva" style="list-style:none;padding:0">${t.map((x, i) => `<li class="paso ${i < n ? 'hecho' : i === n ? 'actual' : ''}" ${i === n ? 'aria-current="step"' : ''}>${i < n ? `<a href="${['#/carrito', '#/compra/datos', '#/compra/pasajeros'][i]}"><i>${ic('check', 'ch')}</i>${x}<span class="solo-lector"> (hecho, volver)</span></a>` : `<i>${i + 1}</i>${x}`}</li>`).join('')}</ol>`;
}
function errorDe(i) {
  const v = i.value.trim(); let msj = '';
  if (i.type === 'checkbox') msj = i.checked ? '' : 'Para seguir, aceptá los términos y condiciones.';
  else if (!v) msj = 'Completá este dato.';
  else if (i.type === 'email' && !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v)) msj = 'Revisá el mail: tiene que ser como nombre@dominio.com.';
  else if (i.type === 'tel' && v.replace(/\D/g, '').length < 8) msj = 'Revisá el celular: con código de área, sin 0 ni 15.';
  else if (/^(dni|p\d+d)$/.test(i.name) && !/^[A-Z]{0,3}\d{7,11}$/i.test(v.replace(/[.\s-]/g, ''))) msj = 'Revisá el documento: de 7 a 8 números (DNI), 11 (CUIL) o el pasaporte.';
  else if (i.type === 'date' && v >= hoy) msj = 'La fecha de nacimiento tiene que ser anterior a hoy.';
  return msj;
}
function validar(f) {
  f.querySelectorAll('.cp, .op').forEach(c => c.classList.remove('error')); f.querySelectorAll('.msj').forEach(m => m.remove());
  let ok = true;
  f.querySelectorAll('input[required]').forEach(i => {
      const msj = errorDe(i);
      if (msj) { ok = false; const c = i.closest('.cp, .op'); const mid = i.id + '-err'; c.classList.add('error'); i.setAttribute('aria-invalid', 'true'); i.setAttribute('aria-describedby', mid); c.insertAdjacentHTML(c.classList.contains('op') ? 'afterend' : 'beforeend', `<span class="msj" id="${mid}" role="alert">${msj}</span>`); }
      else { i.removeAttribute('aria-invalid'); i.removeAttribute('aria-describedby'); }
    });
  if (!ok) f.querySelector('[aria-invalid=true]')?.focus();
  return ok;
}
function compra(paso) {
  if (!['datos', 'pasajeros', 'pago'].includes(paso)) return location.replace('#/compra/datos');
  const items = carrito.map((it, i) => ({ it, i, t: totalItem(it) })).filter(x => x.t);
  if (!items.length) { location.replace('#/carrito'); return; } // replace: si no, «atrás» vuelve acá y queda en un círculo
  const total = items.reduce((a, x) => a + x.t.total, 0); const sena = senaDe(items);
  const mia = CU.E.sesion ? { nombre: CU.E.nombre, apellido: CU.E.apellido, mail: CU.E.mail, tel: CU.E.tel } : {}, datos = { ...mia, ...Object.fromEntries(Object.entries(leerFicha('dt_datos') || {}).filter(([k, v]) => v || !mia[k])) }; const pax = items.reduce((a, x) => a + x.t.pers, 0);
  if (paso !== 'datos' && !(datos.mail && datos.nombre)) { location.replace('#/compra/datos'); return; }
  if (paso === 'pago' && datos.listoPax !== JSON.stringify(carrito)) { location.replace('#/compra/pasajeros'); return; }
  const campo = (id, et, tipo = 'text', extra = '', cls = '') => `<div class="cp ${cls}"><label for="${id}">${et}</label><input id="${id}" name="${id}" type="${tipo}" value="${esc(datos[id] || '')}" ${extra}></div>`;
  let cuerpo = '', n = 1, accion = '';
  if (paso === 'datos') {
    n = 1;
    cuerpo = `<div class="bloque"><h2>Tus datos</h2><p class="chico suave" style="margin-top:-6px">Para mandarte la confirmación y que tu asesor te contacte.</p><form class="form" id="f-paso" novalidate>
      ${campo('nombre', 'Nombre', 'text', 'required autocomplete="given-name"')}${campo('apellido', 'Apellido', 'text', 'required autocomplete="family-name"')}
      ${campo('mail', 'Mail', 'email', 'required autocomplete="email"')}${campo('tel', 'Celular', 'tel', 'required autocomplete="tel" placeholder="11 2345 6789"')}
      ${campo('dni', 'DNI o CUIL', 'text', 'required inputmode="numeric"')}
      <div class="cp"><label for="sucursal">Sucursal preferida (opcional)</label><select id="sucursal" name="sucursal"><option value="">Sin preferencia</option>${SUCURSALES.map(s => `<option ${datos.sucursal === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
    </form></div>`;
    accion = `<button class="boton primario ancho" form="f-paso">Seguir con los pasajeros ${ic('flecha', 'ch')}</button>`;
  } else if (paso === 'pasajeros') {
    n = 2;
    cuerpo = `<div class="bloque"><h2>Pasajeros</h2><p class="chico suave" style="margin-top:-6px">Tal como figuran en el DNI o pasaporte. Podés completarlos después con tu asesor.</p><form id="f-paso" novalidate>
      <label class="op" style="margin-bottom:14px"><input type="checkbox" name="despues" ${datos.despues ? 'checked' : ''}> Prefiero completar los pasajeros después con mi asesor</label>
      ${CU.E.sesion && CU.E.viajeros.length ? `<div class="usar" data-usar-caja><span>Guardados en tu cuenta:</span>${CU.E.viajeros.map((v, i) => `<button type="button" class="chip" data-usar="${i}">${ic('mas', 'ch')} ${esc(v.n)}</button>`).join('')}</div>` : ''}
      ${Array.from({ length: pax }, (_, i) => `<fieldset style="border:0;padding:0;margin:0 0 18px"><legend style="font-weight:600;margin-bottom:10px">Pasajero ${i + 1}${i === 0 ? ` <button type="button" class="enlace" data-copiar style="background:none;border:0;font-size:13px">Copiar mis datos</button>` : ''}</legend><div class="form">
        ${campo('p' + i + 'n', 'Nombre y apellido', 'text', 'required' + (i ? '' : ' autocomplete="name"'))}${campo('p' + i + 'd', 'DNI o pasaporte', 'text', 'required autocapitalize="characters" autocomplete="off" spellcheck="false"')}${campo('p' + i + 'f', 'Fecha de nacimiento', 'date', `required max="${hoy}"${i ? '' : ' autocomplete="bday"'}`)}<div class="cp"><label for="p${i}x">Nacionalidad</label><input id="p${i}x" name="p${i}x" value="${esc(datos['p' + i + 'x'] || 'Argentina')}"></div></div></fieldset>`).join('')}
    </form></div>`;
    accion = `<button class="boton primario ancho" form="f-paso">Ir al pago ${ic('flecha', 'ch')}</button><a class="enlace" style="justify-content:center" href="#/compra/datos">${ic('atras', 'ch')} Volver</a>`;
  } else if (paso === 'pago') {
    n = 3;
    cuerpo = `<div class="bloque"><h2>Pago</h2><form id="f-paso" novalidate>
      <h3 style="margin-bottom:10px">¿Cuánto pagás hoy?</h3>
      <div class="medios">
        ${sena ? `<label class="medio"><input type="radio" name="monto" value="sena" checked><span><b>Seña de ${ars(sena)}</b><br><span class="mini suave">Reservás tu lugar. El resto lo pagás antes de viajar, en la fecha que indica el paquete. Leé las condiciones, más abajo, antes de pagar.</span></span></label>` : ''}
        <label class="medio"><input type="radio" name="monto" value="total" ${sena ? '' : 'checked'}><span><b>Total de ${ars(total)}</b><br><span class="mini suave">Pagás todo hoy.</span></span></label>
      </div>
      <h3 style="margin:22px 0 10px">Medio de pago</h3>
      <div class="medios">
        <label class="medio"><input type="radio" name="medio" value="mp" checked>${icp('pago')}<span><b>Tarjeta de crédito o débito</b><br><span class="mini suave">Con Mercado Pago. Las cuotas disponibles las ves antes de pagar.</span></span></label>
        <label class="medio"><input type="radio" name="medio" value="transf">${icp('banco')}<span><b>Transferencia bancaria</b><br><span class="mini suave">Te mandamos los datos por mail.</span></span></label>
        <label class="medio"><input type="radio" name="medio" value="suc">${icp('local')}<span><b>En una sucursal</b><br><span class="mini suave">Pagás en efectivo o tarjeta en el local.</span></span></label>
      </div>
      <details class="cp" style="margin-top:18px"><summary class="enlace">¿Tenés un código de descuento?</summary><div style="display:flex;gap:8px;margin-top:8px"><input id="cupon" name="cupon" autocapitalize="characters" aria-label="Código de descuento" style="flex:1;min-width:0;width:100%"><button type="button" class="boton borde chico" data-cupon>Aplicar</button></div><span class="mini suave" data-cupon-msj></span></details>
      ${items.some(x => x.t.p.descripcion?.pagos) ? '<p class="mini suave" style="margin:18px 0 0">Estas son las condiciones que publica cada paquete. Si algo no coincide con el medio de pago que elegiste, te lo confirma un asesor.</p>' : ''}
      ${[...new Set(items.map(x => x.t.p))].filter(p => p.descripcion?.pagos).map((p, _, ps) => `<section class="cond"><h3>Condiciones de pago${ps.length > 1 ? `: ${esc(p.titulo)}` : ' del paquete'}</h3><ul>${p.descripcion.pagos.map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>`).join('')}
      <label class="op tyc" style="margin-top:14px"><input type="checkbox" required name="tyc" id="tyc"><span>Leí y acepto los <a class="enlace" href="#/ayuda/terminos" target="_blank">términos y condiciones</a> y las condiciones del paquete.</span></label>
    </form></div>`;
    accion = `<button class="boton primario ancho" form="f-paso">${ic('candado')} <span data-pagar>Pagar ${sena ? 'seña de ' + ars(sena) : ars(total)}</span></button><p class="mini suave" data-nota style="margin:0;text-align:center">En la maqueta no se cobra: acá se abre Mercado Pago.</p><a class="enlace" style="justify-content:center" href="#/compra/pasajeros">${ic('atras', 'ch')} Volver</a>`;
  }
  $app.innerHTML = `<div class="envase pagina">${pasos(n)}${avisoSacados()}<div class="compra"><div>${cuerpo}</div>${resumenHTML(items, total, sena, accion)}</div></div>`;
  const f = document.getElementById('f-paso');
  if (paso === 'pago') {
    const actualizar = () => {
      const esSena = f.monto.value === 'sena', medio = f.medio.value; const importe = ars(esSena ? sena : total);
      document.querySelector('[data-pagar]').textContent = medio === 'mp' ? `Pagar ${esSena ? 'seña de ' : ''}${importe.replace(' ', '\u00a0')}` : medio === 'transf' ? 'Reservar y transferir' : 'Reservar y pagar en sucursal';
      document.querySelector('[data-nota]').textContent = medio === 'mp' ? 'En la maqueta no se cobra: acá se abre Mercado Pago.' : medio === 'transf' ? 'Te mandamos los datos para transferir por mail.' : 'Pagás en el local con tu número de reserva.';
      document.querySelector('[data-hoy]').innerHTML = `<span>${medio === 'mp' ? 'Pagás hoy' : 'A pagar'} (${esSena ? 'seña' : 'total'})</span><span class="num">${importe}</span>`;
      const fi = document.querySelector('.fija-t'); if (fi) fi.innerHTML = esSena ? `<small>Seña · total ${ars(total)}</small><b>${importe}</b>` : `<small>Total</small><b>${importe}</b>`;
      document.querySelector('[data-resto]').hidden = !esSena; document.querySelector('[data-seguro]').hidden = medio !== 'mp'; document.querySelector('[data-seguro] span').textContent = 'El pago con tarjeta se hace en Mercado Pago.';
    };
    f.addEventListener('change', actualizar); actualizar();
  }
  const cop = f.querySelector('[data-copiar]'); if (cop) cop.onclick = () => { f.p0n.value = `${datos.nombre || ''} ${datos.apellido || ''}`.trim(); f.p0d.value = datos.dni || ''; };
  f.querySelectorAll('[data-usar]').forEach(b => b.onclick = () => { const v = CU.E.viajeros[+b.dataset.usar], libre = Array.from({ length: pax }, (_, i) => i).find(i => !f['p' + i + 'n'].value.trim()); if (libre == null) return aviso('Ya están todos los pasajeros.'); f['p' + libre + 'n'].value = v.n; f['p' + libre + 'f'].value = v.nac || ''; b.disabled = true; f['p' + libre + 'd'].focus(); });
  if (f.despues) { const caja = f.querySelector('[data-usar-caja]'); if (caja) f.despues.addEventListener('change', () => { caja.hidden = f.despues.checked; }); const ver = () => f.querySelectorAll('fieldset').forEach(x => { x.hidden = f.despues.checked; }); f.despues.addEventListener('change', ver); ver(); }
  const cb = f.querySelector('[data-cupon]'); if (cb) cb.onclick = () => { f.querySelector('[data-cupon-msj]').textContent = f.cupon.value ? 'Todavía no hay códigos cargados en esta maqueta.' : 'Escribí el código.'; };
  let mandado = false; // un segundo clic no puede confirmar otra vez, ya con el carrito vacío
  f.addEventListener('submit', e => {
    e.preventDefault(); if (mandado) return;
    const saltar = f.despues && f.despues.checked;
    if (!saltar && !validar(f)) return;
    const nuevo = { ...datos }; new FormData(f).forEach((v, k) => nuevo[k] = v); if (paso === 'pasajeros') { nuevo.despues = saltar; nuevo.listoPax = JSON.stringify(carrito); } guardar('dt_datos', nuevo);
    if (paso === 'datos') location.hash = '#/compra/pasajeros';
    else if (paso === 'pasajeros') location.hash = '#/compra/pago';
    else {
      mandado = true; const { nombre, apellido, mail, tel, dni, sucursal, despues } = nuevo;
      guardar('dt_ultima', { items: carrito, total, sena, monto: nuevo.monto, medio: nuevo.medio, nro: 'DT-' + String(Date.now()).slice(-6), datos: { nombre, mail, despues } });
      guardar('dt_datos', { nombre, apellido, mail, tel, dni, sucursal }); // para la próxima quedan los datos de contacto, no los de los pasajeros
      setCarrito([]); location.replace('#/listo');
    }
  });
}
function listo() {
  const u = leerFicha('dt_ultima');
  if (!u || !Array.isArray(u.items) || !u.datos) { location.replace('#/'); return; }
  const it = u.items.map(x => x && totalItem(x)).filter(Boolean); const pagoYa = !u.medio || u.medio === 'mp';
  $app.innerHTML = `<div class="envase pagina"><div class="bloque ok" style="max-width:720px;margin:24px auto">
    <div class="circ ${pagoYa ? '' : 'pend'}">${ic(pagoYa ? 'check' : 'reloj')}</div>
    <p class="volanta">Reserva ${esc(u.nro)} · de prueba</p>
    <h1 class="titulo-k" style="font-size:48px">${pagoYa ? `¡Listo, ${esc(u.datos.nombre || '')}! Así se ve un pago aprobado` : `¡Listo, ${esc(u.datos.nombre || '')}! Falta el pago`}</h1>
    <p class="suave" style="max-width:540px;margin:12px auto">${pagoYa ? `Te mandamos el comprobante a <b>${esc(u.datos.mail || 'tu mail')}</b>. Un asesor revisa tu reserva y te escribe con los próximos pasos.` : u.medio === 'transf' ? `Te mandamos a <b>${esc(u.datos.mail || 'tu mail')}</b> los datos para transferir. El lugar se confirma cuando se acredita el pago.` : `Acercate a la sucursal que te quede cómoda con este número de reserva. El lugar se confirma cuando pagás. <a class="enlace" href="#/sucursales">Ver direcciones</a>`}</p>
    <div style="text-align:left;margin:24px 0;border-top:1px solid var(--borde);padding-top:16px">${it.map(t => `<div class="linea-res"><span><b>${esc(t.p.titulo)}</b><br><span class="mini suave">${esc(conVuelta(t.s))} · ${plural(t.pers, 'persona', 'personas')}</span></span><span>${ars(t.total)}</span></div>`).join('')}
      <div class="linea-res" style="border-top:1px dashed var(--borde);margin-top:8px;padding-top:10px"><span>${pagoYa ? 'Pagado hoy' : 'A pagar'} (${u.monto === 'total' ? 'total' : 'seña'})</span><b>${ars(u.monto === 'total' ? u.total : u.sena)}</b></div></div>
    <h3 style="margin-bottom:12px">Qué sigue</h3>
    <ol style="text-align:left;max-width:520px;margin:0 auto 24px;color:var(--gris);font-size:15px;display:grid;gap:6px">${pagoYa ? '' : `<li>${u.medio === 'transf' ? 'Transferís con los datos que te llegaron por mail y respondés ese mail con el comprobante.' : 'Pagás en la sucursal.'}</li>`}<li>Tu asesor te contacta${u.monto === 'total' ? '' : ' y arma el plan de pagos'}.</li>${u.datos.despues ? '<li>Completás los datos de los pasajeros.</li>' : ''}<li>Antes de salir te mandamos la documentación del viaje.</li></ol>
    <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="boton wa" target="_blank" rel="noopener" href="${WA('Hola, hice la reserva ' + u.nro)}">${ic('whatsapp')} Escribirle a mi asesor</a><a class="boton borde" href="#/">Volver al inicio</a></div>
  </div></div>`;
}
const SUCURSALES = SU.NOMBRES;
const AYUDA = { 'preguntas-frecuentes': ['Preguntas frecuentes', 'Cómo se reserva, cómo se paga, qué documentos llevar y qué pasa si tenés que cancelar.'], arrepentimiento: ['Botón de arrepentimiento', 'El formulario para cancelar una compra online y sus plazos.'], terminos: ['Términos y condiciones', 'Las condiciones generales de contratación.'], privacidad: ['Política de privacidad', 'Qué datos te pedimos, para qué los usamos y cómo pedir que los borremos.'], 'defensa-del-consumidor': ['Defensa del consumidor', 'Los enlaces y datos de contacto oficiales.'] };
/* borrador hecho con lo que ya dice la web; lo que dice «Falta» lo pasa el equipo */
const FALTA = t => `<span class="falta-dato">Falta: ${t}</span>`;
const PREGUNTAS = [
  ['¿Cómo reservo?', 'Algunos paquetes se reservan online: elegís fecha, hotel y habitación, cargás tus datos y pagás. El resto se reserva con un asesor, por WhatsApp, por teléfono o en una <a class="enlace" href="#/sucursales">sucursal</a>. Cada viaje te muestra la opción que tiene.'],
  ['¿Qué incluye el precio?', 'Depende del paquete. En «Qué incluye» ves lo que está y lo que no. El precio es por persona, compartiendo habitación doble, salvo que la fecha o la habitación que elijas diga otra cosa.'],
  ['¿Puedo pagar en cuotas?', 'Muchos paquetes tienen cuotas, y la cantidad figura en cada uno. En la selección <a class="enlace" href="#/buscar?cat=Argentina%20en%2012%20cuotas%20sin%20inter%C3%A9s">Argentina en 12 cuotas</a> son hasta 12 sin interés.', 'con qué tarjetas y bancos, y si hay cuotas en dólares.'],
  ['¿Qué es la seña?', 'Es el primer pago, con el que reservás tu lugar. El importe lo ves al elegir la fecha, y las condiciones, en «Cómo se paga». En algunos paquetes la seña no se devuelve: leelo antes de pagar.'],
  ['¿Qué pasa después de reservar?', 'Te llega un mail con los datos de la reserva y un asesor te escribe con los próximos pasos.', 'quién confirma el lugar, en qué plazo y cuándo llega la documentación.'],
  ['¿Quién nos acompaña en una salida grupal?', 'Algunas salen con acompañante desde Argentina si se llega a un mínimo de pasajeros. En otras, el guía te espera en destino. Fijate en «Quién te acompaña», dentro del viaje; si no figura, preguntale a un asesor.'],
  ['¿Qué documentos necesito?', 'Depende del destino. Mirá «Información importante» en tu viaje.', 'la página de documentación para salir del país, revisada.'],
  ['¿Y si tengo que cancelar?', 'Se aplican las condiciones de tu paquete.', 'las políticas de cancelación, revisadas por Legales.'],
  ['¿Cómo sé que le estoy pagando a DeTurista?', 'Ante la duda, antes de pagar llamá al <a class="enlace" href="tel:08102202222">0810 220 2222</a>, de lunes a viernes de 9 a 20 y los sábados de 9 a 18.', 'los mails y cuentas oficiales de cobranza.'],
];
function ayuda(k) {
  const [t, x] = AYUDA[k]; const faq = k === 'preguntas-frecuentes';
  $app.innerHTML = `<header class="ay-cab"><div class="envase"><p>Ayuda</p><h1 class="titulo-k">${t}</h1><p class="bajada">${x}</p></div></header><div class="envase ayuda"><nav aria-label="Ayuda">${Object.entries(AYUDA).map(([i, [n]]) => `<a href="#/ayuda/${i}" ${i === k ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</nav><div>${faq ? `<p class="falta"><b>Borrador.</b> Lo revisan el equipo y Legales antes de publicar la web.</p><div class="preguntas">${PREGUNTAS.map(([p, r, f]) => `<details><summary><h2>${p}</h2></summary><p>${r}</p>${f ? FALTA(f) : ''}</details>`).join('')}</div>` : '<p class="falta"><b>Falta el texto.</b> Lo pasa el equipo (o Legales) antes de publicar la web.</p>'}<a class="boton oscuro" href="#/contacto">Hablar con un asesor ${ic('flecha', 'ch')}</a></div></div>`;
}
function contacto(q) {
  const p = porId[q.paquete];
  $app.innerHTML = `<div class="co-fondo">${imagen(p ? fotoDe(p) : (FOTOS['Machu Picchu'] || [])[0], '100vw', true)}</div><div class="envase pagina p-contacto"><div class="compra">
    <div class="co-lado"><p class="volanta">Pedí tu cotización</p><h1 class="titulo-k">Hablemos de tu viaje</h1>
    <section class="co-ahora" aria-labelledby="co-t"><h2 id="co-t">Si preferís hablar ahora</h2>
      <div class="co-botones"><a class="boton wa" target="_blank" rel="noopener" href="${WA('Hola, quiero consultar por un viaje')}">${ic('whatsapp')} WhatsApp</a><a class="boton borde" href="#/sucursales">${ic('sucursal')} Ir a una sucursal</a></div>
      <p class="mini suave"><a class="enlace" href="tel:08102202222">0810 220 2222</a>, de lunes a viernes de 9 a 20 y los sábados de 9 a 18. También en <a class="enlace" href="mailto:info@deturista.com">info@deturista.com</a></p></section>
    </div><div class="bloque"><div class="co-form"><h2>O dejanos tu consulta</h2><p class="suave">Te responde un asesor de DeTurista por mail o WhatsApp.</p>
    <form class="form" id="f-cont" novalidate style="margin-top:16px">
      <div class="cp"><label for="cn">Nombre y apellido</label><input id="cn" required autocomplete="name"></div>
      <div class="cp"><label for="ct">Celular</label><input id="ct" type="tel" required autocomplete="tel"></div>
      <div class="cp todo"><label for="cm">Mail</label><input id="cm" type="email" required autocomplete="email"></div>
      <div class="cp"><label for="cf">¿Cuándo querés viajar?</label><input id="cf" placeholder="Ej.: enero, o una fecha"></div>
      <div class="cp"><label for="cv">¿Cuántos viajan?</label><input id="cv" type="number" min="1" max="20" inputmode="numeric"></div>
      <div class="cp todo"><label for="cx">¿Qué viaje te interesa?</label><textarea id="cx" rows="4">${p ? esc(`Quiero cotizar ${p.titulo} (ID ${p.id})${q.salida ? (s => s?.fecha ? ', salida ' + fechaLarga(s.fecha) : s?.cuando ? ', ' + s.cuando : '')(p.salidas.find(s => s.id === +q.salida)) : ''}.`) : ''}</textarea></div>
      <div class="todo"><button class="boton primario">Enviar consulta</button></div>
    </form></div></div>
  </div></div>`;
  document.getElementById('f-cont').addEventListener('submit', e => { e.preventDefault(); if (!validar(e.target)) return; $app.querySelector('.co-form').innerHTML = `<div class="ok" role="status"><div class="circ">${ic('check')}</div><h2 tabindex="-1" class="titulo-k" style="font-size:40px">¡Gracias por escribirnos!</h2><p class="suave"><b>Es una maqueta: no se mandó nada.</b> En la web, un asesor te escribe por mail o WhatsApp. Si es urgente, llamá al <a class="enlace" href="tel:08102202222">0810 220 2222</a>.</p><a class="boton borde" href="#/">Volver al inicio</a></div>`; $app.querySelector('.ok h2').focus(); MOV.tilde?.($app.querySelector('.ok')); });
}
function noEncontrada(viaje) {
  const [t, x, b] = viaje ? ['Este viaje ya no está publicado', 'Mirá otros paquetes o preguntale a un asesor si vuelve a salir.', `<a class="boton primario" href="#/buscar">Ver paquetes</a><a class="boton wa" target="_blank" rel="noopener" href="${WA('Hola, busco un viaje que ya no veo publicado en la web')}">${ic('whatsapp')} Preguntar por WhatsApp</a>`]
    : ['No encontramos esta página', 'Puede que el enlace esté mal escrito o que la hayamos movido. Buscá un destino o volvé al inicio.', '<a class="boton primario" href="#/buscar">Buscar un destino</a><a class="boton borde" href="#/">Volver al inicio</a>'];
  $app.innerHTML = `<div class="envase pagina p-vacia"><div class="vacio">${icp('todos')}<h1 class="titulo-k">${t}</h1><p class="suave">${x}</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">${b}</div></div></div>`;
}

/* ---------- hoja (menú y filtros en celular) ---------- */
function abrirHoja(html, etiqueta = 'Menú') {
  window._volverFoco = document.activeElement;
  const h = document.getElementById('hoja'); h.innerHTML = `<div class="panel" role="dialog" aria-modal="true" aria-label="${etiqueta}">${html}</div>`; h.hidden = false; document.body.style.overflow = 'hidden'; MOV.hojaAbre?.(h);
  h.onclick = e => { if (e.target === h || e.target.closest('[data-cerrar]') || e.target.closest('a')) cerrarHoja(); };
  h.querySelector('button, a, input')?.focus();
}
function cerrarHoja() { const h = document.getElementById('hoja'); const abierta = !h.hidden; MOV.hojaCierra?.(h); h.hidden = true; h.innerHTML = ''; document.body.style.overflow = ''; if (abierta && window._volverFoco?.isConnected) window._volverFoco.focus(); }
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (window._cerrarCaja) window._cerrarCaja(); else cerrarHoja(); }
  if (e.key !== 'Tab') return;
  const cont = !document.getElementById('hoja').hidden ? document.querySelector('#hoja .panel') : document.querySelector('aside.abierta .caja');
  if (!cont) return;
  const fs = [...cont.querySelectorAll('a[href], button:not([disabled]), input, select, summary')].filter(x => x.offsetParent);
  if (!fs.length) return; const a = fs[0], z = fs[fs.length - 1];
  if (e.shiftKey && document.activeElement === a) { z.focus(); e.preventDefault(); } else if (!e.shiftKey && document.activeElement === z) { a.focus(); e.preventDefault(); } else if (!cont.contains(document.activeElement)) { a.focus(); e.preventDefault(); }
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-accion]'); if (!b) return;
  if (b.dataset.accion === 'menu') abrirHoja(`<div class="cab"><span class="logo"><span class="sr">DeTurista</span></span><button data-cerrar aria-label="Cerrar">${ic('cerrar')}</button></div><nav class="menu-cel"><a href="${CU.E.sesion ? '#/cuenta' : '#/ingresar'}">${ic('usuario')}${CU.E.sesion ? `Mi cuenta (${esc(CU.E.nombre)})` : 'Iniciar sesión'}</a>${GRUPOS.map(([g, ls]) => `<h3>${g}</h3>${ls.map(([t, u, i]) => `<a href="${u}">${icp(i)}${t}</a>`).join('')}`).join('')}<h3>Más</h3>${EXTRAS.map(([t, u, i]) => `<a href="${u}">${icp(i)}${t}</a>`).join('')}<a href="#/contacto">${ic('tel')}Contacto</a><a href="#/carrito">${ic('carrito')}Tu viaje</a></nav><a class="boton wa ancho" style="margin-top:16px" target="_blank" rel="noopener" href="${WA('Hola, quiero consultar por un viaje')}">${ic('whatsapp')} Escribinos por WhatsApp</a>`);
  if (b.dataset.accion === 'filtros') {
    abrirHoja(`<div class="cab"><h2 class="titulo-k" style="font-size:32px">Filtrar</h2><button data-cerrar aria-label="Cerrar">${ic('cerrar')}</button></div><div class="filtros" style="display:block;position:static;box-shadow:none;padding:0;max-height:none">${window._filtrosHTML}</div><button class="boton primario ancho" data-cerrar style="margin-top:12px;position:sticky;bottom:0">Ver ${plural(window._nRes || 0, 'paquete', 'paquetes')}</button>`);
    const h = document.getElementById('hoja'); h.querySelector('.panel').setAttribute('aria-label', 'Filtros');
    const navegar = u => { if (mismoHash(u)) return; window._mismoListado = true; window._reabrir = true; cerrarHoja(); location.hash = u; };
    if (window._focoHoja) { const n = window._focoHoja; window._focoHoja = null; [...h.querySelectorAll('.filtro label')].find(x => x.dataset.t === n || x.textContent.replace(/\d+$/, '').trim() === n)?.querySelector('input')?.focus(); }
    h.querySelectorAll('[data-ir]').forEach(x => x.addEventListener(x.tagName === 'INPUT' ? 'change' : 'click', () => { window._focoHoja = x.closest('label')?.textContent.replace(/\d+$/, '').trim(); navegar(x.dataset.ir); }));
    const rg = h.querySelector('[data-rango]'); if (rg) { let t; const de = location.hash, valor = h.querySelector('[data-valor]');
      const aplicar = () => { const u = window._filtrosLink({ max: +rg.value >= +rg.max ? '' : rg.value }); if (location.hash !== de || mismoHash(u)) return; if (rg.closest('#hoja')) return navegar(u); window._mismoListado = true; location.hash = u; }; // si la hoja ya se cerró, filtra sin volver a abrirla
      rg.addEventListener('input', () => { valor.textContent = ars(+rg.value); clearTimeout(t); t = setTimeout(aplicar, 700); });
    }
  }
});
function aviso(t) { document.querySelector('.toast')?.remove(); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.innerHTML = t; document.body.appendChild(d); setTimeout(() => d.remove(), 3500); }

/* el paisaje del pie acompaña a lo que se está mirando */
let vuelta = Math.floor(Math.random() * SILUETAS.claves.length);
function paisajeDe(partes, q) {
  const p = partes[0] === 'paquete' && porId[+partes[1]]; const t = quitarTildes(p ? p.titulo + ' ' + p.destinos.join(' ') : partes[0] === 'buscar' ? (q.q || '') : partes[1] || ''); const reg = p ? p.region : q.region;
  const k = [[/estambul|capadocia|turquia/, 'turquia'], [/japon|tokio|kioto|osaka/, 'japon'], [/rio de janeiro|buzios|brasil/, 'rio'], [/salta|jujuy|cafayate|purmamarca|norte/, 'norte'], [/buenos aires/, 'ciudad'], [/cordoba|sierras|merlo|carlos paz/, 'sierras'], [/bariloche|calafate|ushuaia|perito|glaciar|patagonia/, 'patagonia'], [/santorini|grecia|mykonos/, 'costa']].find(([e]) => e.test(t))?.[1] || { Caribe: 'caribe', Europa: 'europa', Brasil: 'rio', 'Sudamérica': 'norte', 'Exóticos': 'japon', Argentina: 'patagonia', 'Norteamérica': 'ciudad', Experiencias: 'ciudad' }[reg];
  return k;
}
const paisajePie = (partes, q) => SILUETAS.poner(paisajeDe(partes, q) || (/^(carrito|compra|listo)$/.test(partes[0]) ? 'europa' : SILUETAS.claves[vuelta++ % SILUETAS.claves.length]));

/* el pie arranca con el color de lo último que hay en la página, para que la silueta salga de ahí y no de una franja blanca */
function fondoDelPie() {
  const fin = $app.getBoundingClientRect().bottom, propio = getComputedStyle($app).backgroundColor; let c = /, 0\)$|transparent/.test(propio) ? '#fff' : propio;
  for (const e of $app.querySelectorAll('*')) { if (e.offsetWidth < innerWidth - 24 || e.closest('dialog, svg')) continue; const r = e.getBoundingClientRect(); if (Math.abs(r.bottom - fin) > 4) continue; const b = getComputedStyle(e); if (b.position !== 'absolute' && b.position !== 'fixed' && !/, 0\)$|transparent/.test(b.backgroundColor)) c = b.backgroundColor; }
  document.getElementById('pie').style.setProperty('--fondo-pie', c);
}
new ResizeObserver(() => fondoDelPie()).observe($app);

/* ---------- router ---------- */
const TITULO = document.title; // el del inicio, el de index.html
/* la dirección la puede escribir cualquiera: lo que no tiene la forma esperada se ignora */
function limpiarQ(q) {
  const forma = { mes: /^\d{4}-(0[1-9]|1[0-2])$/, max: /^\d{1,12}$/, noches: /^\d{1,3}-\d{1,3}$/, pax: /^[1-8]$/, que: /^(vuelos|hoteles|traslados)$/, salida: /^\d+$/, paquete: /^\d+$/, ver: /^(incluye|pagos|info)$/ };
  for (const k in forma) if (k in q && !forma[k].test(q[k])) delete q[k];
  if (q.region && !REGIONES.includes(q.region)) { q.q ||= q.region; delete q.region; }
  return q;
}
/* a qué altura estaba cada pantalla del historial, para volver ahí con «atrás» */
history.scrollRestoration = 'manual'; const alturas = new Map(); let entrada = null;
const anotarAltura = () => { if (entrada) alturas.set(entrada, { y: scrollY, n: verHasta }); };
function router() {
  const h = location.hash.slice(1) || '/'; const corte = h.indexOf('?');
  const camino = corte < 0 ? h : h.slice(0, corte); const q = limpiarQ(Object.fromEntries(new URLSearchParams(corte < 0 ? '' : h.slice(corte + 1))));
  const partes = camino.split('/').filter(Boolean); if (partes[1] in {}) partes[1] = '-'; // «constructor» o «toString» existen en cualquier objeto
  const vuelve = alturas.get(history.state?.dt); entrada = history.state?.dt || Date.now() + '-' + Math.random(); if (!history.state?.dt) history.replaceState({ dt: entrada }, '');
  verHasta = vuelve?.n || 12; window._cerrarCaja = null;
  document.body.classList.remove('con-barra'); document.body.classList.toggle('leyendo', partes[0] === 'revista' && !!RV.porNota[partes[1]]); document.body.classList.toggle('en-compra', /^(compra|carrito)/.test(camino.replace(/^\//, ''))); cerrarHoja();
  document.querySelector('.toast')?.remove(); pintarEncabezado(); paisajePie(partes, q);
  if (!vuelve && !window._mismoListado) { // qué le interesa: solo cuando entra, no al volver con «atrás» ni al tocar un filtro
    const p = partes[0] === 'paquete' && porId[+partes[1]], n = partes[0] === 'revista' && RV.porNota[partes[1]], gr = q.cat === 'Salidas Grupales';
    if (p) GUSTOS.anotar(p.region, 2, p.categorias.includes('Salidas Grupales') ? 1 : 0, p.id); else if (n) GUSTOS.anotar(n.region, 2); else if (partes[0] === 'buscar' && (q.region || gr)) GUSTOS.anotar(q.region, 3, gr ? 3 : 0);
  }
  if (!partes.length) home(q);
  else if (partes[0] === 'buscar') listado(q);
  else if (partes[0] === 'paquete') ficha(+partes[1], q);
  else if (/^(vuelos|hoteles|traslados)$/.test(partes[0])) SV.pagina($app, partes[0], q, tarjeta, V);
  else if (partes[0] === 'carrito') carritoPag();
  else if (partes[0] === 'compra') compra(partes[1] || 'datos');
  else if (partes[0] === 'listo') listo();
  else if (partes[0] === 'sucursales') SU.pagina($app);
  else if (partes[0] === 'contacto') contacto(q);
  else if (partes[0] === 'cuenta') { if (CU.E.sesion) $app.innerHTML = CU.pagina(partes[1]); else location.replace('#/ingresar'); }
  else if (partes[0] === 'ingresar') $app.innerHTML = CU.ingreso();
  else if (partes[0] === 'mobile') MUESTRA.pagina($app);
  else if (partes[0] === 'mundo') GL.pagina($app);
  else if (partes[0] === 'equipo') PDF.pagina($app);
  else if (partes[0] === 'giftcards' || (partes[0] === 'ayuda' && partes[1] === 'giftcards')) GC.pagina($app);
  else if (partes[0] === 'quienes-somos' || (partes[0] === 'ayuda' && partes[1] === 'quienes-somos')) EQ.pagina($app);
  else if (partes[0] === 'ayuda' && (!partes[1] || AYUDA[partes[1]])) ayuda(partes[1] || 'preguntas-frecuentes');
  else if (partes[0] === 'revista' && US[partes[1]]) US[partes[1]]($app);
  else if (partes[0] === 'revista' && partes[1] === 'videos') $app.innerHTML = RV.videos();
  else if (partes[0] === 'revista' && partes[1] === 'newsletter') { $app.innerHTML = RV.newsletter(); RV.activarNews(); }
  else if (partes[0] === 'revista' && (!partes[1] || RV.porNota[partes[1]])) $app.innerHTML = partes[1] ? RV.pagina(partes[1]) : RV.indice();
  else noEncontrada();
  const t = /^(vuelos|hoteles|traslados)$/.test(partes[0]) ? SV.titulo(partes[0], q) : partes[0] === 'cuenta' ? CU.titulo(partes[1]) : partes[0] === 'ingresar' ? 'Iniciar sesión' : partes[0] === 'mobile' ? 'Versión app' : partes[0] === 'revista' && partes[1] === 'videos' ? 'Videos de Detupaper' : { buscar: q.region ? { Caribe: 'Paquetes al Caribe', Europa: 'Viajes a Europa', 'Exóticos': 'Viajes a destinos exóticos', Brasil: 'Paquetes a Brasil', 'Sudamérica': 'Paquetes a Sudamérica', Argentina: 'Paquetes por Argentina', 'Norteamérica': 'Viajes a Norteamérica', Experiencias: 'Viajes a recitales, festivales y deporte' }[q.region] : q.q ? `Viajes a ${q.q}` : q.cat || 'Paquetes', paquete: (porId[+partes[1]] || {}).titulo, carrito: 'Tu viaje', compra: 'Reserva', listo: 'Tu reserva', sucursales: 'Sucursales en CABA, Pilar, La Plata, Córdoba, Paraná y Mendoza', contacto: 'Contacto', mundo: 'Mapa de destinos', giftcards: 'Giftcards para regalar un viaje', equipo: 'Armador de PDF', ayuda: (AYUDA[partes[1] || 'preguntas-frecuentes'] || [])[0], revista: { ustedes: 'Ustedes', resenas: 'Reseñas' }[partes[1]] || (RV.porNota[partes[1]] || {}).titulo || 'Detupaper, revista de viajes' }[partes[0]];
  document.title = !partes.length ? TITULO : (partes[0] === 'ayuda' && partes[1] === 'quienes-somos' || partes[0] === 'quienes-somos' ? 'Quiénes somos' : t || (partes[0] === 'paquete' ? 'Este viaje ya no está publicado' : 'No encontramos esta página')) + ' | DeTurista.com';
  if (!window._mismoListado) { if (!vuelve) window.scrollTo({ top: 0, behavior: 'instant' }); if (window._yaEntro) $app.focus({ preventScroll: true }); window._yaEntro = true; } // al abrir la web el foco arranca arriba: así aparece «Saltar al contenido»
  if (vuelve) window.scrollTo({ top: vuelve.y, behavior: 'instant' });
  window._mismoListado = false; anotarAltura(); fondoDelPie(); V.activarVideos($app); RV.activarCinta($app); GL.limpiar(); EQ.limpiar();
  const pn = $app.querySelector('.pp-nav'), pa = pn?.querySelector('[aria-current]'); if (pa) pn.scrollLeft = pa.offsetLeft - pn.offsetLeft - (pn.clientWidth - pa.offsetWidth) / 2;
}
if (!document.querySelector('.wa-flot')) document.body.insertAdjacentHTML('beforeend', `<a class="wa-flot" target="_blank" rel="noopener" href="${WA('Hola, quiero consultar por un viaje')}" aria-label="Escribinos por WhatsApp">${ic('whatsapp')}</a>`);
pintarPie(); SILUETAS.pie(document.getElementById('pie-borde'));
new IntersectionObserver(([e]) => document.querySelector('.wa-flot').classList.toggle('oculto', e.isIntersecting)).observe(document.getElementById('pie'));
let yAntes = 0; const verWa = () => { const baja = scrollY > yAntes + 4, sube = scrollY < yAntes - 4; if (scrollY < 420 || baja) document.body.classList.add('arriba'); else if (sube) document.body.classList.remove('arriba'); yAntes = scrollY; }; // en el celular aparece al subir, para no tapar lo que se lee
const verEnc = () => { const e = document.getElementById('encabezado'); if (scrollY > 220) e.classList.add('baja'); else if (scrollY < 60) e.classList.remove('baja'); }; // al bajar, los íconos de las secciones se pliegan
addEventListener('scroll', () => { verWa(); verEnc(); anotarAltura(); }, { passive: true }); verWa();
/* el carrito cambió en otra pestaña */
addEventListener('storage', e => { if (e.key !== 'dt_carrito') return; carrito = leerCarrito(); pintarEncabezado(); if (/^#\/(carrito|compra)/.test(location.hash)) router(); });
addEventListener('hashchange', () => MOV.pasar(router));
/* la nota a pantalla completa: Cerrar o Escape vuelven a donde estabas; la línea rosa marca cuánto falta */
let previo = ''; addEventListener('hashchange', e => { previo = new URL(e.oldURL).hash || '#/'; }, true);
const cerrarNota = () => { if (previo && !/^#\/revista\/(?!ustedes|resenas|newsletter|videos)/.test(previo)) history.back(); else location.hash = '#/revista'; };
document.addEventListener('click', e => { if (e.target.closest?.('.pp-cerrar') && !e.metaKey && !e.ctrlKey) { e.preventDefault(); cerrarNota(); } });
addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('leyendo') && !document.querySelector('dialog[open], .hoja:not([hidden])')) cerrarNota(); });
addEventListener('scroll', () => { const b = document.querySelector('.pp-barra i'), n = b && document.querySelector('article[class^="pp-"]'); if (n) b.style.transform = `scaleX(${Math.max(0, Math.min(1, scrollY / (n.offsetTop + n.offsetHeight - innerHeight)))})`; }, { passive: true });
CU.alRepintar(() => { const y = scrollY; router(); scrollTo({ top: y, behavior: 'instant' }); }); const MUESTRA = window.MUESTRA_APP(UTIL);
MOV.pasar(router); POP.arrancar();
})();

/* la reserva que empieza en la app sigue acá con cabecera de app; lo que la app ya tiene se abre allá */
if (new URLSearchParams(location.search).has('app')) {
  document.body.classList.add('en-app');
  document.body.insertAdjacentHTML('afterbegin', `<header class="ea-cab"><button type="button" class="redondo" aria-label="Volver">${ic('atras')}</button><b>Tu reserva</b></header>`);
  document.querySelector('.ea-cab button').onclick = () => history.back();
  const seguir = () => { if (!/^#\/(carrito|compra|listo|ayuda|contacto)/.test(location.hash)) location.replace('app.html' + (location.hash || '#/')); };
  addEventListener('hashchange', seguir); seguir();
}
