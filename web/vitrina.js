/* Piezas de vitrina: banners que rotan, cards en 3D, regiones a pantalla completa y la card que se da vuelta y muestra las salidas.
   app.js le pasa sus utilidades y usa lo que devuelve. Los datos son siempre los del paquete: nada inventado. */
window.VITRINA = (h, ambiente = () => {}) => {
const { HAY_SHOWS, P, porId, enRegion, esc, ic, ars, usd, plural, imagen, urlFoto, FOTOS, fotoDe, lugarFoto, desde, proxima, salidasVigentes, precioSalida, cuotasDe, baseDe, notaBase, soloSingle, textoNoches, iconosIncluye, avisos, urlP, ruta, lugar, fechaCorta, fechaLarga, mesDe, nombreMes, REGIONES, NOMBRE_REGION, WA, filtrar, saleTexto, cuandoSale } = h;
const MOV = window.MOV || {};
const quieto = () => MOV.quieto ? MOV.quieto() : matchMedia('(prefers-reduced-motion: reduce)').matches;
const dos = n => String(n).padStart(2, '0');

/* ---------- cards ---------- */
const datos3 = p => { const d = desde(p), px = proxima(p), n = salidasVigentes(p).length; return [[textoNoches(p).replace(/ noches?$/, ''), /^1$/.test(p.noches) ? 'Noche' : 'Noches'], px && px.fecha ? [fechaCorta(px.fecha), 'Sale'] : null, n > 1 ? [n, 'Salidas'] : null, d.cuotas > 1 ? [d.cuotas, 'Cuotas, hasta'] : null].filter(x => x && x[0]).slice(0, 3); };
const tres = p => `<dl class="tres">${datos3(p).map(([v, t]) => `<div><dt>${t}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const precio = p => { const d = desde(p); if (!proxima(p)) return `<div class="pre"><b>Consultá fechas</b><small>Sin salidas publicadas</small></div>`; return `<div class="pre"><small>${baseDe(p)}, desde</small><b>${ars(d.ars)}</b>${d.usd ? `<small>o ${usd(d.usd)} en efectivo</small>` : ''}</div>`; };
const fotoCard = (p, tam, cls = '') => { const f = fotoDe(p); return `<div class="foto reg-${p.region} ${f ? 'con-foto' : ''} ${cls}">${imagen(f, tam)}<div class="marcas">${avisos(p).slice(0, 2).map(([t, c]) => `<span class="sello ${c}">${t}</span>`).join('')}</div>${f ? '' : `<span class="nombre" aria-hidden="true">${esc(lugar(p))}</span>`}</div>`; };
const trae = (p, n = 3) => { const i = iconosIncluye(p); return `<ul class="trae" aria-label="Incluye">${i.slice(0, n).map(([k, t]) => `<li>${icp(k)}${t}</li>`).join('')}${i.length > n ? `<li class="mas-inc" title="${i.slice(n).map(x => x[1]).join(', ')}">+${i.length - n}<span class="solo-lector"> ${i.slice(n).map(x => x[1]).join(', ')}</span></li>` : ''}</ul>`; };
const masInfo = (p, t = proxima(p) ? 'Ver salidas' : 'Consultar fechas') => `<button class="boton oscuro chico" data-salidas="${p.id}" aria-label="${t}: ${esc(p.titulo)}">${t} ${ic('flecha', 'ch')}</button>`;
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
      <p class="mini suave sale-de">${ic('avion', 'ch')} ${esc(saleTexto(p))}</p></div>
    <div class="lado">${precio(p)}${cuotasDe(p) ? `<span class="cuo">${cuotasDe(p)}</span>` : ''}${masInfo(p, n ? `Ver ${plural(n, 'salida', 'salidas')}` : undefined)}</div></article>`;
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
      <div class="cambio-lista" tabindex="0" role="group" aria-label="Fechas de salida">${meses.map(m => `<div class="c-mes" data-mes="${m}"><h5>${m ? nombreMes(m) : 'Fecha a confirmar'}</h5><div class="c-fechas">${sal.filter(s => mesDe(s.fecha) === m).map(s => { const pr = precioSalida(s); return `<a href="${pase(s)}" class="c-fecha ${pr && pr.ars === min && sal.length > 1 ? 'mejor' : ''}"><span class="c-dia"><b>${esc(cuandoSale(s))}</b><small>${s.vuelta ? `vuelve ${fechaCorta(s.vuelta)}` : ''}</small></span><span class="c-pr">${pr ? ars(pr.ars) : 'Consultar'}${soloSingle(p, pr) ? '<small>en single</small>' : ''}${pr && pr.ars === min && sal.length > 1 ? '<small>Menor precio</small>' : ''}</span></a>`; }).join('')}</div></div>`).join('') || `<p class="suave">Ahora no hay salidas publicadas para este viaje. Un asesor te cuenta si hay fechas nuevas.</p>`}</div>
      <footer><p class="mini suave">${sal.length ? notaBase(p) : ''}</p><a class="boton primario chico" href="${urlP(p)}">Ver el viaje completo ${ic('flecha', 'ch')}</a></footer>
    </div></section>`;
}
const conPaso = (f, foto, sigue) => {
  if (quieto() || !document.startViewTransition) { f(); return; }
  if (foto) foto.style.viewTransitionName = 'foto-viaje';
  const vt = document.startViewTransition(() => { if (foto) foto.style.viewTransitionName = ''; f(); const n = sigue(); if (n) n.style.viewTransitionName = 'foto-viaje'; });
  vt.ready.catch(() => {}); vt.finished.catch(() => {}).then(() => { const n = sigue(); if (n) n.style.viewTransitionName = ''; });
};
function abrir(boton) {
  const p = porId[+boton.dataset.salidas]; const host = boton.closest('[data-cambia]'); if (!p || !host || host._abre) return; host._abre = true; // el cambio tarda un cuadro: un segundo clic no abre otro panel
  const foto = boton.closest('.tarjeta, .fila, .fl-card, .flujo')?.querySelector('.fl-card.activa .foto, .foto'); const x = host.scrollLeft; let panel;
  conPaso(() => { host._abre = false; if (!host.isConnected) return; host.insertAdjacentHTML('afterend', panelSalidas(p)); panel = host.nextElementSibling; host.hidden = true;
    history.pushState({ ...history.state, panel: 1 }, ''); addEventListener('popstate', atras); // «atrás» cierra el panel, como espera el gesto del celular
    const salir = () => { if (history.state?.panel) history.back(); else volver(); };
    panel.querySelector('[data-volver]').onclick = salir; panel.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); salir(); } });
    panel.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey && history.state?.panel) { e.preventDefault(); location.replace(a.href); } });
    panel.focus({ preventScroll: true }); const r = panel.getBoundingClientRect(); if (r.top < 170 || r.top > innerHeight * .6) scrollBy({ top: r.top - 190, behavior: 'instant' }); }, foto, () => panel?.querySelector('.cambio-foto'));
  function atras() { removeEventListener('popstate', atras); volver(); }
  function volver() { if (!panel?.isConnected) return; conPaso(() => { if (!panel.isConnected) return; host.hidden = false; panel.remove(); host.scrollLeft = x; boton.focus({ preventScroll: true }); const r = host.getBoundingClientRect(); if (r.top < 100) scrollBy({ top: r.top - 190, behavior: 'instant' }); }, panel.querySelector('.cambio-foto'), () => foto?.isConnected ? foto : null); }
}
document.addEventListener('click', e => { const at = e.target.closest?.('[data-a-min], [data-a-mes]'); if (at) { const L = at.closest('.cambio').querySelector('.cambio-lista'); const d = at.dataset.aMes ? L.querySelector(`[data-mes="${at.dataset.aMes}"]`) : L.querySelector('.mejor'); if (d) L.scrollTo({ top: d.getBoundingClientRect().top - L.getBoundingClientRect().top + L.scrollTop - (at.dataset.aMes ? 0 : 44), behavior: quieto() ? 'auto' : 'smooth' }); at.closest('.c-atajos').querySelectorAll('.chip').forEach(c => { c.classList.toggle('activo', c === at); c.setAttribute('aria-pressed', c === at); }); return; }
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

/* ---------- 1 · portada: la tarjeta que sigue crece hasta ser el fondo (como «Timed Cards Opening») ---------- */
const PAUSA = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>', SEGUIR = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>';
/* videos en loop: la foto queda de respaldo. No se bajan con ahorro de datos, conexión lenta o animaciones apagadas */
const video = k => k ? `<video class="vid" muted loop playsinline preload="none" tabindex="-1" aria-hidden="true" data-video="${k}"></video>` : '';
const PAUSAR = `<button class="vid-pausa redondo" aria-label="Pausar el video" hidden></button>`;
function activarVideos(raiz) {
  const red = navigator.connection; if (quieto() || red?.saveData || /2g|3g/.test(red?.effectiveType || '')) return;
  raiz.querySelectorAll('video[data-video]').forEach(v => { const enHero = v.closest('.r-fondo'), b = (v.closest('.sec') || v.parentElement).querySelector('.vid-pausa'); let ve = false, para = false; v.muted = true;
    const ver = () => { if (!v.isConnected) return; if (ve && !para && !document.hidden && (!enHero || enHero.matches('.activa') && !enHero.closest('.rota').matches('.quieta'))) { if (!v.src) v.src = `video/${v.dataset.video}${innerWidth < 760 ? '-cel' : ''}.mp4`; v.play().catch(() => {}); } else v.pause(); }; v._ver = ver;
    v.addEventListener('playing', () => { v.classList.add('anda'); if (b) b.hidden = false; }); new IntersectionObserver(([e]) => { ve = e.isIntersecting; ver(); }).observe(v);
    if (b) { b.innerHTML = PAUSA; b.onclick = () => { para = !para; b.innerHTML = para ? SEGUIR : PAUSA; b.setAttribute('aria-label', para ? 'Reanudar el video' : 'Pausar el video'); ver(); }; } });
}
function portada(slides, sinH1) { // «sinH1»: el título de la página está en otro lado
  return `<section class="hero rota" aria-roledescription="carrusel" aria-label="Destacados">
    <div class="r-tiempo"><i></i></div>
    <div class="r-fondos">${slides.map((s, i) => `<div class="r-fondo ${i ? '' : 'activa'}" style="--y:${s.y}%"><picture><source media="(max-width: 759px)" srcset="video/h-${s.clip}-cel.webp"><img class="im" src="video/h-${s.clip}.webp" alt="" decoding="async" ${i ? '' : 'fetchpriority="high"'}></picture>${video('h-' + s.clip)}</div>`).join('')}</div>
    <div class="envase r-cont">
      <div class="r-textos">${slides.map((s, i) => `<div class="r-texto ${i ? '' : 'activa'}" role="group" aria-roledescription="banner" aria-label="${i + 1} de ${slides.length}" ${i ? 'inert' : ''}>
        <p class="r-pildoras">${s.pildoras.map(x => `<span>${esc(x)}</span>`).join('')}</p>
        <${i || sinH1 ? 'h2' : 'h1'} class="titulo-k"><span class="r-sube">${s.titulo}</span></${i || sinH1 ? 'h2' : 'h1'}><p class="r-bajada">${esc(s.texto)}</p>
        <a class="boton blanco" href="${s.href}">${esc(s.cta)} ${ic('flecha', 'ch')}</a></div>`).join('')}</div>
      <div class="r-control"><div class="r-fila">${slides.map((s, i) => `<button class="r-card" data-slide="${i}" style="order:${i}" ${i ? '' : 'hidden'} aria-label="Ver: ${esc(s.corto)}"><img class="im" src="video/h-${s.clip}-cel.webp" alt="" decoding="async"><span><small>${esc(s.pildoras[0])}</small>${esc(s.corto)}</span></button>`).join('')}</div>
        <div class="r-linea">${flechas()}<button class="redondo" data-pausa aria-label="Pausar los banners">${PAUSA}</button><span class="r-barra"><i style="transform:scaleX(${1 / slides.length})"></i></span><span class="r-num" aria-hidden="true"><b>01</b></span></div></div>
    </div></section>`;
}
function activarPortada(raiz) {
  const el = raiz.querySelector('.rota'); if (!el) return; const DURA = 6000, CRECE = 720, SUAVE = 'cubic-bezier(.65,0,.25,1)';
  const F = [...el.querySelectorAll('.r-fondo')], T = [...el.querySelectorAll('.r-texto')], K = [...el.querySelectorAll('.r-card')]; const tiempo = el.querySelector('.r-tiempo i'), barra = el.querySelector('.r-barra i'), num = el.querySelector('.r-num b'), bp = el.querySelector('[data-pausa]'); const N = F.length;
  let i = 0, parado = quieto(), reloj = null, encima = false, vivas = [];
  const correr = () => { if (N < 2) return; reloj?.cancel(); reloj = tiempo.animate({ transform: ['scaleX(0)', 'none'] }, { duration: DURA, fill: 'both' }); reloj.onfinish = () => { if (el.isConnected) ir(i + 1); }; estado(); };
  const estado = () => { if (!reloj) return; parado || encima || el.parentElement.querySelector('.busca-banda :focus') || document.hidden || scrollY > innerHeight * .8 ? reloj.pause() : reloj.playState !== 'finished' && reloj.play(); };
  const pinta = () => { el.classList.toggle('quieta', parado); F.forEach(f => f.querySelector('video')?._ver?.()); bp.innerHTML = parado ? SEGUIR : PAUSA; bp.setAttribute('aria-label', parado ? 'Reanudar los banners' : 'Pausar los banners'); };
  const mover = (x, cuadros, op) => { const a = x.animate(cuadros, op); vivas.push(a); return a; };
  function ir(n) {
    const antes = i, sig = (n + N) % N; if (sig === antes) return correr(); vivas.forEach(a => a.finish()); vivas = []; i = sig;
    const caja = el.getBoundingClientRect(), desde = K[i].getBoundingClientRect(), eran = K.map(k => k.hidden ? null : k.getBoundingClientRect().left); const conFoco = K.includes(document.activeElement);
    K.forEach((k, j) => { k.hidden = j === i; k.style.order = (j - i + N) % N; });
    F.forEach((f, k) => { f.classList.toggle('activa', k === i); f.classList.toggle('sale', k === antes); }); T.forEach((t, k) => { t.classList.toggle('activa', k === i); t.inert = k !== i; });
    F.forEach(f => f.querySelector('video')?._ver?.()); num.textContent = dos(i + 1); barra.style.transform = `scaleX(${(i + 1) / N})`; if (conFoco) K.find(k => +k.style.order === 1).focus({ preventScroll: true });
    if (!quieto()) {
      /* 1 · la tarjeta crece desde donde estaba; el fondo viejo se oscurece */
      mover(F[i], { left: [`${desde.left - caja.left}px`, '0px'], top: [`${desde.top - caja.top}px`, '0px'], width: [`${desde.width}px`, `${caja.width}px`], height: [`${desde.height}px`, `${caja.height}px`], borderRadius: ['14px', '0px'] }, { duration: CRECE, easing: SUAVE });
      mover(F[antes], { filter: ['brightness(1)', 'brightness(.12)'] }, { duration: CRECE, easing: SUAVE });
      /* 2 · el texto viejo se va para la izquierda */
      mover(T[antes], { opacity: [1, 0], transform: ['none', 'translateX(-90px)'] }, { duration: 360, easing: 'ease-in' });
      /* 3 · la fila se corre un lugar, una atrás de otra */
      K.filter((k, j) => j !== i).sort((a, b) => a.style.order - b.style.order).forEach((k, o) => { const j = K.indexOf(k), x = k.getBoundingClientRect().left; const de = eran[j] != null && eran[j] > x - 1 ? eran[j] - x : k.offsetWidth * 1.4; mover(k, { transform: [`translateX(${de}px)`, 'none'], opacity: eran[j] == null || eran[j] <= x - 1 ? [0, 1] : [1, 1] }, { duration: CRECE, delay: 60 + o * 55, easing: SUAVE, fill: 'backwards' }); });
      /* 4 · el título nuevo sube desde la máscara, después lo demás */
      const [pil, tit, baj, cta] = T[i].children; const op = (d, t = 620) => ({ duration: t, delay: d, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
      mover(tit.firstElementChild, { transform: ['translateY(105%)', 'none'] }, op(CRECE * .62, 700)); [pil, baj, cta].forEach((x, k) => mover(x, { opacity: [0, 1], transform: ['translateY(18px)', 'none'] }, op(CRECE * .6 + [0, 220, 300][k])));
      mover(num, { transform: ['translateY(100%)', 'none'] }, op(200, 420));
    }
    correr();
  }
  el.addEventListener('click', e => { const s = e.target.closest('[data-slide]'), f = e.target.closest('[data-ir-a]'); if (s) ir(+s.dataset.slide); else if (f) ir(i + +f.dataset.irA); else if (e.target.closest('[data-pausa]')) { parado = !parado; pinta(); estado(); } });
  el.querySelector('.r-cont').addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; encima = !!e.target.closest('a, button'); estado(); }); el.addEventListener('pointerleave', () => { encima = false; estado(); });
  el.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) { encima = true; estado(); } }); el.addEventListener('focusout', () => { encima = false; estado(); });
  const ver = () => { if (!el.isConnected) { document.removeEventListener('visibilitychange', ver); removeEventListener('scroll', ver); reloj?.cancel(); return; } estado(); };
  document.addEventListener('visibilitychange', ver); addEventListener('scroll', ver, { passive: true });
  K.forEach((k, j) => { k.hidden = !j; }); manejar(el.querySelector('.r-textos'), d => ir(i + d)); pinta(); correr();
}

/* ---------- 2 · cards en 3D ---------- */
/* tipo «blanca»: card con ficha y precio. tipo «foto»: foto alta y el destino gigante por delante */
function flujo(id, ps, tipo, otra) { // «otra»: la card de vuelos, hoteles y traslados (productos.js)
  return `<div class="flujo ${tipo}" id="${id}" data-tipo="${tipo}" data-cambia aria-roledescription="carrusel">
    <div class="fl-escena">${ps.map((p, i) => otra ? otra(p, i) : tipo === 'blanca'
    ? `<article class="fl-card" data-i="${i}">${fotoCard(p, '330px')}<div class="fl-cuerpo"><h3><a href="${urlP(p)}">${esc(p.titulo)}</a></h3><p class="fl-pin">${icLugar(p.destinos[0], p.region)}${esc(ruta(p))}</p>${tres(p)}<div class="pie-card">${precio(p)}<button class="redondo negro" data-salidas="${p.id}" aria-label="Ver las salidas de ${esc(p.titulo)}">${ic('avion')}</button></div></div></article>`
    : `<article class="fl-card" data-i="${i}">${fotoCard(p, '360px')}<p class="fl-gigante" style="--n:${Math.max(...lugar(p).split(/\s+/).map(x => x.length))}" aria-hidden="true">${esc(lugar(p))}</p></article>`).join('')}</div>
    ${tipo === 'foto' ? `<div class="fl-frente">${ps.map((p, i) => `<div class="fl-texto" data-i="${i}"><h3><a href="${urlP(p)}">${esc(p.titulo)}</a></h3>${tres(p)}<div class="fl-acc">${precio(p)}${masInfo(p, 'Ver salidas').replace('oscuro', 'blanco')}</div></div>`).join('')}</div><button class="redondo fl-lado" data-ir-a="-1" aria-label="Ver la salida anterior">${ic('atras')}</button><button class="redondo fl-lado der" data-ir-a="1" aria-label="Ver la salida siguiente">${ic('flecha')}</button>` : ''}</div>`;
}
/* fondo desenfocado con la foto del viaje del medio */
function pasarFondo(fondo, p) {
  const f = p.f || fotoDe(p); if (f && fondo?.closest('.continuo, #segun')) return ambiente(fondo.closest('section'), urlFoto(f, 400)); if (!fondo || !f || !fondo.offsetParent) return; const v = fondo.lastElementChild; fondo.insertAdjacentHTML('beforeend', `<img src="${urlFoto(f, 400)}" alt="">`); const nuevo = fondo.lastElementChild; if (!quieto()) nuevo.animate({ opacity: [0, 1] }, { duration: 700 }); setTimeout(() => { if (v && fondo.lastElementChild !== v) v.remove(); }, 720);
}
/* «Paquetes por destino» y «Salidas grupales»: gira siempre, suave, card por card y sin botones. Con el mouse encima solo se frena: nada se agranda ni se achica. Un clic en una del costado la trae al frente; en la del medio, abre el viaje.
   En el celular se desliza con el dedo (o se toca una del costado) y descansa 5 s; con el teclado, ← y →. Con las animaciones apagadas no se mueve solo. */
const PASO = 3200; // ms por card
function activarFlujo(el, ps, fondo) {
  if (!el || !ps.length) return; const C = [...el.querySelectorAll('.fl-card')], T = [...el.querySelectorAll('.fl-texto')], G = C.map(c => c.querySelector('.fl-gigante')), foto = el.dataset.tipo === 'foto', n = C.length, tope = Math.min(3, n / 2);
  let t = 0, v = 0, meta = null, mira = -1, medio = -1, seVe = false, toca = 0, antes = 0, cuadro = 0, dedo = false;
  const vuelta = x => ((x % n) + n + n / 2) % n - n / 2;
  const pintar = () => {
    const u = t - Math.floor(t), pos = Math.floor(t) + u - .7 * Math.sin(2 * Math.PI * u) / (2 * Math.PI); // nunca se detiene: solo afloja al llegar a cada card
    /* el relevo: a mitad de camino el abanico se abre, las dos cards quedan lado a lado sin tocarse, y recién ahí cambia cuál va adelante */
    const abre = .22 * Math.sin(Math.PI * pos) ** 2;
    C.forEach((c, k) => { const d = vuelta(k - pos), a = Math.abs(d), ver = n < 3 ? 1 : Math.max(0, Math.min(1, (tope - a) / .5));
      c.style.setProperty('--d', d.toFixed(4)); c.style.setProperty('--a', Math.min(a, 3).toFixed(4)); c.style.setProperty('--s', Math.max(-1, Math.min(1, d)).toFixed(4)); c.style.opacity = ver; c.style.zIndex = Math.round(500 - a * 100);
      c.style.setProperty('--x', (.72 * d + Math.sign(d) * abre).toFixed(4)); c.style.pointerEvents = ver < .5 ? 'none' : ''; });
    const m = ((Math.round(pos) % n) + n) % n; if (m === medio) return; medio = m;
    C.forEach((c, k) => { c.classList.toggle('activa', k === m); if (foto) c.setAttribute('aria-hidden', 'true'); c.querySelectorAll('a, button').forEach(x => { x.tabIndex = k === m ? 0 : -1; }); }); T.forEach((x, k) => { x.classList.toggle('activa', k === m); x.inert = k !== m; }); pasarFondo(fondo, ps[m]);
    if (foto && !quieto()) { G.forEach(x => x.getAnimations().forEach(y => y.cancel())); [G[m], T[m]].forEach(x => x?.animate([{ opacity: 0, filter: 'blur(12px)' }, { opacity: 1, filter: 'blur(0)' }], { duration: 560, easing: 'cubic-bezier(.2,.7,.2,1)' })); } // el nombre y la ficha entran en foco
  };
  const paso = ahora => {
    cuadro = 0; if (!el.isConnected || !seVe) return; const dt = Math.min(50, ahora - antes); antes = ahora;
    const libre = n > 2 && !quieto() && mira < 0 && !dedo && ahora > toca && !el.querySelector(':focus-visible') && document.body.style.overflow !== 'hidden';
    v += ((libre && meta == null ? 1 : 0) - v) * (1 - Math.exp(-dt / 160));
    if (meta != null) { t = quieto() ? meta : t + (meta - t) * (1 - Math.exp(-dt / 170)); if (Math.abs(meta - t) < .002) { t = meta; meta = null; } } else { t += v * dt / PASO; if (mira >= 0) t += (Math.round(t) - t) * (1 - v) * (1 - Math.exp(-dt / 170)); } // con el mouse encima termina el pase que estaba haciendo: nunca frena a la mitad
    pintar(); cuadro = requestAnimationFrame(paso);
  };
  const andar = () => { if (!cuadro) { antes = performance.now(); cuadro = requestAnimationFrame(paso); } };
  const descansa = () => { toca = performance.now() + 5000; };
  const ir = d => { const enfocado = el.contains(document.activeElement) && !document.activeElement.matches('.fl-lado'); meta = Math.round(meta ?? t) + d; descansa(); if (enfocado) { const m = ((meta % n) + n) % n, c = (T[m] || C[m]).querySelector('h3 a'); if (T[m]) T[m].inert = false; c.tabIndex = 0; c.focus({ preventScroll: true }); } };
  manejar(el, ir);
  if (foto) { el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') mira = 0; }); el.addEventListener('pointerleave', () => { mira = -1; }); }
  else C.forEach((c, k) => { c.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') mira = k; }); c.addEventListener('pointerleave', () => { if (mira === k) mira = -1; }); });
  let tipo = 'mouse'; el.addEventListener('pointerdown', e => { tipo = e.pointerType; if (tipo !== 'mouse') { dedo = true; descansa(); } });
  ['pointerup', 'pointercancel'].forEach(x => el.addEventListener(x, () => { if (dedo) { dedo = false; descansa(); } }));
  el.addEventListener('click', e => { const f = e.target.closest('.fl-lado'); if (f) return ir(+f.dataset.irA); const c = e.target.closest('.fl-card'); if (!c) return; const k = +c.dataset.i; if (e.detail && k !== medio) { e.preventDefault(); e.stopPropagation(); ir(vuelta(k - medio)); } else if (!e.target.closest('a, button')) foto ? (location.hash = urlP(ps[k])) : c.querySelector('h3 a').click(); });
  new IntersectionObserver(es => { seVe = es.at(-1).isIntersecting; if (seVe) andar(); else mira = -1; }, { threshold: .15 }).observe(el);
  pintar();
}
/* fila de cards con flechas a los costados; el lado donde sigue habiendo viajes termina en un difuminado */
const riel = (ps, card = tarjeta) => `<div class="riel"><button class="redondo ri-f" data-riel="-1" aria-label="Ver los viajes anteriores">${ic('atras')}</button><div class="carrusel crece" data-cambia>${ps.map(x => card(x)).join('')}</div><button class="redondo ri-f der" data-riel="1" aria-label="Ver más viajes">${ic('flecha')}</button></div>`;
function activarRiel(el) {
  const c = el.querySelector('.carrusel'), [a, b] = el.querySelectorAll('.ri-f'); activarCrece(c);
  const ver = () => { const antes = c.scrollLeft > 4, mas = c.scrollLeft < c.scrollWidth - c.clientWidth - 4; c.classList.toggle('hay-antes', antes); c.classList.toggle('hay-mas', mas); a.disabled = !antes; b.disabled = !mas; el.classList.toggle('sin-f', !antes && !mas); };
  el.addEventListener('click', e => { const f = e.target.closest('.ri-f'); if (f) c.scrollBy({ left: +f.dataset.riel * (c.children[1].offsetLeft - c.children[0].offsetLeft) * 2, behavior: quieto() ? 'auto' : 'smooth' }); });
  c.addEventListener('scroll', ver, { passive: true }); new ResizeObserver(ver).observe(c); ver();
}

/* «Escapadas por Argentina»: la card bajo el mouse crece y las demás se achican (el resto está en el CSS). Acá solo se elige desde dónde crece, para que no se corte en los bordes */
function activarCrece(el) {
  if (!el) return; [...el.children].forEach(c => c.addEventListener('mouseenter', () => { const e = el.getBoundingClientRect(), w = c.offsetWidth, x = e.left + c.offsetLeft - el.scrollLeft, sobra = w * .14; const izq = Math.min(1, Math.max(0, (x - e.left) / sobra)), der = Math.min(1, Math.max(0, (e.right - x - w) / sobra)); c.style.setProperty('--ox', (izq < .5 ? izq : der < .5 ? 1 - der : .5) * 100 + '%'); }));
}

/* ---------- Experiencias: un slide solo para recitales, festivales y deporte. Las entradas eligen el viaje y la barrita marca cuánto falta para el próximo ---------- */
function experiencias() {
  const L = SHOWS(); if (!L.length) return '';
  return `<section class="exp" aria-label="Experiencias"><div class="ex-fotos">${L.map((p, i) => `<div class="ex-foto ${i ? '' : 'activa'}">${imagen(fotoDe(p), '100vw')}</div>`).join('')}</div><div class="envase">
    <div class="cab-seccion"><div><p class="volanta">Recitales, festivales y deporte</p><h2 class="titulo-k">Experiencias</h2></div><a class="enlace" href="#/buscar?region=Experiencias">Ver todas ${ic('flecha', 'ch')}</a></div>
    <div class="ex-textos">${L.map((p, i) => { const [f, d, l] = CUANDO[p.id]; return `<div class="ex-texto ${i ? '' : 'activa'}" ${i ? 'inert' : ''}><h3 style="--n:${corto(p).length}"><a href="${urlP(p)}">${esc(corto(p))}</a></h3><p>${[`${p.id === 2287 ? 'Debut el ' : ''}${d} de ${nombreMes(mesDe(f))}`, l, textoNoches(p)].filter(Boolean).join(' · ')}</p><div class="ex-acc">${precio(p)}<a class="boton blanco" href="${urlP(p)}">Ver el viaje</a></div></div>`; }).join('')}</div>
    <div class="ex-entradas" role="group" aria-label="Elegí una experiencia">${L.map((p, i) => { const [f, d] = CUANDO[p.id], m = fechaCorta(f).split(' ').pop(), a = f.slice(0, 4); return `<button class="ex-entrada ${i ? '' : 'activa'}" data-ex="${i}" aria-pressed="${!i}"><span class="ex-dia"><b>${d.replace(' al ', '-')}</b>${m}<small>${a}</small></span><span class="ex-que"><b>${esc(corto(p))}</b><small>desde ${ars(desde(p).ars)}</small></span><i></i></button>`; }).join('')}</div></div></section>`;
}
function activarExperiencias(raiz) {
  const el = raiz.querySelector('.exp'); if (!el) return; const g = c => [...el.querySelectorAll(c)], F = g('.ex-foto'), T = g('.ex-texto'), E = g('.ex-entrada'), fila = el.querySelector('.ex-entradas'); let i = 0;
  const ir = n => { n = (n + F.length) % F.length; if (n === i) return; i = n; [F, T, E].forEach(L => L.forEach((x, k) => x.classList.toggle('activa', k === i))); T.forEach((t, k) => { t.inert = k !== i; }); E.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    const b = E[i]; fila.scrollTo({ left: b.offsetLeft - (fila.clientWidth - b.offsetWidth) / 2, behavior: quieto() ? 'auto' : 'smooth' }); };
  fila.addEventListener('click', e => { const b = e.target.closest('[data-ex]'); if (b) ir(+b.dataset.ex); });
  fila.addEventListener('animationend', e => { if (e.animationName === 'ex-barra') ir(i + 1); });
  let x0 = null; const tx = el.querySelector('.ex-textos'); tx.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true }); tx.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 45) ir(i + (d < 0 ? 1 : -1)); });
  new IntersectionObserver(es => el.classList.toggle('corre', es.at(-1).isIntersecting), { threshold: .4 }).observe(el);
}

/* ---------- 3 · regiones ---------- */
const COLOR = { Caribe: '#0E8C97', Europa: '#B4552D', Brasil: '#23794A', 'Sudamérica': '#8F5A12', 'Exóticos': '#5A4AA6', Argentina: '#2A6FAE', 'Norteamérica': '#A8323E', Experiencias: '#A3195B' };
const FRASE = { Caribe: 'Playa, all inclusive y agua tibia todo el año.', Europa: 'Muchas ciudades en un solo viaje, con todo coordinado.', 'Sudamérica': 'Machu Picchu, Galápagos y viajes que salen de lo común.', Brasil: 'Río, Búzios y las playas del nordeste.', 'Exóticos': 'Asia, África, Turquía y Oceanía, con todo coordinado.', Argentina: 'Del glaciar a la Quebrada, en pesos y en cuotas.', 'Norteamérica': 'Estados Unidos y Canadá: parques, ciudades enormes y auroras.', Experiencias: HAY_SHOWS ? 'Recitales, festivales y deporte, con el viaje armado.' : 'Montaña, cabalgatas, bodegas y yoga, con el viaje armado.' };
const FONDO = { Caribe: ['Aruba', 'Punta Cana'], Europa: ['Santorini', 'Paris'], 'Sudamérica': ['Machu Picchu', 'Cusco'], Brasil: ['Río de Janeiro', 'Búzios'], 'Exóticos': ['Bangkok', 'Tokio'], Argentina: ['El Calafate', 'Bariloche'], 'Norteamérica': ['Nueva York', 'Miami'], Experiencias: HAY_SHOWS ? ['Eventos Musicales', 'Buenos Aires'] : ['Kathmandú', 'Mendoza'] };
/* en Experiencias la gente elige el show, no la ciudad */
const corto = p => p.titulo.replace(/^paquete\s+/i, '').split(/\s+[-–]\s+|:\s/)[0];
/* la API no trae la fecha del show: está escrita en la descripción de cada paquete. Los que ya pasaron o no tienen fecha no van al slide */
const CUANDO = { 2331: ['2027-02-04', '4', 'Las Vegas'], 2317: ['2027-02-05', '5', 'Buenos Aires'], 2309: ['2027-02-25', '25', 'Buenos Aires'], 2316: ['2027-03-12', '12 al 14', 'Hipódromo de San Isidro'], 2287: ['2027-10-04', '4', 'Australia'] };
const SHOWS = () => P.filter(p => CUANDO[p.id]?.[0] >= new Date().toISOString().slice(0, 10) && desde(p).ars).sort((a, b) => CUANDO[a.id][0].localeCompare(CUANDO[b.id][0]));
/* portada de cada sección: las regiones con sus destinos, las grupales con sus meses, y «todos» con las puertas a cada una */
const DE_PASO = ['Buenos Aires', 'Fresno', 'Flagstaff', 'San Luis Obispo']; // paradas, no destinos
const DEST = r => { const m = new Map(); P.filter(p => p.region === r && proxima(p) && p.tipo !== 'Evento').forEach(p => p.destinos.forEach(d => { if (FOTOS[d] && !DE_PASO.includes(d) && !p.ciudades_salida.includes(d)) m.set(d, (m.get(d) || 0) + 1); })); return [...m].sort((a, b) => b[1] - a[1]).map(([d]) => d); };
function seccion(q, ps) {
  const con = c => '#/buscar?' + new URLSearchParams(c); const minimo = l => Math.min(...l.map(p => desde(p).ars || Infinity)); const vivos = ps.filter(proxima);
  if (q.q) return '';
  if (q.region && FRASE[q.region] && !q.cat) {
    const r = q.region, ds = DEST(r).slice(0, 7), f = FONDO[r].find(d => FOTOS[d]);
    return `<section class="sec sec-reg ${r === 'Caribe' ? 'mar' : ''}" style="--reg:${COLOR[r]}"><div class="sec-foto">${imagen(FOTOS[f][r === 'Caribe' ? 1 % FOTOS[f].length : 0], '100vw', true)}${video({ Caribe: 'h-caribe', Europa: 'europa' }[r])}</div>${PAUSAR}<div class="envase"><div class="sec-t">${icLugar(r)}<h1 class="titulo-k">${esc(NOMBRE_REGION[r] || r)}</h1><p>${FRASE[r]}</p><p class="sec-n">${plural(ps.length, 'viaje', 'viajes')}${vivos.length ? `, desde <b>${ars(minimo(vivos))}</b> por persona` : ''}</p></div>
      <nav class="sec-ds" aria-label="${r === 'Experiencias' ? 'Experiencias' : 'Destinos'}">${r === 'Experiencias' ? SHOWS().slice(0, 7).map(p => `<a href="${urlP(p)}">${imagen(fotoDe(p), '180px')}<b>${esc(corto(p))}</b></a>`).join('') : ds.map(d => `<a href="${con({ region: r, q: d })}">${imagen(FOTOS[d][d === f ? FOTOS[d].length - 1 : 0], '180px')}<b>${esc(d)}</b></a>`).join('')}</nav></div></section>`;
  }
  if (q.cat === 'Salidas Grupales' && !q.region) {
    const meses = new Map(); ps.forEach(p => new Set(salidasVigentes(p).map(s => mesDe(s.fecha)).filter(Boolean)).forEach(m => meses.set(m, (meses.get(m) || 0) + 1)));
    return `<section class="sec sec-gru"><div class="envase"><div class="sec-t"><h1 class="titulo-k">Salidas <br>grupales</h1><p>Un grupo, una fecha y el recorrido ya armado. Algunas salen con acompañante desde Argentina; en otras te espera un guía en destino. Fijate en cada viaje.</p></div><div class="sec-foto">${imagen((FOTOS.Estambul || [])[1], '(max-width:900px) 100vw, 50vw', true)}${video('grupales')}${PAUSAR}</div></div>
      <div class="envase"><nav class="sec-meses" aria-label="Mes de salida">${[...meses].sort().map(([m, n]) => { const [a, ...b] = nombreMes(m).split(' '); return `<a href="${con({ cat: q.cat, ...(q.mes === m ? {} : { mes: m }) })}" ${q.mes === m ? 'aria-current="true"' : ''}><b>${a}</b><small>${b.filter(x => x !== 'de').join(' ')} · ${plural(n, 'viaje', 'viajes')}</small></a>`; }).join('')}</nav></div></section>`;
  }
  if (q.cat === 'Travel Sale' && !q.region) {
    /* el costado del avión: cada ventanilla es un destino con viajes de la campaña y su precio más bajo. Uno por región y, si falta, otra vuelta */
    const por = new Map(); vivos.forEach(p => p.destinos.forEach(d => { if (!FOTOS[d] || DE_PASO.includes(d) || p.ciudades_salida.includes(d)) return; const k = p.region; if (!por.has(k)) por.set(k, new Map()); por.get(k).set(d, (por.get(k).get(d) || 0) + 1); }));
    const filas = [...por.values()].map(m => [...m].sort((a, b) => b[1] - a[1]).map(([d]) => d)), ds = []; for (let v = 0; v < 6 && ds.length < 6; v++) for (const f of filas) if (f[v] && ds.length < 6 && !ds.includes(f[v])) ds.push(f[v]);
    const vent = ds.map(d => [d, minimo(filtrar({ cat: q.cat, q: d }).filter(proxima))]).filter(([, m]) => m < Infinity).sort((a, b) => a[1] - b[1]);
    return `<section class="sec sec-sale"><div class="envase"><div class="sale-cab"><p class="sale-ej">Campaña de ejemplo</p><h1 class="titulo-k"><span>Travel</span> <span>Sale</span></h1><p class="sale-p"><b>${plural(vivos.length, 'viaje', 'viajes')} con fecha y precio.</b> ${vivos.length ? `Desde ${ars(minimo(vivos))} por persona.` : ''}</p></div>
      <nav class="sale-vent" aria-label="Destinos de la campaña">${vent.map(([d, m], i) => `<a href="${con({ cat: q.cat, q: d })}" style="--i:${i}"><span class="sv-marco"><span class="sv-vidrio">${imagen(FOTOS[d][0], '(max-width:900px) 150px, 190px', true)}<i></i></span></span><b>${esc(d)}</b><small>desde ${ars(m)}</small></a>`).join('')}</nav></div></section>`;
  }
  if (!q.region && !q.cat) {
    const pu = [...REGIONES.filter(r => FRASE[r]).map(r => [NOMBRE_REGION[r] || r, con({ region: r }), (FOTOS[FONDO[r].find(d => FOTOS[d])] || [])[0], filtrar({ region: r }).length]), ['Salidas grupales', con({ cat: 'Salidas Grupales' }), (FOTOS.Estambul || [])[1], filtrar({ cat: 'Salidas Grupales' }).length]];
    return `<section class="sec sec-todo"><div class="envase"><h1 class="titulo-k">Todos los paquetes</h1><nav class="sec-puertas" aria-label="Secciones">${pu.map(([t, u, f, n]) => `<a href="${u}">${imagen(f, '(max-width:900px) 50vw, 20vw', true)}<span><b>${esc(t)}</b><small>${plural(n, 'viaje', 'viajes')}</small></span></a>`).join('')}</nav></div></section>`;
  }
  return '';
}
const REG_HOME = REGIONES.filter(r => r !== 'Experiencias'); // Experiencias tiene su propio slide
/* fondo de cada ciudad: una foto apaisada, elegida a mano, distinta de la de la card y de la de la región. Las que no están acá usan la segunda */
const APAISADA = { Aruba: 4, Bariloche: 3, Beijing: 3, 'Búzios': 2, 'Cayo Hueso': 3, 'Costa Mujeres': 2, Cusco: 2, 'El Cairo': 2, 'El Calafate': 3, 'Iguazú': 2, Johannesburgo: 2, Kyoto: 3, 'Las Vegas': 3, Londres: 4, 'Los Angeles': 3, 'Maceió': 4, 'Machu Picchu': 4, Maragogi: 4, Mendoza: 4, Miami: 4, Miches: 3, 'Milán': 2, 'Nueva York': 4, Orlando: 3, Osaka: 3, 'Porto de Galinhas': 3, 'Puerto Plata': 2, 'Punta Cana': 4, Recife: 3, 'Riviera Maya': 2, 'Río de Janeiro': 3, 'San Andrés': 4, 'San Francisco': 2, 'Seúl': 2, Ushuaia: 2 };
const fondoCiudad = d => { const f = FOTOS[d] || []; return f[APAISADA[d] ?? 1] || f[0]; };
function regiones(t, PR) { // con «t» (vuelos, hoteles o traslados) muestra las ciudades de ese producto
  const R = t ? PR.regiones(t).map(r => ({ r, n: PR.cuantos(t, r), fondo: FONDO[r].find(d => FOTOS[d]), cs: PR.porCiudad(t, r) })) : REG_HOME.map(r => { const ps = filtrar({ region: r }); const m = new Map(); ps.filter(p => p.tipo !== 'Evento').forEach(p => p.destinos.forEach(d => { if (FOTOS[d] && !p.ciudades_salida.includes(d)) m.set(d, [...(m.get(d) || []), p]); })); const fondo = FONDO[r].find(d => FOTOS[d]); return { r, n: ps.length, fondo, ds: [...m].filter(([d]) => !DE_PASO.includes(d)).sort((a, b) => b[1].length - a[1].length).slice(0, 5) }; });
  return `<section class="regiones" aria-roledescription="carrusel" aria-label="${t ? PR.TXT[t].mas[0].toUpperCase() + PR.TXT[t].mas.slice(1) : 'Viajes'} por región" style="--reg:${COLOR[R[0].r]}">
    <div class="g-fondos">${R.map((x, i) => `<div class="g-fondo ${i ? '' : 'activa'}">${imagen((FOTOS[x.fondo] || [])[0], '100vw')}</div>`).join('')}</div>
    <div class="envase g-cont"><div class="g-izq"><p class="volanta">¿A dónde vamos?</p>
        <div class="g-nombres" role="tablist" aria-label="Regiones">${R.map((x, i) => `<button role="tab" id="g-t${i}" aria-controls="g-p${i}" aria-selected="${!i}" tabindex="${i ? -1 : 0}" data-reg="${i}" data-color="${COLOR[x.r]}" class="${i ? '' : 'activa'}">${ic('flecha', 'g-flecha')}${x.r}</button>`).join('')}</div>
        ${R.map((x, i) => `<div class="g-dato ${i ? '' : 'activa'}" ${i ? 'inert' : ''}><p>${t ? '' : FRASE[x.r]}</p>${t ? `<button type="button" class="boton g-ver" data-ver-region="${x.r}">Ver ${plural(x.n, ...PR.TXT[t].cuenta)} ${ic('flecha', 'ch')}</button>` : `<a class="boton g-ver" href="#/buscar?region=${encodeURIComponent(x.r)}">Ver ${plural(x.n, 'viaje', 'viajes')} ${ic('flecha', 'ch')}</a>`}</div>`).join('')}</div>
      <div class="g-der">${R.map((x, i) => `<div class="g-cards ${i ? '' : 'activa'}" id="g-p${i}" role="tabpanel" aria-labelledby="g-t${i}" ${i ? 'inert' : ''}>${x.cs ? x.cs.map((c, k) => `<a class="g-card" data-ciudad="${esc(c.d)}" href="${esc(c.href)}">${imagen(FOTOS[c.d][c.d === x.fondo ? 1 % FOTOS[c.d].length : 0], k ? '220px' : '300px')}<span class="g-pie"><b>${esc(c.d)}</b><small>${c.sub}</small><em class="g-ir">Ver ${c.n > 1 ? PR.TXT[t].mas : t === 'vuelos' ? 'vuelos' : 'el ' + PR.TXT[t].uno} ${ic('flecha', 'ch')}</em></span></a>`).join('') : x.ds.map(([d, ps], k) => { const m = Math.min(...ps.map(p => desde(p).ars || Infinity)); return `<a class="g-card" data-ciudad="${esc(d)}" href="#/buscar?q=${encodeURIComponent(d)}">${imagen(FOTOS[d][d === x.fondo ? 1 % FOTOS[d].length : 0], k ? '220px' : '300px')}<span class="g-pie"><b>${esc(d)}</b><small>${plural(ps.length, 'viaje', 'viajes')} · desde ${ars(m)}</small><em class="g-ir">Ver ${ps.length > 1 ? 'los viajes' : 'el viaje'} ${ic('flecha', 'ch')}</em></span></a>`; }).join('')}</div>`).join('')}</div>
      <div class="g-mando">${flechas('Región anterior', 'Región siguiente')}<span class="r-num"><b>01</b> — ${dos(R.length)}</span></div></div></section>`;
}
function activarRegiones(raiz) {
  const el = raiz.querySelector('.regiones'); if (!el) return; const g = c => [...el.querySelectorAll(c)]; const F = g('.g-fondo'), N = g('[data-reg]'), D = g('.g-dato'), K = g('.g-cards'); let i = 0, turno = 0;
  const ir = (n, foco) => {
    const antes = i; i = (n + F.length) % F.length; if (antes === i) return;
    F.forEach((f, k) => { f.classList.toggle('activa', k === i); f.classList.toggle('sale', k === antes); }); [D, K].forEach(L => L.forEach((x, k) => { x.classList.toggle('activa', k === i); x.inert = k !== i; }));
    N.forEach((b, k) => { b.classList.toggle('activa', k === i); b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; }); if (foco) N[i].focus();
    el.style.setProperty('--reg', N[i].dataset.color); el.style.setProperty('--gi', i); el.querySelector('.g-mando b').textContent = dos(i + 1); K[i].scrollLeft = 0; { const im = [...F[i].querySelectorAll('.im')].pop(); turno++; if (im) ambiente(el, im.src.replace(/([?&]w=)\d+/, '$1400')); }
    if (quieto()) return;
    F[i].animate({ clipPath: ['circle(0% at 78% 60%)', 'circle(120% at 78% 60%)'] }, { duration: 900, easing: 'cubic-bezier(.6,0,.2,1)' });
    [...K[i].children].forEach((c, k) => c.animate({ opacity: [0, 1], transform: [`translateX(${60 + k * 24}px)`, 'none'] }, { duration: 620, delay: 160 + k * 70, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' }));
  };
  /* la card que pasa al frente trae su lugar al fondo: se abre desde la card, con la foto ya cargada para que no parpadee */
  const pedir = d => { const f = fondoCiudad(d); if (!f) return null; const c = document.createElement('div'); c.innerHTML = imagen(f, '100vw'); const im = c.firstElementChild; im.loading = 'eager'; return im; };
  const fondoDe = async (c, im = pedir(c.dataset.ciudad)) => {
    if (!im) return; const n = ++turno, caja = F[i], q = c.getBoundingClientRect(), z = caja.getBoundingClientRect(); im.classList.add('g-otra'); try { await im.decode(); } catch { return; } if (n !== turno || caja !== F[i] || !el.isConnected) return;
    const viejas = [...caja.querySelectorAll('.im')]; caja.append(im); ambiente(el, im.src.replace(/([?&]w=)\d+/, '$1400')); const fin = () => viejas.forEach(v => v.remove()); if (quieto()) return fin();
    const x = Math.round(q.left - z.left + q.width / 2), y = Math.round(q.top - z.top + q.height / 2); im.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${Math.round(Math.hypot(z.width, z.height))}px at ${x}px ${y}px)`] }, { duration: 900, easing: 'cubic-bezier(.6,0,.2,1)' }).finished.then(fin, fin);
  };
  el.style.setProperty('--gi', 0);
  el.addEventListener('click', e => { const b = e.target.closest('[data-reg]'), f = e.target.closest('[data-ir-a]'); if (b) ir(+b.dataset.reg); else if (f) ir(i + +f.dataset.irA); });
  /* tocar una tarjeta chica la trae al lugar grande; recién desde ahí se entra. Las que estaban antes pasan al final.
     Con teclado (detail 0) o para abrir en otra pestaña, el enlace funciona directo */
  K.forEach(caja => caja.addEventListener('click', e => {
    const c = e.target.closest('.g-card'); if (!c || c === caja.firstElementChild || !e.detail || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; e.preventDefault();
    const cs = [...caja.children], n = cs.indexOf(c); const eran = cs.map(x => x.getBoundingClientRect());
    cs.slice(0, n).forEach(x => caja.append(x)); caja.scrollLeft = 0; const im = c.querySelector('img'); if (im) im.sizes = '300px'; fondoDe(c);
    if (quieto()) return;
    cs.forEach((x, k) => { x.getAnimations().forEach(a => a.cancel()); const a = eran[k], b = x.getBoundingClientRect();
      x.animate(k < n ? [{ opacity: 0, transform: 'translateX(60px)' }, { opacity: 1, transform: 'none' }] : [{ transformOrigin: '0 0', transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})` }, { transformOrigin: '0 0', transform: 'none' }], { duration: 560, delay: k < n ? 160 : 0, fill: 'backwards', easing: 'cubic-bezier(.2,.8,.2,1)' }); });
  }));
  el.querySelector('.g-nombres').addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); ir(i + d, true); } });
}
return { activarVideos, seccion, tarjeta, fila, portada, activarPortada, flujo, activarFlujo, regiones, activarRegiones, experiencias, activarExperiencias, riel, activarRiel, tres };
};
