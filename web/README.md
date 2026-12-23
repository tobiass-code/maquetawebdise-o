# Maqueta navegable de la web nueva

Base de la web nueva de DeTurista con la estructura tipo Despegar (ver `../ESTRUCTURA.md`), los **datos reales** del relevamiento (109 paquetes, 935 salidas, precios, hoteles, vuelos e itinerarios) y el estilo de marca (morado #400E73, rosa #DE228F, Knockout en títulos, Poppins en textos, íconos de línea). **Sin fotos**: cada foto es un bloque de color con el nombre del lugar.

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
Fotos (API / Magnific), mapa con coordenadas, número de WhatsApp, sucursales con dirección, cupones, pago con Mercado Pago, legales.
