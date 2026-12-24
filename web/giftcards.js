/* Giftcards. Montos, cuotas, vigencia y condiciones: los publicados en deturista.com/giftcards el 23/12/2026.
   Son nuevos (a definir con el equipo): el diseño de cada tarjeta y el «Para». No cobra nada. */
window.GIFTCARDS = h => {
const { esc, ic, ars } = h; const S = window.SILUETAS;
const DOLAR = 1698; // $ por punto, el de ese día
const CUOTAS = [[1, 1], [3, 588074 * 3 / 1698000], [6, 309885 * 6 / 1698000], [9, 216778 * 9 / 1698000], [12, 168244 * 12 / 1698000], [18, 122539 * 18 / 1698000], [24, 104356 * 24 / 1698000]];
const MONTOS = [50, 100, 500, 1000, 2500, 5000];
/* La tarjeta parte de la Detugift actual (cinta, moño, nombre, puntos y frase) y cambia sola según el monto:
   desde cuánto · paisaje · color de fondo · color de la cinta. Un monto libre usa el del escalón que alcanza. */
const DISENOS = [[50, 'costa', '#DE228F', '#400E73'], [100, 'sierras', '#400E73', '#DE228F'], [500, 'patagonia', '#1F5E99', '#FFFFFF'], [1000, 'rio', '#0B7F86', '#F2B63C'], [2500, 'europa', '#B93B1C', '#FFE3C2'], [5000, 'japon', '#1B0B2E', '#E3A72F']];
const diseno = m => DISENOS.filter(d => m >= d[0]).pop() || DISENOS[0];
const MONIO = `<svg class="gc-mo" viewBox="0 0 200 170" aria-hidden="true"><path class="o" d="M92 66 62 160l22-13 16 20 14-92zM108 66l30 94-20-13-16 20-6-92z"/><path d="M100 60C74 14 28 0 12 16-4 34 6 82 26 92c22 8 54-10 74-32zM100 60c26-46 72-60 88-44 16 18 6 66-14 76-22 8-54-10-74-32z"/><path class="o" d="M96 58C76 38 44 28 30 36c-10 8-6 30 4 38 14 8 42-2 62-16zM104 58c20-20 52-30 66-22 10 8 6 30-4 38-14 8-42-2-62-16z"/><rect x="84" y="42" width="32" height="36" rx="9"/></svg>`;
const miles = n => n.toLocaleString('es-AR'); const cuota = (m, i) => Math.round(m * DOLAR * CUOTAS[i][1] / CUOTAS[i][0]);
const tarjeta = (m, para = '') => { const [, k, c, z] = diseno(m); return `<div class="gc" style="--c:${c};--z:${z}" role="img" aria-label="Detugift de USD ${miles(m)}${para ? `, para ${esc(para)}` : ''}">${S.svg(k)}<i class="gc-ci"></i>${MONIO}<span class="logo"></span><p class="gc-no">Detugift</p><b>${miles(m)}<small>puntos</small></b><p class="gc-pa">${para ? `Para ${esc(para)}` : 'Regalá experiencias que duren para siempre'}</p></div>`; };
const inicio = () => `<section class="gc-casa"><div class="envase"><div><h2 class="titulo-k">Regalá <br>un viaje</h2><p>Elegís el monto y te llega un código por mail para regalar. Quien lo recibe elige el viaje.</p><a class="boton blanco" href="#/giftcards">Armar una giftcard ${ic('flecha', 'ch')}</a></div><div class="gc-pila"><div class="gc-tres" aria-hidden="true">${tarjeta(50)}${tarjeta(2500)}${tarjeta(100)}</div>
  <div class="gc-que" id="gc-que"><h3>Qué es la Detugift</h3><p>Una tarjeta con saldo para viajar. No tiene fecha ni destino: eso lo elige quien la recibe.</p><ul><li><b>Desde USD 50</b>, y el monto lo ponés vos.</li><li>Sirve para <b>paquetes, vuelos y excursiones</b>.</li><li>Dura <b>12 meses</b> desde que se paga.</li><li>Se paga en <b>una o más cuotas</b>.</li></ul></div>
  <button class="gc-toca" aria-label="Qué es la Detugift" aria-expanded="false" aria-controls="gc-que"></button></div></div></section>`;
const activarInicio = raiz => { const p = raiz.querySelector('.gc-pila'), b = p?.querySelector('.gc-toca'); if (!b) return; const pon = si => { p.classList.toggle('abierta', si); b.setAttribute('aria-expanded', si); }; const mouse = matchMedia('(hover: hover)').matches;
  if (mouse) { p.addEventListener('pointerenter', () => pon(true)); p.addEventListener('pointerleave', () => pon(false)); }
  b.addEventListener('click', e => { if (!mouse || !e.detail) pon(!p.classList.contains('abierta')); }); b.addEventListener('blur', () => { if (!p.matches(':hover')) pon(false); }); b.addEventListener('keydown', e => { if (e.key === 'Escape') pon(false); }); };
function pagina(app) {
  const e = { m: 100, c: 0, para: '', libre: false };
  app.innerHTML = `<div class="gc-tapa"><div class="envase"><div><h1 class="titulo-k">Regalá <br>un viaje</h1><p class="bajada">Una giftcard se canjea por cualquier producto o servicio de DeTurista: paquetes, vuelos, excursiones.</p>
      <ol class="gc-pasos"><li><b>1</b>Elegís el monto. Cada uno tiene su tarjeta.</li><li><b>2</b>Pagás con Mercado Pago, en una o más cuotas.</li><li><b>3</b>Te llega el código por mail y se lo pasás a quien quieras.</li></ol></div><div data-gc></div></div></div>
    <div class="envase gc-arma"><form id="f-gc" novalidate>
      <div class="gc-elige"><div class="gc-mini" aria-hidden="true"><div data-gc></div><p id="gc-mini-t"></p></div>
      <section><h2 class="titulo-k">¿De cuánto?</h2><div class="gc-montos" role="group" aria-label="Monto">${MONTOS.map(m => `<button type="button" data-m="${m}"><span aria-hidden="true">${tarjeta(m)}</span><b>USD ${miles(m)}</b><small>${ars(m * DOLAR)}</small></button>`).join('')}<label><small>Otro monto, desde USD 50</small><input id="gc-libre" type="number" min="50" step="1" inputmode="numeric" placeholder="USD"></label></div><p class="msj" id="gc-msj" role="alert" hidden>El mínimo es USD 50.</p></section>
      <section><h2 class="titulo-k">¿Para quién es?</h2>
        <div class="form"><div class="cp todo"><label for="gc-para">Su nombre (opcional)</label><input id="gc-para" maxlength="24" placeholder="El nombre sale en la tarjeta"></div></div></section></div>
      <section><h2 class="titulo-k">Tus datos</h2><p class="suave" style="margin:0 0 14px">El código llega a este mail cuando se confirma el pago.</p><div class="form">
        <div class="cp"><label for="g1">Nombre</label><input id="g1" required autocomplete="given-name"></div><div class="cp"><label for="g2">Apellido</label><input id="g2" required autocomplete="family-name"></div>
        <div class="cp"><label for="g3">Mail</label><input id="g3" type="email" required autocomplete="email"></div><div class="cp"><label for="g4">Teléfono</label><input id="g4" type="tel" required autocomplete="tel"></div>
        <div class="cp"><label for="g5">CUIL</label><input id="g5" required inputmode="numeric" placeholder="20-12345678-9"></div></div></section></form>
      <aside class="gc-lado"><div data-gc></div><div class="gc-res" id="gc-res"></div></aside></div>
    <div class="envase gc-letra"><h2 class="titulo-k" style="font-size:40px">Lo que conviene saber</h2><dl>
      <div><dt>Dura 12 meses</dt><dd>Desde que se emite y se cobra. Si antes de ese plazo comprás otra giftcard, todo el saldo pasa a vencer con la nueva.</dd></div>
      <div><dt>Se puede regalar</dt><dd>La usa quien vos quieras, con las mismas condiciones.</dd></div>
      <div><dt>No congela precios ni reserva lugar</dt><dd>El viaje se cotiza al momento de canjearla, según disponibilidad.</dd></div>
      <div><dt>No se cambia por efectivo</dt><dd>Si se cancela un servicio pagado con giftcard y corresponde un reintegro, vuelve como saldo.</dd></div></dl>
      <p class="mini suave" style="margin-top:20px">El saldo se carga en puntos: 1 punto equivale a USD 1. Se cobra en pesos a la cotización del momento; los valores en pesos y en cuotas son estimados, tomados de deturista.com el 23 de diciembre de 2026.</p></div>`;
  const q = s => app.querySelector(s);
  const pintar = () => {
    app.querySelectorAll('[data-gc]').forEach(x => { x.innerHTML = tarjeta(e.m, e.para); });
    q('#gc-mini-t').innerHTML = `<b>USD ${miles(e.m)}</b>${ars(e.m * DOLAR)}${e.para ? `<br>Para ${esc(e.para)}` : ''}`;
    app.querySelectorAll('[data-m]').forEach(b => b.setAttribute('aria-pressed', !e.libre && +b.dataset.m === e.m)); q('.gc-montos label').classList.toggle('si', e.libre);
  };
  const resumen = () => {
    q('#gc-res').innerHTML = `<div><p class="mini suave" style="margin:0">Giftcard de USD ${miles(e.m)}</p><p class="monto" style="margin:2px 0 0">${e.c ? `${CUOTAS[e.c][0]} × ${ars(cuota(e.m, e.c))}` : ars(e.m * DOLAR)}</p>${e.c ? `<p class="mini suave" style="margin:2px 0 0">Total ${ars(cuota(e.m, e.c) * CUOTAS[e.c][0])}</p>` : ''}</div>
      <div class="selector"><label for="gc-c">¿En cuántas cuotas?</label><select id="gc-c">${CUOTAS.map(([n], i) => `<option value="${i}" ${i === e.c ? 'selected' : ''}>${n === 1 ? `Un pago de ${ars(e.m * DOLAR)}` : `${n} cuotas de ${ars(cuota(e.m, i))}`}</option>`).join('')}</select></div>
      <button class="boton primario ancho" id="gc-pagar">Pagar con Mercado Pago</button><p class="mini suave" style="margin:0">Es una maqueta: no se cobra nada.</p>`;
    q('#gc-c').onchange = x => { e.c = +x.target.value; resumen(); q('#gc-c').focus(); };
    q('#gc-pagar').onclick = pagar;
  };
  const marcar = (i, mal) => { i.closest('.cp').classList.toggle('error', !!mal); i.setAttribute('aria-invalid', !!mal); let m = i.parentElement.querySelector('.msj'); if (mal && !m) { m = document.createElement('small'); m.className = 'msj'; i.after(m); } if (m) { m.textContent = mal || ''; m.hidden = !mal; } return !mal; };
  const control = i => { const v = i.value.trim(); return marcar(i, !v ? 'Completá este dato.' : i.type === 'email' && !/^\S+@\S+\.\S+$/.test(v) ? 'Revisá el mail: tiene que ser como nombre@mail.com.' : i.id === 'g5' && v.replace(/\D/g, '').length !== 11 ? 'El CUIL tiene 11 números.' : ''); };
  function pagar() {
    const campos = ['g1', 'g2', 'g3', 'g4', 'g5'].map(x => q('#' + x)); const malos = campos.filter(i => !control(i)); if (e.libre && !(+q('#gc-libre').value >= 50)) { q('#gc-msj').hidden = false; return q('#gc-libre').focus(); } if (malos.length) return malos[0].focus();
    const mail = q('#g3').value.trim();
    app.innerHTML = `<div class="gc-tapa"><div class="envase"><div><h1 class="titulo-k" tabindex="-1">¡Listo!</h1><p class="bajada">Cuando Mercado Pago confirme el pago, el código llega a ${esc(mail)}.</p><p class="bajada">Es una maqueta: no se cobró ni se mandó nada.</p><p style="margin-top:26px"><a class="boton oscuro" href="#/buscar">Ver viajes ${ic('flecha', 'ch')}</a></p></div><div>${tarjeta(e.m, e.para)}</div></div></div>`;
    scrollTo({ top: 0, behavior: 'instant' }); app.querySelector('h1').focus({ preventScroll: true });
  }
  app.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { e.m = +b.dataset.m; e.libre = false; q('#gc-libre').value = ''; q('#gc-msj').hidden = true; pintar(); resumen(); });
  q('#gc-libre').oninput = x => { const v = Math.floor(+x.target.value); e.libre = !!x.target.value; if (v >= 50) { e.m = v; q('#gc-msj').hidden = true; } pintar(); resumen(); }; q('#gc-libre').onblur = x => { q('#gc-msj').hidden = !x.target.value || +x.target.value >= 50; };
  q('#gc-para').oninput = x => { e.para = x.target.value.trim(); pintar(); };
  app.querySelectorAll('#f-gc .cp input[required]').forEach(i => { i.onblur = () => i.value && control(i); }); q('#f-gc').onsubmit = x => { x.preventDefault(); pagar(); };
  pintar(); resumen();
}
return { inicio, activarInicio, pagina };
};
