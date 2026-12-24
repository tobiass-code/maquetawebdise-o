/* El último newsletter, para Detupaper (#/revista/newsletter).
   SE CAMBIA UNA VEZ POR SEMANA, y es lo único que hay que tocar:
   1. fecha: la del envío, AAAA-MM-DD.
   2. grupos: los viajes en el orden del mail. id = número del paquete. Título, destacado, info y cuotas, tal cual salieron.
   3. foto y link: solo si el paquete no está en la maqueta (datos.js). foto = un lugar de fotos.js, o { u, a, p } con la dirección, quién la sacó y el banco.
   En la web real esto lo carga el Hub solo cuando se aprueba el envío: ver BACKEND.md, «Newsletter de la semana». */
window.NEWSLETTER = { fecha: '2026-12-23', grupos: [
  { titulo: 'Salidas grupales', viajes: [
    { id: 1718, tipo: 'Salida grupal', titulo: 'Europa con todo resuelto', destacado: 'Excursiones, visitas panorámicas y traslados especiales.', info: '8 países en 26 días y 24 noches. Vuelos con equipaje, alojamiento con desayuno, traslados y asistencia de viaje.', cuotas: 24, cuota: 643965 },
    { id: 2234, tipo: 'Salida grupal', titulo: 'Egipto inolvidable, desierto o mar Rojo', destacado: 'Crucero con pensión completa. Visitás las Pirámides, la Esfinge y el museo GEM.', info: '12 días y 9 noches. Vuelos con equipaje, alojamiento con desayuno, traslados y asistencia de viaje.', cuotas: 24, cuota: 453499 },
    { id: 2224, tipo: 'Salida grupal', titulo: 'Tailandia mágica', destacado: 'Excursión a Phi Phi y mercado flotante. 10 comidas incluidas.', info: '16 días y 13 noches por Bangkok, Phitsanulok, Chiang Rai, Chiang Mai y Phuket.', cuotas: 24, cuota: 746535 },
    { id: 2256, tipo: 'Salida grupal acompañada', titulo: 'Nueva Zelanda y Australia', destacado: 'Excursión a la Gran Barrera de Coral. 13 comidas incluidas.', info: '17 días y 15 noches por Auckland, Rotorua, Melbourne, Cairns y Sídney.', cuotas: 24, cuota: 1260375 },
    { id: 2160, tipo: 'Salida grupal', titulo: 'Costa Oeste', destacado: 'Las Vegas, Los Ángeles, San Luis Obispo, Monterey Bay y San Francisco.', info: '11 días. Incluye aéreos, traslados, alojamiento, guía y tour.', cuotas: 24, cuota: 434860 },
  ] },
  { titulo: 'Caribe', viajes: [
    { id: 2271, tipo: 'Paquete combinado', titulo: 'Estados Unidos y Caribe', destacado: '5 noches en Nueva York y 5 noches en Punta Cana con all inclusive.', info: '11 días. Incluye aéreos y traslados de llegada y salida.', cuotas: 24, cuota: 270870 },
    { id: 402, tipo: 'Paquete', titulo: 'Playas de Jamaica', destacado: '7 días de alojamiento con all inclusive.', info: 'Incluye vuelos y traslados.', cuotas: 24, cuota: 207385 },
    { id: 1619, tipo: 'Paquete', titulo: 'Caribe mexicano', destacado: '8 días de alojamiento con desayuno en Playa del Carmen.', info: 'Incluye vuelos y traslados.', cuotas: 24, cuota: 169499 },
    { id: 1684, tipo: 'Paquete', titulo: 'Playas de República Dominicana', destacado: '8 días con all inclusive en Punta Cana. Verano, Family 2+2.', info: 'Incluye vuelos y traslados.', cuotas: 24, cuota: 183799 },
    { id: 1721, tipo: 'Paquete', titulo: 'Aruba', destacado: 'Vuelos con la mejor conexión.', cuotas: 24, cuota: 109355 },
  ] },
  { titulo: 'Brasil', viajes: [
    { id: 1601, tipo: 'Paquete', titulo: 'Porto Seguro', destacado: 'Vuelos directos con carry on.', info: '8 días. Incluye alojamiento con desayuno y traslados.', cuotas: 24, cuota: 97549, foto: { u: 'https://images.unsplash.com/photo-1734104528877-34c94b734ed8', a: 'Allan Rodrigues', p: 'unsplash' }, link: 'https://www.deturista.com/paquete/1601/paquete_a_porto_seguro.html' },
    { id: 1631, tipo: 'Paquete', titulo: 'Natal con excursión a Pipa', destacado: 'Excursión de día completo a Pipa.', info: '8 días. Incluye vuelos directos con carry on, alojamiento con desayuno y traslados.', cuotas: 24, cuota: 82149 },
    { id: 770, tipo: 'Paquete combinado', titulo: 'Maragogi', destacado: '7 noches en el paraíso brasilero.', info: '8 días. Incluye vuelos directos a Maceió, alojamiento con desayuno en Maragogi y traslados.', cuotas: 24, cuota: 90699 },
  ] },
  { titulo: 'Argentina', viajes: [
    { id: 2412, tipo: 'Vuelo', titulo: 'Vuelos por Argentina, verano 2027', destacado: 'Vuelos en oferta por Argentina, con tasas e impuestos incluidos.', cuotas: 12, cuota: 16583, foto: 'Bariloche', link: 'https://www.deturista.com/paquete/2412/vuelos_por_argentina-_verano_2027.html' },
  ] },
] };
