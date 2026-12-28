/* Los videos de Detupaper (#/revista/videos). Se suman de dos formas:
   1. Con el link: se pega la dirección de un video de TikTok, de un reel de Instagram o de YouTube. Se ve acá mismo, sin salir de la web.
        { link: 'https://www.tiktok.com/@deturista.argentina/video/…', titulo: '…', tapa: 'img/videos/….webp' }
      Tiene que ser el link completo: los cortos (vm.tiktok.com) no dicen qué video es y se abren en otra pestaña.
   2. Subido a la web: un MP4 propio.
        { archivo: 'video/….mp4', titulo: '…', tapa: '….webp' }
   «tapa» es la imagen que se ve antes de darle play (vertical, 9:16). «viajes» es opcional: [texto del botón, dirección].
   El primero de la lista sale primero. En la web real esto se carga desde el panel, pegando el link o subiendo el archivo: ver BACKEND.md. */
window.VIDEOS = [
  { link: 'https://www.tiktok.com/@deturista.argentina/video/7722236810591587592', titulo: 'Qué circuito elegir en Machu Picchu', tapa: 'img/videos/7722236810591587592.webp', viajes: ['Ver viajes a Machu Picchu', '#/buscar?q=Machu%20Picchu'] },
  { link: 'https://www.tiktok.com/@deturista.argentina/video/7721523291722206484', titulo: 'Volar en globo en Capadocia', tapa: 'img/videos/7721523291722206484.webp', viajes: ['Ver viajes a Capadocia', '#/buscar?q=Capadocia'] },
  { link: 'https://www.tiktok.com/@deturista.argentina/video/7716959102282239250', titulo: 'Llegar al campamento base del Everest', tapa: 'img/videos/7716959102282239250.webp' },
  { archivo: 'video/h-caribe-cel.mp4', titulo: 'Un rato de playa', tapa: 'video/h-caribe-cel.webp', ejemplo: true, viajes: ['Ver el Caribe', '#/buscar?region=Caribe'] },
  { link: 'https://www.tiktok.com/@deturista.argentina/video/7715952740727557396', titulo: 'Europa Dorada, Clásicos de Europa o Eurotrip: las diferencias', tapa: 'img/videos/7715952740727557396.webp', viajes: ['Ver viajes a Europa', '#/buscar?region=Europa'] },
  { link: 'https://www.tiktok.com/@deturista.argentina/video/7709675223548742933', titulo: 'Tres viajes si estás en tus 30', tapa: 'img/videos/7709675223548742933.webp' },
  { link: 'https://www.tiktok.com/@deturista.argentina/video/7719137239216819463', titulo: 'Viajá ahora y seguí pagando cuando vuelvas', tapa: 'img/videos/7719137239216819463.webp' },
  { link: 'https://www.tiktok.com/@deturista.argentina/video/7711417715809848597', titulo: 'Esto y ya', tapa: 'img/videos/7711417715809848597.webp' },
];
