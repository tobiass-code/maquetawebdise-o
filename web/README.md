# Maqueta navegable de la web nueva

Base de la web nueva de DeTurista con la estructura tipo Despegar (ver `../ESTRUCTURA.md`), los **datos reales** del relevamiento (115 paquetes, 1.256 salidas, bajados el 28/12/2026, precios, hoteles, vuelos e itinerarios) y el estilo de marca (morado #400E73, rosa #DE228F, Knockout en títulos, Poppins en textos, íconos de línea). Las fotos salen del Catálogo Meta.

**Link para verla:** https://deturista-rediseno-web.vercel.app (proyecto temporal de Vercel, separado del Hub; se actualiza con cada push a esta rama; lleva `noindex`, pero la abre cualquiera que tenga el link).

Funciona de punta a punta, sin servidor:
home → búsqueda con sugerencias → listado con filtros y orden → ficha (galería, recorrido, itinerario día por día, fechas y precios por mes, hoteles, vuelos, qué incluye, cómo se paga) → **carrito** → datos → pasajeros → pago (seña o total; no cobra) → confirmación. Los paquetes que hoy no se compran online muestran «Consultar por WhatsApp» y «Pedir cotización».

## Cómo verla
```bash
cd web && python3 -m http.server 8123   # y abrir http://localhost:8123
```

## Archivos
- `index.html`, `estilos.css`, `app.js`, `iconos.js`: la maqueta.
- `datos.js`: lo arma `python3 web/scripts/construir.py` desde `relevamiento/datos/`.
- `scripts/capturas.js`: capturas de escritorio y celular (`node web/scripts/capturas.js <carpeta>` con el servidor andando).
- `fuentes/`: Knockout y Poppins (las mismas del Hub).

## Lo que falta para la real
Número de WhatsApp, cupones, pago con Mercado Pago, legales. Qué necesita del servidor: `../BACKEND.md`.

## Fotos y marca
- **Fotos**: salen del Catálogo Meta (el mismo stock del Hub y del cotizador), solo lectura. `python3 web/scripts/fotos.py` arma `web/fotos.js` y toma únicamente las aprobadas en `web/scripts/fotos-revision.json` (se miraron una por una; las descartadas están mal ubicadas en el catálogo). Las imágenes no se copian al repo: se cargan del banco de origen.
- **Logo**: `img/logo.png`, el del Hub (`public/pantallas/logo-blanco.png`), pintado de morado o blanco con CSS según el manual de marca. Falta el SVG original.

## Partes nuevas
- `vitrina.js` / `vitrina.css`: portada que rota, coverflow, regiones, cards y el cambio de card a panel con todas las salidas (el contenedor lleva `data-cambia`; el botón, `data-salidas=ID`).
- `viaje.js`, `mapa.js`, `recorridos.js`: mapa del recorrido y día por día. `scripts/lugares.json` tiene las coordenadas y `scripts/mapa.py` arma los datos.
- `animaciones.js` / `animaciones.css`: movimientos (`window.MOV`); con «reducir movimiento» no hay ninguno.
- `revista.js` / `revista.css`: **Detupaper** (`#/revista`). Portada de diario digital: una nota principal, dos al costado y tres abajo; cada una se abre a pantalla completa (`body.leyendo`) y se cierra con el botón o Escape. Titulares en Knockout, cuerpo en Poppins, fotos reales. Los textos son borradores con sus fuentes al pie: el equipo los revisa antes de publicar.
- `newsletter.js` y `newsletter/`: el último mail enviado, tal cual (`#/revista/newsletter`). **Una vez por semana** se guarda el HTML nuevo como `newsletter/AAAA-MM-DD.html` y se cambian la fecha y la frase en `newsletter.js`. Las imágenes siguen alojadas donde las puso el envío: si se borran de ahí, dejan de verse.

- `siluetas.js`: paisajes del borde del pie y de las giftcards. `giftcards.js`: `#/giftcards`, basada en la Detugift actual; cada monto tiene su tarjeta (tabla `DISENOS`) y un monto libre usa la del escalón que alcanza (montos y cotización publicados el 23/12/2026; no cobra).
- `ustedes.js`: álbum 3D de pasajeros (`#/revista/ustedes`) y reseñas (`#/revista/resenas`). Todo lo que muestran es ejemplo y está marcado así hasta tener material real.
- `img/relieve-*.webp`: el mapa del globo con relieve y mar, lo arma `scripts/relieve.py`. Elevación: Terrain Tiles de Mapzen en AWS Open Data (ETOPO1 de la NOAA, GMTED2010 y SRTM del USGS, entre otras fuentes).
- `globo.js`: `#/mundo` y sección del inicio. Globo 3D con todos los destinos, los paquetes de cada uno y 11 monumentos modelados en Magnific (`img/monumentos/*.bin`, 1,4 MB en total, se bajan con el globo ya andando; los arma `scripts/monumentos.js`). Mientras bajan, o si fallan, se ven los simples de la función `monumento`; qué va en cada lugar está en la tabla `MONU`. Usa `lib/three-globo.min.js` (Three.js 0.188, licencia MIT en `lib/`, solo las piezas que se usan), que se baja al acercarse a la sección. Sin WebGL queda la lista de destinos.
- `sucursales.js` + `sucursales.css`: `#/sucursales`. Mapa isométrico de la Argentina con una estampilla por local; tocarla abre Google Maps y «Cómo llegar» abre la ruta. `argentina.js` (límites del IGN, simplificados) se baja solo en esa página. Para sumar una sucursal: `LISTA`, su dibujo en `ARTE` y su lugar en `VISTAS`. Con `dir: null` lleva a «Escribir» en vez de Maps.
- `paisajes.js`: íconos propios, línea y un detalle rosa. `icp('llama')` dibuja uno; `icLugar('Salta')` elige el del destino. `icServicio('Traslados de llegada')` elige el del servicio por cómo empieza el texto (así se arma «Qué incluye»). `iconos.js` queda para botones y flechas.
- `gustos.js`: lo que la persona miró en este navegador, para ordenar el inicio y Detupaper (ver `BACKEND.md`).
- `video/`: loops de las portadas, con versión liviana `-cel` y primer cuadro en `.webp`. Inicio (`h-*`): capadocia (Coverr, timelapse-of-hot-air-balloons-3189), paris (Mixkit 4353), argentina (Coverr, Tierra del Fuego 7777), caribe (Coverr, a-tropical-beach-681: la fuente no dice qué playa es), copenhague (Coverr, timelapse-of-a-boat-in-venice-5958: la fuente dice Venecia, pero es Nyhavn, Copenhague), show (Mixkit 4188), amalfi (Coverr 9252). Páginas: europa (Mixkit 4161), grupales (Mixkit 4311) y Caribe usa `h-caribe`. Coverr y «Mixkit Stock Video Free License» permiten uso comercial; ojo con los de Mixkit marcados «Restricted», que no. No se bajan con ahorro de datos, conexión lenta o «reducir movimiento»: queda la foto. Conviene cambiarlos por videos propios.
- `movil.css`: todo lo de celular y tableta; se carga al final.

## Reglas de diseño
Sin degradados violetas (el morado va pleno), sin datos inventados (precios, cupos, plazos, puntajes) y con voseo.
- `productos.js`: **la portada según la pestaña del buscador** (`#/?que=vuelos`, `hoteles` o `traslados`). Saca de los paquetes publicados las rutas que vuelan (aerolínea, escalas, fechas), los hoteles (categoría, régimen) y los traslados incluidos, y arma sus cards. Todavía no tienen precio propio: la card invita a elegir fechas. Cuando se conecte el motor, `datos()` pasa a leer de ahí. La foto de los hoteles es la del destino.
- `cuenta.js` + `cuenta.css`: Iniciar sesión, Mi cuenta y Beneficios (`#/ingresar`, `#/cuenta/…`). Siempre con la cuenta de ejemplo «deturista»; lo que se cambia queda en la pestaña. La usan la web y la app.
- `app.html` + `app-movil.js` + `app-movil.css`: la versión app, con los mismos paquetes. `muestra.js` la muestra dentro de un teléfono en `#/mobile`. Si se suma un script a `index.html`, sumarlo también a `app.html`.
- `videos.js`: los videos de Detupaper (`#/revista/videos`). Se suman pegando el link (TikTok, Instagram, YouTube) o con un MP4 propio; las instrucciones están arriba del archivo. El reproductor de afuera recién se carga al darle play.
- `equipo.js` + `equipo.css`: **Quiénes somos** (`#/quienes-somos`). Fondo claro, cards moradas; texto y filtros (sucursal y área, combinables) a la izquierda y retratos a la derecha: en columnas que se mueven lento, o quietos si entran todos. Al filtrar, el muro se desenfoca y vuelve con lo elegido. Fuera de Pilar el área sale del puesto (`areaDe`). `equipo-datos.js` es la lista, tal como está en la página pública actual. Las fotos (`img/equipo/NN.webp`, 560×700, NN = su orden en la lista) son las publicadas en deturista.com, recortadas y sin fondo (el morado con el logo repetido, `img/equipo/patron.webp`, sale de `equipo.css`) y con los ojos a la misma altura. La versión anterior, con las sucursales en 3D y personajes ilustrados, está en el historial de git.
- `servicios.js` y `servicios.css`: pestañas del buscador (Paquetes, Vuelos, Hoteles, Traslados), sus formularios y los resultados de ejemplo.

## Datos y fondos

- `scripts/construir.py` arma `datos.js` (no se edita a mano). `limpio.js` corre después, en el navegador: saca lo vencido, ordena títulos, tipos y fechas de eventos. Los dos se cargan en `index.html` y `app.html`.
- `fondos.css` es la última hoja de estilos de la web: bandas de color, violeta con el patrón de la marca y visor de fotos.

## Actualizar paquetes y precios
1. `python3 relevamiento/scripts/actualizar.py <carpeta>` baja catálogo, salidas y precios (solo lectura). Después, `paginas.py <carpeta>` baja la página de cada paquete y las categorías.
2. `python3 relevamiento/scripts/completar.py <carpeta> relevamiento/datos` completa región, destinos, categorías y «se compra online», que el catálogo público dejó de traer en diciembre de 2026. Los paquetes nuevos se suman a mano en `NUEVOS`.
3. Copiar a `relevamiento/datos` y correr `web/scripts/construir.py` y `web/scripts/mapa.py`. Las coordenadas de ciudades nuevas van en `web/scripts/lugares.json`.
