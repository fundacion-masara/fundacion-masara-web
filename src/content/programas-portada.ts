export const propuesta = {
  titulo: 'Tres programas. Una metodología común.',
  entradilla: 'Diseñamos e implementamos programas a medida para entidades. También adaptamos nuestros programas a nuevos contextos y ofrecemos talleres y ciclos formativos desde Aula Masara.',
  vias: [
    { numero: '01', titulo: 'Un programa a medida', texto: 'Escuchamos tus objetivos, diseñamos el itinerario, coordinamos el equipo, lo implementamos y evaluamos sus resultados.', accion: 'Cuéntanos qué necesitas', href: '/contacto' },
    { numero: '02', titulo: 'Un programa Masara', texto: 'Adaptamos uno de nuestros tres programas al colectivo, al territorio y a los objetivos compartidos con tu entidad.', accion: 'Conoce los programas', href: '#nuestros-programas' },
    { numero: '03', titulo: 'Talleres de Aula Masara', texto: 'Contrata una sesión, un ciclo o un itinerario de aprendizaje práctico en competencias digitales, habilidades transversales y bienestar.', accion: 'Solicita un taller', href: '/contacto' },
  ],
  programas: [
    { numero: '01', nombre: 'Tejiendo Futuros', subtitulo: 'Escuela de Oficios Creativos', texto: 'Aprendizaje textil, bienestar y cooperación para crear oportunidades de autonomía y vínculos comunitarios.', ejemplos: 'Tejiendo Lazos · Chaqueta Trofeo', imagen: '/img/actualidad/costura-jovenes-superaccio.jpg', alt: 'Jóvenes participan en una actividad de costura y creación textil.', color: 'primary' },
    { numero: '02', nombre: 'Aula Masara', subtitulo: 'Aprendizaje para la autonomía', texto: 'Formación práctica en competencias digitales, habilidades transversales y bienestar, desde talleres puntuales hasta programas de largo recorrido.', ejemplos: 'Eco-Dona Tech · Zona60', imagen: '/img/programas/escuela-oficios-taller.jpg', alt: 'Personas mayores participan en una sesión formativa.', color: 'blau' },
    { numero: '03', nombre: 'Territorio Creativo', subtitulo: 'Arte y cultura comunitaria', texto: 'Proyectos artísticos, educativos y de sensibilización que conectan personas, cultura y territorio.', ejemplos: 'Arpilleras · Tejiendo por la Paz', imagen: '/img/programas/detalle-territorio-creativo.png', alt: 'Imagen de un proyecto creativo y comunitario.', color: 'secondary' },
  ],
  metodo: [
    { titulo: 'Aprender', texto: 'Adquirir herramientas y competencias útiles para la vida cotidiana.' },
    { titulo: 'Crecer', texto: 'Fortalecer la confianza, el bienestar y la autonomía.' },
    { titulo: 'Conectar', texto: 'Crear vínculos y participar en la comunidad.' },
  ],
  nota: 'Masara Lab sostiene el diseño y la adaptación de nuestras metodologías. Red Karuna y Crear para Sanar aportan recursos y enfoques transversales a los programas.',
} as const
