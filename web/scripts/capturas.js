// Saca capturas de la maqueta. Uso: node web/scripts/capturas.js <carpeta-salida> [base-url]
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const out = process.argv[2] || 'capturas'; const base = process.argv[3] || 'http://localhost:8123/';
const fs = require('fs'); fs.mkdirSync(out, { recursive: true });
const RUTAS = [
  ['home', '#/'], ['listado', '#/buscar?region=Caribe'], ['listado-vacio', '#/buscar?q=Brandemburgo'],
  ['ficha-circuito', '#/paquete/' + (process.env.CIRCUITO || '')], ['ficha-playa', '#/paquete/146'],
  ['carrito', '#/carrito'], ['datos', '#/compra/datos'], ['pago', '#/compra/pago'], ['listo', '#/listo'], ['contacto', '#/contacto'], ['sucursales', '#/sucursales'],
];
const cargar = p => p.evaluate(() => Promise.race([Promise.all([...document.images].map(i => { i.loading = 'eager'; i.decoding = 'sync'; return i.decode().catch(() => {}); })), new Promise(r => setTimeout(r, 8000))]));
(async () => {
  const b = await chromium.launch();
  await Promise.all([['esc', { width: 1440, height: 900 }], ['cel', { width: 390, height: 844 }]].map(async ([nom, vp]) => {
    const c = await b.newContext({ viewport: vp, deviceScaleFactor: 1 });
    const p = await c.newPage(); const errores = [];
    p.on('console', m => m.type() === 'error' && errores.push(m.text())); p.on('pageerror', e => errores.push(e.message));
    await p.goto(base + '#/paquete/146'); await p.waitForTimeout(800);
    await p.evaluate(() => { localStorage.setItem('dt_carrito', JSON.stringify([{ pid: 146, salida: window.DATOS.paquetes.find(x => x.id === 146).salidas.find(s => s.fecha >= '2026-12-07').id, opcion: 0, hab: 'DOUBLE', habs: 1 }])); localStorage.setItem('dt_datos', JSON.stringify({ nombre: 'Lucía', apellido: 'Pérez', mail: 'lucia@ejemplo.com', listoPax: localStorage.getItem('dt_carrito') })); localStorage.setItem('dt_ultima', JSON.stringify({ items: JSON.parse(localStorage.getItem('dt_carrito')), total: 3756570, sena: 1972198, monto: 'sena', nro: 'DT-123456', datos: { nombre: 'Lucía', mail: 'lucia@ejemplo.com' } })); });
    await p.reload(); await p.waitForTimeout(500);
    const circ = await p.evaluate(() => (window.DATOS.paquetes.find(x => x.descripcion.itinerario && x.descripcion.itinerario.length > 8 && x.salidas.length > 2) || {}).id);
    for (const [n, r] of RUTAS) {
      const url = base + (n === 'ficha-circuito' ? '#/paquete/' + circ : r);
      await p.goto(url); if (n === 'carrito' || n === 'listo') await p.reload(); await p.waitForTimeout(500);
      if (n === 'listo') await p.evaluate(() => localStorage.setItem('dt_carrito', '[]'));
      const alto = await p.evaluate(() => document.documentElement.scrollHeight);
      const ancho = await p.evaluate(() => document.documentElement.scrollWidth);
      if (ancho > vp.width + 1) errores.push(`${n}: scroll horizontal (${ancho}px)`);
      await cargar(p); await p.screenshot({ path: `${out}/${nom}-${n}.png`, fullPage: true });
      console.log(nom, n, alto + 'px');
      if (n === 'listo') await p.evaluate(() => localStorage.setItem('dt_carrito', JSON.stringify([{ pid: 146, salida: window.DATOS.paquetes.find(x => x.id === 146).salidas.find(s => s.fecha >= '2026-12-07').id, opcion: 0, hab: 'DOUBLE', habs: 1 }])));
    }
    // recorte arriba (primer pantallazo) de home y ficha
    for (const [n, r] of [['home', '#/'], ['ficha', '#/paquete/' + circ]]) { await p.goto(base + r); await p.waitForTimeout(300); await cargar(p); await p.screenshot({ path: `${out}/${nom}-${n}-pliegue.png` }); }
    console.log(nom, 'errores:', JSON.stringify([...new Set(errores)]));
    await c.close();
  }));
  await b.close();
})();
