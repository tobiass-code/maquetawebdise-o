# Estructura de la web nueva: el esqueleto de Despegar, adaptado a DeTurista

La idea: tomar **la estructura** de Despegar (dónde va el buscador, dónde el banner, cómo se muestran los destinos, cómo se ordena la ficha) porque la gente ya la sabe usar. El estilo es el de DeTurista (design system en Claude Design), no el de Despegar: no se copian colores, logos, íconos, fotos ni textos.

**La diferencia de fondo: DeTurista no es venta directa.** Despegar empuja a pagar ya (carrito, «Comprar», cuenta regresiva). DeTurista vende con un asesor: la web muestra, entusiasma y lleva a **consultar** (WhatsApp, llamada, sucursal o formulario). El precio es «desde, por persona» y orientativo; la reserva la cierra una persona.

> **A confirmar con capturas.** Despegar bloquea las lecturas automáticas (responde 403), así que lo de abajo sale de cómo es el sitio en general, no de una lectura de hoy. Para replicar al detalle: pasame capturas de la home, de `/paquetes`, de un listado y de una ficha (escritorio y celular) y ajusto este documento bloque por bloque.

---

## 0. Qué cambia por no ser venta directa

| En Despegar | En DeTurista |
|---|---|
| Botón principal «Comprar» / «Siguiente» | **«Consultar este viaje»** (abre WhatsApp con el paquete y la salida ya escritos) |
| Carrito y checkout de 3 pasos | **Pedido de cotización** de 1 paso (nombre, teléfono, mail, pasajeros, salida) |
| Precio final con impuestos, «Pagá ahora» | **«Desde USD X por persona en base doble»**, cuotas como dato, nota «sujeto a disponibilidad» |
| Urgencia agresiva (contadores, «3 personas mirando») | Avisos reales del admin: «Últimos lugares», «Mejor tarifa» (sin inventar presión) |
| Login, «Mis viajes», puntos | No hace falta (si más adelante hay área de clientes, es otra fase) |
| Atención: centro de ayuda | **Asesor humano a la vista**: WhatsApp flotante, sucursales, teléfono |
| Mezcla de productos (vuelos, hoteles, autos, actividades) | **Solo paquetes**: las «pestañas de producto» pasan a ser tipos de viaje |

**Decisión pendiente (Mica B.):** hoy 54 de 109 paquetes se pueden comprar online con Mercado Pago. ¿La web nueva lo mantiene como opción secundaria («Reservar online») en esos paquetes o pasa todo a consulta? Si se mantiene, el checkout de `DISENO.md` §4.3 queda; si no, se reemplaza por el pedido de cotización.

---

## 1. Encabezado (todas las pantallas)

Estructura tipo Despegar: barra blanca/clara, logo a la izquierda, accesos a la derecha y, debajo, la fila de «productos».

- [ ] **Fila 1**: logo · (escritorio) «Sucursales», «Ayuda / Contacto», teléfono · botón **WhatsApp** destacado.
- [ ] **Fila 2: pestañas de tipo de viaje** (donde Despegar pone Vuelos, Alojamientos, Paquetes…), con ícono arriba del texto:
  Paquetes · Salidas grupales · Argentina · Caribe y playas · Europa · Cruceros y eventos · Ofertas.
  (Salen de las 32 categorías del admin; elegir 6–8.)
- [ ] La pestaña activa cambia el buscador y el contenido de la portada de esa sección.
- [ ] Celular: logo + WhatsApp + menú; las pestañas pasan a una fila deslizable debajo del encabezado.
- [ ] Al bajar, el encabezado se achica y queda fijo con un buscador compacto.

## 2. Home

Orden de arriba hacia abajo, como Despegar:

1. [ ] **Buscador arriba de todo**, en una caja blanca que se monta sobre el borde del banner (en Despegar el buscador va primero y la campaña debajo).
   - Campos: **¿A dónde querés ir?** (destino, región o país, con sugerencias que solo muestren lugares con paquetes) · **¿Cuándo?** (mes, no día exacto: los paquetes salen en fechas fijas) · **Saliendo desde** (Buenos Aires, Córdoba, Mendoza, Rosario) · **Pasajeros** · botón **Buscar**.
   - Celular: un solo campo «¿A dónde querés ir?» que abre una pantalla completa con los demás.
2. [ ] **Banner de campaña** en carrusel (Hot Sale, Cyber, Travel Sale, Semana Playera…): 2–3 piezas a lo ancho, con flechas y puntos. Medidas: escritorio 1200×300 aprox. (proporción 4:1), celular 1:1 o 4:3. Versión sin campaña: un destino destacado.
3. [ ] **Ofertas por tipo de viaje**: título de sección + pestañas o chips (Caribe, Europa, Argentina, Brasil, Grupales) + carrusel horizontal de tarjetas de paquete. Es el bloque central de Despegar.
4. [ ] **Destinos más buscados**: grilla de tarjetas grandes con foto, nombre del destino y «desde USD X» (agrupa varios paquetes del mismo destino → lleva al listado).
5. [ ] **Banners secundarios**: 2 o 3 piezas medianas lado a lado (cuotas sin interés, salidas desde el interior, giftcards).
6. [ ] **Salidas grupales con fecha**: carrusel con la fecha de salida bien visible y «Últimos lugares».
7. [ ] **Escapadas por Argentina** en pesos y cuotas.
8. [ ] **Por qué viajar con DeTurista**: 4 beneficios con ícono (asesor de principio a fin, sucursales en todo el país, cuotas, asistencia en viaje). Equivale a la franja de beneficios de Despegar.
9. [ ] **Reseñas** (Google, por sucursal).
10. [ ] **Newsletter**: «Recibí las ofertas antes que nadie».
11. [ ] Pie.

## 3. Portada de una pestaña / región (ej. «Caribe» o `/paquetes`)

- [ ] Buscador ya filtrado por esa pestaña.
- [ ] Banner de la región.
- [ ] Chips de países o destinos de la región (con cantidad de paquetes).
- [ ] Carruseles: «Los más elegidos», «Con salida desde tu ciudad», «Family Plan», «All inclusive».
- [ ] Bloque de inspiración: «Cuándo ir», «Qué llevar» (texto corto, SEO).

## 4. Listado de resultados

Estructura Despegar: **filtros a la izquierda, resultados al centro, en tarjeta horizontal**.

- [ ] Arriba: buscador compacto con lo buscado (editable) + cantidad de resultados + **Ordenar por** (recomendados, menor precio, duración, fecha más próxima).
- [ ] Filtros (lateral en escritorio, botón «Filtrar» con hoja en celular): precio (barra), noches, mes de salida, ciudad de salida, tipo de viaje, régimen (all inclusive, desayuno…), estrellas del hotel, destinos que visita.
- [ ] Chips de filtros aplicados con «Limpiar».
- [ ] **Tarjeta horizontal de paquete** (escritorio): foto a la izquierda (con flechas para ver más fotos) · centro: título, ciudades que visita, noches, íconos de lo que incluye (vuelo, hotel, traslados, régimen), avisos · derecha: «Precio por persona desde», precio grande, cuotas, botón **Ver paquete**.
- [ ] Celular: la misma tarjeta en vertical (foto arriba).
- [ ] Cada 6–8 resultados, un banner de campaña o «¿No encontrás lo que buscás? Hablá con un asesor».
- [ ] Sin resultados: sugerencias de destinos cercanos + WhatsApp (hoy 319 ciudades llevan a una página vacía).

## 5. Ficha de paquete

Estructura Despegar: **galería arriba, contenido a la izquierda y caja de precio fija a la derecha**.

- [ ] Migas de pan (Paquetes › Caribe › República Dominicana › Punta Cana).
- [ ] **Galería tipo mosaico**: 1 foto grande + 4 chicas, «Ver las N fotos» (celular: carrusel a lo ancho). Caso de una sola foto.
- [ ] Título, ciudades, noches, avisos.
- [ ] Pestañas o anclas fijas: **Resumen · Itinerario · Hoteles · Vuelos · Incluye · Salidas · Info importante**.
- [ ] **Caja lateral fija** (la del carrito de Despegar, pero para consultar):
  - salida elegida (o «Elegí tu salida»), ciudad de salida, pasajeros y habitación;
  - «Precio por persona desde» + total orientativo + cuotas;
  - botón principal **Consultar por WhatsApp** · secundario **Pedir cotización por mail** · (si se decide) **Reservar online**;
  - «Te atiende un asesor de DeTurista», horario.
  - Celular: barra fija abajo con precio desde + botón «Consultar».
- [ ] Resumen con íconos de lo que incluye.
- [ ] Mapa del recorrido + itinerario día por día (acordeón).
- [ ] Hoteles por ciudad u opción (tarjeta con foto, estrellas, régimen, «Ver hotel»).
- [ ] Vuelos: ida y vuelta con escalas, equipaje (iconos).
- [ ] **Selector de salidas**: calendario por mes con el precio más bajo de cada fecha (como el calendario de precios de Despegar) + lista debajo.
- [ ] Incluye / No incluye · Información importante · Preguntas frecuentes.
- [ ] «También te puede interesar» (carrusel).

## 6. Pedido de cotización (reemplaza el checkout)

- [ ] Una sola pantalla o modal: resumen del paquete y la salida a la izquierda (fijo) + formulario corto a la derecha (nombre, teléfono, mail, pasajeros adultos/menores con edades, comentario, sucursal preferida).
- [ ] Opción «Prefiero que me escriban por WhatsApp».
- [ ] Confirmación: «Listo, un asesor te contacta en menos de X horas» + número de consulta + WhatsApp directo.
- [ ] Si se mantiene la compra online en algunos paquetes: el checkout de 3 pasos de `DISENO.md` §4.3, como camino secundario.

## 7. Pie

Como Despegar, en columnas:
- [ ] Destinos (regiones y los más buscados, para SEO).
- [ ] Tipos de viaje.
- [ ] DeTurista: quiénes somos, sucursales, trabajá con nosotros.
- [ ] Ayuda: contacto, preguntas frecuentes, botón de arrepentimiento, defensa del consumidor, legales.
- [ ] Medios de pago, legajo de agencia (EVT), redes, apps.
- [ ] Celular: columnas en acordeón.

## 8. Lo que se deja afuera de Despegar

- Productos sueltos (vuelos, hoteles, autos, actividades, asistencia) y el armado «vuelo + hotel» a medida: DeTurista vende paquetes armados.
- Login, cuenta, puntos y «Mis viajes».
- Presión de venta falsa (contadores de gente mirando, relojes).
- Comparadores y precios dinámicos por fecha exacta.

---

## Qué necesito para avanzar

1. **Capturas de Despegar** (escritorio y celular): home, `/paquetes`, un listado y una ficha. Si querés que repliquemos otra interfaz, pasámela igual.
2. **La decisión de la compra online** (sección 0).
3. **Las pestañas de tipo de viaje**: cuáles 6–8 de las 32 categorías.
4. Con eso armo en código la home y la ficha en celular y escritorio con datos reales de la API y el design system de DeTurista.

Ver también: `DISENO.md` (checklist completa de lo que hay que diseñar) y `relevamiento/` (cómo funciona la web de hoy).
