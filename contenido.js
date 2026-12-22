/* ------------------------------------------------------------------
   CONTENIDO DEL PORTAFOLIO
   Este es el único archivo que necesitas editar para actualizar textos,
   proyectos, experiencia y contacto.

   · Escribe siempre entre comillas:  nombre: "Tu nombre",
   · Un campo vacío ("") no se muestra en el sitio.
   · Para ver qué falta por llenar, cambia mostrarPendientes a true.
   ------------------------------------------------------------------ */
window.CONTENIDO = {

  ajustes: { mostrarPendientes: false },

  persona: {
    nombre: "Jesús Emmanuel Orozco Dionicio",
    especialidad: "Producción audiovisual",
    frase: "",
    descripcion: "Guion, dirección, producción y postproducción de video, con experiencia complementaria en diseño gráfico y marketing digital.",
    ubicacion: "Ciudad de México",
    foto: "medios/foto/retrato.jpg",
    cv: "cv/CV-Jesus-Emmanuel-Orozco-Dionicio.pdf"
  },

  /* Video principal de la portada */
  reel: {
    titulo: "Demo reel",
    descripcion: "Postproducción de video, rotoscopia, trackeo, motion graphics, animación 3D y entornos 360°.",
    video: "medios/video/reel.mp4",
    portada: "medios/portadas/reel.jpg",
    formato: "16:9",
    anio: ""
  },

  /* Proyectos audiovisuales, en el orden en que se muestran.
     Para agregar uno, copia un bloque completo { … }, y cambia sus datos.
     categoria: Producción audiovisual · Publicidad y contenido comercial ·
                Edición de video · Motion graphics ·
                Contenido para redes sociales · Proyectos personales
     video:     archivo .mp4, o un enlace de Vimeo o YouTube
     adelanto:  clip corto y mudo, se ve al pasar el cursor (opcional)
     formato:   16:9 · 9:16 · 1:1 · 4:5 · 2.39:1
     formatoPortada: solo si la miniatura lleva otra proporción, por ejemplo
                para no mostrar las franjas negras de un video de cine
     bucle:     true = el video se repite solo (para clips de pocos segundos)
     destacado: true = ocupa todo el ancho (solo videos horizontales) */
  audiovisual: [
    {
      titulo: "Donde las leyendas emergen",
      categoria: "Producción audiovisual",
      anio: "2025",
      descripcion: "Video de apertura para una liga de esports de Valorant. Las voces de los jugadores abren la pieza en blanco y negro; el juego, el color y la presentación de los equipos la llevan al cierre.",
      participacion: "Producción de video y diseño de transición animada",
      cliente: "Elite Emergents League",
      video: "medios/video/donde-las-leyendas-emergen.mp4",
      portada: "medios/portadas/donde-las-leyendas-emergen.jpg",
      adelanto: "medios/video/donde-las-leyendas-emergen-adelanto.mp4",
      formato: "16:9",
      formatoPortada: "2.28:1",
      destacado: true
    },
    {
      titulo: "Corto de Halloween",
      categoria: "Producción audiovisual",
      anio: "2026",
      descripcion: "Una jornada que se alarga en la oficina se convierte en una historia de suspenso. Cortometraje vertical con muy poco diálogo, sostenido por la luz y la atmósfera.",
      participacion: "Guion, dirección, producción y postproducción",
      cliente: "Tech House",
      video: "medios/video/corto-de-halloween.mp4",
      portada: "medios/portadas/corto-de-halloween.jpg",
      adelanto: "medios/video/corto-de-halloween-adelanto.mp4",
      formato: "9:16"
    },
    {
      titulo: "Tech House en GTA",
      categoria: "Publicidad y contenido comercial",
      anio: "2026",
      descripcion: "La visita a un taller de reparación contada como una misión de videojuego, con mapa, pantallas de carga, marcador de dinero y misión cumplida.",
      participacion: "Guion, dirección, producción y postproducción",
      cliente: "Tech House",
      video: "medios/video/tech-house-en-gta.mp4",
      portada: "medios/portadas/tech-house-en-gta.jpg",
      adelanto: "medios/video/tech-house-en-gta-adelanto.mp4",
      formato: "9:16"
    },
    {
      titulo: "La emoción nunca se apaga",
      categoria: "Publicidad y contenido comercial",
      anio: "2026",
      descripcion: "Anuncio de power banks ambientado en el Mundial: la batería se agota en pleno partido.",
      participacion: "Guion, dirección, producción y postproducción",
      cliente: "Tech House",
      video: "medios/video/la-emocion-nunca-se-apaga.mp4",
      portada: "medios/portadas/la-emocion-nunca-se-apaga.jpg",
      adelanto: "medios/video/la-emocion-nunca-se-apaga-adelanto.mp4",
      formato: "9:16"
    },
    {
      titulo: "Vuelve al juego",
      categoria: "Publicidad y contenido comercial",
      anio: "2026",
      descripcion: "Anuncio del servicio de mantenimiento y reparación de consolas y controles.",
      participacion: "Guion, dirección, producción y postproducción",
      cliente: "Tech House",
      video: "medios/video/vuelve-al-juego.mp4",
      portada: "medios/portadas/vuelve-al-juego.jpg",
      adelanto: "medios/video/vuelve-al-juego-adelanto.mp4",
      formato: "9:16"
    },
    {
      titulo: "¿Cómo sabe la pantalla dónde la tocas?",
      categoria: "Motion graphics",
      anio: "2026",
      descripcion: "Explicación animada de la pantalla táctil: la cámara entra al vidrio, muestra la red eléctrica y vuelve al punto de partida para cerrar en bucle.",
      participacion: "Concepto y dirección creativa, con animación y voz hechas con herramientas de IA",
      cliente: "Tech House",
      video: "medios/video/como-sabe-la-pantalla-donde-la-tocas.mp4",
      portada: "medios/portadas/como-sabe-la-pantalla-donde-la-tocas.jpg",
      adelanto: "medios/video/como-sabe-la-pantalla-donde-la-tocas-adelanto.mp4",
      formato: "9:16"
    },
    {
      titulo: "Emergents Ascendant: transición",
      categoria: "Motion graphics",
      anio: "2025",
      descripcion: "Transición para las transmisiones de la liga: las formas del emblema cruzan la pantalla y descubren el logotipo.",
      participacion: "Motion graphics en After Effects",
      cliente: "Emergents Ascendant",
      video: "medios/video/emergents-ascendant-transicion.mp4",
      portada: "medios/portadas/emergents-ascendant-transicion.jpg",
      adelanto: "medios/video/emergents-ascendant-transicion-adelanto.mp4",
      formato: "16:9"
    },
    {
      titulo: "Hexaleague: picks y bans",
      categoria: "Motion graphics",
      anio: "2025",
      descripcion: "Overlay de League of Legends en funcionamiento, durante la selección y el bloqueo de campeones de cada equipo.",
      participacion: "Motion graphics en After Effects",
      cliente: "Hexaleague",
      video: "medios/video/hexaleague-picks-y-bans.mp4",
      portada: "medios/portadas/hexaleague-picks-y-bans.jpg",
      adelanto: "medios/video/hexaleague-picks-y-bans-adelanto.mp4",
      formato: "16:9"
    },
    {
      titulo: "Hexaleague: overlay de League of Legends",
      categoria: "Motion graphics",
      anio: "2025",
      descripcion: "Fondo animado para presentar los tres partidos de la jornada, con espacios libres para los equipos.",
      participacion: "Motion graphics en After Effects",
      cliente: "Hexaleague",
      video: "medios/video/hexaleague-overlay-de-league-of-legends.mp4",
      portada: "medios/portadas/hexaleague-overlay-de-league-of-legends.jpg",
      adelanto: "medios/video/hexaleague-overlay-de-league-of-legends-adelanto.mp4",
      formato: "16:9",
      bucle: true
    },
    {
      titulo: "Hexaleague: transición de League of Legends",
      categoria: "Motion graphics",
      anio: "2025",
      descripcion: "Transición en azul y rojo, los colores de los dos lados de la partida, con el emblema de la liga.",
      participacion: "Motion graphics en After Effects",
      cliente: "Hexaleague",
      video: "medios/video/hexaleague-transicion-de-league-of-legends.mp4",
      portada: "medios/portadas/hexaleague-transicion-de-league-of-legends.jpg",
      adelanto: "medios/video/hexaleague-transicion-de-league-of-legends-adelanto.mp4",
      formato: "16:9",
      bucle: true
    },
    {
      titulo: "Hexaleague: overlay de Valorant",
      categoria: "Motion graphics",
      anio: "2025",
      descripcion: "Versión para Valorant de la pantalla de tres partidos, con formas angulares en turquesa.",
      participacion: "Motion graphics en After Effects",
      cliente: "Hexaleague",
      video: "medios/video/hexaleague-overlay-de-valorant.mp4",
      portada: "medios/portadas/hexaleague-overlay-de-valorant.jpg",
      adelanto: "medios/video/hexaleague-overlay-de-valorant-adelanto.mp4",
      formato: "16:9",
      bucle: true
    },
    {
      titulo: "Hexaleague: transición de Valorant",
      categoria: "Motion graphics",
      anio: "2025",
      descripcion: "Transición de rombos concéntricos que se abren hasta el emblema de la liga.",
      participacion: "Motion graphics en After Effects",
      cliente: "Hexaleague",
      video: "medios/video/hexaleague-transicion-de-valorant.mp4",
      portada: "medios/portadas/hexaleague-transicion-de-valorant.jpg",
      adelanto: "medios/video/hexaleague-transicion-de-valorant-adelanto.mp4",
      formato: "16:9",
      bucle: true
    },
    {
      titulo: "Emergents Ascendant: formato del torneo",
      categoria: "Motion graphics",
      anio: "2025",
      descripcion: "Video vertical que explica el torneo de Valorant: dieciséis equipos, cuatro grupos y el bracket hasta el campeón.",
      participacion: "Motion graphics en After Effects, grabación y edición de audio y video",
      cliente: "Emergents Ascendant",
      video: "medios/video/emergents-ascendant-formato-del-torneo.mp4",
      portada: "medios/portadas/emergents-ascendant-formato-del-torneo.jpg",
      adelanto: "medios/video/emergents-ascendant-formato-del-torneo-adelanto.mp4",
      formato: "9:16"
    },
    {
      titulo: "Liga Varsity x Xzeal",
      categoria: "Motion graphics",
      anio: "2026",
      descripcion: "Anuncio animado de una liga universitaria de esports y su patrocinador, con los emblemas de los equipos y los juegos en competencia.",
      participacion: "Postproducción, edición y motion graphics",
      cliente: "Gamergrounds",
      video: "medios/video/liga-varsity-x-xzeal.mp4",
      portada: "medios/portadas/liga-varsity-x-xzeal.jpg",
      adelanto: "medios/video/liga-varsity-x-xzeal-adelanto.mp4",
      formato: "9:16"
    },
    {
      titulo: "Cargar el celular toda la noche",
      categoria: "Motion graphics",
      anio: "2026",
      descripcion: "Animación que pone a prueba un mito: qué pasa dentro del teléfono al llegar al 100 % y qué desgasta de verdad la batería.",
      participacion: "Concepto y dirección creativa, con animación y voz hechas con herramientas de IA",
      cliente: "Tech House",
      video: "medios/video/cargar-el-celular-toda-la-noche.mp4",
      portada: "medios/portadas/cargar-el-celular-toda-la-noche.jpg",
      adelanto: "medios/video/cargar-el-celular-toda-la-noche-adelanto.mp4",
      formato: "9:16"
    },
    {
      titulo: "Aire directo o aire helicoidal",
      categoria: "Motion graphics",
      anio: "2026",
      descripcion: "Comparación animada de dos estaciones de calor: una lanza el aire en chorro directo y la otra lo hace girar para envolver las piezas pequeñas.",
      participacion: "Concepto y dirección creativa, con animación y voz hechas con herramientas de IA",
      cliente: "Forward México",
      video: "medios/video/aire-directo-o-aire-helicoidal.mp4",
      portada: "medios/portadas/aire-directo-o-aire-helicoidal.jpg",
      adelanto: "medios/video/aire-directo-o-aire-helicoidal-adelanto.mp4",
      formato: "9:16"
    },
    {
      titulo: "El regreso de Fable",
      categoria: "Edición de video",
      anio: "2025 – 2026",
      descripcion: "Comentario sobre el nuevo Fable, con imágenes del juego, gráficos animados y cambios de color que siguen el tono del presentador.",
      participacion: "Postproducción, edición y motion graphics",
      cliente: "Gamergrounds",
      video: "medios/video/el-regreso-de-fable.mp4",
      portada: "medios/portadas/el-regreso-de-fable.jpg",
      adelanto: "medios/video/el-regreso-de-fable-adelanto.mp4",
      formato: "9:16"
    },
    {
      titulo: "Star Wars Galactic Racer",
      categoria: "Edición de video",
      anio: "2025 – 2026",
      descripcion: "Presentación del juego de carreras, con una apertura de efectos y texto en neón y ritmo rápido entre presentador y escenas.",
      participacion: "Postproducción, edición y motion graphics",
      cliente: "Gamergrounds",
      video: "medios/video/star-wars-galactic-racer.mp4",
      portada: "medios/portadas/star-wars-galactic-racer.jpg",
      adelanto: "medios/video/star-wars-galactic-racer-adelanto.mp4",
      formato: "9:16"
    },
    {
      titulo: "Las cinco muertes más trágicas",
      categoria: "Edición de video",
      anio: "2025 – 2026",
      descripcion: "Conteo de despedidas memorables de los videojuegos, con escenas de cada título y gráficos sobre el presentador.",
      participacion: "Postproducción, edición y motion graphics",
      cliente: "Gamergrounds",
      video: "medios/video/las-cinco-muertes-mas-tragicas.mp4",
      portada: "medios/portadas/las-cinco-muertes-mas-tragicas.jpg",
      adelanto: "medios/video/las-cinco-muertes-mas-tragicas-adelanto.mp4",
      formato: "9:16"
    },
    {
      titulo: "Running Fable: Petite Party",
      categoria: "Edición de video",
      anio: "2025 – 2026",
      descripcion: "Crónica del evento de presentación de un videojuego hecho en Querétaro.",
      participacion: "Postproducción, edición y motion graphics",
      cliente: "Gamergrounds",
      video: "medios/video/running-fable-petite-party.mp4",
      portada: "medios/portadas/running-fable-petite-party.jpg",
      adelanto: "medios/video/running-fable-petite-party-adelanto.mp4",
      formato: "9:16"
    },
    {
      titulo: "Samsung Galaxy S26 Ultra",
      categoria: "Contenido para redes sociales",
      anio: "2026",
      descripcion: "Reseña en formato vertical: pantalla, potencia, cámaras y batería, con textos animados que siguen a la presentadora.",
      participacion: "Guion, dirección, producción y postproducción",
      cliente: "Tech House",
      video: "medios/video/samsung-galaxy-s26-ultra.mp4",
      portada: "medios/portadas/samsung-galaxy-s26-ultra.jpg",
      adelanto: "medios/video/samsung-galaxy-s26-ultra-adelanto.mp4",
      formato: "9:16"
    },
    {
      titulo: "Mide con tu iPhone",
      categoria: "Contenido para redes sociales",
      anio: "2026",
      descripcion: "Consejo práctico contado como una escena de oficina, con demostración en pantalla de la app Medición.",
      participacion: "Guion, dirección, producción y postproducción",
      cliente: "Tech House",
      video: "medios/video/mide-con-tu-iphone.mp4",
      portada: "medios/portadas/mide-con-tu-iphone.jpg",
      adelanto: "medios/video/mide-con-tu-iphone-adelanto.mp4",
      formato: "9:16"
    },
    {
      titulo: "Cambia el micrófono del iPhone",
      categoria: "Contenido para redes sociales",
      anio: "2026",
      descripcion: "Tutorial breve para grabar audios sin desconectar el Bluetooth, con gráficos animados y captura de pantalla guiada.",
      participacion: "Guion, dirección, producción y postproducción",
      cliente: "Tech House",
      video: "medios/video/cambia-el-microfono-del-iphone.mp4",
      portada: "medios/portadas/cambia-el-microfono-del-iphone.jpg",
      adelanto: "medios/video/cambia-el-microfono-del-iphone-adelanto.mp4",
      formato: "9:16"
    },
    {
      titulo: "Bloopers de Halloween",
      categoria: "Contenido para redes sociales",
      anio: "2026",
      descripcion: "Detrás de cámaras del Corto de Halloween: tomas falladas y parte del proceso de grabación.",
      participacion: "Producción y postproducción",
      cliente: "Tech House",
      video: "medios/video/bloopers-de-halloween.mp4",
      portada: "medios/portadas/bloopers-de-halloween.jpg",
      adelanto: "medios/video/bloopers-de-halloween-adelanto.mp4",
      formato: "9:16"
    },
    {
      titulo: "Frustración",
      categoria: "Producción audiovisual",
      anio: "",
      descripcion: "Cortometraje realizado como práctica académica.",
      participacion: "Dirección y postproducción",
      cliente: "",
      video: "https://www.youtube.com/watch?v=bvLzhv5w12I",
      portada: "medios/portadas/frustracion.jpg",
      formato: "16:9"
    },
    {
      titulo: "Violencia aprendida",
      categoria: "Edición de video",
      anio: "",
      descripcion: "Animatic: una historia contada con dibujo y ritmo de montaje.",
      participacion: "Postproducción",
      cliente: "",
      video: "https://www.youtube.com/watch?v=d5L5Qii0Q_I",
      portada: "medios/portadas/violencia-aprendida.jpg",
      formato: "16:9"
    },
    {
      titulo: "Fondos para la pasarela MAAO",
      categoria: "Motion graphics",
      anio: "2022",
      descripcion: "Fondos animados para la pasarela Moda Alternativa Arte Objeto, edición Nueva Era.",
      participacion: "Postproducción",
      cliente: "MAAO",
      video: "https://www.youtube.com/watch?v=cPvbCmVSDXo",
      portada: "medios/portadas/maao.jpg",
      formato: "16:9",
      formatoPortada: "2.05:1"
    },
    {
      titulo: "Legión Gamer",
      categoria: "Motion graphics",
      anio: "",
      descripcion: "Intro animada para un canal de YouTube.",
      participacion: "Animación de la intro",
      cliente: "Legión Gamer",
      video: "https://www.youtube.com/watch?v=vOffFpOvTiw",
      portada: "medios/portadas/legion-gamer.jpg",
      formato: "16:9"
    }
  ],

  /* Diseño gráfico. Con imagen aparece en la galería; sin imagen, en la lista.
     tipo:    los filtros se arman con este dato
     formato: proporción de la imagen, por ejemplo 4:5, o sus medidas 1080:1350
     laminas: solo para carruseles o series; imágenes o videos .mp4 mudos,
              todos con la misma proporción */
  diseno: [
    {
      titulo: "Deja de dañar tu batería", tipo: "Campañas y redes sociales", anio: "2026", cliente: "Tech House",
      descripcion: "Carrusel sobre cuatro hábitos que desgastan la batería del celular.",
      imagen: "medios/diseno/bateria-1.jpg", formato: "4:5",
      laminas: [
        "medios/diseno/bateria-1.jpg",
        "medios/diseno/bateria-2.jpg",
        "medios/diseno/bateria-3.jpg",
        "medios/diseno/bateria-4.jpg",
        "medios/diseno/bateria-5.jpg",
        "medios/diseno/bateria-6.jpg"
      ]
    },
    {
      titulo: "Que GTA VI no te agarre con la consola fallando", tipo: "Campañas y redes sociales", anio: "2026", cliente: "Tech House",
      descripcion: "Publicación para el servicio de mantenimiento de consolas.",
      imagen: "medios/diseno/gta-consolas.jpg", formato: "4:5"
    },
    {
      titulo: "Ofertas en cortadoras", tipo: "Campañas y redes sociales", anio: "2026", cliente: "Forward México",
      descripcion: "Carrusel animado para la campaña del Buen Fin.",
      imagen: "medios/diseno/cortadoras-1.jpg", formato: "4:5",
      laminas: [
        "medios/diseno/cortadoras-1.mp4",
        "medios/diseno/cortadoras-2.mp4",
        "medios/diseno/cortadoras-3.mp4",
        "medios/diseno/cortadoras-4.mp4"
      ]
    },
    {
      titulo: "Volante para estudiantes de medicina", tipo: "Campañas y redes sociales", anio: "2026", cliente: "Forward México",
      descripcion: "Promoción de microscopio y accesorios para estudiantes y residentes.",
      imagen: "medios/diseno/forward-medicina.jpg", formato: "4:5"
    },
    {
      titulo: "Banners para tienda en línea", tipo: "Campañas y redes sociales", anio: "2026", cliente: "Forward México",
      descripcion: "Serie de banners de productos y envíos.",
      imagen: "medios/diseno/banner-consumibles.jpg", formato: "2000:720", destacado: true,
      laminas: [
        "medios/diseno/banner-consumibles.jpg",
        "medios/diseno/banner-mini-printer.jpg",
        "medios/diseno/banner-internacionales.jpg",
        "medios/diseno/banner-nacionales.jpg"
      ]
    },
    {
      titulo: "Temporada navideña", tipo: "Campañas y redes sociales", anio: "2026", cliente: "Forward México",
      descripcion: "Felicitaciones de fin de año y promoción de temporada.",
      imagen: "medios/diseno/forward-navidad.jpg", formato: "4:5",
      laminas: [
        "medios/diseno/forward-navidad.jpg",
        "medios/diseno/forward-ano-nuevo.jpg",
        "medios/diseno/forward-laminadora.jpg"
      ]
    },
    {
      titulo: "Como en casa", tipo: "Identidad", anio: "", cliente: "",
      descripcion: "Logotipo y slogan para un restaurante de Colombia con servicio a domicilio: “Sal de la rutina, pero no de tu hogar”.",
      imagen: "medios/diseno/como-en-casa.jpg", formato: "1023:1113"
    },
    {
      titulo: "Arock Gaming", tipo: "Identidad", anio: "", cliente: "",
      descripcion: "Logotipo ilustrado para un canal de Twitch, a partir de su personaje principal.",
      imagen: "medios/diseno/arock-gaming.jpg", formato: "1020:1113"
    },
    {
      titulo: "Emotes para Arock", tipo: "Identidad", anio: "", cliente: "",
      descripcion: "Emotes ilustrados para el canal de Twitch.",
      imagen: "medios/diseno/emotes-arock.jpg", formato: "1087:750"
    },
    {
      titulo: "Buen Fin", tipo: "Campañas y redes sociales", anio: "2026", cliente: "Forward México",
      descripcion: "Banners de ofertas de temporada.",
      imagen: "medios/diseno/buen-fin-sublimacion.jpg", formato: "16:9",
      laminas: [
        "medios/diseno/buen-fin-sublimacion.jpg",
        "medios/diseno/buen-fin-mini-printer.jpg",
        "medios/diseno/buen-fin-cortadora.jpg"
      ]
    },
    {
      titulo: "Kit de sublimación", tipo: "Campañas y redes sociales", anio: "2026", cliente: "Forward México",
      descripcion: "Publicación promocional de equipo para personalizar fundas.",
      imagen: "medios/diseno/forward-sublimacion.jpg", formato: "4:5"
    },
    {
      titulo: "Emergents Ascendant", tipo: "Esports", anio: "", cliente: "Emergents",
      descripcion: "Flyer promocional de un torneo de Valorant.",
      imagen: "medios/diseno/emergents-ascendant.jpg", formato: "772:918"
    },
    {
      titulo: "Match Day", tipo: "Esports", anio: "", cliente: "Emergents",
      descripcion: "Flyer promocional de un partido de Valorant.",
      imagen: "medios/diseno/emergents-match-day.jpg", formato: "836:1046"
    },
    {
      titulo: "Technical Corner", tipo: "Identidad", anio: "", cliente: "",
      descripcion: "Logotipo para un centro de computación. En la versión reducida, la T y la C forman el frente de un gabinete.",
      imagen: "medios/diseno/technical-corner.jpg", formato: "1023:1113"
    },
    {
      titulo: "Rectoría Cristo Salvador", tipo: "Identidad", anio: "", cliente: "",
      descripcion: "Rediseño de logotipo en dos versiones: una simplificada y otra con ilustración detallada.",
      imagen: "medios/diseno/rectoria-cristo-salvador.jpg", formato: "1027:1113"
    },
    {
      titulo: "Manual de registro RILZEA", tipo: "Editorial", anio: "", cliente: "CIALC-UNAM",
      descripcion: "Tríptico para registrarse en el Repositorio Institucional Leopoldo Zea.",
      imagen: "medios/diseno/triptico-rilzea.jpg", formato: "1098:1080"
    },
    {
      titulo: "Promociones para ImMac", tipo: "Campañas y redes sociales", anio: "", cliente: "Centro de Reparaciones ImMac",
      descripcion: "Publicaciones de Halloween, accesorios y 14 de febrero.",
      imagen: "medios/diseno/immac-halloween.jpg", formato: "1080:603",
      laminas: [
        "medios/diseno/immac-halloween.jpg",
        "medios/diseno/immac-accesorios.jpg",
        "medios/diseno/immac-febrero.jpg"
      ]
    },
    {
      titulo: "Escenario 3D", tipo: "Modelado 3D", anio: "", cliente: "",
      descripcion: "Escenario inspirado en PlayStation, modelado en Cinema 4D.",
      imagen: "medios/diseno/3d-escenario.jpg", formato: "1:1"
    },
    {
      titulo: "Personajes 3D", tipo: "Modelado 3D", anio: "", cliente: "",
      descripcion: "Personajes y busto modelados en Blender.",
      imagen: "medios/diseno/3d-figura-1.jpg", formato: "1080:603",
      laminas: [
        "medios/diseno/3d-figura-1.jpg",
        "medios/diseno/3d-figura-2.jpg",
        "medios/diseno/3d-globo.jpg",
        "medios/diseno/3d-busto.jpg"
      ]
    },
    {
      titulo: "Lettering 3D", tipo: "Modelado 3D", anio: "", cliente: "",
      descripcion: "La palabra “Arte” en tres materiales y ambientes, modelada en Cinema 4D.",
      imagen: "medios/diseno/3d-lettering.jpg", formato: "652:1083"
    },
    {
      titulo: "Producto con modelo", tipo: "Fotografía", anio: "", cliente: "",
      descripcion: "Fotografía práctica de producto, con composición en tercios y ajuste de color en Camera Raw.",
      imagen: "medios/diseno/foto-producto.jpg", formato: "1072:708"
    },
    {
      titulo: "Alto contraste", tipo: "Fotografía", anio: "", cliente: "",
      descripcion: "Fotografía práctica personal con humo.",
      imagen: "medios/diseno/foto-alto-contraste.jpg", formato: "1:1"
    },
    {
      titulo: "Contraste de color", tipo: "Fotografía", anio: "", cliente: "",
      descripcion: "Colores primarios y saturación, con ajuste en Camera Raw.",
      imagen: "medios/diseno/foto-color.jpg", formato: "690:1065"
    },
    { titulo: "Velez", tipo: "Impresión", descripcion: "Diseño de negativos para serigrafía." },
    { titulo: "Centro de Reparaciones ImMac", tipo: "Marca y publicidad", descripcion: "Diseño y estilo de marca, piezas para impresión, banners publicitarios y fotografía de productos." }
  ],

  /* resultados: solo cifras que puedas respaldar */
  marketing: [
    {
      titulo: "Contenido para Tech House y Forward", periodo: "2026 – presente",
      descripcion: "Anuncios, consejos y reseñas en video vertical, con carruseles, banners y publicaciones para las dos marcas.",
      participacion: "Guion, dirección, producción y postproducción de los videos, y diseño de las piezas gráficas", resultados: ""
    },
    {
      titulo: "Repositorio Institucional Leopoldo Zea", periodo: "2023 – 2025",
      descripcion: "Asesoría y diseño de estrategias mercadológicas para el repositorio del CIALC-UNAM.",
      participacion: "", resultados: ""
    },
    {
      titulo: "Centro de Reparaciones ImMac", periodo: "2021 – 2025",
      descripcion: "Publicidad y contenido para redes sociales, con videos informativos y de servicios.",
      participacion: "", resultados: ""
    }
  ],

  sobreMi: {
    descripcion: "Me dedico a la producción audiovisual. Escribo, dirijo, produzco y posproduzco video para marcas, redes sociales y ligas de esports.",
    enfoque: "Trabajo cada proyecto desde el guion hasta la entrega. Mi formación en Diseño y Comunicación Visual en la UNAM y mi experiencia en publicidad me ayudan a que imagen, gráfica y mensaje funcionen como una sola pieza.",
    especialidades: ["Producción y postproducción de video", "Motion graphics, 3D y VFX", "Diseño gráfico", "Marketing digital"],
    intereses: ""
  },

  /* De la más reciente a la más antigua:
    { empresa: "", puesto: "", periodo: "",
      responsabilidades: ["", ""], logros: ["", ""] }, */
  experiencia: [
    {
      empresa: "Tech House, equipo de marketing", puesto: "Editor y creador de contenido", periodo: "Febrero 2026 – presente",
      responsabilidades: [
        "Guion, dirección, producción y postproducción de video vertical",
        "Anuncios de productos y servicios para Tech House y Forward",
        "Consejos, tutoriales, reseñas, carruseles y banners para redes sociales"
      ],
      logros: [
        "Corto de Halloween",
        "Tech House en GTA",
        "La emoción nunca se apaga, anuncio de power banks para el Mundial"
      ]
    },
    {
      empresa: "Proyectos independientes", puesto: "Freelance", periodo: "2018 – presente",
      responsabilidades: [],
      logros: [
        "Producción de video y transición animada para la liga de esports Emergents Elite",
        "Producción de video, overlays animados y transición para la liga Hexaleague",
        "Producción y postproducción de video, presentación y formato para la liga Nomyth_",
        "Postproducción, edición y motion graphics de videos verticales para Gamergrounds",
        "Modelado y render de personaje en 3D",
        "Logotipo y slogan para el restaurante Como en casa",
        "Negativos para serigrafía en Velez"
      ]
    },
    {
      empresa: "CIALC-UNAM", puesto: "Centro de Investigaciones sobre América Latina y el Caribe", periodo: "Octubre 2023 – diciembre 2025",
      responsabilidades: [
        "Postproducción de video",
        "Edición de contenidos digitales",
        "Asesoría y diseño de estrategias mercadológicas para el Repositorio Institucional Leopoldo Zea",
        "Edición de documentos para su conservación digital",
        "Realización de avisos legales para documentos digitales"
      ],
      logros: []
    },
    {
      empresa: "Centro de Reparaciones ImMac", puesto: "Diseño y publicidad", periodo: "Julio 2021 – agosto 2025",
      responsabilidades: [
        "Creación de videos informativos y de servicios",
        "Publicidad para redes sociales",
        "Diseño de contenido",
        "Diseño y estilo de marca",
        "Diseños para impresión y banners publicitarios",
        "Fotografía de productos"
      ],
      logros: []
    }
  ],

  habilidades: [
    { grupo: "Edición y producción audiovisual", lista: ["Premiere Pro", "After Effects", "CapCut", "Audition", "Media Encoder", "Cinema 4D", "Blender", "OBS Studio"] },
    { grupo: "Diseño", lista: ["Photoshop", "Illustrator", "InDesign", "Canva", "Acrobat"] },
    { grupo: "Inteligencia artificial", lista: ["Dirección creativa de animación con IA", "Claude", "ElevenLabs para voz"] },
    { grupo: "Habilidades técnicas", lista: ["Motion graphics", "rotoscopia y trackeo", "animación 3D", "entornos 360°", "fotografía de producto", "digitalización de acervos con ScanTailor"] },
    { grupo: "Habilidades profesionales", lista: ["Trabajo en equipo", "comunicación", "puntualidad y compromiso", "responsabilidad"] },
    { grupo: "Otro software", lista: ["Word", "PowerPoint", "Excel"] },
    { grupo: "Idiomas", lista: ["Español nativo", "Inglés: comprensión A2, producción A1"] }
  ],

  estudios: [
    { titulo: "Licenciatura en Diseño y Comunicación Visual", institucion: "Universidad Nacional Autónoma de México", periodo: "2018 – 2023", detalle: "Título obtenido" }
  ],
  cursos: [
    { titulo: "Diploma en Postproducción, 3D y VFX para publicidad, cine y realidad virtual", institucion: "Facultad de Artes y Diseño, UNAM", periodo: "Marzo – julio 2025" },
    { titulo: "Taller teórico práctico: estrategias para la digitalización profesional de acervos documentales", institucion: "", periodo: "2023", detalle: "Constancia" }
  ],

  contacto: {
    correo: "akdesignerofficial@gmail.com",
    linkedin: "https://www.linkedin.com/in/jes%C3%BAs-emmanuel-orozco-dionicio-403b93429/",
    redes: [
      { nombre: "Instagram", enlace: "https://www.instagram.com/akdesigneroficial/" }
    ]
  }
};
