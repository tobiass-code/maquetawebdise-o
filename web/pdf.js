/* PDF de los viajes, con el diseño de la web. Se arma en el navegador con jsPDF (lib/, MIT) y las tipografías de fuentes/pdf/, que se bajan recién al pedir el primero.
   - Ficha: «PDF del paquete» (todas las fechas) y «PDF de esta salida» (vuelos, hoteles y precios de esa fecha).
   - #/equipo: el armador para el equipo, con un acceso FICTICIO (no protege nada: lo que muestra ya es público). El de verdad va en el servidor. */
window.PDFS = h => {
const { P, porId, esc, ic, ars, usd, plural, urlFoto, FOTOS, fotoDe, desde, salidasVigentes, precioSalida, cuotasDe, baseDe, enBase, textoNoches, ruta, fechaCorta, fechaLarga, mesDe, nombreMes, REGIONES, NOMBRE_REGION, HAB, ORDEN_HAB, HAB_DE, saleDe, fotosDe, introDe, acompanan, avisos, saleTexto, cuandoSale, esEntrada, LINDO, filtrar, paisajeDe, VJ, aviso } = h;
const A = 210, H = 297, M = 16, AN = A - M * 2, LIM = 276, MAX = 40; // mm, A4
const C = { morado: [64, 14, 115], osc: [36, 7, 63], negro: [24, 4, 41], rosa: [222, 34, 143], lila: [244, 239, 251], lila2: [233, 223, 246], tinta: [29, 22, 38], gris: [98, 90, 110], borde: [226, 220, 234], blanco: [255, 255, 255], claro: [203, 184, 222] };
const K = 'Knockout', R = 'Poppins', S = 'Poppins6', B = 'Poppins7';

/* ---------- lo que se baja una sola vez ---------- */
let listo; const fuentes = {};
const traer = () => listo ||= (async () => {
  const script = new Promise((si, no) => { const s = document.createElement('script'); s.src = 'lib/jspdf.umd.min.js'; s.onload = si; s.onerror = no; document.head.append(s); });
  await Promise.all([script, ...[[K, 'knockout'], [R, 'poppins-400'], [S, 'poppins-600'], [B, 'poppins-700']].map(async ([n, a]) => { const r = await fetch(`fuentes/pdf/${a}.ttf`); if (!r.ok) throw Error(a); const b = new Uint8Array(await r.arrayBuffer()); let t = ''; for (const x of b) t += String.fromCharCode(x); fuentes[n] = btoa(t); })]);
})().catch(e => { listo = null; throw e; });
/* las tipografías no traen emojis ni flechas: se cambian por lo más parecido o se sacan */
const texto = t => [...String(t ?? '').replace(/\s*[→➡⇄↔]️?\s*/gu, ' - ').replace(/\s+/g, ' ')].map(c => /[\x20-~¡-¬®-ÿıŒœ–—‘’“”…€™−]/.test(c) ? c : (c.normalize('NFD').match(/[a-z]/i) || [''])[0]).join('').replace(/ {2,}/g, ' ').trim();
const titular = t => texto(t).toUpperCase().replace(/[–—−]/g, '-').replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/²/g, '2').replace(/…/g, '...');
const fotos = new Map();
const cargar = (src, cors = true) => new Promise(si => { const i = new Image(); if (cors) i.crossOrigin = 'anonymous'; const fin = setTimeout(() => si(null), 12000); i.onload = () => { clearTimeout(fin); si(i); }; i.onerror = () => { clearTimeout(fin); si(null); }; i.src = src; });
/* recorta la foto a la medida y, si lleva texto encima, la oscurece como en la web */
async function recorte(f, w, hh, velo) {
  if (!f) return null; const k = [f.u, w, hh, velo].join('|'); if (fotos.has(k)) return fotos.get(k);
  const i = await cargar(urlFoto(f, w > 700 ? 1600 : 640)); if (!i) return null;
  const c = Object.assign(document.createElement('canvas'), { width: w, height: hh }), x = c.getContext('2d'); const e = Math.max(w / i.width, hh / i.height);
  x.drawImage(i, (w - i.width * e) / 2, (hh - i.height * e) / 2, i.width * e, i.height * e);
  if (velo) { const g = x.createLinearGradient(0, 0, 0, hh); [[0, .5], [.25, .15], [.45, .3], [1, .86]].forEach(([p, a]) => g.addColorStop(p, `rgba(12,12,16,${a})`)); x.fillStyle = g; x.fillRect(0, 0, w, hh); }
  let d; try { d = c.toDataURL('image/jpeg', .82); } catch { return null; } fotos.set(k, d); return d;
}
const dibujos = new Map();
/* los de paisajes.js (32×32, con su detalle rosa) o, si no está ahí, los de iconos.js */
async function icono(n, color) {
  const k = n + color; if (dibujos.has(k)) return dibujos.get(k);
  const i = await cargar('data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="${PAISAJES[n] ? '0 0 32 32' : '0 0 24 24'}" fill="none" stroke="rgb(${color})" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><style>.k{fill:rgb(${C.rosa});stroke:none}.t{stroke:rgb(${C.rosa})}.b{fill:#fff;stroke:none}</style>${PAISAJES[n] || ICONOS[n]}</svg>`), false);
  const c = Object.assign(document.createElement('canvas'), { width: 96, height: 96 }); if (i) c.getContext('2d').drawImage(i, 0, 0, 96, 96); const d = c.toDataURL(); dibujos.set(k, d); return d;
}
async function logo(color) {
  const k = 'logo' + color; if (dibujos.has(k)) return dibujos.get(k); const i = await cargar('img/logo.png', false); if (!i) return null;
  const c = Object.assign(document.createElement('canvas'), { width: 600, height: Math.round(600 * i.height / i.width) }), x = c.getContext('2d'); x.drawImage(i, 0, 0, c.width, c.height); x.globalCompositeOperation = 'source-in'; x.fillStyle = `rgb(${color})`; x.fillRect(0, 0, c.width, c.height);
  const r = { d: c.toDataURL(), r: c.height / c.width }; dibujos.set(k, r); return r;
}
async function silueta(k) {
  const i = await cargar('data:image/svg+xml,' + encodeURIComponent(window.SILUETAS.svg(k).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="220" ').replace('currentColor', `rgb(${C.osc})`)), false); if (!i) return null;
  const c = Object.assign(document.createElement('canvas'), { width: 1600, height: 220 }); c.getContext('2d').drawImage(i, 0, 0, 1600, 220); return c.toDataURL();
}

const conAnio = f => f ? `${fechaLarga(f)} ${f.slice(0, 4)}` : 'Fecha a confirmar'; // un PDF se guarda: la fecha va con el año

/* ---------- el documento ---------- */
async function armar(viajes, op = {}) {
  await traer(); const doc = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4', compress: true }); let y = 0; const sinPie = new Set();
  for (const n of [K, R, S, B]) { doc.addFileToVFS(n + '.ttf', fuentes[n]); doc.addFont(n + '.ttf', n, 'normal'); }
  const blanco = await logo(C.blanco), morado = await logo(C.morado), web = location.origin + location.pathname;
  const f = (n, t, c) => { doc.setFont(n, 'normal'); doc.setFontSize(t); doc.setTextColor(...c); };
  const caja = (x, y0, w, hh, c, r = 0) => { doc.setFillColor(...c); r ? doc.roundedRect(x, y0, w, hh, r, r, 'F') : doc.rect(x, y0, w, hh, 'F'); };
  const raya = (x1, y1, x2, y2, c = C.borde, g = .25) => { doc.setDrawColor(...c); doc.setLineWidth(g); doc.setLineCap('round'); doc.line(x1, y1, x2, y2); };
  const alto = (t, k = 1.5) => t * .3528 * k;
  const hoja = () => { doc.addPage(); y = 22; };
  const cabe = n => { if (y + n > LIM) { hoja(); return false; } return true; };
  const ponLogo = (l, x, y0, w) => l && doc.addImage(l.d, 'PNG', x, y0, w, w * l.r, 'logo' + (l === blanco ? 'b' : 'm'), 'FAST');
  const ponIcono = async (n, x, y0, t = 4.6, c = C.morado) => doc.addImage(await icono(n, c), 'PNG', x, y0, t, t, n + c, 'FAST');
  const partir = (t, w) => doc.splitTextToSize(texto(t), w);
  function parrafo(t, { n = R, t: tam = 9.5, c = C.tinta, x = M, w = AN, k = 1.5, luego = 2 } = {}) { f(n, tam, c); const l = alto(tam, k); for (const r of partir(t, w)) { if (!cabe(l)) f(n, tam, c); doc.text(r, x, y + l * .72); y += l; } y += luego; }
  function titulo(t, deja = 24) { if (y > 23) y += 7; if (y + 14 + deja > LIM) hoja(); f(K, 25, C.morado); doc.text(titular(t), M, y + 8); y += 14; }
  const marca = (tipo, x, yy) => { if (tipo === 'si') { raya(x, yy, x + 1, yy + 1.1, C.rosa, .55); raya(x + 1, yy + 1.1, x + 3, yy - 1.3, C.rosa, .55); } else if (tipo === 'no') { raya(x + .3, yy - 1, x + 2.3, yy + 1, C.gris, .45); raya(x + 2.3, yy - 1, x + .3, yy + 1, C.gris, .45); } else { doc.setFillColor(...C.rosa); doc.circle(x + 1.2, yy, .7, 'F'); } };
  function lista(arr, tipo) {
    for (const o of arr) { const t = texto(String(o).replace(/^[^\wÁÉÍÓÚÑáéíóúñ¿¡("«*]+/u, '')); if (!t) continue; const sub = /:\s*$/.test(t); const n = sub ? S : R; f(n, 9.5, C.tinta); const ls = partir(t, sub ? AN : AN - 7), l = alto(9.5);
      if (sub) y += 1.5; if (y + l * (sub ? ls.length + 2.6 : Math.min(ls.length, 3)) > LIM) hoja();
      ls.forEach((r, i) => { cabe(l); f(n, 9.5, C.tinta); if (!i && !sub) { const s = tipo === 'si' && dibujos.get(nomServicio(t) + C.morado); s ? doc.addImage(s, 'PNG', M - .4, y, 5, 5, nomServicio(t) + C.morado, 'FAST') : marca(tipo, M + (tipo === 'si' ? .6 : 0), y + l * .5); } doc.text(r, sub ? M : M + 7, y + l * .72); y += l; }); y += 1.3; }
  }

  /* fechas: la tabla con todas */
  function tabla(p, sal) {
    const col = [[M + 3, 'Sale'], [M + 42, 'Vuelve'], [M + 68, 'Desde'], [M + 134, 'Por persona'], [M + 175, 'En efectivo']];
    const cab = () => { caja(M, y, AN, 8, C.morado, 1.5); f(S, 8.5, C.blanco); col.forEach(([x, t], i) => doc.text(t, x, y + 5.3, i > 2 ? { align: 'right' } : undefined)); y += 8; };
    cab(); sal.forEach((s, i) => { if (!cabe(7.2)) cab(); if (i % 2) caja(M, y, AN, 7.2, C.lila); const m = precioSalida(s), b = y + 4.8; f(S, 9, C.tinta); doc.text(texto(conAnio(s.fecha)), col[0][0], b); f(R, 9, C.gris); doc.text(texto(fechaCorta(s.vuelta)), col[1][0], b); doc.text(texto(saleDe(p, s) || ''), col[2][0], b);
      f(B, 9, C.tinta); doc.text(m ? texto(ars(m.ars)) : 'Consultar', col[3][0], b, { align: 'right' }); if (m && h.soloSingle(p, m)) { f(R, 7, C.gris); doc.text('single', col[3][0] + 1.5, b); } f(R, 9, C.gris); if (m?.usd) doc.text(texto(usd(m.usd)), col[4][0], b, { align: 'right' }); y += 7.2; });
    y += 3; parrafo(`${h.notaBase(p)} Los vuelos, los hoteles y las demás habitaciones de cada fecha están en el PDF de esa salida.`, { t: 8, c: C.gris });
  }
  /* una salida entera: habitaciones, hoteles, vuelos y equipaje */
  function salida(p, s) {
    if (y + 52 > LIM) hoja(); caja(M, y, AN, 13, C.lila, 2.5); f(B, 11.5, C.morado); const t = texto(s.fecha ? conAnio(s.fecha) : cuandoSale(s)); doc.text(t.charAt(0).toUpperCase() + t.slice(1), M + 4, y + 8.3); const w = doc.getTextWidth(t); f(R, 9.5, C.gris); if (s.vuelta) doc.text('Vuelve ' + texto(fechaLarga(s.vuelta)), M + 9 + w, y + 8.2);
    const de = p.vuelo && saleDe(p, s); if (de) { f(S, 9.5, C.morado); doc.text('Desde ' + texto(de), M + AN - 4, y + 8.2, { align: 'right' }); } y += 17;
    const ops = s.opciones.filter(o => Object.values(o.montos).some(m => m?.ars)), habs = ORDEN_HAB.filter(k => ops.some(o => o.montos[k]?.ars));
    if (!habs.length) parrafo('El precio de esta fecha lo confirma un asesor.', { c: C.gris });
    else {
      const an = Math.min(25, (AN - 54) / habs.length), x0 = M + AN - an * habs.length, wh = x0 - M - 5;
      const cab = () => { f(S, 7.8, C.gris); doc.text(p.incluye_hotel ? 'Alojamiento' : 'Tarifa', M, y + 6); habs.forEach((k, i) => { const l = k.startsWith('FAM') ? ['Family', 'Plan ' + HAB[k][0].slice(-3)] : k === 'DOUBLE_SHARED' ? ['Doble a', 'compartir'] : ['', HAB[k][0]]; doc.text(l[0], x0 + an * (i + 1), y + 2.6, { align: 'right' }); doc.text(l[1], x0 + an * (i + 1), y + 6, { align: 'right' }); }); y += 8; raya(M, y, M + AN, y, C.morado, .4); };
      cab();
      for (const o of ops) {
        const nom = o.hoteles.map(q => q.nombre + (q.noches ? ` (${plural(q.noches, 'noche', 'noches')})` : '')).join(' + ') || 'Tarifa por persona', reg = [...new Set(o.hoteles.map(q => q.regimen).filter(Boolean))].join(' · ');
        f(S, 8.6, C.tinta); const l1 = partir(nom, wh); f(R, 7.6, C.gris); const l2 = reg ? partir(reg, wh) : []; const a = Math.max(11, l1.length * 4.1 + l2.length * 3.6 + 4.4); if (!cabe(a)) cab();
        f(S, 8.6, C.tinta); l1.forEach((r, i) => doc.text(r, M, y + 5 + i * 4.1)); f(R, 7.6, C.gris); l2.forEach((r, i) => doc.text(r, M, y + 5 + l1.length * 4.1 + i * 3.6));
        habs.forEach((k, i) => { const m = o.montos[k], x = x0 + an * (i + 1); if (!m?.ars) { f(R, 8.5, C.gris); doc.text('–', x, y + 5, { align: 'right' }); return; } f(B, an < 21 ? 7.4 : 8.6, C.tinta); doc.text(texto(ars(m.ars)), x, y + 5, { align: 'right' }); if (m.usd) { f(R, 7.2, C.gris); doc.text(texto(usd(m.usd)), x, y + 8.8, { align: 'right' }); } });
        y += a; raya(M, y, M + AN, y);
      }
      y += 2.5; const cu = Math.max(...ops.flatMap(o => Object.values(o.montos).map(m => m?.cuotas || 1)));
      parrafo(`Precio por persona, según la habitación. ${ops.some(o => Object.values(o.montos).some(m => m?.usd)) ? 'En dólares, pagando en efectivo. ' : ''}${cu > 1 ? `Hasta ${cu} cuotas.` : ''}`, { t: 8, c: C.gris, luego: 3 });
    }
    if (s.vuelos?.length) {
      s.vuelos.forEach((v, i) => { const extra = i === 0 ? 5 : 0; if (y + 15 + extra > LIM) hoja(); if (!i) { f(S, 9.5, C.morado); doc.text('Vuelos', M, y + 3.5); y += 6; }
        doc.setDrawColor(...C.borde); doc.setLineWidth(.3); doc.roundedRect(M, y, AN, 14, 2, 2, 'S'); const ciudad = c => texto(LINDO[c] || c);
        f(S, 8, C.rosa); doc.text(texto(v.tipo), M + 4, y + 5.8); f(R, 8, C.gris); doc.text(texto(fechaLarga(v.sale && v.sale.slice(0, 10))), M + 4, y + 10.2);
        const punto = (x, cod, hs, c) => { f(K, 17, C.tinta); doc.text(titular(cod), x, y + 8.8); f(S, 8.6, C.tinta); doc.text(hs || '', x + 14, y + 5.8); f(R, 7.8, C.gris); doc.text(partir(ciudad(c), 27)[0] || '', x + 14, y + 10.2); };
        punto(M + 35, v.ap1, (v.sale || '').slice(11, 16), v.de); raya(M + 79, y + 7, M + 88, y + 7, C.rosa, .5); raya(M + 86.3, y + 5.6, M + 88, y + 7, C.rosa, .5); raya(M + 86.3, y + 8.4, M + 88, y + 7, C.rosa, .5); punto(M + 94, v.ap2, (v.llega || '').slice(11, 16), v.a);
        const dia = texto(h.otroDia(v).replace(/<[^>]+>/g, '')); if (dia) { f(R, 6.8, C.rosa); doc.text(dia, M + 118, y + 5.8); }
        doc.setLineDashPattern([.8, .8], 0); raya(M + 144, y + 2, M + 144, y + 12, C.claro, .3); doc.setLineDashPattern([], 0); f(S, 8.4, C.tinta); doc.text(partir(v.aerolinea || 'A confirmar', 28)[0], M + 148, y + 5.8); if (v.vuelo) { f(R, 7.8, C.gris); doc.text('Vuelo ' + texto(v.vuelo), M + 148, y + 10.2); } y += 16; });
      const eq = (s.equipaje || '').split(','); y += 1; parrafo('Equipaje: ' + [eq.includes('HAND') && 'artículo personal', eq.includes('CARRY_ON') && 'valija de cabina (carry on)', eq.includes('CHECKED') || eq.includes('BAGGAGE') ? 'valija despachada' : 'sin valija despachada'].filter(Boolean).join(', ') + '.', { t: 8.6, c: C.gris, luego: 5 });
    } else if (p.vuelo) parrafo('Los vuelos se confirman al reservar.', { t: 8.6, c: C.gris, luego: 5 }); else y += 3;
  }

  async function viaje({ p, salidas, entero }) {
    const d = p.descripcion || {}; if (doc.internal.getNumberOfPages() > 1 || y) doc.addPage(); const pag = doc.internal.getNumberOfPages(); const HE = 118;
    const im = await recorte(fotoDe(p), 1500, 843, true); if (im) doc.addImage(im, 'JPEG', 0, 0, A + .4, HE, undefined, 'FAST'); else caja(0, 0, A, HE, C.osc);
    ponLogo(blanco, M, 12, 40); f(R, 9, C.blanco); doc.text('ID ' + p.id, A - M, 18, { align: 'right' });
    f(R, 10.5, C.blanco); const sub = partir(p.subtitulo || '', AN).slice(0, 3); let ty = HE - 10 - (sub.length - 1) * 5.2; sub.forEach((r, i) => doc.text(r, M, ty + i * 5.2)); ty -= sub.length ? 10.5 : 0;
    const largo = p.titulo.length, tt = largo > 60 ? 29 : largo > 34 ? 36 : 46; f(K, tt, C.blanco); const tl = doc.splitTextToSize(titular(p.titulo), AN).slice(0, 4), la = tt * .3528 * .98; tl.forEach((r, i) => doc.text(r, M, ty - (tl.length - 1 - i) * la)); ty -= tl.length * la + 4;
    let px = M; for (const t of [...avisos(p).map(a => a[0]), p.noches && textoNoches(p)].filter(Boolean)) { f(S, 8.4, C.blanco); const w = doc.getTextWidth(texto(t)) + 7; doc.setDrawColor(...C.blanco); doc.setLineWidth(.25); doc.roundedRect(px, ty - 6, w, 6.8, 1.8, 1.8, 'S'); doc.text(texto(t), px + 3.5, ty - 1.4); px += w + 2.5; }
    /* la banda del precio */
    caja(0, HE - .2, A + 1, 25.2, C.morado); const ms = salidas.map(s => precioSalida(s)).filter(Boolean), m = ms.length ? ms.reduce((a, b) => b.ars < a.ars ? b : a) : null; const monto = m?.ars || desde(p).ars, dol = m ? m.usd : desde(p).usd;
    f(R, 8.6, C.claro); doc.text(salidas.length === 1 && !entero ? 'Por persona, desde' : 'Desde, por persona', M, HE + 8); f(K, 31, C.blanco); doc.text(monto ? titular(ars(monto)) : 'CONSULTAR', M, HE + 19.5);
    const base = m ? enBase(p, HAB_DE.get(m)) : baseDe(p); f(S, 9.2, C.blanco); [base, [dol && `o ${usd(dol)} en efectivo`, m ? m.cuotas > 1 && `hasta ${m.cuotas} cuotas` : ''].filter(Boolean).join(' · '), cuotasDe(p).includes('12') ? cuotasDe(p) : ''].filter(Boolean).slice(0, 3).forEach((t, i, l) => doc.text(texto(t), A - M, HE + 13.6 + (i - (l.length - 1) / 2) * 5.4, { align: 'right' }));
    y = HE + 33;
    for (const [n, t] of [['lugar', ruta(p)], ['vuelo', !p.vuelo ? saleTexto(p) : salidas.length ? 'Sale desde ' + [...new Set(salidas.map(s => saleDe(p, s)).filter(Boolean))].join(', ') : 'Sale desde ' + p.ciudades_salida.join(', ')], ['agenda', salidas.length === 1 ? `${salidas[0].fecha ? conAnio(salidas[0].fecha) : cuandoSale(salidas[0])}${salidas[0].vuelta ? ', vuelve ' + conAnio(salidas[0].vuelta) : ''}`.replace(/^./, c => c.toUpperCase()) : salidas.length ? (ms => `${salidas.length} salidas${ms.length ? `, de ${nombreMes(ms[0])} a ${nombreMes(ms[ms.length - 1])}` : ''}`)(salidas.map(s => mesDe(s.fecha || s.evento)).filter(Boolean).sort()) : 'Fechas a confirmar con un asesor']]) { await ponIcono(n, M - .4, y - 1.5, 5.4); f(R, 10, C.tinta); const ls = partir(t, AN - 8); ls.forEach((r, i) => doc.text(r, M + 7.5, y + 2.6 + i * 5)); y += ls.length * 5 + 2.4; }
    y += 2; let sx = M; for (const [n, t, si] of [['vuelo', 'Vuelos', p.vuelo], ['hotel', 'Alojamiento', p.incluye_hotel], ['traslado', 'Traslados', p.incluye_traslado], ['excursion', 'Excursiones', p.incluye_excursiones], ['asistencia', 'Asistencia', p.incluye_asistencia]]) { const w = (AN - 12) / 5; if (si) caja(sx, y, w, 19, C.lila, 2.5); else { doc.setDrawColor(...C.borde); doc.setLineWidth(.3); doc.roundedRect(sx, y, w, 19, 2.5, 2.5, 'S'); } await (si ? ponIcono(n, sx + w / 2 - 3.8, y + 2.6, 7.6) : ponIcono('cruz', sx + w / 2 - 2.8, y + 2.8, 5.6, C.gris)); f(si ? S : R, si ? 8.4 : 7.6, si ? C.morado : C.gris); doc.text(t, sx + w / 2, y + (si ? 14.6 : 12.6), { align: 'center' }); if (!si) { f(R, 7, C.gris); doc.text('no incluye', sx + w / 2, y + 16, { align: 'center' }); } sx += w + 3; }
    y += 25; const otras = fotosDe(p).slice(1, 4); if (otras.length === 3) { const w = (AN - 8) / 3, fs = await Promise.all(otras.map(o => recorte(o.f, 640, 440))); if (fs.every(Boolean)) { fs.forEach((u, i) => { doc.addImage(u, 'JPEG', M + i * (w + 4), y, w, w * 440 / 640, undefined, 'FAST'); f(R, 7.6, C.gris); doc.text(texto(otras[i].l), M + i * (w + 4), y + w * 440 / 640 + 4); }); y += w * 440 / 640 + 9; } }
    const intro = introDe(p).slice(0, 3); if (intro.length) { intro.forEach(t => parrafo(t, { c: C.gris, luego: 1.5 })); }
    const ac = acompanan(p); if (ac.length) { titulo('Quién te acompaña', 10); lista(ac, 'info'); }

    const detalle = !entero || salidas.length <= 3; titulo(salidas.length === 1 ? 'Tu salida' : 'Fechas y precios', 40);
    if (!salidas.length) parrafo('Ahora no hay salidas publicadas para este viaje. Un asesor te cuenta si hay fechas nuevas.', { c: C.gris }); else if (detalle) salidas.forEach(s => salida(p, s)); else tabla(p, salidas);
    titulo('Qué incluye'); await Promise.all([...new Set((d.incluye || []).map(nomServicio))].filter(Boolean).map(n => icono(n, C.morado))); lista(d.incluye || ['Consultá con un asesor el detalle de servicios.'], 'si'); y += 3; if (y + 18 > LIM) hoja(); f(S, 11, C.morado); doc.text('No incluye', M, y + 4); y += 8; lista(d.no_incluye || ['Lo que no figure en «Incluye».'], 'no');
    if (d.pagos) { titulo('Cómo se paga'); lista(d.pagos, 'info'); }
    if (op.itinerario !== false && VJ.conMapa(p)) { const c = await VJ.lienzo(p, 1780, 860); if (c) { titulo('El recorrido', 92); doc.addImage(c.toDataURL('image/jpeg', .9), 'JPEG', M, y, AN, AN * 860 / 1780, undefined, 'FAST'); y += AN * 860 / 1780 + 4; } }
    if (op.itinerario !== false && d.itinerario) {
      titulo('Día por día', 26); for (const x of d.itinerario) { f(S, 10.5, C.tinta); const t = partir(VJ.limpio(x.titulo || ''), AN - 22); if (y + 6 + t.length * 5.4 + (x.texto ? 10 : 0) > LIM) hoja(); f(K, 15, C.rosa); doc.text('DÍA ' + x.dia, M, y + 4.6); f(S, 10.5, C.tinta); t.forEach((r, i) => doc.text(r, M + 22, y + 4.2 + i * 5.4)); y += t.length * 5.4 + 1.2; if (x.texto) parrafo(x.texto, { t: 9, c: C.gris, x: M + 22, w: AN - 22, luego: 2 }); if (y + 4 < LIM) { raya(M, y, M + AN, y); y += 4; } }
      if (d.opcionales) { titulo('Opcionales y gastos en destino'); lista(d.opcionales, 'info'); }
    }
    if (op.hoteles !== false) {
      const hs = []; salidas.forEach(s => s.opciones.forEach(o => o.hoteles.forEach(q => { if (q.nombre && (+q.estrellas || q.texto || !d.hoteles) && !hs.some(z => z.nombre === q.nombre && z.destino === q.destino)) hs.push(q); }))); if (d.hoteles || hs.some(q => q.texto || q.estrellas)) {
        titulo(salidas.some(s => s.opciones.some(esEntrada)) ? 'Entradas' : 'Dónde dormís'); if (d.hoteles) { parrafo('Hoteles previstos o similares:', { c: C.gris }); lista(d.hoteles, 'info'); y += 2; }
        if (hs.length > 6 && !hs.some(q => q.texto && hs.length <= 12)) { // muchos y sin descripción: en dos columnas
          for (let i = 0; i < hs.length; i += 2) { if (y + 13 > LIM) hoja(); [hs[i], hs[i + 1]].forEach((q, k) => { if (!q) return; const x = M + k * (AN / 2 + 2), w = AN / 2 - 4; f(S, 9.4, C.tinta); doc.text(partir(q.nombre, w)[0], x, y + 4); f(R, 8.2, C.morado); doc.text(partir([+q.estrellas ? plural(+q.estrellas, 'estrella', 'estrellas') : '', q.regimen, q.destino && (LINDO[q.destino] || q.destino)].filter(Boolean).join(' · '), w)[0] || '', x, y + 8.3); }); y += 12.5; }
        } else for (const q of hs) { f(S, 10, C.tinta); const t = partir(q.nombre, AN), linea = [+q.estrellas ? plural(+q.estrellas, 'estrella', 'estrellas') : '', q.regimen, q.destino && (LINDO[q.destino] || q.destino)].filter(Boolean).join(' · '); if (y + t.length * 5 + 12 > LIM) hoja(); f(S, 10, C.tinta); t.forEach(r => { doc.text(r, M, y + 4); y += 5; }); if (linea) parrafo(linea, { t: 8.6, c: C.morado, luego: .6 }); if (q.texto && hs.length <= 12) parrafo(h.frases(q.texto), { t: 8.6, c: C.gris, luego: 1 }); y += 3; }
      }
    }
    if (op.info !== false && d.importante) { titulo('Información importante'); lista(d.importante, 'info'); }
    const cr = [...new Set(fotosDe(p).slice(0, 4).map(x => x.f.a).filter(Boolean))]; if (cr.length) { y += 2; parrafo('Fotos: ' + cr.join(', '), { t: 7, c: C.gris }); }
    return pag;
  }

  /* contacto y silueta, como el pie de la web */
  async function cierre(p) {
    const alt = 82, y0 = H - alt; if (y + 8 > y0) { doc.addPage(); const im = await recorte((fotosDe(p)[1] || fotosDe(p)[0] || {}).f, 1500, 1600); if (im) { doc.addImage(im, 'JPEG', 0, 0, A, 224, undefined, 'FAST'); } } sinPie.add(doc.internal.getNumberOfPages());
    const s = await silueta(paisajeDe(p)); if (s) doc.addImage(s, 'PNG', 0, y0, A, A * 220 / 1600, undefined, 'FAST'); const b = y0 + A * 220 / 1600 - .4; caja(0, b, A + 1, H - b + 1, C.osc); caja(0, H - 17, A + 1, 18, C.negro);
    f(K, 27, C.blanco); doc.text('RESERVALO CON UN ASESOR', M, b + 12); f(R, 9.5, C.claro); doc.text(op.asesor ? `Te atiende ${texto(op.asesor)}` : 'Lunes a viernes de 9 a 20 y sábados de 9 a 18', M, b + 19); f(K, 27, C.blanco); doc.text('0810 220 2222', A - M, b + 12, { align: 'right' }); f(S, 9.5, C.blanco); doc.textWithLink('info@deturista.com', A - M - doc.getTextWidth('info@deturista.com'), b + 19, { url: 'mailto:info@deturista.com' });
    ponLogo(blanco, M, H - 13, 27); f(R, 6.6, C.claro); doc.text(['DeTurista es una marca de Aterrizando S.A. · Agencia de viajes habilitada, legajo 16952 · CUIT 30-71486922-8', `Armado el ${new Date().toLocaleDateString('es-AR')}. Maqueta de trabajo: los precios son los publicados en diciembre de 2026 y pueden cambiar.`], A - M, H - 9.6, { align: 'right', lineHeightFactor: 1.5 });
  }

  let indice; const filas = viajes.flatMap(v => (v.entero ? [null] : v.salidas).map(s => ({ v, s }))); const POR = 21;
  if (op.portada) {
    const p = viajes[0].p, im = await recorte(fotoDe(p), 1240, 1754, true); if (im) doc.addImage(im, 'JPEG', 0, 0, A, H, undefined, 'FAST'); else caja(0, 0, A, H, C.osc); sinPie.add(1); ponLogo(blanco, M, 18, 58);
    f(K, 64, C.blanco); const t = doc.splitTextToSize(titular(op.titulo || 'Salidas elegidas para vos'), AN).slice(0, 5); t.forEach((r, i) => doc.text(r, M, 236 - (t.length - 1 - i) * 22)); f(R, 13, C.blanco); if (op.para) doc.text(partir('Para ' + op.para, AN)[0], M, 248); f(S, 11, C.blanco); doc.text(`${plural(viajes.length, 'viaje', 'viajes')}, ${plural(filas.length, 'salida', 'salidas')}`, M, 257); f(R, 10, C.blanco); doc.text([op.asesor && `Con ${op.asesor}`, new Date().toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' })].filter(Boolean).map(texto).join(' · '), M, 280); y = 1;
    indice = 2; for (let i = 0; i < Math.ceil(filas.length / POR); i++) doc.addPage();
  }
  const pags = []; for (const v of viajes) { pags.push(await viaje(v)); op.avance?.(pags.length, viajes.length); }
  await cierre(viajes[viajes.length - 1].p); const total = doc.internal.getNumberOfPages();
  if (indice) filas.forEach(({ v, s }, i) => { const n = i % POR; doc.setPage(indice + Math.floor(i / POR)); if (!n) { f(K, 34, C.morado); doc.text('TU SELECCIÓN', M, 32); } const yy = 42 + n * 11, pg = pags[viajes.indexOf(v)]; const m = s ? precioSalida(s) : null; f(S, 9.6, C.tinta); doc.text(partir(v.p.titulo, 112)[0], M, yy + 3.5); f(R, 8.4, C.gris); doc.text(s ? `${texto(conAnio(s.fecha))}, vuelve ${texto(fechaCorta(s.vuelta))} · desde ${texto(saleDe(v.p, s))}` : 'Todas las fechas', M, yy + 7.8); f(B, 9.6, C.tinta); doc.text(m ? texto(ars(m.ars)) : 'Consultar', A - M - 14, yy + 3.5, { align: 'right' }); f(R, 7.6, C.gris); if (m) doc.text(texto(enBase(v.p, HAB_DE.get(m))), A - M - 14, yy + 7.8, { align: 'right' }); f(S, 9, C.rosa); doc.text(String(pg), A - M, yy + 3.5, { align: 'right' }); raya(M, yy + 10, A - M, yy + 10); doc.link(M, yy, AN, 10, { pageNumber: pg }); });
  const una = viajes.length === 1 && viajes[0]; const url = una ? `${web}#/paquete/${una.p.id}${!una.entero && una.salidas.length === 1 ? '?salida=' + una.salidas[0].id : ''}` : web;
  for (let i = 1; i <= total; i++) { if (sinPie.has(i)) continue; doc.setPage(i); raya(M, 283, A - M, 283); ponLogo(morado, M, 286, 20); f(R, 8, C.gris); doc.text('0810 220 2222  ·  info@deturista.com', A / 2, 290, { align: 'center' }); f(S, 8, C.gris); doc.text(`${i} de ${total}`, A - M, 290, { align: 'right' }); doc.link(M, 285, 24, 8, { url }); }
  doc.setProperties({ title: texto(op.titulo || (una ? una.p.titulo : 'Salidas DeTurista')), author: 'DeTurista' }); return doc;
}

/* ---------- descargar ---------- */
const nombre = t => 'deturista-' + texto(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60).replace(/-$/, '') + '.pdf';
let ocupado = false;
async function bajar(boton, viajes, op, archivo) {
  if (ocupado) return; ocupado = true; const antes = boton.innerHTML; boton.setAttribute('aria-busy', 'true'); boton.innerHTML = `${ic('reloj', 'ch')}<span role="status">Armando el PDF…</span>`;
  try { const doc = await armar(viajes, { ...op, avance: (a, b) => { if (b > 1) boton.querySelector('span').textContent = `Armando el PDF… ${a} de ${b}`; } }); doc.save(nombre(archivo)); aviso('Listo, tu PDF se descargó.'); }
  catch (e) { console.warn('PDF', e); aviso('No pudimos armar el PDF. Revisá tu conexión y probá de nuevo.'); }
  finally { ocupado = false; boton.removeAttribute('aria-busy'); boton.innerHTML = antes; }
}
const dePaquete = (b, p) => bajar(b, [{ p, salidas: salidasVigentes(p), entero: true }], {}, p.titulo);
const deSalida = (b, p, s) => bajar(b, [{ p, salidas: [s] }], {}, `${p.titulo.slice(0, 44)} ${s.fecha || ''}`);

/* ---------- #/equipo: elegir salidas y armar un solo PDF ---------- */
const USUARIO = 'equipo', CLAVE = 'demo'; // acceso de mentira, a la vista a propósito
const ses = (k, v) => { try { return v === undefined ? sessionStorage.getItem(k) : v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v); } catch { return null; } };
let dentro = false, elegidas = []; const datos = { titulo: 'Salidas elegidas para vos', para: '', asesor: '', itinerario: true, hoteles: true, info: true }; const filtro = { q: '', region: '', mes: '', desde: '' }; let abiertos = new Set(), ver = 15;
const entro = () => dentro || ses('dt_equipo') === '1';
function pagina($app) {
  if (!entro()) {
    $app.innerHTML = `<div class="ar-entrada"><div class="envase"><div><h1 class="titulo-k">Armador de PDF</h1><p>Para el equipo de DeTurista. Elegís las salidas y te llevás un PDF con toda la información, listo para mandar.</p></div>
      <form class="ar-login" id="ar-login" novalidate><div class="cp"><label for="ar-u">Usuario</label><input id="ar-u" value="${USUARIO}" autocomplete="off"></div><div class="cp"><label for="ar-c">Clave</label><input id="ar-c" type="password" value="${CLAVE}" autocomplete="off"></div><p class="ps-msj" role="alert" id="ar-msj"></p><button class="boton primario ancho">Entrar</button><p class="mini suave">Acceso de prueba: ya viene completo. No pongas tu clave real.</p></form></div></div>`;
    $app.querySelector('form').onsubmit = e => { e.preventDefault(); const u = $app.querySelector('#ar-u'), c = $app.querySelector('#ar-c'); if (u.value.trim().toLowerCase() !== USUARIO || c.value !== CLAVE) { $app.querySelector('#ar-msj').textContent = `En la maqueta se entra con «${USUARIO}» y «${CLAVE}».`; c.focus(); return; } dentro = true; ses('dt_equipo', '1'); pagina($app); scrollTo({ top: 0, behavior: 'instant' }); $app.querySelector('h1')?.focus({ preventScroll: true }); };
    return;
  }
  const todas = P.flatMap(salidasVigentes), meses = [...new Set(todas.map(s => mesDe(s.fecha)).filter(Boolean))].sort(), ciudades = [...new Set(P.flatMap(p => salidasVigentes(p).map(s => saleDe(p, s))).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es'));
  const op = (v, t, a) => `<option value="${esc(v)}" ${v === a ? 'selected' : ''}>${esc(t)}</option>`;
  $app.innerHTML = `<div class="envase pagina ar"><div class="ar-cab"><div><h1 class="titulo-k" tabindex="-1">Armador de PDF</h1><p class="suave">Marcá las salidas que quieras. Van todas en un mismo PDF, en el orden de tu lista.</p></div><button class="boton borde chico" id="ar-salir">Salir</button></div>
    <div class="ar-cuerpo"><div class="ar-izq"><div class="ar-filtros"><div class="cp ar-q"><label for="ar-q">Buscar</label><input id="ar-q" type="search" placeholder="Destino, título o ID" value="${esc(filtro.q)}"></div>
      <div class="cp"><label for="ar-r">Región</label><select id="ar-r">${op('', 'Todas', filtro.region)}${REGIONES.map(r => op(r, NOMBRE_REGION[r] || r, filtro.region)).join('')}</select></div><div class="cp"><label for="ar-m">Mes</label><select id="ar-m">${op('', 'Todos', filtro.mes)}${meses.map(m => op(m, nombreMes(m), filtro.mes)).join('')}</select></div><div class="cp"><label for="ar-d">Sale desde</label><select id="ar-d">${op('', 'Cualquier ciudad', filtro.desde)}${ciudades.map(c => op(c, c, filtro.desde)).join('')}</select></div></div>
      <p class="chico suave" id="ar-n" role="status"></p><div id="ar-lista"></div></div>
      <aside class="ar-der" id="ar-der" aria-label="Tu PDF"><div class="ar-panel"><h2>Tu PDF</h2><div id="ar-sel"></div>
        <div class="cp"><label for="ar-t">Título de la tapa</label><input id="ar-t" maxlength="60" value="${esc(datos.titulo)}"></div><div class="ar-dos"><div class="cp"><label for="ar-p">Para (opcional)</label><input id="ar-p" maxlength="50" value="${esc(datos.para)}" autocomplete="off"></div><div class="cp"><label for="ar-a">Asesor (opcional)</label><input id="ar-a" maxlength="50" value="${esc(datos.asesor)}" autocomplete="off"></div></div>
        <fieldset class="ar-ops"><legend>Qué lleva además de precios y vuelos</legend>${[['itinerario', 'Mapa y día por día'], ['hoteles', 'Detalle de los hoteles'], ['info', 'Información importante']].map(([k, t]) => `<label><input type="checkbox" data-op="${k}" ${datos[k] ? 'checked' : ''}>${t}</label>`).join('')}</fieldset>
        <button class="boton primario ancho" id="ar-bajar">${ic('bajar', 'ch')}<span>Descargar PDF</span></button></div></aside></div>
    <div class="ar-barra"><span id="ar-barra-n"></span><button class="boton primario chico" id="ar-ir">Ver tu PDF</button></div></div>`;
  const $ = s => $app.querySelector(s); const vale = (p, s) => (!filtro.mes || mesDe(s.fecha || s.evento) === filtro.mes) && (!filtro.desde || saleDe(p, s) === filtro.desde); const esta = s => elegidas.some(x => x.s === s);
  const sel = () => {
    const n = elegidas.length; $('#ar-bajar').disabled = !n; $('#ar-barra-n').textContent = n ? plural(n, 'salida elegida', 'salidas elegidas') : 'Todavía no elegiste salidas'; $('#ar-ir').hidden = !n; const grupos = [...new Set(elegidas.map(x => x.p))];
    $('#ar-sel').innerHTML = n ? `<p class="chico suave ar-cuenta">${plural(grupos.length, 'viaje', 'viajes')}, ${plural(n, 'salida', 'salidas')} <button class="enlace" data-vaciar>Vaciar</button></p><ol class="ar-elegidas">${grupos.map((p, i) => `<li><div class="ar-e-cab"><b>${esc(p.titulo)}</b><span>${i ? `<button data-sube="${p.id}" aria-label="Subir ${esc(p.titulo)}">${ic('abajo', 'ch')}</button>` : ''}</span></div><div class="ar-fechas">${elegidas.filter(x => x.p === p).map(({ s }) => `<button data-quita="${s.id}" aria-label="Sacar la salida del ${fechaLarga(s.fecha)}">${fechaCorta(s.fecha)} ${ic('cerrar', 'ch')}</button>`).join('')}</div></li>`).join('')}</ol>` : '<p class="suave chico">Marcá una salida de la lista y aparece acá.</p>';
  };
  const lista = () => {
    const t = filtro.q.trim(), porNro = /^\d+$/.test(t) && porId[+t]; const ps = (porNro ? [porNro] : filtrar({ q: t, region: filtro.region, mes: filtro.mes, desde: filtro.desde })).filter(p => salidasVigentes(p).some(s => vale(p, s))); const tot = ps.reduce((a, p) => a + salidasVigentes(p).filter(s => vale(p, s)).length, 0);
    $('#ar-n').textContent = ps.length ? `${plural(ps.length, 'viaje', 'viajes')} con ${plural(tot, 'salida', 'salidas')}` : 'No hay salidas con esos filtros.';
    $('#ar-lista').innerHTML = ps.slice(0, ver).map(p => { const ss = salidasVigentes(p).filter(s => vale(p, s)), n = ss.filter(esta).length, ab = abiertos.has(p.id); return `<div class="ar-v ${ab ? 'abierto' : ''}"><button class="ar-v-cab" data-abre="${p.id}" aria-expanded="${ab}"><span class="ar-foto">${h.imagen(fotoDe(p), '96px')}</span><span><b>${esc(p.titulo)}</b><small>ID ${p.id} · ${textoNoches(p) ? textoNoches(p) + ' · ' : ''}${plural(ss.length, 'salida', 'salidas')}</small></span>${n ? `<i>${n}</i>` : ''}${ic('abajo', 'ch')}</button>${ab ? `<div class="ar-ss"><button class="enlace" data-todas="${p.id}">${n === ss.length ? 'Desmarcar todas' : 'Marcar todas'}</button>${ss.map(s => { const m = precioSalida(s); return `<label><input type="checkbox" data-s="${s.id}" data-p="${p.id}" ${esta(s) ? 'checked' : ''}><span><b>${fechaLarga(s.fecha)}</b> vuelve ${fechaCorta(s.vuelta)}</span><span class="suave">${esc(saleDe(p, s) || '')}</span><b class="ar-pr">${m ? ars(m.ars) : 'Consultar'}</b></label>`; }).join('')}</div>` : ''}</div>`; }).join('') + (ps.length > ver ? `<button class="boton borde ancho" data-mas>Ver más viajes (${ps.length - ver})</button>` : '');
  };
  const poner = (p, s, si) => { if (!si) elegidas = elegidas.filter(x => x.s !== s); else if (!esta(s)) { if (elegidas.length >= MAX) { aviso(`Entran hasta ${MAX} salidas por PDF.`); return false; } elegidas.push({ p, s }); } return true; };
  const volver = f => { const a = document.activeElement?.dataset; const k = a && ['abre', 'todas', 's'].find(x => a[x]); const q = k && `[data-${k}="${a[k]}"]`; f(); if (q) $(q)?.focus({ preventScroll: true }); };
  sel(); lista();
  $('#ar-salir').onclick = () => { dentro = false; ses('dt_equipo', null); elegidas = []; pagina($app); };
  for (const [id, k] of [['ar-r', 'region'], ['ar-m', 'mes'], ['ar-d', 'desde']]) $('#' + id).onchange = e => { filtro[k] = e.target.value; ver = 15; lista(); };
  $('#ar-q').oninput = e => { filtro.q = e.target.value; ver = 15; lista(); };
  for (const [id, k] of [['ar-t', 'titulo'], ['ar-p', 'para'], ['ar-a', 'asesor']]) $('#' + id).oninput = e => { datos[k] = e.target.value; };
  $app.querySelectorAll('[data-op]').forEach(x => x.onchange = () => { datos[x.dataset.op] = x.checked; });
  $('#ar-lista').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.abre) { const id = +b.dataset.abre; abiertos.has(id) ? abiertos.delete(id) : abiertos.add(id); volver(lista); } else if (b.dataset.todas) { const p = porId[+b.dataset.todas], ss = salidasVigentes(p).filter(s => vale(p, s)), si = !ss.every(esta); for (const s of ss) if (!poner(p, s, si)) break; volver(() => { lista(); sel(); }); } else if ('mas' in b.dataset) { ver += 15; lista(); } };
  $('#ar-lista').onchange = e => { const c = e.target; if (!c.dataset.s) return; const p = porId[+c.dataset.p]; poner(p, p.salidas.find(s => s.id === +c.dataset.s), c.checked); volver(() => { lista(); sel(); }); };
  $('#ar-sel').onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('vaciar' in b.dataset) elegidas = []; else if (b.dataset.quita) elegidas = elegidas.filter(x => x.s.id !== +b.dataset.quita); else { const ps = [...new Set(elegidas.map(x => x.p))], i = ps.findIndex(p => p.id === +b.dataset.sube); [ps[i - 1], ps[i]] = [ps[i], ps[i - 1]]; elegidas = ps.flatMap(p => elegidas.filter(x => x.p === p)); } sel(); lista(); };
  $('#ar-ir').onclick = () => $('#ar-der').scrollIntoView({ behavior: window.MOV?.quieto?.() ? 'auto' : 'smooth' });
  $('#ar-bajar').onclick = e => { const ps = [...new Set(elegidas.map(x => x.p))]; const vs = ps.map(p => ({ p, salidas: elegidas.filter(x => x.p === p).map(x => x.s).sort((a, b) => (a.fecha || '9').localeCompare(b.fecha || '9')) })); bajar(e.currentTarget, vs, { ...datos, portada: true }, datos.para ? `${datos.titulo} ${datos.para}` : datos.titulo || 'salidas'); };
}
return { pagina, dePaquete, deSalida, armar };
};
