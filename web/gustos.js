/* Lo que la persona fue mirando, para ordenar la web a su gusto. Vive solo en este navegador (localStorage «dt_gustos»): regiones y salidas grupales con un puntaje, los últimos viajes vistos y las notas leídas. Sin nombre, mail ni nada que diga quién es.
   app.js anota en cada pantalla y el inicio y Detupaper leen. Con sesión iniciada esto pasaría al servidor (BACKEND.md, «Lo que mira cada persona»). */
window.GUSTOS = (() => {
  const CLAVE = 'dt_gustos', VACIO = () => ({ reg: {}, gru: 0, vistos: [], leidas: [] });
  const leer = () => { try { const x = JSON.parse(localStorage.getItem(CLAVE)); return x && typeof x.reg === 'object' && Array.isArray(x.vistos) ? { ...VACIO(), ...x } : VACIO(); } catch { return VACIO(); } };
  const anotar = (region, puntos, grupal = 0, id) => {
    const g = leer(); if (region) g.reg[region] = (g.reg[region] || 0) + puntos; g.gru += grupal;
    if (id) g.vistos = [id, ...g.vistos.filter(x => x !== id)].slice(0, 12);
    if (Math.max(g.gru, ...Object.values(g.reg)) > 24) { g.gru /= 2; for (const k in g.reg) g.reg[k] /= 2; } // lo de hace mucho pesa menos
    try { localStorage.setItem(CLAVE, JSON.stringify(g)); } catch { /* sin guardar, la web queda igual para todos */ }
  };
  const region = () => (Object.entries(leer().reg).filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1])[0] || [])[0] || null;
  const grupales = () => { const g = leer(); return g.gru >= 3 && g.gru >= Math.max(0, ...Object.values(g.reg)); };
  const leyo = id => { const g = leer(); if (g.leidas.includes(id)) return; g.leidas = [id, ...g.leidas]; try { localStorage.setItem(CLAVE, JSON.stringify(g)); } catch { /* no pasa nada */ } }; // notas de Detupaper ya abiertas
  const olvidar = () => { try { localStorage.removeItem(CLAVE); } catch { /* nada que borrar */ } };
  return { anotar, region, grupales, vistos: () => leer().vistos, leyo, leidas: () => leer().leidas, puntos: r => leer().reg[r] || 0, olvidar };
})();
