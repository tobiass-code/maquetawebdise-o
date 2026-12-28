/* Vuelos, hoteles y traslados por separado: las pestañas del buscador, un formulario por producto y la pantalla de resultados.
   Los resultados son un EJEMPLO DE DISEÑO, sin horarios, nombres ni precios: los trae el motor de reservas cuando se conecte. Los paquetes de abajo sí son reales. */
window.SERVICIOS = (h, PR) => {
const { P, esc, ic, plural, WA, filtrar, aviso, fechaCorta, CIUDADES_SALIDA } = h;
const TIPOS = { paquetes: ['equipaje', 'Paquetes'], vuelos: ['vuelo', 'Vuelos'], hoteles: ['hotel', 'Hoteles'], traslados: ['traslado', 'Traslados'] };
const plano = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const iso = (mas = 0, de) => { const d = de ? new Date(de + 'T12:00') : new Date(); d.setDate(d.getDate() + mas); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const fecha = f => /^\d{4}-\d\d-\d\d$/.test(f || '') ? fechaCorta(f) : '';
const DESTINOS = [...new Set(P.flatMap(p => p.destinos))].filter(d => !/^(eventos|experiencias|cruceros)/i.test(d)).sort((a, b) => a.localeCompare(b, 'es'));
const SALIDAS = CIUDADES_SALIDA;

const pestanas = (activo, enlaces) => `<div class="pest" ${enlaces ? '' : 'role="group" '}aria-label="Qué querés buscar">${Object.entries(TIPOS).map(([k, [i, t]]) => enlaces
  ? `<a href="#/${k === 'paquetes' ? 'buscar' : k}" ${k === activo ? 'aria-current="page"' : ''}><i>${icp(i)}</i>${t}</a>`
  : `<button type="button" data-tipo="${k}" aria-pressed="${k === activo}"><i>${icp(i)}</i>${t}</button>`).join('')}</div>`;

const campo = (n, icono, label, control) => `<div class="campo"><label for="s-${n}">${ic(icono, 'ch')} ${label}</label>${control}</div>`;
const texto = (n, ph, v, lista) => `<input id="s-${n}" name="${n}" required maxlength="60" placeholder="${ph}" value="${esc(v || '')}" ${lista ? `list="${lista}"` : ''}>`;
const dia = (n, v, min) => `<input id="s-${n}" name="${n}" type="date" required min="${min || iso(1)}" value="${esc(v || '')}">`;
const gente = (v, una = 'persona', mas = 'personas') => `<select id="s-pax" name="pax">${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<option value="${n}" ${(+v || 2) === n ? 'selected' : ''}>${plural(n, una, mas)}</option>`).join('')}</select>`;
const boton = t => `<button class="boton primario" type="submit">${ic('buscar')} ${t}</button>`;
const listas = `<datalist id="s-dest">${DESTINOS.map(d => `<option value="${esc(d)}">`).join('')}</datalist><datalist id="s-sal">${SALIDAS.map(d => `<option value="${d}">`).join('')}</datalist>`;

function form(tipo, q = {}) {
  if (tipo === 'vuelos') { const ida = q.tramo === 'ida'; return `<form class="serv-form s-vuelos ${ida ? 'solo-ida' : ''}" data-serv="vuelos" role="search" autocomplete="off" novalidate>
    <fieldset class="s-tramo"><legend class="solo-lector">Tipo de viaje</legend><label><input type="radio" name="tramo" value="" ${ida ? '' : 'checked'}> Ida y vuelta</label><label><input type="radio" name="tramo" value="ida" ${ida ? 'checked' : ''}> Solo ida</label></fieldset>
    ${campo('desde', 'avion', 'Saliendo desde', texto('desde', 'Ciudad', q.desde, 's-sal'))}${campo('hasta', 'pin', '¿A dónde vas?', texto('hasta', 'Ciudad', q.hasta, 's-dest'))}
    ${campo('ida', 'calendario', 'Ida', dia('ida', q.ida))}${campo('vuelta', 'calendario', 'Vuelta', dia('vuelta', q.vuelta, q.ida))}${campo('pax', 'personas', 'Pasajeros', gente(q.pax, 'pasajero', 'pasajeros'))}${boton('Buscar')}${listas}</form>`; }
  if (tipo === 'hoteles') return `<form class="serv-form s-hoteles" data-serv="hoteles" role="search" autocomplete="off" novalidate>
    ${campo('hasta', 'pin', '¿Dónde te alojás?', texto('hasta', 'Ciudad u hotel', q.hasta, 's-dest'))}${campo('ida', 'calendario', 'Entrada', dia('ida', q.ida))}${campo('vuelta', 'calendario', 'Salida', dia('vuelta', q.vuelta, q.ida && iso(1, q.ida)))}
    ${campo('pax', 'personas', 'Huéspedes', gente(q.pax))}${campo('hab', 'cama', 'Habitaciones', `<select id="s-hab" name="hab">${[1, 2, 3, 4].map(n => `<option value="${n}" ${+q.hab === n ? 'selected' : ''}>${plural(n, 'habitación', 'habitaciones')}</option>`).join('')}</select>`)}${boton('Buscar')}${listas}</form>`;
  return `<form class="serv-form s-traslados" data-serv="traslados" role="search" autocomplete="off" novalidate>
    ${campo('desde', 'avion', 'Te buscamos en', texto('desde', 'Aeropuerto u hotel', q.desde))}${campo('hasta', 'pin', 'Te llevamos a', texto('hasta', 'Hotel o dirección', q.hasta))}
    ${campo('ida', 'calendario', 'Día', dia('ida', q.ida))}${campo('hora', 'reloj', 'Hora', `<input id="s-hora" name="hora" type="time" required value="${esc(q.hora || '')}">`)}${campo('pax', 'personas', 'Pasajeros', gente(q.pax, 'pasajero', 'pasajeros'))}${boton('Buscar')}</form>`;
}

function activarForm(f) {
  if (!f) return; const c = f.elements, tipo = f.dataset.serv;
  const tramo = () => { if (tipo !== 'vuelos') return; const ida = c.tramo.value === 'ida'; f.classList.toggle('solo-ida', ida); c.vuelta.disabled = ida; };
  const minimo = () => { if (!c.vuelta || !c.ida.value) return; c.vuelta.min = tipo === 'hoteles' ? iso(1, c.ida.value) : c.ida.value; if (c.vuelta.value && c.vuelta.value < c.vuelta.min) c.vuelta.value = ''; };
  tramo(); minimo();
  f.addEventListener('change', e => { if (e.target.name === 'tramo') tramo(); if (e.target.name === 'ida') minimo(); limpiar(e.target); });
  f.addEventListener('input', e => limpiar(e.target));
  const limpiar = x => { x.closest('.campo')?.classList.remove('falta'); x.removeAttribute('aria-invalid'); f.querySelector('.s-error')?.remove(); };
  const mal = (x, t) => { f.querySelector('.s-error')?.remove(); x.closest('.campo').classList.add('falta'); x.setAttribute('aria-invalid', 'true'); f.insertAdjacentHTML('beforeend', `<p class="s-error" role="alert">${t}</p>`); x.focus(); };
  const QUE = { desde: tipo === 'traslados' ? 'Contanos dónde te buscamos.' : 'Contanos desde qué ciudad salís.', hasta: tipo === 'hoteles' ? 'Contanos dónde te querés alojar.' : 'Contanos a dónde vas.', ida: tipo === 'hoteles' ? 'Elegí el día de entrada.' : 'Elegí el día.', vuelta: tipo === 'hoteles' ? 'Elegí el día de salida, después de la entrada.' : 'Elegí el día de vuelta, o marcá «Solo ida».', hora: 'Elegí la hora.' };
  f.addEventListener('submit', e => {
    e.preventDefault();
    for (const x of f.querySelectorAll('input[required]:not(:disabled)')) if (!x.value.trim() || !x.validity.valid) return mal(x, x.type === 'date' && x.value ? 'Esa fecha no se puede elegir. Probá con otra.' : QUE[x.name]);
    if (c.desde && plano(c.desde.value) === plano(c.hasta.value)) return mal(c.hasta, 'La salida y el destino son el mismo lugar.');
    const qs = new URLSearchParams(); for (const [k, v] of new FormData(f)) if (String(v).trim()) qs.set(k, String(v).trim());
    location.hash = `#/${tipo}?${qs}`;
  });
}

/* portada: las pestañas cambian el formulario ahí mismo */
function activarPortada(raiz, paquetes, activarPaquetes, alCambiar) {
  const caja = raiz.querySelector('[data-buscador]'); if (!caja) return; const hueco = caja.querySelector('.b-hueco');
  caja.querySelector('.pest').addEventListener('click', e => { const b = e.target.closest('[data-tipo]'); if (!b || b.getAttribute('aria-pressed') === 'true') return;
    caja.querySelectorAll('[data-tipo]').forEach(x => x.setAttribute('aria-pressed', x === b)); const t = b.dataset.tipo;
    hueco.innerHTML = t === 'paquetes' ? paquetes() : form(t); t === 'paquetes' ? activarPaquetes(raiz) : activarForm(hueco.querySelector('form')); alCambiar(t); });
  activarForm(hueco.querySelector('.serv-form'));
}

/* ---------- resultados ---------- */
const N = '<span class="hueco-dato">$ 000.000</span>';
const FILTROS = { vuelos: [['Escalas', ['Directo', '1 escala', '2 o más']], ['Equipaje', ['Con valija de cabina', 'Con valija despachada']], ['Horario de salida', ['Mañana', 'Tarde', 'Noche']]], hoteles: [['Categoría', ['5 estrellas', '4 estrellas', '3 estrellas']], ['Régimen', ['Solo alojamiento', 'Con desayuno', 'All inclusive']], ['Cancelación', ['Sin cargo']]], traslados: [['Tipo', ['Privado', 'Compartido']], ['Vehículo', ['Auto', 'Van', 'Accesible']]] };
const precio = (que, b) => `<div class="s-precio"><small>${que}</small>${N}<button class="boton primario chico" type="button" data-ejemplo>${b}</button></div>`;
const tramoV = (a, b, t, esc_) => `<div class="s-tramo-v"><small>${t}</small><div><b>00:00</b><span>${esc(a)}</span></div><div class="s-linea"><small>${esc_}</small><i></i></div><div><b>00:00</b><span>${esc(b)}</span></div></div>`;
function filas(tipo, q) {
  if (tipo === 'vuelos') { const v = PR.buscar('vuelos', q.hasta)[0], ls = v ? PR.lineas(v).slice(0, 4) : ['Aerolínea', 'Aerolínea', 'Aerolínea']; return ls.map(l => [l, 'Escalas']).map(([l, e]) => `<article class="s-fila"><div class="s-que"><p class="s-marca">${icp('vuelo')} ${esc(l)}</p>${tramoV(q.desde, q.hasta, 'Ida', e)}${q.tramo === 'ida' ? '' : tramoV(q.hasta, q.desde, 'Vuelta', e)}<ul class="s-datos"><li>${icp('bolso')} Artículo personal</li><li>${icp('equipaje')} Valija de cabina</li></ul></div>${precio('Por persona, final', 'Elegir vuelo')}</article>`).join(''); }
  if (tipo === 'hoteles') { const hs = PR.buscar('hoteles', q.hasta).sort((a, b) => (b.nombre === q.hotel) - (a.nombre === q.hotel)).slice(0, 8); return (hs.length ? hs : [{ estrellas: 5 }, { estrellas: 4 }, { estrellas: 4 }]).map(x => { const e = x.estrellas; return `<article class="s-fila s-hotel"><div class="s-foto">${icp('hotel')}<small>Foto del hotel</small></div><div class="s-que"><h3>${esc(x.nombre || 'Nombre del hotel')}</h3><p class="s-marca" aria-label="${e} estrellas">${'★'.repeat(e)}</p><ul class="s-datos"><li>${icp('lugar')} Zona, en ${esc(q.hasta)}</li><li>${icp('desayuno')} ${x.nombre ? PR.regimen(x) : 'Régimen'}</li><li>${icp('agenda')} Hasta cuándo se cancela sin cargo</li></ul></div>${precio(q.ida && q.vuelta ? `Total, ${plural(Math.max(1, Math.round((new Date(q.vuelta) - new Date(q.ida)) / 864e5)), 'noche', 'noches')}` : 'Total', 'Ver habitaciones')}</article>`; }).join(''); }
  return [['Privado', 'Solo para vos y quienes viajan con vos'], ['Compartido', 'Con otros pasajeros del mismo horario']].map(([t, d]) => `<article class="s-fila"><div class="s-que"><h3>${t}</h3><p class="chico suave" style="margin:2px 0 10px">${d}</p><ul class="s-datos"><li>${icp('traslado')} Vehículo</li><li>${icp('gente')} ${plural(+q.pax || 2, 'pasajero', 'pasajeros')}</li><li>${icp('equipaje')} Valijas que entran</li><li>${icp('lugar')} Punto de encuentro</li></ul></div>${precio('Total del traslado', 'Elegir traslado')}</article>`).join('');
}
const TIT = { vuelos: q => `${q.desde} a ${q.hasta}`, hoteles: q => `Hoteles en ${q.hasta}`, traslados: q => `${q.desde} a ${q.hasta}` };
const VACIO = { vuelos: ['Vuelos', 'Elegí ciudad y fechas, y compará horarios, escalas y equipaje.'], hoteles: ['Hoteles', 'Elegí ciudad y fechas, y compará categoría, zona y régimen.'], traslados: ['Traslados', 'Del aeropuerto al hotel, y de vuelta.'] };

/* el cuadro grande de cada pestaña, en la portada y en su página. Los videos son los mismos de la portada */
const PORTADA = {
  vuelos: { clip: 'copenhague', y: 0, corto: 'Vuelos', pildoras: ['Ida y vuelta', 'Solo ida'], titulo: 'El viaje empieza en el avión', texto: 'Elegí de dónde salís, a dónde vas y cuándo. Comparás horarios, escalas y equipaje.', cta: 'Ver destinos', href: '#/vuelos' },
  hoteles: { clip: 'caribe', y: 75, corto: 'Hoteles', pildoras: ['Todas las categorías'], titulo: 'Dormí donde te guste despertarte', texto: 'Elegí la ciudad y las fechas. Comparás categoría, zona y régimen.', cta: 'Ver hoteles', href: '#/hoteles' },
  traslados: { clip: 'paris', y: 85, corto: 'Traslados', pildoras: ['Aeropuerto', 'Hotel'], titulo: 'Llegás y te están esperando', texto: 'Del aeropuerto al hotel, y de vuelta.', cta: 'Ver traslados', href: '#/traslados' },
};
function pagina($app, tipo, q, tarjeta, V) {
  const hay = q.hasta && (tipo === 'hoteles' || q.desde), n = +q.pax || 2;
  const lugar = plano(q.hasta), paq = (hay ? P.filter(p => h.salidasVigentes(p).length && p.destinos.some(d => plano(d) === lugar || (lugar.length > 3 && plano(d).includes(lugar)))) : []).slice(0, 6);
  const resumen = [fecha(q.ida) && (fecha(q.vuelta) && q.tramo !== 'ida' && tipo !== 'traslados' ? `${fecha(q.ida)} al ${fecha(q.vuelta)}` : fecha(q.ida)), tipo === 'traslados' && q.hora, tipo === 'hoteles' ? plural(n, 'persona', 'personas') : plural(n, 'pasajero', 'pasajeros'), tipo === 'hoteles' && q.hab && plural(+q.hab, 'habitación', 'habitaciones')].filter(Boolean).join(' · ');
  const wa = WA(hay ? `Hola, busco ${tipo === 'vuelos' ? 'un vuelo de' : tipo === 'hoteles' ? 'hotel:' : 'un traslado de'} ${TIT[tipo](q)}. ${resumen}` : `Hola, quiero consultar por ${tipo}`);
  $app.innerHTML = `
  <div class="s-cab ${hay ? '' : 's-video'}">${hay ? '' : `<div class="s-fondo" style="--y:${PORTADA[tipo].y}%"><picture><source media="(max-width: 759px)" srcset="video/h-${PORTADA[tipo].clip}-cel.webp"><img class="im" src="video/h-${PORTADA[tipo].clip}.webp" alt=""></picture><video class="vid" muted loop playsinline preload="none" tabindex="-1" aria-hidden="true" data-video="h-${PORTADA[tipo].clip}"></video></div><button class="vid-pausa redondo" aria-label="Pausar el video" hidden></button>`}<div class="envase buscador">${hay ? '' : `<h1 class="titulo-k">${VACIO[tipo][0]}</h1><p>${VACIO[tipo][1]}</p>`}${pestanas(tipo, true)}<div class="b-hueco">${form(tipo, q)}</div></div></div>
  ${hay ? '' : `<section class="seccion beige"><div class="envase"><div class="cab-seccion"><div><p class="volanta">${PR.TXT[tipo].porque}</p><h2 class="titulo-k">${PR.TXT[tipo].rec}</h2></div></div>${V.riel(PR.elegidos(tipo), PR.tarjeta)}<p class="p-nota">${PR.TXT[tipo].nota}</p></div></section>`}
  <div class="envase s-cuerpo">
    ${hay ? `<h1 class="titulo-k">${esc(TIT[tipo](q))}</h1><p class="suave">${esc(resumen)}</p>` : ''}
    ${hay ? `<p class="s-ejemplo">${ic('info')}<span><b>Ejemplo de diseño.</b> ${PR.buscar(tipo, q.hasta).length && tipo !== 'traslados' ? `${tipo === 'vuelos' ? 'Las aerolíneas' : 'Los hoteles'} son de nuestros paquetes. ` : ''}Los ${tipo === 'hoteles' ? 'precios, las fotos y la disponibilidad' : 'horarios y precios'} los trae el buscador cuando se conecte.</span></p>
    <div class="s-cols"><aside class="s-filtros" aria-label="Filtros de ejemplo">${FILTROS[tipo].map(([t, l]) => `<fieldset><legend>${t}</legend>${l.map(x => `<label><input type="checkbox" data-ejemplo> ${x}</label>`).join('')}</fieldset>`).join('')}</aside><div class="s-lista">${filas(tipo, q)}</div></div>` : ''}
    <div class="ayuda-fila"><div><b>¿Preferís que lo busque un asesor?</b><div class="chico suave">Pasanos los datos y te mandamos opciones.</div></div><a class="boton wa chico" href="${wa}" target="_blank" rel="noopener">${ic('whatsapp')} Hablar con un asesor</a></div>
    ${paq.length ? `<section class="s-paq"><h2 class="titulo-k">También podés ir con todo resuelto</h2><p class="suave">Paquetes publicados que pasan por ${esc(q.hasta)}.</p><div class="carrusel de-tres" data-cambia>${paq.map(tarjeta).join('')}</div></section>` : ''}
  </div>`;
  activarForm($app.querySelector('.serv-form')); $app.querySelectorAll('.riel').forEach(V.activarRiel);
  $app.querySelector('.s-cuerpo').addEventListener('click', e => { const x = e.target.closest('[data-ejemplo]'); if (x) { if (x.type === 'checkbox') x.checked = false; aviso('Es un ejemplo de diseño: se activa cuando se conecte el buscador.'); } });
}
return { PORTADA, TIPOS, pestanas, form, activarPortada, pagina, titulo: (t, q) => q.hasta && (t === 'hoteles' || q.desde) ? (t === 'hoteles' ? '' : TIPOS[t][1] + ' ') + TIT[t](q) : VACIO[t][0] };
};
