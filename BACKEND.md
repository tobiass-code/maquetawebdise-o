# Lo que la web necesita del servidor

Sale de leer el código de la maqueta (`web/`) y el relevamiento de la web actual (`relevamiento/`). Hoy todo corre en el navegador: los datos están en `web/datos.js` y no se manda nada a ningún lado.

- **[EXISTE]**: se vio andando en la web actual durante el relevamiento.
- **[PROPUESTA]**: no existe o no sabemos si existe. Nombres y formas son una sugerencia, para acordar cuando esté la API (febrero).

## 1. Qué usa cada pantalla

| Pantalla | Datos | Hoy sale de |
|---|---|---|
| Inicio, `#/buscar`, `#/mundo` | paquetes, precio «desde», meses con salida, destinos, coordenadas, fotos | `datos.js`, `recorridos.js`, `fotos.js` |
| `#/paquete/:id` | un paquete con salidas, vuelos, hoteles y precios por habitación | `datos.js` |
| `#/carrito`, `#/compra/datos`, `pasajeros`, `pago` | carrito, total, seña, cupón, contacto, pasajeros | `localStorage` y `sessionStorage` |
| `#/listo` | reserva, importe y estado del pago | inventado en el navegador (número «de prueba») |
| `#/giftcards` | montos, cotización, cuotas | fijos en `giftcards.js` (cotización del 23/12/2026) |
| `#/contacto`, boletín del pie, reseñas | solo formularios | no se mandan |
| `#/sucursales`, `#/ayuda`, `#/revista` | textos | fijos en el código |

### Forma de los datos

```
paquete  { id, titulo, subtitulo, region, tipo, noches ("7" o "6,7,8"), destinos[], categorias[], ciudades_salida[],
           desde_ars, desde_usd, cuotas, se_compra, sena, family, vuelo,
           incluye_hotel, incluye_traslado, incluye_asistencia, incluye_excursiones,
           descripcion { intro, incluye, no_incluye, itinerario[{ dia, titulo, texto }], hoteles, pagos, importante, opcionales },
           salidas[] }
salida   { id, fecha, vuelta (AAAA-MM-DD o null), lugares, menores, equipaje ("HAND,CARRY_ON,CHECKED"),
           vuelos[{ tipo, de, a, ap1, ap2, sale, llega, aerolinea, vuelo }],
           opciones[{ hoteles[{ nombre, destino, estrellas, regimen, noches, texto }], montos }] }
montos   { DOUBLE | SINGLE | TRIPLE | QUADRUPLE | DOUBLE_SHARED | FAMILIY_1 | FAMILIY_2:
           { ars, usd, cuotas, cuota, sena, max } }        ← por persona; «FAMILIY» viene escrito así
carrito  { pid, salida, opcion (posición en la lista), cuartos: ['DOUBLE', 'DOUBLE', 'SINGLE'] }
contacto { nombre, apellido, mail, tel, dni, sucursal }
pasajero { nombre y apellido, documento, nacimiento, nacionalidad }
```

Una reserva puede combinar habitaciones: `total` es la suma de `ars × personas` de cada una. Si alguna acepta seña y otra no, la que no acepta se paga entera. Hasta 4 habitaciones, sin pasar el menor `max` de las tarifas elegidas. Reemplazar la **posición** de la opción por un **id de precio** estable: si cambia el orden de los hoteles, el carrito apunta a otro.

## 2. Endpoints

### Los que ya hay [EXISTE]
- `GET /model/public/products/get_all`: todos los paquetes.
- `GET /public/product/prices/{id}?departure={id_salida}`: precios, hoteles, cuotas y seña de una salida.
- `GET /model/public/destinations/get_all`: región, país y ciudad.

### Los que faltan [PROPUESTA]

| Endpoint | Recibe | Devuelve |
|---|---|---|
| `GET /paquetes` | filtros de búsqueda, página | versión liviana para las tarjetas (sin salidas ni descripción) y total |
| `GET /paquetes/{id}` | | el paquete completo, con ids de precio y lugares reales |
| `POST /cotizaciones` | `[{ id_precio, habitaciones: [{ tipo, cantidad }] }]`, cupón | total, seña, saldo, vencimiento, cupón aplicado o motivo del rechazo |
| `POST /reservas` | id de cotización, contacto, pasajeros (o «después»), sucursal, medio de pago, aceptación de términos | número de reserva, estado, dirección de pago |
| `GET /reservas/{numero}` + clave de un solo uso | | estado del pago y resumen, para `#/listo` |
| `POST /pagos/aviso` | aviso de Mercado Pago (firmado) | 200 |
| `POST /giftcards` | monto en USD, para quién, comprador (con CUIL), cuotas | dirección de pago; la tarjeta del mail sale del monto (tabla `DISENOS` de `web/giftcards.js`); el código sale por mail al acreditarse |
| `POST /consultas` | nombre, celular, mail, fecha, personas, mensaje, paquete, salida, sucursal | ok |
| `POST /boletin` | mail, de dónde vino (pie de cualquier página, pop-up de salida) | ok (con confirmación por mail y baja) |
| `GET` y `POST /resenas` | reseña con número de reserva | solo las aprobadas; las nuevas quedan en revisión |

El listado liviano es lo que más mejora la carga: hoy se bajan 3,5 MB sin comprimir (unos 363 KB con brotli) para ver cualquier pantalla. Además, comprimir y versionar los archivos.

## 3. Qué calcula y valida el servidor

El navegador muestra; **nunca decide**. Todo importe que llegue del navegador se ignora.

- **Precio**: se recalcula desde el id de precio, con la cotización del momento. Si cambió desde que se agregó al carrito, se avisa antes de pagar.
- **Vigencia**: la salida no pasó (hora de Argentina), sigue publicada y se compra online.
- **Lugares**: se descuentan al reservar, en una sola operación, con vencimiento si no se paga. Dos personas no pueden comprar el último.
- **Ocupación**: habitación, cantidad y máximo de pasajeros de la tarifa.
- **Seña**: monto, qué viajes la aceptan y fecha límite del saldo.
- **Cupón**: existe, está vigente, aplica a ese viaje, no se usó de más. Con límite de intentos.
- **Pasajeros**: cantidad igual a la reserva, documento, nacimiento en el pasado, edades contra la tarifa (Family Plan, menores).
- **Pago**: el estado sale del aviso de Mercado Pago verificado, no de la vuelta del navegador a la página.
- **Doble envío**: cada intento de reserva lleva una clave única; repetirlo devuelve la misma reserva. La maqueta ya frena el segundo clic, pero eso no alcanza.
- **Formularios**: validar todo de nuevo, límite por IP y filtro de robots.
- **Textos** del admin y de las reseñas: se mandan como texto, no como HTML.

## 4. Qué no puede quedar en el navegador

- Claves de Mercado Pago, del admin, del mail o de la base.
- Códigos de cupón y de giftcard, ni sus reglas.
- Número de reserva: hoy `#/listo` lo inventa con la hora.
- Cotización, recargos y cuotas de las giftcards: hoy están fijos en `giftcards.js`.
- Documentos y nacimientos. En la maqueta viven en `sessionStorage` mientras se compra y se borran al confirmar. En la real van al servidor por HTTPS y no se guardan en el navegador.
- Datos de tarjeta: los toma Mercado Pago, no pasan por la web ni por el servidor propio.

En `localStorage` puede quedar solo el carrito (ids y cantidades) y los gustos (`dt_gustos`: puntaje por región, por salidas grupales y los ids de los últimos 12 viajes vistos).

Al publicar, subir solo lo que usa la página: hoy también se publican `web/scripts/`, `web/capturas/` y `web/README.md`.

## 5. Preguntas para quien hace el admin

1. **¿Qué es `has_allotment`?** La maqueta lo guarda como `lugares`, pero trae valores como 4901 o 5778: es el número del aéreo, no una cantidad. La cantidad está en el admin («Cupos disponibles» de cada salida): ¿puede venir en la API?
2. **¿`max_pax` es el máximo por habitación, por reserva o los lugares que quedan?** La maqueta lo usa como tope de personas por viaje.
3. **Seña con varios viajes**: si uno la acepta y otro no, ¿se paga la seña de uno y el total del otro? La maqueta hace eso.
4. En 2139, 2211, 2213 y 2256 el paquete dice que acepta seña, pero ninguna salida trae el monto. ¿Cuál vale?
5. La salida 28008 (paquete 2252) está publicada sin tarifas. ¿Se tiene que ocultar?
6. ¿Qué es una salida sin fecha (hay 21)? ¿Fecha a elección, o carga incompleta?
7. ¿El id de precio es estable, o cambia cuando se vuelve a cargar la tarifa?
8. ¿Cuánto tiempo se guarda el lugar sin pagar, según el medio (Mercado Pago, transferencia, sucursal)?
9. ¿Las cuotas publicadas las da Mercado Pago, el banco o DeTurista? ¿Cambian el total?
10. ¿`can_discount` indica si acepta cupón? ¿Se acumulan cupón y giftcard?
11. ¿Cómo se informan las edades y tarifas de menores? La maqueta cobra igual a todos los pasajeros de una habitación.
12. ¿El precio incluye todos los impuestos y percepciones (`has_tax`, `uses_dolar_mep`)?
13. ¿ViajeFlex (`viajeflex_options`) se vende en la compra online? La maqueta no lo ofrece.
14. ¿Hay ambiente de prueba y qué dominios se van a autorizar?

## PDF de los viajes y acceso del equipo
- `web/pdf.js` arma el PDF en el navegador (jsPDF en `web/lib/`, tipografías en `web/fuentes/pdf/`): del paquete, de una salida, o de varias salidas desde `#/equipo`.
- El acceso a `#/equipo` es **ficticio** (usuario y clave a la vista en el código). No protege nada: solo muestra datos que ya son públicos. Antes de sumar algo interno (costos, comisiones, cupos) hace falta un login de verdad, con la sesión validada en el servidor.
- `POST /sesion` | usuario y clave del equipo | cookie de sesión `HttpOnly`. `GET /equipo/salidas` | con sesión | salidas con lo que el equipo necesite ver.

## Regiones y fechas de los shows
- El catálogo solo trae Caribe, Europa, Sudamérica y Argentina. La maqueta separa Brasil, Norteamérica, Exóticos y Experiencias con listas de ID (`app.js`, arriba). La API debería mandar la región ya resuelta.
- La fecha de cada recital o partido está escrita dentro de la descripción: `CUANDO` en `vitrina.js` la tiene a mano. Hace falta un campo `fecha_evento` (y `fecha_evento_fin`) para sacar de la web lo que ya pasó.

## Localidades («¿De dónde sos?»)
- `ciudades.js` tiene las localidades del país con su provincia (Georef, datos.gob.ar, y GeoNames; las dos piden que se las nombre: CC BY 4.0). Se rearma con `scripts/ciudades.py` y se baja recién cuando alguien llega al mapa.
- La recomendación usa la ciudad con salidas publicadas más cercana en línea recta, no por ruta.

## Videos de Detupaper

La lista de `web/videos.js` pasa a cargarse desde el panel. Dos formas: pegar el link completo (TikTok, reel de Instagram o YouTube) o subir un MP4 (H.264, vertical, con su tapa). Por video: título, tapa 9:16, link opcional a los viajes y orden. Al pegar un link de TikTok, `https://www.tiktok.com/oembed?url=…` devuelve título y tapa; la dirección de la tapa vence, así que hay que guardar una copia propia. Los links cortos (`vm.tiktok.com`) se resuelven en el servidor antes de guardar.

## Newsletter de la semana
Hoy se guarda a mano el HTML del envío en `web/newsletter/` y se cambia la fecha en `web/newsletter.js`. En la web real tiene que entrar solo:
- Cuando se aprueba el envío, el Hub avisa a la web (`POST /newsletters`, con clave de servidor a servidor) con `fecha`, `asunto`, los viajes (`id`, título, destacado, cuotas) y el HTML del mail.
- `GET /newsletters/ultimo` alimenta la tira de Detupaper; `GET /newsletters/{fecha}` guarda cada envío en su propia dirección. Uno nuevo no pisa al anterior.
- Los viajes se muestran con el diseño de la web, a partir de los datos. El HTML del mail está hecho para casillas de correo: sirve como «Ver el mail original», dentro de un `iframe` con `sandbox` y sin scripts, y sin los enlaces de seguimiento ni de baja de quien lo recibió.
- Las cuotas son las del día del envío. Si el viaje cambió de precio o salió de la web, manda la ficha: se avisa o se saca el renglón.
- Falta definir de qué base sale la cuota del mail (doble, familiar…): la planilla no lo dice y no coincide con la que muestra la ficha.

## Cuenta

`web/cuenta.js` es una muestra: no hay servidor y todo entra a la misma cuenta de ejemplo. Para que ande de verdad:

- Ingreso con mail y código (o Google), con la sesión en una cookie `HttpOnly`. Las rutas de `POST /cuentas` están en «Lo que mira cada persona».
- `GET` y `PATCH /cuentas/mia` | datos, viajeros, avisos. Nacimiento y vencimiento de pasaporte son datos personales: cifrados, con consentimiento, y con opción de borrar la cuenta (Ley 25.326).
- `GET /cuentas/mia/viajes` | reservas del sistema con vuelos y vouchers (links firmados y con vencimiento, nunca públicos).
- `GET`, `PUT` y `DELETE /cuentas/mia/favoritos/{paquete}`; un proceso diario compara precios y avisa.
- Detupoints: como las millas, se acumulan viajando y se canjean. **No son plata** y van separados de las Detugift, que tienen su propio saldo en dólares y su vencimiento. El saldo se calcula en el servidor a partir de los movimientos (suma al volver del viaje, resta al canjear, se anula si el viaje se cancela). **Falta definir**: cuánto suma cada viaje, qué se canjea y por cuánto, vencimiento y los beneficios.

## Lo que mira cada persona

**Hoy, en la maqueta** (`web/gustos.js`): sin cuenta y sin servidor. El navegador recuerda qué regiones, salidas grupales, viajes y notas abrió. Con eso el inicio sube «Salidas grupales» debajo de la portada si es lo que más mira, «Paquetes por destino» abre en su región, aparece «Viajes parecidos» y Detupaper pone primero la nota de esa región. «Olvidar lo que miré» lo borra. En otro navegador o dispositivo empieza de cero.

**Lo que falta para que siga a la persona** [PROPUESTA]

| Pedido | Recibe | Devuelve |
|---|---|---|
| `POST /cuentas` y `POST /cuentas/sesion` | mail; se entra con un código o un enlace que llega por mail | cookie de sesión `HttpOnly` |
| `POST /eventos` | tipo, id de viaje o región, fecha | 204 |
| `GET /cuentas/mia/sugerencias` | con sesión | orden del inicio, viajes parecidos y nota principal |
| `DELETE /cuentas/mia/eventos` | con sesión | borra lo registrado |

- **Qué clicks guardar**: viaje abierto, región o «Salidas grupales», búsqueda (destino, mes, desde dónde), nota leída, viaje sumado al carrito, cotización pedida y reserva. No hace falta guardar cada movimiento.
- **Para el newsletter**: con la cuenta, o con el mail que dejó en el boletín, se arma una etiqueta por persona («Caribe», «Salidas grupales», «sale desde Córdoba») y el Hub manda a cada grupo lo suyo. Al que dejó algo en el carrito se le puede escribir una vez.
- **Permiso**: casilla aparte y sin marcar («Quiero que me recomienden viajes según lo que miro»), explicada en la política de privacidad, con baja en cada mail y borrado a pedido (Ley 25.326). Legales tiene que aprobar el texto. Definir cuánto tiempo se guarda; propuesta: 12 meses.
- **Comprar no debería pedir cuenta**: se compra con el mail y, al terminar, se ofrece crear la cuenta con ese mismo mail para ver viajes, pagos y vouchers. Las compras anteriores se unen por el mail, una vez verificado.

## Vuelos, hoteles y traslados sueltos
`#/vuelos`, `#/hoteles` y `#/traslados` (`servicios.js`) ya tienen formulario y pantalla de resultados. Los resultados son un ejemplo de diseño: los tiene que traer un motor de reservas externo, siempre a través del servidor, porque la clave no puede ir al navegador. La búsqueda viaja en la dirección: `desde`, `hasta`, `ida`, `vuelta`, `tramo=ida`, `hora`, `pax`, `hab`. Falta pasar los nombres de ciudades a códigos de aeropuerto y de destino, y sumar las edades de los menores.
