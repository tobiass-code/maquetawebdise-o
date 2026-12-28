/* Pone los paquetes en condiciones de mostrarse, sin tocar datos.js (que es la copia del catálogo). Corre antes que todo lo demás, en la web y en la app.
   Con la API nueva, cada uno de estos arreglos tendría que ser un campo bien cargado: ver BACKEND.md. */
(() => {
const D = window.DATOS, hoy = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Argentina/Buenos_Aires' });

/* 1. Los eventos se publican sin fecha de salida: la fecha sale del texto de cada paquete. Lo que ya pasó no se muestra */
const TERMINO = { 2172: '2026-12-26', 2240: '2026-12-06', 2261: '2026-12-13', 2277: '2026-11-08', 2303: '2026-12-06', 2306: '2026-10-24', 2310: '2026-10-21', 2312: '2026-11-29', 2313: '2026-11-14', 2318: '2026-12-10', 2309: '2027-02-25', 2316: '2027-03-14', 2317: '2027-02-05', 2331: '2027-02-04' };
const CUANDO = { 2309: ['2027-02-25', '25 de febrero de 2027'], 2316: ['2027-03-12', '12 al 14 de marzo de 2027'], 2317: ['2027-02-05', '5 de febrero de 2027'], 2331: ['2027-02-04', '4 de febrero de 2027'] }; // por paquete
const PARTIDO = { 27814: ['2027-10-04', '4 de octubre · Canadá'], 27815: ['2027-10-10', '10 de octubre · España'], 27816: ['2027-10-16', '16 de octubre · Fiyi'] }; // por salida: los tres de Los Pumas
D.paquetes = D.paquetes.filter(p => !(TERMINO[p.id] < hoy));

/* 2. Títulos y bajadas: tildes, mayúsculas sueltas y signos que quedaron colgados */
const TITULO = { 1179: 'Paquete a Ushuaia y El Calafate', 1414: 'Paquete a Bayahibe - La Romana all inclusive', 1718: 'Salida Grupal, Europa con todo resuelto: 8 países en 26 días', 1962: 'Paquete a Búzios', 2214: 'Paquete a Ushuaia', 2217: 'Paquete a Puerto Madryn con avistaje de ballenas', 2231: 'Costa do Sauípe all inclusive', 2260: 'Paquete combinado: Nueva York y Miami', 2011: 'Paquete combinado: Disney y Miami', 2271: 'Paquete Nueva York y Punta Cana', 2337: 'Paquete Fly & Drive por Argentina', 2388: 'Experiencia Bodega Sottano en Mendoza', 2412: 'Vuelos por Argentina, verano 2027', 1085: 'Vuelos a Cancún', 2291: 'Salida Grupal Acompañada: Canadá y sus auroras boreales' };
const BAJADA = { 1085: 'Vuelos a Cancún por 7 noches. Cupos confirmados, con carry on incluido.', 2151: 'Salida grupal con alojamiento con desayuno, aéreos confirmados, traslados, excursiones y asistencia al viajero.', 2201: '7 noches de alojamiento con desayuno recorriendo San José, Arenal, Monteverde y Manuel Antonio.', 2381: 'Travesía en trekking, a elección: Cruce de los Andes o Valle de las Lágrimas.', 2387: 'Travesía a caballo, a elección: Cruce de los Andes (Paso Piuquenes) o Valle de las Lágrimas (avión de los uruguayos).', 1414: 'Hotelería all inclusive en Bayahibe, aéreos y traslados.', 1684: 'Alojamiento all inclusive en las mejores playas de Dominicana, vuelos y traslados.', 2214: 'Alojamiento con desayuno, aéreos, traslados, excursión y asistencia al viajero.', 2342: 'Con la mejor conexión', 2139: 'Aéreos, traslados, alojamiento all inclusive y de regalo la excursión a Johnny Cay, Manglares y Haynes Cay.', 2145: 'La perla del Caribe: 8 días y 7 noches all inclusive, con traslados y aéreos.', 2211: 'Un recorrido premium por Alemania, Austria, Bosnia y Herzegovina y Croacia, con vuelos, hoteles céntricos y visitas.', 2213: 'Un recorrido categoría Primera por Alemania, Bélgica, Holanda y Francia, con vuelos, visitas y hoteles bien ubicados.', 2287: 'Alojamiento con desayuno, entrada al partido y traslados al estadio.', 2331: 'Alojamiento, entrada al show y traslados.' };
const PALABRAS = [[/\bBuzios\b/g, 'Búzios'], [/\bRio de Janeiro\b/g, 'Río de Janeiro'], [/\bCuracao\b/g, 'Curazao'], [/\bExcursion\b/g, 'excursión'], [/\bCorazon\b/g, 'corazón'], [/\bSan Martin\b/g, 'San Martín'], [/\bSauipe\b/g, 'Sauípe'], [/\bImbassai\b/g, 'Imbassaí'], [/\bParis\b/g, 'París'], [/\bPeten\b/g, 'Petén'], [/\bXian y Shangai\b/g, 'Xi’an y Shanghái'], [/\bNueva york\b/g, 'Nueva York'], [/\bSao Paulo\b/g, 'San Pablo'],
  [/\bdias\b/g, 'días'], [/\bconexion\b/g, 'conexión'], [/\bpension\b/g, 'pensión'], [/\bubicacion\b/g, 'ubicación'], [/incluídos/g, 'incluidos'], [/\bPagálo\b/g, 'Pagalo'], [/\bAbona en\b/g, 'Aboná en'], [/\bElige\b/g, 'Elegí'], [/\bDescubre\b/g, 'Descubrí'], [/ ú (?=[Hh]o)/g, ' u '], [/ ó /g, ' o '], [/\ball inclusive\b/gi, 'all inclusive'], [/\bSALIDAS\b/g, 'Salidas'],
  [/\bIncuyen\b/g, 'Incluyen'], [/\bcarryon\b/g, 'carry on'], [/\bLagrimas\b/g, 'Lágrimas'], [/\bSao Miguel\b/g, 'São Miguel'], [/\bSan Jose\b/g, 'San José'], [/\bguía locales\b/g, 'guías locales'], [/D['´]ajuda/gi, 'd’Ajuda'], [/(Grupal)\. /g, '$1: '], [/(Grupal)-(?=\S)/g, '$1: '], [/,(?=[a-záéíóú])/g, ', '], [/\.{2}(?!\.)/g, '.'],
  [/\s+([,.])/g, '$1'], [/(\w)-\s/g, '$1: '], [/ & /g, ' y '], [/\s{2,}/g, ' ']];
const prolijo = t => PALABRAS.reduce((a, [x, y]) => a.replace(x, y), String(t || '')).replace(/2026 y 2027/g, '2027').trim();

/* 3. Frases con una fecha límite que ya pasó («ventana de ventas al 30/10», «hasta el 28/09») */
const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const limite = l => { const a = l.match(/(?:ventas al|hasta(?: el)?|antes del) (\d{1,2})\/(\d{1,2})(?:\/(?:20)?(\d\d))?/i), b = l.match(/(?:hasta(?: el)?|antes del) (\d{1,2}) de (\w+)(?: de)? (20\d\d)/i); return a ? `20${a[3] || 26}-${a[2].padStart(2, 0)}-${a[1].padStart(2, 0)}` : b && MES.includes(b[2].toLowerCase()) ? `${b[3]}-${String(MES.indexOf(b[2].toLowerCase()) + 1).padStart(2, 0)}-${b[1].padStart(2, 0)}` : null; };
const VISA = /visa/i; // lo migratorio no se esconde aunque venza: lo tiene que revisar el equipo

/* 4. Lo que el texto dice que incluye manda sobre las marcas del catálogo, que a veces quedaron sin tildar */
const EN_TEXTO = { incluye_excursiones: /^(?!traslado).*(excursi[oó]n|city tour)/i, incluye_asistencia: /asistencia (al viajero|en viaje|m[eé]dica)/i, incluye_traslado: /^traslados? /i, vuelo: /^pasajes? a[eé]reo/i };
const NO_INCLUYE = { incluye_asistencia: /^asistencia (al viajero|m[eé]dica)\.?$/i }, SIN_EXCURSIONES = [2287, 2309, 2316, 2317, 2331];
const TIPO = { 1506: 'Paquete', 2072: 'Paquete', 2250: 'Crucero', 2219: 'Crucero', 2315: 'Crucero', 2342: 'Solo vuelo', 1085: 'Solo vuelo', 1992: 'Solo vuelo', 2361: 'Solo vuelo', 2362: 'Solo vuelo', 2412: 'Solo vuelo', 2376: 'Crucero', 2377: 'Crucero', 2379: 'Crucero', 2333: 'Paquete', 2402: 'Paquete' };
const CIUDAD = { 'Rio De Janeiro': 'Río de Janeiro', Cordoba: 'Córdoba', Bogota: 'Bogotá', 'Mexico City': 'Ciudad de México', 'Puerto Iguazu': 'Puerto Iguazú', Tocumen: 'Panamá', Istanbul: 'Estambul', Athens: 'Atenas', London: 'Londres', Rome: 'Roma', Lisbon: 'Lisboa', Imbassai: 'Imbassaí' };
const AEREA = { Jetsmart: 'JetSmart', Gol: 'GOL', 'SKY Airline': 'Sky Airline' }, REGIMEN = { 'All Inclusive': 'All inclusive', 'Con Desayuno': 'Con desayuno', 'Media Pensión': 'Media pensión', 'Pensión Completa': 'Pensión completa', 'Sin Pensión': 'Sin comidas' };
const ZARPA = { 28725: ['2027-02-27', '2027-03-08'], 28728: ['2027-02-18', '2027-02-27'], 28729: ['2027-03-23', '2027-04-01'], 28733: ['2027-02-08', '2027-02-18'] }; // cruceros sin vuelo: la fecha está en la página del paquete, no en la API
const dias = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);

D.paquetes.forEach(p => {
  p.titulo = TITULO[p.id] || prolijo(p.titulo).replace(/[\s.!-]+$/, ''); p.subtitulo = BAJADA[p.id] || prolijo(p.subtitulo);
  p.tipo = TIPO[p.id] || p.tipo;
  const d = p.descripcion || {};
  for (const k in d) if (k !== 'itinerario') { d[k] = d[k].filter(l => VISA.test(l) || !(limite(l) < hoy) || !limite(l)); if (!d[k].length) delete d[k]; }
  for (const k in EN_TEXTO) if (!p[k] && (d.incluye || []).some(l => EN_TEXTO[k].test(l))) p[k] = true;
  for (const k in NO_INCLUYE) if ((d.no_incluye || []).some(l => NO_INCLUYE[k].test(l))) p[k] = false; // si el texto dice que no va, no va
  if (SIN_EXCURSIONES.includes(p.id)) p.incluye_excursiones = false;
  const pasar = (de, a, rx, f = x => x) => { const l = (d[de] || []).filter(x => rx.test(x)); if (!l.length) return; d[de] = d[de].filter(x => !rx.test(x)); if (!d[de].length) delete d[de]; d[a] = [...l.map(f), ...(d[a] || [])]; };
  pasar('importante', 'pagos', /^\W*condiciones de financiaci[oó]n:/i, x => x.replace(/^.*?:\s*/, '')); pasar('hoteles', 'importante', /^itinerario sujeto/i);
  if (p.id === 2345) { d.intro = ['Diversión, compras y playa en familia, entre Orlando y Miami.']; d.importante = d.importante.map(x => x.replace(/^(Pasaporte vigente\.)-.*/, '$1')); }
  if (p.id === 2250) { p.incluye_hotel = true; d.pagos = ['El plazo para pagarlo en cuotas ya cerró. Un asesor te confirma cómo se paga ahora.']; }
  p.salidas.forEach(s => {
    const c = PARTIDO[s.id] || CUANDO[p.id]; if (!s.fecha && c) { s.evento = c[0]; s.cuando = c[1]; }
    if (ZARPA[s.id]) [s.fecha, s.vuelta] = ZARPA[s.id];
    if (p.id === 2250) { s.fecha = '2027-01-23'; s.vuelta = '2027-02-09'; } // están en su propio texto
    const vs = s.vuelos || []; vs.forEach(v => { v.de = CIUDAD[v.de] || v.de; v.a = CIUDAD[v.a] || v.a; v.aerolinea = AEREA[v.aerolinea] || v.aerolinea; });
    /* el primer tramo del regreso a veces viene como «Escala» */
    const o = [...vs].sort((a, b) => (a.sale || '').localeCompare(b.sale || '')), iv = o.findIndex(v => v.tipo === 'Vuelta'), ant = o[iv - 1];
    if (iv > 0 && ant.tipo === 'Escala' && dias(ant.llega, o[iv].sale) < 1 && o[iv - 2] && dias(o[iv - 2].llega, ant.sale) > 1) { ant.tipo = 'Vuelta'; o[iv].tipo = 'Escala'; }
    s.opciones.forEach(x => x.hoteles.forEach(q => { q.regimen = REGIMEN[q.regimen] || q.regimen; q.destino = CIUDAD[q.destino] || q.destino; q.nombre = String(q.nombre || '').replace(/^🎟️\s*/u, ''); }));
  });
  /* las noches de las salidas que quedan, cuando las de los hoteles dan el viaje completo */
  const v = p.salidas.filter(s => s.fecha > hoy && s.vuelta > s.fecha), n = [...new Set(v.flatMap(s => s.opciones.map(o => o.hoteles.reduce((a, q) => a + (+q.noches || 0), 0))))].filter(Boolean).sort((a, b) => a - b);
  if (p.tipo === 'Solo vuelo') p.noches = ''; else if (n.length && Math.abs(Math.min(...v.map(s => dias(s.fecha, s.vuelta))) - n[0]) <= 1) p.noches = n.join(',');
});
})();
