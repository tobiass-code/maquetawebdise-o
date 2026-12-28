/* Los títulos en Knockout van en mayúscula y muy juntos: donde hay una tilde (o Ñ, Ü) el renglón necesita más aire, o el acento pisa lo de arriba.
   Se mira cada título que aparece: si tiene acentos, se abre el interlineado y se le suma arriba lo justo. */
(() => {
  const ACENTO = /[ÁÉÍÓÚÑÜÃÇÊÔáéíóúñüãêô]/, QUE = 'h1, h2, h3, h4, b, strong, p, span, a, button, small, em, dt, dd, time, li';
  const cx = document.createElement('canvas').getContext('2d'); let M = null;
  const medidas = () => { cx.font = '400 200px Knockout'; const o = cx.measureText('O'), a = cx.measureText('ÓÑÜÁ'); return M = { sube: a.actualBoundingBoxAscent / 200, may: o.actualBoundingBoxAscent / 200, asc: a.fontBoundingBoxAscent / 200, desc: a.fontBoundingBoxDescent / 200 }; };
  const propio = e => [...e.childNodes].some(n => n.nodeType === 3 && ACENTO.test(n.data));
  function mirar(e) {
    if (e.dataset.tilde || e.closest('.g-nombres, .trio, .fl-gigante') || !ACENTO.test(e.textContent) || !(propio(e) || /^H[1-4]$/.test(e.tagName))) return;
    const s = getComputedStyle(e), t = parseFloat(s.fontSize); if (!/^"?Knockout/.test(s.fontFamily) || s.textTransform !== 'uppercase' || t < 22 || /^inline$|none|contents/.test(s.display)) return;
    e.dataset.tilde = '1'; const alto = parseFloat(s.lineHeight) / t || 1, min = M.sube + .02; // de la base de un renglón a la punta del acento del siguiente
    const usa = Math.max(alto, min, /¿/.test(e.textContent) ? 1.08 : 0); /* el «¿» baja: que tampoco toque el renglón de abajo */ if (usa > alto + .001) e.style.lineHeight = usa.toFixed(3);
    const falta = M.sube - (usa + M.asc - M.desc) / 2 + .03; if (falta > 0) e.style.paddingTop = `calc(${s.paddingTop} + ${falta.toFixed(3)}em)`;
  }
  const todo = r => { if (r.nodeType !== 1 || !M) return; if (r.matches(QUE)) mirar(r); r.querySelectorAll(QUE).forEach(mirar); };
  document.fonts.load('400 40px Knockout', 'Ó').then(() => { medidas(); todo(document.body); new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(todo))).observe(document.body, { childList: true, subtree: true }); }).catch(() => {});
})();
