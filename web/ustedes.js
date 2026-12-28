/* «Ustedes»: los álbumes de los pasajeros y sus reseñas, dentro de Detupaper.
   Todo lo de acá es de EJEMPLO: las fotos son del banco y los textos marcan el lugar. Se reemplaza por fotos y reseñas reales, con permiso de cada pasajero. */
window.USTEDES = (h, cabezal) => {
const { esc, ic, imagen, FOTOS, WA } = h; const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const f = (l, n = 0) => { const a = FOTOS[l] || []; return a[n % (a.length || 1)]; }; const im = (x, t = '60vw') => imagen(x, t);
const sello = (t, c) => `<i class="al-sello" style="--s:${c}"><b>${t}</b></i>`; const pola = (x, cls, pie = '') => `<span class="al-pola ${cls}"><span>${im(x, '20vw')}</span><em>${pie}</em></span>`;
/* páginas dobles: cada una tiene su armado */
const H = {
  plena: (a, b, c, pie) => `<div class="al-full">${im(a)}</div>${pola(b, 'p1', pie)}${pola(c, 'p2')}`,
  papel: (a, b, c, d, t, x) => `<div class="al-papel cuadros"><div class="al-tres"><span>${im(a, '20vw')}</span><span>${im(b, '20vw')}</span><span>${im(c, '20vw')}</span></div><div class="al-uno"><p>${t}</p><span>${im(d, '30vw')}</span><small>${x}</small></div></div>`,
  cine: (a, l, t) => `<div class="al-full">${im(a)}</div><div class="al-cine">${l.map(x => `<span>${im(x, '15vw')}</span>`).join('')}</div><p class="al-nota">${t}</p>`,
  postal: (a, lugar, c, t) => `<div class="al-papel liso"><div class="al-postal"><p>${t}</p>${sello(lugar, c)}<span class="al-dir"><i></i><i></i><i></i></span></div></div><div class="al-media">${im(a, '35vw')}</div>`,
  rota: (a, b, t) => `<div class="al-full">${im(b)}</div><div class="al-rota"><div>${im(a)}</div></div><p class="al-grande">${t}</p>`,
};
const TXT = 'Acá va lo que nos cuente quien viajó.';
const ALBUMES = [
  { id: 'estambul', lugar: 'Estambul y Capadocia', tapa: f('Capadocia', 4), c: '#D98A1F', b: '#7A2B2E', h: () => [H.rota(f('Estambul', 1), f('Capadocia', 4), 'Turquía'), H.papel(f('Estambul', 0), f('Estambul', 2), f('Capadocia', 1), f('Capadocia', 0), 'El día de los globos', TXT), H.cine(f('Capadocia', 2), [f('Estambul', 1), f('Capadocia', 3), f('Estambul', 3), f('Capadocia', 0)], TXT), H.postal(f('Estambul', 3), 'Estambul', '#C2431F', TXT), H.plena(f('Capadocia', 3), f('Estambul', 0), f('Capadocia', 1), 'Los globos, bien temprano')] },
  { id: 'patagonia', lugar: 'El Calafate y Ushuaia', tapa: f('El Calafate', 0), c: '#2A6FAE', b: '#1D4870', h: () => [H.plena(f('El Calafate', 1), f('Ushuaia', 0), f('El Calafate', 2), 'Frente al hielo'), H.postal(f('Ushuaia', 1), 'Ushuaia', '#2A6FAE', TXT), H.rota(f('El Calafate', 0), f('Ushuaia', 0), 'Al sur'), H.papel(f('Ushuaia', 1), f('El Calafate', 2), f('Ushuaia', 2), f('El Calafate', 3), 'El último día', TXT), H.cine(f('Ushuaia', 2), [f('El Calafate', 0), f('Ushuaia', 1), f('El Calafate', 1), f('Ushuaia', 0)], TXT)] },
  { id: 'caribe', lugar: 'Punta Cana', tapa: f('Punta Cana', 0), c: '#0B7F86', b: '#0A5A60', h: () => [H.cine(f('Punta Cana', 1), [f('Punta Cana', 0), f('Aruba', 0), f('Punta Cana', 2), f('Samaná', 0)], TXT), H.rota(f('Punta Cana', 2), f('Punta Cana', 0), 'Playa'), H.papel(f('Aruba', 1), f('Punta Cana', 1), f('Samaná', 0), f('Punta Cana', 3), 'Diez de la mañana', TXT), H.plena(f('Punta Cana', 0), f('Punta Cana', 2), f('Samaná', 1), 'El muelle'), H.postal(f('Punta Cana', 1), 'Caribe', '#0B7F86', TXT)] },
  { id: 'norte', lugar: 'Salta y Cafayate', tapa: f('Salta', 0), c: '#B4552D', b: '#7C3A20', h: () => [H.papel(f('Salta', 1), f('Cafayate', 0), f('Salta', 2), f('Salta', 0), 'La Ruta 68', TXT), H.plena(f('Cafayate', 1), f('Salta', 0), f('Cafayate', 0), 'Parada en la quebrada'), H.postal(f('Cafayate', 0), 'Salta', '#B4552D', TXT), H.rota(f('Salta', 2), f('Cafayate', 1), 'El norte'), H.cine(f('Salta', 0), [f('Cafayate', 0), f('Salta', 1), f('Cafayate', 1), f('Salta', 2)], TXT)] },
  { id: 'rio', lugar: 'Río de Janeiro', tapa: f('Río de Janeiro', 0), c: '#23794A', b: '#1B5236', h: () => [H.rota(f('Río de Janeiro', 1), f('Río de Janeiro', 0), 'Río'), H.cine(f('Río de Janeiro', 2), [f('Búzios', 0), f('Río de Janeiro', 0), f('Búzios', 1), f('Río de Janeiro', 1)], TXT), H.papel(f('Búzios', 0), f('Río de Janeiro', 2), f('Búzios', 1), f('Río de Janeiro', 3), 'Subida al Corcovado', TXT), H.postal(f('Búzios', 0), 'Río', '#23794A', TXT), H.plena(f('Río de Janeiro', 0), f('Búzios', 1), f('Río de Janeiro', 2), 'El último atardecer')] },
];
const medio = (html, lado) => `<div class="al-m ${lado}"><div class="al-c">${html}</div></div>`;

function ustedes(app) {
  app.innerHTML = `${cabezal('ustedes')}<section class="us"><div class="envase us-cab"><h1 class="titulo-k">Ustedes</h1><p>Los viajes, contados por quienes los hicieron. Abrí un álbum y pasá las hojas.</p></div>
    <p class="us-ej">Álbumes de ejemplo, con fotos del banco. Faltan los de los pasajeros.</p>
    <div class="us-mesa"><div class="al" tabindex="0" role="group" aria-roledescription="álbum"></div>
      <div class="us-mando"><button class="redondo" data-h="-1" aria-label="Hoja anterior"><span class="al-atras">${ic('flecha')}</span></button><p aria-live="polite"><b></b><span></span></p><button class="redondo" data-h="1" aria-label="Hoja siguiente">${ic('flecha')}</button></div></div>
    <div class="envase"><h2 class="titulo-k us-t">Más álbumes</h2><div class="us-estante" role="group" aria-label="Elegir un álbum">${ALBUMES.map((a, i) => `<button data-album="${i}" style="--c:${a.c}" aria-pressed="false"><span class="us-libro"><span class="us-tapa">${im(a.tapa, '220px')}<b>${esc(a.lugar)}</b></span></span></button>`).join('')}</div></div></section>
    <section class="us-pedir"><div class="envase"><div><h2 class="titulo-k">¿Viajaste con nosotros?</h2><p>Mandanos tus fotos y armamos tu álbum. Se publica solo si nos das el OK.</p></div><a class="boton blanco" target="_blank" rel="noopener" href="${WA('Hola, quiero mandar las fotos de mi viaje para Detupaper')}">${ic('whatsapp')} Mandar mis fotos</a></div></section>
    <div class="envase us-otra"><a class="enlace" href="#/revista/resenas">Leer las reseñas ${ic('flecha', 'ch')}</a></div>`;
  const el = app.querySelector('.al'), txt = app.querySelector('.us-mando p'); let hojas = [], c = 0, girando = false, alb = -1;
  const ubicar = () => { hojas.forEach((x, i) => { const k = i - c; x.style.setProperty('--k', k); x.style.zIndex = 50 - Math.abs(k); x.classList.toggle('abierta', !k); }); txt.lastElementChild.textContent = `Hoja ${c + 1} de ${hojas.length}`; app.querySelector('[data-h="-1"]').disabled = !c; app.querySelector('[data-h="1"]').disabled = c === hojas.length - 1; };
  const abrir = i => {
    if (i === alb) return; alb = i; c = 0; const A = ALBUMES[i]; el.innerHTML = A.h().map(x => `<div class="al-p" aria-hidden="true">${medio(x, 'izq')}${medio(x, 'der')}</div>`).join(''); hojas = [...el.children]; el.setAttribute('aria-label', `Álbum de ${A.lugar}. Flechas para pasar las hojas.`); txt.firstElementChild.textContent = A.lugar; app.querySelector('.us').style.setProperty('--us', A.b);
    app.querySelectorAll('[data-album]').forEach((b, k) => b.setAttribute('aria-pressed', k === i)); ubicar();
    if (!quieto()) hojas.forEach((x, k) => x.animate({ translate: ['0 60px', '0 0'], opacity: [0, 1] }, { duration: 520, delay: k * 60, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' }));
  };
  const pasar = d => {
    const n = c + d; if (girando || n < 0 || n >= hojas.length) return; if (quieto()) { c = n; return ubicar(); } girando = true;
    const de = hojas[c], a = hojas[n], sale = d > 0 ? 'der' : 'izq', entra = d > 0 ? 'izq' : 'der';
    /* la hoja que gira: adelante lo que se va, atrás lo que llega */
    const hoja = document.createElement('div'); hoja.className = `al-gira ${sale}`; const cara = (p, l, k) => { const m = p.querySelector('.al-m.' + l).cloneNode(true); m.classList.add(k); return m; }; hoja.append(cara(de, sale, 'frente'), cara(a, entra, 'dorso')); el.append(hoja);
    const viejo = c; c = n; ubicar(); de.style.setProperty('--k', 0); de.classList.add('abierta', 'queda-' + entra); a.classList.add('falta-' + entra); de.style.zIndex = 60; a.style.zIndex = 59;
    hoja.animate({ transform: ['perspective(1900px) rotateY(0deg)', `perspective(1900px) rotateY(${d > 0 ? -180 : 180}deg)`] }, { duration: 820, easing: 'cubic-bezier(.45,.05,.3,1)', fill: 'forwards' }).onfinish = () => { hoja.remove(); de.classList.remove('queda-' + entra); a.classList.remove('falta-' + entra); girando = false; ubicar(); };
  };
  app.querySelectorAll('[data-h]').forEach(b => b.onclick = () => pasar(+b.dataset.h)); app.querySelectorAll('[data-album]').forEach(b => b.onclick = () => { if (girando) return; abrir(+b.dataset.album); app.querySelector('.us-mesa').scrollIntoView({ block: 'center', behavior: quieto() ? 'instant' : 'smooth' }); });
  el.onkeydown = e => { if (e.key === 'ArrowRight') pasar(1); else if (e.key === 'ArrowLeft') pasar(-1); };
  let x0 = null, y0 = 0; el.onpointerdown = e => { x0 = e.clientX; y0 = e.clientY; }; el.onpointerup = e => { if (x0 === null) return; const dx = e.clientX - x0; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - y0)) pasar(dx < 0 ? 1 : -1); else if (Math.abs(dx) < 6) { const r = el.getBoundingClientRect(); pasar(e.clientX > r.left + r.width / 2 ? 1 : -1); } x0 = null; }; el.ondragstart = e => e.preventDefault();
  abrir(0);
}

const EST = 'M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.700 3.100 1.200-6.400L2.800 9.500l6.400-.8z';
const estrellas = n => `<span class="es" role="img" aria-label="${n ? `${n} de 5 estrellas` : 'Sin puntaje todavía'}">${[1, 2, 3, 4, 5].map(i => `<svg viewBox="0 0 24 24" class="${i <= n ? 'si' : ''}" style="--i:${i}"><path d="${EST}"/></svg>`).join('')}</span>`;
const EJ = [['Salida grupal', 'Estambul', 1, 'Acá va una reseña larga, tal cual la escribió el pasajero: qué viaje hizo, con quién fue y qué fue lo que más le gustó. Se copia sin corregirla.'], ['Caribe', 'Punta Cana', 0, 'Acá va una reseña corta.'], ['Argentina', 'Ushuaia', 0, 'Acá va una reseña que nombre al asesor o a la sucursal que armó el viaje.'], ['Europa', 'Santorini', 0, 'Acá va una reseña con foto del pasajero, si la mandó.'], ['Brasil', 'Río de Janeiro', 1, 'Acá va una reseña que cuente cómo se resolvió un problema durante el viaje. Es la que más ayuda a decidir.'], ['Argentina', 'Salta', 0, 'Acá va una reseña corta.']];
const resena = ([tipo, lugar, foto, t], n = 0, quien = 'Nombre del pasajero', ej = true) => `<article class="re-card">${foto ? `<div class="re-foto">${im(f(lugar, 1), '30vw')}</div>` : ''}<div>${estrellas(n)}<p>${esc(t)}</p><footer><b>${esc(quien)}</b><span>${esc(tipo)}${lugar ? ` · ${esc(lugar)}` : ''}</span></footer>${ej ? '<em>Ejemplo</em>' : ''}</div></article>`;
function resenas(app) {
  app.innerHTML = `${cabezal('resenas')}<header class="re-cab"><div class="envase"><h1 class="titulo-k">Lo que dicen<br>al volver</h1><p>Reseñas de quienes ya viajaron, tal cual las escribieron. Van a salir del perfil de Google de cada sucursal: falta conectarlo, por eso estas son de ejemplo.</p></div></header><div class="envase re">
    <div class="re-muro">${EJ.map(x => resena(x)).join('')}</div>
    </div><section class="re-form"><div class="envase"><h2 class="titulo-k">Contanos el tuyo</h2><form id="f-re" novalidate><fieldset><legend>¿Cómo la pasaste?</legend><div class="re-pick">${[5, 4, 3, 2, 1].map(i => `<input type="radio" name="n" id="e${i}" value="${i}"><label for="e${i}"><span class="sr">${i} de 5</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${EST}"/></svg></label>`).join('')}</div></fieldset>
      <div class="form"><div class="cp"><label for="re-n">Tu nombre</label><input id="re-n" autocomplete="name"></div><div class="cp"><label for="re-v">¿A dónde viajaste?</label><input id="re-v"></div><div class="cp todo"><label for="re-t">Tu reseña</label><textarea id="re-t" rows="4"></textarea></div></div><p class="msj" role="alert" hidden></p><button class="boton primario">Enviar reseña</button></form></div></section>`;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('ve'); io.unobserve(e.target); } }), { threshold: .3 }); app.querySelectorAll('.re-card').forEach(x => io.observe(x));
  const fo = app.querySelector('#f-re'); fo.onsubmit = e => { e.preventDefault(); const n = +new FormData(fo).get('n'), q = fo.querySelector('#re-n').value.trim(), t = fo.querySelector('#re-t').value.trim(), m = fo.querySelector('.msj'); const falta = !n ? 'Elegí cuántas estrellas.' : !q ? 'Escribí tu nombre.' : !t ? 'Escribí tu reseña.' : ''; m.hidden = !falta; m.textContent = falta; if (falta) return (fo.querySelector(!n ? '#e5' : !q ? '#re-n' : '#re-t')).focus();
    fo.outerHTML = `<div class="re-vista" tabindex="-1"><p><b>Así se vería.</b> Es una maqueta: no se envió ni se publicó.</p>${resena(['Tu viaje', fo.querySelector('#re-v').value.trim(), 0, t], n, q, false)}</div>`; const v = app.querySelector('.re-vista'); v.querySelector('.re-card').classList.add('ve'); v.focus(); };
}
return { ustedes, resenas };
};
