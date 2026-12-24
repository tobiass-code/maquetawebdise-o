/* Pop-ups: la campaña al entrar y «¿Ya te vas?» para dejar el mail.
   - Campaña: una vez por visita, a los 2,5 s. Se cambia en CAMPANA (o se apaga con null).
   - Salida: solo cuando parece que se va. En compu, el mouse sale por arriba; en el celular, vuelve para arriba de golpe. Nunca antes de 30 s en la web (45 en el celular) ni de 20 s desde que se cerró la campaña. Una vez por visita; nunca más si ya dejó el mail.
   Nunca en el carrito ni en la compra. Para mirarlos cuando quieras: ?pop=campana y ?pop=salida. */
window.POPUPS = h => {
const { P, ic, esc, ars, imagen, FOTOS, desde, proxima, filtrar } = h;
const CAMPANA = { cat: 'Travel Sale', foto: ['Aruba', 0] };
const marca = (k, v) => { try { return v ? sessionStorage.setItem(k, v) : sessionStorage.getItem(k); } catch { return null; } };
const suscripto = v => { try { return v ? localStorage.setItem('dt_boletin', v) : localStorage.getItem('dt_boletin'); } catch { return null; } };
const libre = () => !/^#\/(carrito|compra|giftcards)/.test(location.hash) && document.getElementById('hoja').hidden && !document.querySelector('dialog[open], aside.abierta') && !document.activeElement?.matches('input, select, textarea');
const url = CAMPANA && '#/buscar?cat=' + encodeURIComponent(CAMPANA.cat);
const cruz = `<button class="pop-x" data-x aria-label="Cerrar">${ic('cerrar')}</button>`;

function abrir(clase, titulo, html, alCerrar) {
  const d = document.createElement('dialog'); d.className = 'pop ' + clase; d.setAttribute('aria-labelledby', titulo); d.tabIndex = -1; d.autofocus = true; d.innerHTML = html;
  const antes = document.body.style.overflow; document.body.append(d); d.showModal(); d.focus({ preventScroll: true }); document.body.style.overflow = 'hidden';
  const irse = () => d.close(); addEventListener('hashchange', irse);
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-x], [data-no], a')) d.close(); });
  d.addEventListener('close', () => { removeEventListener('hashchange', irse); document.body.style.overflow = antes; d.remove(); alCerrar?.(); });
  return d;
}
let cerrada = 0;
function campana() {
  const ps = filtrar({ cat: CAMPANA.cat }), min = Math.min(...ps.filter(proxima).map(p => desde(p).ars || Infinity)); if (!ps.length) return;
  marca('dt_campana', '1');
  abrir('pop-camp', 'pop-t1', `${cruz}<div class="pc-foto">${imagen((FOTOS[CAMPANA.foto[0]] || [])[CAMPANA.foto[1]], '(max-width:900px) 100vw, 860px', true)}</div>
    <h2 class="titulo-k" id="pop-t1">${CAMPANA.cat.split(' ').map(x => `<span>${esc(x)}</span>`).join(' ')}</h2>
    <div class="pc-pie"><p><b>${ps.length} viajes para elegir.</b> ${isFinite(min) ? `Desde ${ars(min)} por persona.` : ''}</p><a class="boton blanco" href="${url}">Ver los viajes ${ic('flecha', 'ch')}</a></div>`,
  () => { cerrada = Date.now(); });
}
function salida(forzar) {
  if (!forzar && (marca('dt_salida') || suscripto() || !libre())) return; marca('dt_salida', '1');
  const d = abrir('pop-sale', 'pop-t2', `${cruz}<div class="ps-foto"><img src="img/pop-valija.webp" width="848" height="1264" alt="Personaje animado leyendo el newsletter de DeTurista, sentado en una valija entre fotos de destinos. En la contratapa: 0810 220 2222 y www.deturista.com"></div>
    <div class="ps-txt"><h2 class="titulo-k" id="pop-t2">¿Ya te vas?</h2><p>Dejanos tu mail y te escribimos cuando haya viajes nuevos, con fecha y precio. Vos elegís cuál te llevás.</p>
      <form novalidate><label for="ps-mail">Tu mail</label><input id="ps-mail" type="email" autocomplete="email" inputmode="email" placeholder="nombre@mail.com" aria-describedby="ps-msj"><p class="ps-msj" id="ps-msj" role="alert"></p><button class="boton oscuro ancho">Quiero enterarme</button></form>
      <button class="ps-no" data-no>Hoy no, gracias</button><p class="ps-letra">Te das de baja cuando quieras. <a href="#/ayuda/terminos">Términos y condiciones</a></p></div>`);
  d.querySelector('form').onsubmit = e => {
    e.preventDefault(); const i = d.querySelector('input'), ok = /^\S+@\S+\.\S+$/.test(i.value.trim());
    if (!ok) { i.setAttribute('aria-invalid', 'true'); d.querySelector('.ps-msj').textContent = i.value.trim() ? 'Revisá el mail: tiene que ser como nombre@mail.com.' : 'Escribí tu mail.'; return i.focus(); }
    suscripto('si'); d.querySelector('.ps-txt').innerHTML = `<h2 class="titulo-k" id="pop-t2" tabindex="-1">¡Nos vemos!</h2><p>Te vamos a escribir cuando haya viajes nuevos.</p><p class="ps-letra">Es una maqueta: el mail no se guardó ni se mandó.</p><button class="boton oscuro ancho" data-no>Seguir mirando</button>`; d.querySelector('h2').focus();
  };
}
function arrancar() {
  const pedido = new URLSearchParams(location.search).get('pop');
  if (pedido === 'campana' && CAMPANA) return campana(); if (pedido === 'salida') return salida(true);
  if (CAMPANA && !marca('dt_campana')) { let n = 0; const t = setInterval(() => { if (++n > 40 || marca('dt_campana')) return clearInterval(t); if (n > 4 && libre() && !document.hidden) { clearInterval(t); campana(); } }, 500); }
  const llego = Date.now(), listo = seg => Date.now() - llego > seg * 1000 && Date.now() - cerrada > 20000;
  if (matchMedia('(hover: hover)').matches) return document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY <= 0 && listo(30)) salida(); });
  let y = scrollY, t = Date.now(); // celular: sube más de una pantalla y media en menos de un segundo
  addEventListener('scroll', () => { const n = Date.now(); if (scrollY > y || n - t > 900) { y = scrollY; t = n; } else if (y - scrollY > innerHeight * 1.5 && listo(45)) { y = scrollY; salida(); } }, { passive: true });
}
return { arrancar, suscripto };
};
