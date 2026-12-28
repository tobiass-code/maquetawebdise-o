/* Vuelos, hoteles y traslados sueltos para la portada, sacados de los paquetes publicados: las rutas que vuelan las próximas salidas (con aerolínea y escalas),
   los hoteles que se ofrecen y los traslados que ya incluyen. Nada inventado: como el precio suelto todavía no existe, la card invita a elegir fechas.
   Cuando se conecte el motor de reservas, estas listas salen de ahí y las cards suman el precio. */
window.PRODUCTOS = h => {
const { P, LINDO, esc, ic, ars, plural, imagen, FOTOS, salidasVigentes, desde, fechaCorta, REGIONES } = h;
const TODO = ['vuelos', 'hoteles', 'traslados'];
/* la ciudad de cada aeropuerto, como la dice quien viaja */
const CIUDAD = { GIG: 'Río de Janeiro', IGR: 'Iguazú', IST: 'Estambul', LHR: 'Londres', LGW: 'Londres', AUA: 'Aruba', BRC: 'Bariloche', BER: 'Berlín', PRG: 'Praga', ICN: 'Seúl', CAI: 'El Cairo', CUR: 'Curazao', GUA: 'Ciudad de Guatemala', BOG: 'Bogotá', JNB: 'Johannesburgo', ARN: 'Estocolmo', FRA: 'Frankfurt', DEL: 'Delhi', PTY: 'Panamá', NAP: 'Nápoles', FCO: 'Roma', ATH: 'Atenas', BKK: 'Bangkok', PEK: 'Beijing' };
const LINEA = { Jetsmart: 'JetSmart', Gol: 'GOL' };
const lindo = d => LINDO[d] || d, sumar = (m, k, n = 1) => m.set(k, (m.get(k) || 0) + n), mayor = m => [...m].sort((a, b) => b[1] - a[1]).map(x => x[0]);
const foto = (d, turno = 0) => { const l = FOTOS[d]; return l && l[turno % l.length]; };

/* los tramos hasta la primera ciudad donde se queda (una espera de más de 20 h ya es una parada, no una escala) */
function ida(s) {
  const vs = s.vuelos || [], i = vs.findIndex(v => v.tipo === 'Vuelta'), t = i < 0 ? vs : vs.slice(0, i);
  const c = t.findIndex((v, k) => t[k + 1] && (Date.parse(t[k + 1].sale) - Date.parse(v.llega)) / 36e5 > 20); return c < 0 ? t : t.slice(0, c + 1);
}
const deReg = x => { const r = mayor(x.regs).find(r => r !== 'Experiencias'); return r || 'Europa'; };
let listo;
function datos() {
  if (listo) return listo; const V = new Map(), H = new Map(), T = new Map();
  for (const p of P) for (const s of salidasVigentes(p)) {
    const t = ida(s), fin = t.at(-1);
    if (fin && s.fecha) {
      const ciudad = CIUDAD[fin.ap2] || lindo(fin.a), de = t[0].de === 'Cordoba' ? 'Córdoba' : lindo(t[0].de);
      if (!V.has(ciudad)) V.set(ciudad, { tipo: 'vuelos', id: 'v-' + ciudad, ciudad, regs: new Map(), de: new Map(), lineas: new Map(), fechas: new Set(), paq: new Set(), esc: 9, prox: null, solo: null }); const x = V.get(ciudad);
      sumar(x.regs, p.region); sumar(x.de, de); t.forEach(v => sumar(x.lineas, LINEA[v.aerolinea] || v.aerolinea)); x.fechas.add(s.fecha); x.paq.add(p.id); x.esc = Math.min(x.esc, t.length - 1);
      if (!x.prox || s.fecha < x.prox.fecha) x.prox = { fecha: s.fecha, vuelta: s.vuelta, de };
      if (/^vuelos/i.test(p.titulo)) x.solo = p; // el único que hoy se vende como vuelo solo: ese sí tiene precio
    }
    for (const o of s.opciones) {
      const hs = o.hoteles.filter(x => x.destino && +x.estrellas && x.noches), lugares = [...new Set(hs.map(x => lindo(x.destino)))];
      for (const x of hs) {
        const ciudad = lindo(x.destino), nombre = x.nombre.replace(/[^\p{L}\p{N}\s.,&'’()+-]/gu, ' ').replace(/^Paquete en /i, '').replace(/\s*-\s*ADULTS ONLY/i, ' (solo adultos)').replace(/\s+-\s+Aruba$/, '').replace(/\s+/g, ' ').trim();
        if (/^(GP|crucero|excursi)|tribuna|admission|entrada/i.test(nombre)) continue; const k = nombre.toLowerCase() + '|' + ciudad;
        if (!H.has(k)) H.set(k, { tipo: 'hoteles', id: 'h-' + k, nombre, ciudad, estrellas: +x.estrellas, regimen: new Map(), regs: new Map(), paq: new Set() }); const y = H.get(k); sumar(y.regs, p.region); y.paq.add(p.id); if (x.regimen) sumar(y.regimen, x.regimen);
      }
      if (p.incluye_traslado && fin && lugares.length === 1) {
        const l = lugares[0]; if (!T.has(l)) T.set(l, { tipo: 'traslados', id: 't-' + l, ciudad: l, regs: new Map(), aer: new Map(), paq: new Set() }); const y = T.get(l); sumar(y.regs, p.region); sumar(y.aer, fin.ap2 + '|' + (CIUDAD[fin.ap2] || lindo(fin.a))); y.paq.add(p.id);
      }
    }
  }
  const cerrar = (m, peso) => { const l = [...m.values()]; l.forEach(x => { x.reg = deReg(x); x.peso = peso(x); }); return l.sort((a, b) => b.peso - a.peso); };
  listo = { vuelos: cerrar(V, x => x.fechas.size), hoteles: cerrar(H, x => x.paq.size * 10 + x.estrellas), traslados: cerrar(T, x => x.paq.size) };
  for (const t of TODO) { const van = {}; listo[t].forEach(x => { x.f = foto(x.ciudad, van[x.ciudad] = (van[x.ciudad] ?? -1) + 1); }); listo[t] = listo[t].filter(x => x.f); }
  return listo;
}
/* de a una por ciudad, para que no salgan cinco hoteles seguidos del mismo lugar */
const turnar = l => { const m = new Map(); l.forEach(x => m.set(x.ciudad, [...(m.get(x.ciudad) || []), x])); const g = [...m.values()], r = []; for (let i = 0; r.length < l.length; i++) g.forEach(a => a[i] && r.push(a[i])); return r; };
const deRegion = (t, r) => turnar(datos()[t].filter(x => x.reg === r));
const regiones = t => REGIONES.filter(r => datos()[t].some(x => x.reg === r));
/* parecidos a lo que miró: misma ciudad primero, después la misma región */
function parecidos(t, vistos) {
  const ult = vistos.slice(0, 4), punt = x => ult.reduce((a, v, i) => a + (4 - i) * ((v.destinos.includes(x.ciudad) || x.paq.has(v.id) ? 3 : 0) + (x.reg === v.region ? 2 : 0)), 0);
  return turnar(datos()[t].map(x => [punt(x), x]).filter(x => x[0]).sort((a, b) => b[0] - a[0]).map(x => x[1])).slice(0, 8);
}
const elegidos = t => turnar(datos()[t].filter(x => x.reg !== 'Argentina')).slice(0, 8);

/* ---------- cards ---------- */
const REGIMEN = { 'All Inclusive': 'All inclusive', 'Con Desayuno': 'Desayuno', 'Media Pensión': 'Media pensión', 'Pensión Completa': 'Pensión completa', 'Sin Pensión': 'Sin comidas' };
const escalas = n => n ? plural(n, 'escala', 'escalas') : 'Directo';
const enLista = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' y ' + l.at(-1) : l[0] || '';
const url = x => { const q = new URLSearchParams(); if (x.tipo === 'vuelos') { q.set('desde', x.prox.de); q.set('hasta', x.ciudad); q.set('ida', x.prox.fecha); if (x.prox.vuelta > x.prox.fecha) q.set('vuelta', x.prox.vuelta); else q.set('tramo', 'ida'); } else if (x.tipo === 'hoteles') { q.set('hasta', x.ciudad); q.set('hotel', x.nombre); } else { const [ap, c] = mayor(x.aer)[0].split('|'); q.set('desde', `Aeropuerto de ${c} (${ap})`); q.set('hasta', x.ciudad); } return `#/${x.tipo}?${q}`; };
function ficha(x) {
  if (x.tipo === 'vuelos') { const l = mayor(x.lineas); return { t: `Vuelos a ${x.ciudad}`, pin: ['vuelo', `Desde ${enLista(mayor(x.de))}`], d: [['Próximo', fechaCorta(x.prox.fecha)], ['Fechas', x.fechas.size], [x.esc ? 'Mínimo' : 'Hay', escalas(x.esc)]], trae: l.slice(0, 2).join(' · ') + (l.length > 2 ? ` +${l.length - 2}` : ''), cta: 'Ver vuelos' }; }
  if (x.tipo === 'hoteles') return { t: x.nombre, pin: ['lugar', x.ciudad], d: [['Categoría', `${x.estrellas} <span aria-label="estrellas">★</span>`], ['Régimen', REGIMEN[mayor(x.regimen)[0]] || 'A elegir']], trae: `En ${plural(x.paq.size, 'paquete nuestro', 'paquetes nuestros')}`, cta: 'Ver hotel' };
  const [ap, c] = mayor(x.aer)[0].split('|'); return { t: `Traslado a ${x.ciudad}`, pin: ['traslado', `Aeropuerto de ${c}`], d: [['Aeropuerto', ap], ['Lo incluyen', plural(x.paq.size, 'paquete', 'paquetes')]], trae: 'Del aeropuerto al hotel', cta: 'Ver traslado' };
}
const tres = d => `<dl class="tres">${d.map(([t, v]) => `<div><dt>${t}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const precio = x => x.solo ? `<div class="pre"><small>Por persona, desde</small><b>${ars(desde(x.solo).ars)}</b></div>` : `<div class="pre pre-f"><b>Precio a consultar</b><small>Según las fechas que elijas</small></div>`;
const enlace = x => x.solo ? `#/paquete/${x.solo.id}` : url(x);
const fotoP = (x, tam) => `<div class="foto con-foto reg-${x.reg}">${imagen(x.f, tam)}${x.tipo === 'hoteles' ? `<div class="marcas"><span class="sello">${esc(x.ciudad)}</span></div>` : x.tipo === 'vuelos' && !x.esc ? '<div class="marcas"><span class="sello">Directo</span></div>' : ''}</div>`;
function tarjeta(x) {
  const f = ficha(x), u = enlace(x);
  return `<article class="tarjeta tar-p"><a class="foto-link" href="${esc(u)}" tabindex="-1" aria-hidden="true">${fotoP(x, '(max-width:900px) 76vw, 300px')}</a>
    <div class="cuerpo"><h3><a href="${esc(u)}">${esc(f.t)}</a></h3><p class="fl-pin">${icp(f.pin[0])}${esc(f.pin[1])}</p>${tres(f.d)}<p class="tar-trae">${esc(f.trae)}</p>
      <div class="pie-card">${precio(x)}<a class="boton oscuro chico" href="${esc(u)}" aria-label="${f.cta}: ${esc(f.t)}">${f.cta} ${ic('flecha', 'ch')}</a></div></div></article>`;
}
/* la misma ficha, para el carrusel grande */
function cinta(x, i) {
  const f = ficha(x), u = enlace(x);
  return `<article class="fl-card" data-i="${i}">${fotoP(x, '330px')}<div class="fl-cuerpo"><h3><a href="${esc(u)}">${esc(f.t)}</a></h3><p class="fl-pin">${icp(f.pin[0])}${esc(f.pin[1])}</p>${tres(f.d)}<div class="pie-card">${precio(x)}<a class="redondo negro" href="${esc(u)}" aria-label="${f.cta}: ${esc(f.t)}">${ic('flecha')}</a></div></div></article>`;
}
/* textos de la portada en cada pestaña */
const TXT = {
  vuelos: { uno: 'vuelo', mas: 'vuelos', cuenta: ['destino', 'destinos'], volanta: 'Las rutas de nuestras próximas salidas', donde: 'Vuelos por destino', par: 'Vuelos parecidos', rec: 'Vuelos recomendados', porque: 'Los destinos con más fechas', arg: 'Vuelos por Argentina', argV: 'Para llegar rápido a cualquier punta del país', todos: 'Buscar otro vuelo', nota: 'Rutas y aerolíneas de las salidas publicadas. El precio aparece cuando se conecte el buscador.' },
  hoteles: { uno: 'hotel', mas: 'hoteles', cuenta: ['hotel', 'hoteles'], volanta: 'Los que usamos en nuestros paquetes', donde: 'Hoteles por destino', par: 'Hoteles parecidos', rec: 'Hoteles recomendados', porque: 'Los que más elegimos para los paquetes', arg: 'Hoteles por Argentina', argV: 'De la montaña a las cataratas', todos: 'Buscar otro hotel', nota: 'La foto es del destino, no del hotel. Las fotos del hotel y el precio llegan cuando se conecte el buscador.' },
  traslados: { uno: 'traslado', mas: 'traslados', cuenta: ['destino', 'destinos'], volanta: 'Del aeropuerto al hotel', donde: 'Traslados por destino', par: 'Traslados parecidos', rec: 'Traslados recomendados', porque: 'Los que más incluyen los paquetes', arg: 'Traslados por Argentina', argV: 'Te esperan cuando aterrizás', todos: 'Buscar otro traslado', nota: 'Son los traslados que incluyen los paquetes publicados. El precio aparece cuando se conecte el buscador.' },
};
/* para la sección de regiones a pantalla completa: las ciudades de cada región */
function porCiudad(t, r) {
  const m = new Map(); datos()[t].filter(x => x.reg === r).forEach(x => m.set(x.ciudad, [...(m.get(x.ciudad) || []), x]));
  return [...m].map(([d, l]) => { const x = l[0]; return { d, n: l.length, peso: l.reduce((a, y) => a + y.peso, 0), href: t === 'hoteles' ? '#/hoteles?hasta=' + encodeURIComponent(d) : enlace(x), sub: t === 'vuelos' ? `${escalas(x.esc)} · ${plural(x.fechas.size, 'fecha', 'fechas')}` : t === 'hoteles' ? plural(l.length, 'hotel', 'hoteles') : `Desde ${mayor(x.aer)[0].split('|')[0]}` }; }).sort((a, b) => b.peso - a.peso).slice(0, 5);
}
const buscar = (t, ciudad) => datos()[t].filter(x => x.ciudad.toLowerCase() === String(ciudad || '').toLowerCase().trim());
return { enlace, ficha, TODO, TXT, datos, deRegion, regiones, parecidos, elegidos, tarjeta, cinta, porCiudad, buscar, escalas, lineas: x => mayor(x.lineas), regimen: x => REGIMEN[mayor(x.regimen)[0]] || 'Régimen a elegir', cuantos: (t, r) => datos()[t].filter(x => x.reg === r).length };
};
