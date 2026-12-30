/* Detupaper: la revista de DeTurista. Notas sobre lugares, no sobre paquetes. Cada nota tiene su propio diseño.
   Todos los números salen de las fuentes que figuran al pie de cada nota. Los textos son borrador hasta que los apruebe el equipo. */
window.REVISTA = (h, V) => {
const { P, porId, esc, ic, imagen, FOTOS } = h;
const F = {"gla5": {"u": "https://images.unsplash.com/photo-1529414988992-52e2db9372b2", "a": "Rachel Jarboe", "p": "unsplash"}, "gla2": {"u": "https://images.unsplash.com/photo-1618336174403-79bfae755448", "a": "Adriana Lorena Benavides Estrada", "p": "unsplash"}, "gla3": {"u": "https://images.unsplash.com/photo-1631499752899-42971eb9cba3", "a": "Felipe Randolfi", "p": "unsplash"}, "gla0": {"u": "https://images.unsplash.com/photo-1736390739681-ab6580f53adc", "a": "Yuliia Sereda", "p": "unsplash"}, "caf0": {"u": "https://images.unsplash.com/photo-1660866838729-bed5f8824b5c", "a": "Ryan Ancill", "p": "unsplash"}, "caf1": {"u": "https://images.unsplash.com/photo-1639009773271-2e284b3dfb36", "a": "Hector Ramon Perez", "p": "unsplash"}, "caf3": {"u": "https://images.unsplash.com/photo-1601083156151-9dbc2697630c", "a": "Hector Ramon Perez", "p": "unsplash"}, "vin4": {"u": "https://images.pexels.com/photos/20892661/pexels-photo-20892661.jpeg", "a": "Lilen Diaz", "p": "pexels"}, "vin5": {"u": "https://images.unsplash.com/photo-1538364548382-c96fde9abbe4", "a": "G Ranjith Solomon", "p": "unsplash"}, "cen0": {"u": "https://images.unsplash.com/photo-1719941463960-f3310fe64e46", "a": "Marco Murakami", "p": "unsplash"}, "cen2": {"u": "https://images.unsplash.com/photo-1665617366582-ad4847f7c439", "a": "Laura LaBrie", "p": "unsplash"}, "cen3": {"u": "https://images.unsplash.com/photo-1721066799058-53bcf5c8b16a", "a": "Alfonso Betancourt", "p": "unsplash"}, "can2": {"u": "https://images.unsplash.com/photo-1509818139432-c67e4197a914", "a": "Gerson Repreza", "p": "unsplash"}, "chi0": {"u": "https://images.unsplash.com/photo-1561577101-aa749bffbb70", "a": "Christina Abken", "p": "unsplash"}, "tor2": {"u": "https://images.pexels.com/photos/39605811/pexels-photo-39605811.jpeg", "a": "giuliettaa11_", "p": "pexels"}, "tor3": {"u": "https://images.pexels.com/photos/31376629/pexels-photo-31376629.jpeg", "a": "Alexandra Ortiz", "p": "pexels"}, "tor0": {"u": "https://images.unsplash.com/photo-1658167865608-23c047e4f071", "a": "Björn", "p": "unsplash"}, "levi2": {"u": "https://images.unsplash.com/photo-1505281906411-28d444dd417e", "a": "Jouni Rajala", "p": "unsplash"}, "levi4": {"u": "https://images.pexels.com/photos/15270907/pexels-photo-15270907.jpeg", "a": "Daniel Shipilov", "p": "pexels"}, "aur4": {"u": "https://images.unsplash.com/photo-1505281906411-28d444dd417e", "a": "Jouni Rajala", "p": "unsplash"}, "ort": {"u": "https://images.unsplash.com/photo-1564407727371-3eece6c58961", "a": "Meriç Dağlı", "p": "unsplash"}, "sof": {"u": "https://images.pexels.com/photos/12776938/pexels-photo-12776938.jpeg", "a": "Mathias Reding", "p": "pexels"}, "baz": {"u": "https://images.pexels.com/photos/29788134/pexels-photo-29788134.jpeg", "a": "dailylifetrickstonotfail", "p": "pexels"}};
const im = (f, tam) => `<span class="foto con-foto pp-im">${imagen(f, tam)}</span>`;
const fig = (f, pie, cls = '', tam = '(max-width:900px) 100vw, 40vw') => `<figure class="${cls}">${im(f, tam)}${pie ? `<figcaption>${pie}</figcaption>` : ''}</figure>`;

const NOTAS = [
{ id: 'perito-moreno', seccion: 'Paisajes', lugar: 'El Calafate, Argentina', titulo: 'El glaciar que arma su propio puente y después lo rompe', bajada: 'Cinco kilómetros de frente, 74 metros sobre el agua y un ciclo que nadie puede poner en agenda.', tapa: F.gla5, tono: '#0E6C86', region: 'Argentina', destinos: ['El Calafate'], paquetes: [1179, 2187],
  fuentes: [['Wikipedia, «Perito Moreno Glacier»', 'https://en.wikipedia.org/wiki/Perito_Moreno_Glacier']], cuerpo: n => `
  <article class="pp-diario">
    <div class="pd-foto">${im(F.gla5, '100vw')}<p class="pd-cabezal"><b>Paisajes</b><span>El Calafate · Santa Cruz</span></p></div>
    <div class="envase pd-grilla">
      <div class="pd-col"><p class="pd-num" aria-hidden="true">74</p><div class="pd-marco">
        <h1>${n.titulo}</h1><p class="pp-firma">Detupaper, la revista de DeTurista</p>
        <p>El frente del Perito Moreno mide 5 kilómetros de ancho y asoma, en promedio, 74 metros sobre el Lago Argentino. Eso es lo que se ve. Contando lo que queda abajo del agua, el hielo llega a 170 metros de profundidad.</p>
        <p>Atrás de esa pared hay 30 kilómetros de glaciar y 250 km² de hielo. Es uno de los 48 glaciares que alimenta el Campo de Hielo Patagónico Sur, la tercera reserva de agua dulce del mundo.</p>
        <h2>El puente</h2>
        <p>Cada tanto el glaciar avanza hasta tocar la orilla de enfrente y funciona como un dique: corta el paso del agua. La presión va abriendo un túnel, queda un puente de hielo y, un día, el puente se cae.</p>
        <p>¿Cuándo? No hay fecha. El ciclo puede repetirse una vez por año o tardar más de una década. Si te dicen que «toca este verano», desconfiá.</p>
        <h2>Lo que está cambiando</h2>
        <p>Durante mucho tiempo se lo nombró como el glaciar que no retrocedía. Desde 2022 su frente norte viene en retroceso, posiblemente por el cambio climático.</p>
      </div></div>
      <div class="pd-fotos">
        ${fig(F.gla2, '<b>La pared.</b> Lo que asoma equivale a menos de la mitad del hielo.')}
        ${fig(F.gla3, '<b>Desde el lago.</b> Se llega navegando por el Lago Argentino.')}
        ${fig(F.gla0, '<b>Desde el bosque.</b> El Calafate queda a 78 kilómetros.')}
      </div>
    </div>
  </article>` },

{ id: 'cafayate', seccion: 'Rutas', lugar: 'Cafayate, Salta', titulo: 'Tierra colorada', bajada: 'Un camino de piedra roja que termina en una copa de torrontés.', tapa: F.caf0, tono: '#A8431F', region: 'Argentina', destinos: ['Cafayate', 'Salta'], paquetes: [2182, 2059, 2300],
  fuentes: [['Interpatagonia, «Quebrada de las Conchas»', 'https://www.interpatagonia.com/cafayate/quebrada-de-las-conchas-geologia-a-cielo-abierto.html'], ['Wikipedia, «Cafayate»', 'https://es.wikipedia.org/wiki/Cafayate']], cuerpo: n => `
  <article class="pp-lugares">
    <div class="pl-tapa">${im(F.caf0, '100vw')}<div class="envase"><p class="pl-sec">Rutas</p><h1><span>Tierra</span> colorada</h1><p class="pl-baj"><span>Entre Salta y Cafayate, la Ruta 68 cruza la Quebrada de las Conchas: un camino de piedra roja que termina en una copa de torrontés.</span></p></div></div>
    <div class="envase pl-cuerpo">
      <div class="pl-texto"><p class="pl-cap">La quebrada es más joven de lo que parece: la abrieron movimientos de la tierra de los últimos dos millones de años. Desde 1995 es reserva natural, con 25.784 hectáreas.</p>
        <p>Se recorre parando. Cada curva tiene una forma con nombre propio: El Sapo, El Fraile, El Obelisco, Las Ventanas, Los Castillos. Jugá a encontrarlas antes de leer el cartel.</p>
        <p>Los colores también se leen. El rojo es óxido de hierro de rocas que se formaron en tierra firme. El verde, hierro de sedimentos que quedaron bajo el agua. Los grises, materia orgánica.</p></div>
      <section class="gota g1">${im(F.caf1, '(max-width:900px) 80vw, 360px')}<h2>Los Castillos</h2><p>Paredones rojos con forma de torres. De ahí el nombre.</p></section>
      <section class="gota g2">${im(F.caf3, '(max-width:900px) 80vw, 300px')}<h2>Dos huecos gigantes</h2><p>La Garganta del Diablo y el Anfiteatro los cavaron cascadas de deshielo al final de los períodos glaciares.</p></section>
      <section class="gota g3">${im(F.vin4, '(max-width:900px) 80vw, 330px')}<h2>A 1.683 metros</h2><p>A esa altura está Cafayate, rodeada de viñedos. La uva de la casa es el torrontés, y hay un Museo de la Vid y el Vino para entender por qué.</p></section>
      <section class="gota g4">${im(F.vin5, '(max-width:900px) 80vw, 260px')}<h2>En febrero, folklore</h2><p>La Serenata a Cafayate es el festival folklórico más importante de la provincia.</p></section>
      <aside class="pl-llegar"><h2>¿Cómo llegar?</h2><p>Por la Ruta Nacional 68, que une la ciudad de Salta con Cafayate. La quebrada está en el camino.</p></aside>
    </div>
  </article>` },

{ id: 'cenotes', seccion: 'Excursiones', lugar: 'Riviera Maya, México', titulo: 'Abajo de la selva hay otro mar', bajada: 'Qué es un cenote, qué tipos hay y por qué para los mayas eran una puerta.', tapa: F.cen0, tono: '#0B6E8F', region: 'Caribe', destinos: ['Riviera Maya', 'Cancún', 'Playa Del Carmen'], paquetes: [1619, 1706],
  fuentes: [['Wikipedia, «Cenote»', 'https://en.wikipedia.org/wiki/Cenote'], ['Wikipedia, «Mesoamerican Barrier Reef System»', 'https://en.wikipedia.org/wiki/Mesoamerican_Barrier_Reef_System']], cuerpo: n => `
  <article class="pp-ondas">
    <svg width="0" height="0" aria-hidden="true" style="position:absolute"><clipPath id="onda-a" clipPathUnits="objectBoundingBox"><path d="M.32 0H1V1H.18C.02 .9 .3 .8 .22 .66S-.04 .5 .1 .36 .42 .16 .32 0Z"/></clipPath></svg>
    <div class="po-rio">${im(F.cen0, '(max-width:900px) 100vw, 55vw')}${im(F.cen2, '(max-width:900px) 100vw, 55vw')}${im(F.can2, '(max-width:900px) 100vw, 55vw')}</div>
    <div class="envase po-cont">
      <header><p class="po-sec">Excursiones</p><h1><small>Abajo de la</small> selva <small>hay otro</small> mar</h1></header>
      <section><h2><small>¿Qué es</small> un cenote?</h2><p>Un pozo natural. La roca caliza se disuelve de a poco, queda un hueco lleno de agua y un día el techo se cae. La palabra viene del maya yucateco y nombra cualquier lugar con agua subterránea a mano.</p></section>
      <section><h2><small>Hay de</small> cuatro formas</h2><ol class="po-tipos">
        <li><svg viewBox="0 0 80 60"><path class="r" d="M0 0H30C30 14 8 22 8 42S24 58 40 58 72 60 72 42 50 14 50 0H80V60H0Z"/><path class="a" d="M10 34H70C74 50 62 58 40 58S6 50 10 34Z"/></svg><b>Cántaro</b>Boca chica y panza grande.</li>
        <li><svg viewBox="0 0 80 60"><path class="r" d="M0 0H16V58H64V0H80V60H0Z"/><path class="a" d="M16 26H64V58H16Z"/></svg><b>Pared vertical</b>Abierto, con caída recta.</li>
        <li><svg viewBox="0 0 80 60"><path class="r" d="M0 22H8C16 44 64 44 72 22H80V60H0Z"/><path class="a" d="M11 28H69C60 43 20 43 11 28Z"/></svg><b>Aguada</b>Playo, casi una laguna.</li>
        <li><svg viewBox="0 0 80 60"><path class="r" d="M0 0H80V14C50 10 26 18 20 36L80 40V60H0Z"/><path class="a" d="M20 36C40 30 62 32 80 32V48C56 52 30 50 20 36Z"/></svg><b>Caverna</b>Se entra por una cueva.</li></ol></section>
      <section><h2>Una puerta <small>al otro lado</small></h2><p>Los mayas creían que los cenotes llevaban a Xibalbá, el más allá, y que ahí vivía Chaac, el dios de la lluvia. El Cenote Sagrado de Chichén Itzá tuvo un lugar central en sus ritos.</p></section>
      <div class="po-polas">${fig(F.cen3, 'El agua dulce flota sobre la salada', 'pola a', '220px')}${fig(F.chi0, 'Chichén Itzá', 'pola b', '220px')}</div>
      <section class="po-dato"><b>66</b><p>millones de años tiene el cráter de Chicxulub. Un anillo de cenotes dibuja su borde.</p></section>
      <section><h2><small>Y enfrente,</small> el arrecife</h2><p>El Sistema Arrecifal Mesoamericano corre 1.126 kilómetros por México, Belice, Guatemala y Honduras. Es el segundo más grande del mundo, después de la Gran Barrera de Australia, y viven ahí más de 500 especies de peces.</p></section>
    </div>
  </article>` },

{ id: 'fushimi-inari', seccion: 'Rituales', lugar: 'Kioto, Japón', titulo: 'Diez mil puertas rojas', bajada: 'Quién las paga, qué hace un zorro con una llave en la boca y cuánto se camina.', tapa: F.tor2, tono: '#C7361B', region: 'Exóticos', destinos: ['Kyoto'], paquetes: [2072],
  fuentes: [['Wikipedia, «Fushimi Inari-taisha»', 'https://en.wikipedia.org/wiki/Fushimi_Inari-taisha']], cuerpo: n => `
  <article class="pp-puertas">
    <header class="envase"><p>Rituales<br>Kioto, Japón</p><h1>Diez<br>mil<br>puertas<br>rojas</h1>${im(F.tor2, '(max-width:900px) 100vw, 46vw')}</header>
    <div class="pu-tira" tabindex="0" role="region" aria-label="Datos del santuario, se desliza al costado">
      ${[['711', 'es el año en que se fundó el santuario, a los pies del monte Inari.'], ['10.000', 'toriis, más o menos. Cada uno lo donó una empresa o un comercio japonés, para agradecer.'], ['233 m', 'mide el monte. El sendero lo sube de puerta en puerta.'], ['2 horas', 'lleva subir los 4 kilómetros de camino, sin apuro.'], ['32.000', 'santuarios de todo Japón dependen de este, según se cuenta.']].map(([a, b]) => `<div class="torii"><i></i><b>${a}</b><p>${b}</p></div>`).join('')}
    </div>
    <div class="envase pu-texto">
      <div><h2>El zorro tiene la llave</h2><p>Vas a ver zorros de piedra por todos lados. Son los mensajeros de Inari, y muchos llevan una llave en la boca: es la del granero de arroz.</p></div>
      ${fig(F.tor3, '', 'pu-f')}
      <div><h2>El tramo de la foto</h2><p>Se llama Senbon Torii. La costumbre de donar una puerta para agradecer empezó en el período Edo y sigue hoy. En el camino principal hay unas 800, una atrás de la otra.</p></div>
      ${fig(F.tor0, '', 'pu-f')}
      <div><h2>Una galletita con historia</h2><p>En las calles que llevan al santuario venden tsujiura senbei, una galleta con un papelito de la suerte adentro. Existe por lo menos desde el siglo XIX.</p></div>
    </div>
  </article>` },

{ id: 'auroras', seccion: 'Cuándo ir', lugar: 'Laponia, Finlandia', titulo: 'Cómo se caza una aurora', bajada: 'Los meses que rinden, qué mirar en el pronóstico y qué nadie te puede prometer.', tapa: F.levi2, tono: '#0F7A4E', region: 'Europa', destinos: ['Levi', 'Tromsø'], paquetes: [2202],
  fuentes: [['Visit Finland, «Best times to see the Northern Lights»', 'https://www.visitfinland.com/en/articles/the-best-times-to-see-northern-lights/'], ['Visit Finland, «Northern lights»', 'https://www.visitfinland.com/en/things-to-do/northern-lights/']], cuerpo: n => `
  <article class="pp-noche">
    <header>${im(F.aur4, '100vw')}<div class="envase"><p>Cuándo ir · Laponia</p><h1>Cómo se caza una aurora</h1></div></header>
    <div class="envase">
      <section class="pn-meses"><h2>La temporada</h2><ol>${[['Jul', 0], ['Ago', 1], ['Sep', 3], ['Oct', 3], ['Nov', 2], ['Dic', 2], ['Ene', 2], ['Feb', 3], ['Mar', 3], ['Abr', 1], ['May', 0], ['Jun', 0]].map(([m, v]) => `<li class="v${v}"><i></i>${m}<span class="solo-lector">: ${['no se ven', 'puntas de la temporada', 'temporada', 'mejores meses'][v]}</span></li>`).join('')}</ol><p class="pn-ref"><span class="v3"><i></i>Mejores meses</span><span class="v2"><i></i>Temporada</span><span class="v1"><i></i>Arranca o termina</span></p></section>
      <section class="pn-gran"><p>En Laponia aparecen <em>una de cada dos</em> noches despejadas.</p></section>
      <div class="pn-tres">
        <section><b>1</b><h2>Mirá las nubes primero</h2><p>El cielo despejado pesa más que cualquier otra cosa. Revisá el pronóstico del tiempo junto con el de auroras.</p></section>
        <section><b>2</b><h2>Un índice bajo alcanza</h2><p>En el norte de Laponia, una actividad de 1 o 2 puede ser suficiente. No hace falta una tormenta solar.</p></section>
        <section><b>3</b><h2>Salí de la luz</h2><p>Con alejarte un poco del pueblo, hasta un lago congelado o una loma abierta, cambia todo.</p></section>
      </div>
      <div class="pn-par">${fig(F.levi4, 'Los árboles cargados de nieve de Levi')}<section><h2>¿Por qué verde?</h2><p>Es el color más común y se forma a entre 100 y 300 kilómetros de altura. El rojo, el rosa y el violeta son más raros.</p><h2>¿Cuánto dura?</h2><p>De unos minutos a varias horas. Por eso conviene tener el abrigo a mano y no irse a dormir a la primera.</p><p class="pn-no">Nadie te puede garantizar una aurora. Si alguien te la promete, preguntá cómo.</p></section></div>
    </div>
  </article>` },

{ id: 'estambul', seccion: 'Ciudades', lugar: 'Estambul, Turquía', titulo: 'Desayunar en Europa, almorzar en Asia', bajada: 'Una ciudad, dos continentes, tres nombres.', tapa: F.ort, tono: '#1F3A5F', region: 'Exóticos', destinos: ['Estambul'], paquetes: [1621, 1959, 2122, 2170, 2237],
  fuentes: [['Wikipedia, «Istanbul»', 'https://en.wikipedia.org/wiki/Istanbul'], ['Wikipedia, «Hagia Sophia»', 'https://en.wikipedia.org/wiki/Hagia_Sophia'], ['Wikipedia, «Grand Bazaar»', 'https://en.wikipedia.org/wiki/Grand_Bazaar,_Istanbul'], ['Wikipedia, «Bosporus»', 'https://en.wikipedia.org/wiki/Bosporus']], cuerpo: n => `
  <article class="pp-dos">
    <h1 class="solo-lector">${n.titulo}</h1>
    <div class="pt-tapa" aria-hidden="true"><div><small>Desayunar en</small>Europa</div><div><small>almorzar en</small>Asia</div></div>
    <div class="pt-foto">${im(F.ort, '100vw')}<p>La mezquita de Ortaköy, en la orilla europea, y el puente que cruza a Asia.</p></div>
    <div class="envase pt-datos"><p><b>2 de 3</b> habitantes, más o menos, viven del lado europeo. El resto, del asiático.</p><p><b>El Bósforo</b> es el estrecho que parte la ciudad y une el mar Negro con el de Mármara.</p></div>
    <div class="pt-linea envase"><h2>Un edificio, cuatro vidas</h2><p class="pt-sub">Santa Sofía cambió de uso cada vez que cambió la ciudad.</p><ol>
      <li><b>537</b><span>Catedral</span>La terminan en cinco años. Va a ser la iglesia más grande del mundo por más de cinco siglos.</li>
      <li><b>1453</b><span>Mezquita</span>Cae Constantinopla y pasa a ser mezquita.</li>
      <li><b>1935</b><span>Museo</span>Abre como museo.</li>
      <li><b>2020</b><span>Mezquita</span>Vuelve a ser mezquita.</li></ol></div>
    <div class="envase pt-fin">${fig(F.sof, 'La caligrafía y los mosaicos de Santa Sofía conviven bajo la misma cúpula')}<section><h2>61 calles bajo techo</h2><p>El Gran Bazar empezó a construirse en el invierno de 1455. Hoy son 61 calles cubiertas llenas de locales. Perderse es parte del plan.</p><h2>¿Cómo se llama?</h2><p>Primero fue Bizancio. Después, Constantinopla. Por ella pasaron el Imperio romano, el bizantino, el latino y el otomano.</p></section>${fig(F.baz, 'Uno de los mercados cubiertos de la ciudad')}</div>
  </article>` },
];
const porNota = Object.fromEntries(NOTAS.map(n => [n.id, n]));
const url = n => `#/revista/${n.id}`;
const cabezal = (en = 'notas') => `<div class="pp-cabeza"><div class="envase"><p>Paisajes, ciudades y rituales</p><a href="#/revista" class="pp-logo"><span class="sr">Detupaper</span></a><p>Para leer antes de viajar</p></div><nav class="envase pp-nav" aria-label="Detupaper">${[['notas', 'Notas', '#/revista'], ['videos', 'Videos', '#/revista/videos'], ['newsletter', 'Newsletter', '#/revista/newsletter'], ['ustedes', 'Ustedes', '#/revista/ustedes'], ['resenas', 'Reseñas', '#/revista/resenas']].map(([k, t, u]) => `<a href="${u}" ${k === en ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav></div>`;
/* tarjeta de diario digital: título, bajada y lugar arriba, la foto abajo. Al tocarla la nota se abre a pantalla completa */
const nota = (n, cls, tam) => `<a class="nota-card pp-n ${cls}" href="${url(n)}"><div><p class="ceja">${n.seccion}</p><h3>${n.titulo}</h3><p class="pp-b">${n.bajada}</p><p class="pp-l">${esc(n.lugar)}</p></div>${im(n.tapa, tam || '(max-width:900px) 100vw, 33vw')}</a>`;

/* el último newsletter: los datos están en newsletter.js, que se cambia una vez por semana */
const NL = window.NEWSLETTER, CORTA = NL.fecha.split('-').slice(1).reverse().map(Number).join('/');
const tiraNews = `<a class="nl-tira" href="#/revista/newsletter"><b>Newsletter ${CORTA}</b><p>${esc(NL.titulo)}.</p><span>Ver el newsletter ${ic('flecha', 'ch')}</span></a>`;
const newsletter = () => `${cabezal('newsletter')}<div class="envase nl"><header class="nl-cab"><h1>El newsletter</h1><time datetime="${NL.fecha}">${CORTA}</time></header><p class="nl-sub">El mail del ${CORTA}, tal como salió. Las cuotas pueden cambiar: el precio vigente es el que ves al abrir cada viaje.</p><button type="button" class="boton borde nl-grande" aria-pressed="false">Ver más grande</button><div class="nl-caja"><iframe class="nl-mail" src="newsletter/${NL.fecha}.html" title="Newsletter del ${CORTA}: ${esc(NL.titulo)}" sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"></iframe></div></div>`;
/* el mail va en un marco aparte, sin permiso para ejecutar nada: acá se le ajustan el alto y los links */
function activarNews() {
  const m = document.querySelector('.nl-mail'); if (!m) return;
  const bg = document.querySelector('.nl-grande'); bg.onclick = () => { const si = m.parentElement.classList.toggle('grande'); bg.textContent = si ? 'Ver entero' : 'Ver más grande'; bg.setAttribute('aria-pressed', si); setTimeout(alto, 60); };
  const alto = () => { const d = m.contentDocument; if (d && d.body) m.style.height = d.body.firstElementChild.nextElementSibling.offsetHeight + 'px'; };
  const listo = () => { const d = m.contentDocument; if (!d || !d.querySelector('a')) return;
    d.querySelectorAll('a[href]').forEach(a => { const u = new URL(a.href), p = porId[(u.pathname.match(/\/paquete\/(\d+)/) || [])[1]];
      if (p) { a.href = location.pathname + h.urlP(p); a.target = '_top'; }
      else if (/(^|\.)deturista\.com$/.test(u.hostname)) { [...u.searchParams.keys()].filter(k => k.startsWith('utm_')).forEach(k => u.searchParams.delete(k)); if (u.pathname === '/') { a.href = location.pathname + '#/'; a.target = '_top'; } else a.href = u.href; }
      else if (/^(tel|mailto):$/.test(u.protocol)) a.target = '_top';
      if (a.target === '_blank') a.rel = 'noopener'; });
    alto(); new ResizeObserver(alto).observe(m); d.querySelectorAll('img').forEach(i => i.complete || i.addEventListener('load', alto)); };
  m.addEventListener('load', listo);
}

/* ---------- videos: la lista está en videos.js. Del link sale el reproductor; recién se carga al darle play ---------- */
function reproductor(v) {
  if (v.archivo) return { propio: true, src: v.archivo };
  const u = v.link || ''; let m;
  if (m = u.match(/tiktok\.com\/@[^/]+\/video\/(\d+)/)) return { red: 'TikTok', src: `https://www.tiktok.com/player/v1/${m[1]}?autoplay=1&rel=0&description=0` };
  if (m = u.match(/instagram\.com\/(?:[\w.]+\/)?(?:reel|p)\/([\w-]+)/)) return { red: 'Instagram', src: `https://www.instagram.com/reel/${m[1]}/embed/` };
  if (m = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/)) return { red: 'YouTube', src: `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0&playsinline=1` };
  return { red: 'la red', fuera: true }; // un link que no conocemos: se abre en otra pestaña
}
const VID = window.VIDEOS, PLAY = '<i class="vd-play"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.500v13l10.500-6.500z"/></svg></i>';
const videoCard = v => { const r = reproductor(v), dentro = `<span class="vd-tapa"><img src="${v.tapa}" alt="" width="540" height="960" loading="lazy" decoding="async">${PLAY}${v.ejemplo ? '<em>Ejemplo</em>' : r.red && !r.fuera ? `<em>${r.red}</em>` : ''}</span><b>${esc(v.titulo)}</b>`; return r.fuera ? `<a class="vd-card" href="${esc(v.link)}" target="_blank" rel="noopener">${dentro}</a>` : `<button type="button" class="vd-card" data-video-pp="${VID.indexOf(v)}">${dentro}</button>`; };
/* La cinta: los videos pasan solos de izquierda a derecha y frenan con el mouse, el foco o el dedo. Se puede arrastrar. En los bordes se desenfocan, no se cortan */
const cinta = () => `<div class="vd-cinta" role="group" aria-label="Videos" data-cinta><div class="vd-ventana"><div class="vd-tira">${VID.map(videoCard).join('')}</div></div>${['izq', 'der'].map(l => `<span class="vd-borde ${l}" aria-hidden="true"><i></i><i></i><i></i><i></i></span>`).join('')}<button type="button" class="vd-pausa" aria-label="Pausar los videos que pasan" aria-pressed="false">${PAUSA}</button></div>`;
const PAUSA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path class="pa" d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/><path class="pl" d="M8 5.500v13l10.500-6.500z"/></svg>';
function activarCinta(raiz) {
  const c = raiz.querySelector('[data-cinta]'); if (!c || !VID.length) return; const ven = c.querySelector('.vd-ventana'), tira = c.querySelector('.vd-tira'), quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const uno = [...tira.children]; let paso = 0, x = 0, v = 0, ant = 0, encima = false, pausado = quieto, dedo = null, movio = 0, visible = true;
  const medir = () => { paso = uno.length * (uno[0].offsetWidth + (parseFloat(getComputedStyle(tira).columnGap) || 0)); while (tira.children.length < uno.length * (Math.ceil(ven.offsetWidth / paso) + 1)) uno.forEach(n => { const k = n.cloneNode(true); k.tabIndex = -1; k.setAttribute('aria-hidden', 'true'); tira.append(k); }); poner(); };
  const poner = () => { x = ((x % paso) + paso) % paso; tira.style.transform = `translate3d(${x - paso}px,0,0)`; };
  const cuadro = t => { if (!c.isConnected) return ro.disconnect(); const dt = Math.min(50, t - (ant || t)); ant = t; const meta = pausado || encima || dedo || document.hidden || document.querySelector('dialog[open]') ? 0 : 1; v += (meta - v) * Math.min(1, dt / 260); if (v > .004 && visible) { x += v * dt * .045; poner(); } requestAnimationFrame(cuadro); }; // frena de a poco, no de golpe
  const ro = new ResizeObserver(medir); ro.observe(ven); new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(c);
  c.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') encima = true; }); c.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') encima = false; });
  c.addEventListener('focusin', e => { if (!e.target.matches(':focus-visible')) return; encima = true; const k = e.target.closest('.vd-card'); if (!k) return; const a = ven.getBoundingClientRect(), b = k.getBoundingClientRect(), m = Math.min(120, a.width * .16); if (b.left < a.left + m) x += a.left + m - b.left; else if (b.right > a.right - m) x -= b.right - a.right + m; poner(); });
  c.addEventListener('focusout', () => { if (!c.matches(':hover')) encima = false; });
  ven.addEventListener('pointerdown', e => { if (e.button) return; dedo = { x: e.clientX, de: x }; movio = 0; });
  const mover = e => { if (!c.isConnected) return removeEventListener('pointermove', mover); if (!dedo) return; movio = Math.max(movio, Math.abs(e.clientX - dedo.x)); if (movio > 6) { x = dedo.de + e.clientX - dedo.x; poner(); } }; addEventListener('pointermove', mover);
  const soltar = () => { if (!c.isConnected) { removeEventListener('pointerup', soltar); removeEventListener('pointercancel', soltar); } dedo = null; }; addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar);
  ven.addEventListener('click', e => { if (movio > 6) { e.preventDefault(); e.stopPropagation(); movio = 0; } }, true); ven.addEventListener('dragstart', e => e.preventDefault());
  ven.addEventListener('wheel', e => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); x -= e.deltaX; poner(); }, { passive: false });
  const bt = c.querySelector('.vd-pausa'), ver = () => { bt.setAttribute('aria-pressed', pausado); bt.setAttribute('aria-label', pausado ? 'Hacer pasar los videos' : 'Pausar los videos que pasan'); }; bt.addEventListener('click', () => { pausado = !pausado; if (!pausado) encima = false; ver(); }); ver();
  medir(); requestAnimationFrame(cuadro);
}
const videos = () => `${cabezal('videos')}<div class="envase vd"><h1>Videos</h1><p class="vd-sub">Consejos, destinos y dudas de siempre, contados por el equipo. Dale play y miralos acá.</p></div>${cinta()}<div class="envase vd vd-mas"><a class="enlace" href="https://www.tiktok.com/@deturista.argentina" target="_blank" rel="noopener">Ver más en nuestro TikTok ${ic('flecha', 'ch')}</a></div>`;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-video-pp]'); if (!b) return; const v = VID[+b.dataset.videoPp], r = reproductor(v), d = document.createElement('dialog'); d.className = 'vd-visor'; d.setAttribute('aria-label', v.titulo);
  d.innerHTML = `<div class="vd-marco">${r.propio ? `<video src="${r.src}" poster="${v.tapa}" controls autoplay playsinline></video>` : `<iframe src="${r.src}" title="${esc(v.titulo)}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`}</div><div class="vd-pie"><b>${esc(v.titulo)}</b><p>${v.viajes ? `<a class="boton blanco chico" href="${v.viajes[1]}">${v.viajes[0]}</a>` : ''}${v.link ? `<a class="enlace" href="${esc(v.link)}" target="_blank" rel="noopener">Abrir en ${r.red}</a>` : ''}</p></div><button type="button" class="vd-cerrar" aria-label="Cerrar el video">${ic('cerrar')}</button>`;
  const chau = () => d.close(); d.addEventListener('close', () => { removeEventListener('hashchange', chau); d.remove(); if (b.isConnected) b.focus({ preventScroll: true }); }); addEventListener('hashchange', chau);
  d.addEventListener('click', x => { if (x.target === d || x.target.closest('.vd-cerrar')) chau(); }); document.body.append(d); d.showModal(); const foco = () => d.querySelector('.vd-cerrar').focus(); foco(); d.querySelector('iframe')?.addEventListener('load', foco); // si el foco queda en el reproductor, Escape no cierra
});

/* primero la nota de lo que la persona estuvo mirando; si no miró nada, el orden de siempre */
const ORDEN = [2, 0, 3, 1, 4, 5].map(i => NOTAS[i]);
const puntaje = n => { const v = GUSTOS.vistos(); return (n.region === GUSTOS.region() ? GUSTOS.puntos(n.region) : 0) + n.paquetes.filter(x => v.includes(x)).length * 3; };
const ordenadas = () => [...ORDEN].sort((x, y) => puntaje(y) - puntaje(x));
function indice() {
  const [c, a, d, b, e, f] = ordenadas();
  return `${cabezal()}<div class="envase pp-indice"><h1 class="solo-lector">Detupaper, la revista de DeTurista</h1>
    <div class="pp-portada">${nota(c, 'tapa', '(max-width:900px) 100vw, 66vw')}<div class="pp-lado">${nota(a, 'lado')}${nota(d, 'lado')}</div></div>
    <section class="vd-fila"><div class="vd-cab"><h2>Videos</h2><a class="enlace" href="#/revista/videos">Ver todos ${ic('flecha', 'ch')}</a></div>${cinta()}</section>
    ${tiraNews}<div class="pp-mas">${nota(b, 'chica')}${nota(e, 'chica')}${nota(f, 'chica')}</div></div>`;
}
function pagina(id) {
  const n = porNota[id]; if (!n) return null; GUSTOS.leyo(id); const i = NOTAS.indexOf(n); const otras = [1, 2, 3].map(k => NOTAS[(i + k) % NOTAS.length]);
  const ps = n.paquetes.map(x => porId[x]).filter(Boolean);
  return `<div class="pp-barra"><a href="#/revista" class="pp-logo"><span class="sr">Detupaper</span></a><p>${n.seccion} · ${esc(n.lugar)}</p><a class="pp-cerrar" href="#/revista">Cerrar ${ic('cerrar', 'ch')}</a><i></i></div><p class="pp-borrador">Borrador: falta la revisión del equipo antes de publicar.</p>${n.cuerpo(n)}
    <div class="envase pp-fuentes"><b>Fuentes</b> ${n.fuentes.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join(' · ')}</div>
    <section class="seccion"><div class="envase"><div class="cab-seccion"><div><h2 class="titulo-k">Viajes que pasan por ahí</h2></div></div>${ps.length > 2 ? `<div class="carrusel" data-cambia>${ps.map(V.tarjeta).join('')}</div>` : ps.map(V.fila).join('')}</div></section>
    <section class="seccion lila"><div class="envase"><div class="cab-seccion"><div><h2 class="titulo-k">Seguí leyendo</h2></div><a class="enlace" href="#/revista">Ver todas ${ic('flecha', 'ch')}</a></div><div class="pp-mas">${otras.map(o => nota(o, 'chica')).join('')}</div></div></section>`;
}
/* al final del inicio va una sola nota: la que más tiene que ver con lo que la persona miró y todavía no leyó. Si no miró nada (o no hay nota de eso), una al azar por visita */
const AZAR = NOTAS.map(() => Math.random());
const recomendada = () => { const l = GUSTOS.leidas(), nuevas = NOTAS.filter(n => !l.includes(n.id)), de = nuevas.length ? nuevas : NOTAS; return [...de].sort((x, y) => puntaje(y) - puntaje(x) || AZAR[NOTAS.indexOf(x)] - AZAR[NOTAS.indexOf(y)])[0]; };
const inicio = () => { const n = recomendada(); return `<section class="pp-entrada" aria-label="Para leer"><a class="pe-nota" href="${url(n)}">${im(n.tapa, '100vw')}<div class="envase"><p class="pe-por">${puntaje(n) ? 'Por lo que estuviste mirando' : 'Para leer antes de viajar'}</p><p>${n.seccion} · ${esc(n.lugar)}</p><h2>${n.titulo}</h2><span>Leer la nota ${ic('flecha', 'ch')}</span></div></a></section>`; };
const deViaje = p => { const n = NOTAS.find(x => x.paquetes.includes(p.id)); return n ? `<section class="bloque" id="leer"><h2 class="titulo-k">Para leer antes de viajar</h2>${nota(n, 'enficha')}</section>` : ''; };
return { activarCinta, cabezal, newsletter, activarNews, indice, videos, videoCards: n => VID.slice(0, n).map(videoCard).join(''), pagina, inicio, deViaje, NOTAS, porNota };
};
