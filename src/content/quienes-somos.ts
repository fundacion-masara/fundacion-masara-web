export const quienesSomos = {
  titulo: 'Quiénes Somos',
  texto:
    'Somos una fundación social que impulsa procesos de transformación personal y comunitaria a través de la educación, la creatividad, el arte y el desarrollo de la conciencia. Trabajamos con mujeres, niños y jóvenes en situación de vulnerabilidad, creamos espacios seguros donde personas vulnerables pueden formarse, expresarse y recuperar la confianza, esto se convierte en una forma real de reconstruir oportunidades, fortalecer la autoestima y abrir nuevos caminos de vida. Creemos que la transformación social no ocurre únicamente desde las políticas o las estructuras, sino también desde los procesos humanos que fortalecen la dignidad, la creatividad y el sentido de comunidad.',
  carrusel: [1, 2, 3, 4, 5, 6].map((n) => `/img/quienes/carrusel-${n}.png`),
  imagenValores: '/img/quienes/valores.png',
}

export const valores = [
  { nombre: 'Activismo Positivo', texto: 'Creemos en la acción transformadora desde el amor, la esperanza y la construcción colectiva de soluciones.' },
  { nombre: 'Creatividad', texto: 'El arte y la creatividad son herramientas poderosas de expresión, sanación y empoderamiento personal y colectivo.' },
  { nombre: 'Cercanía', texto: 'Trabajamos desde la proximidad, la escucha activa y el respeto profundo por cada persona y su historia.' },
  { nombre: 'Sensibilidad', texto: 'Cultivamos la empatía, la compasión y la capacidad de conectar con las emociones propias y ajenas.' },
  { nombre: 'Transformación Social', texto: 'Trabajamos por cambios profundos y sostenibles que mejoren la calidad de vida de las personas y comunidades.' },
  { nombre: 'Conciencia', texto: 'Promovemos el autoconocimiento, la reflexión y la toma de decisiones conscientes para una vida más plena.' },
]

export const sostenibilidadSocial = {
  antetitulo: 'Nuestra forma de trabajar',
  titulo: 'Sostenibilidad social que crea vínculos',
  introduccion:
    'Trabajamos desde los principios de la economía social y solidaria: situamos el cuidado, la dignidad y la participación de las personas en el centro. Para Masara, sostener un proyecto también significa crear oportunidades y relaciones que puedan perdurar.',
  ejes: [
    { titulo: 'Personas primero', texto: 'Creamos espacios de aprendizaje y acompañamiento que reconocen capacidades, ritmos y necesidades, con la autonomía como horizonte.' },
    { titulo: 'Comunidad y cooperación', texto: 'Conectamos participantes, profesionales y entidades del territorio para compartir saberes y fortalecer redes de apoyo.' },
    { titulo: 'Recursos con sentido', texto: 'Priorizamos los recursos locales y, en los proyectos textiles, reutilizamos materiales y promovemos la circularidad.' },
  ],
  ejemplo: 'En Tejiendo Lazos, esta mirada se concreta en creación textil, colaboración entre mujeres y participación comunitaria.',
  enlaceTexto: 'Conoce Tejiendo Futuros',
  enlaceUrl: '/programas/detalle#tejiendo-futuros',
}

export const equipo = [
  { nombre: 'Sara Compte Duran', cargo: 'Directora Ejecutiva | Responsable de Proyectos', foto: '/img/equipo/sara-compte-duran.jpg' },
  { nombre: 'Lina Hernández Pareja', cargo: 'Coordinadora de Proyectos | Gestión Operativa', foto: '/img/equipo/lina-hernandez-pareja.jpg' },
  { nombre: 'Sonia Marín', cargo: 'Abogado [Magín Pont Abogados y Asesores Tributarios]', foto: '/img/equipo/sonia-marin.jpg' },
  { nombre: 'Carlos Eduardo Mogollón Espitia', cargo: 'Psicólogo clínico', foto: '/img/equipo/carlos-mogollon.jpg' },
  { nombre: 'Lourdes Soriano Samper', cargo: 'Psicóloga', foto: '/img/equipo/lourdes-soriano-v2.webp' },
  { nombre: 'Alba del Cid Sainz', cargo: 'Psicoterapia EMDR y Perinatal', foto: '/img/equipo/alba-del-cid.webp' },
  { nombre: 'Roser Duran Bada', cargo: 'Facilitadora terapéutica | Grafóloga', foto: '/img/equipo/roser-duran-bada.jpg' },
  { nombre: 'Adriana Patricia Zapata Ortega', cargo: 'Formadora de procesos de confección; diseño, patronaje, corte y confección.', foto: '/img/equipo/adriana-zapata.jpg' },
  { nombre: 'Olga Serantes Fernández', cargo: 'Docente certificada de grado C en ensamblaje de materiales', foto: '/img/equipo/olga-serantes.webp' },
  { nombre: 'Erola Coma', cargo: 'Diseñadora Textil y Gráfica', foto: '/img/equipo/erola-coma.jpg' },
  { nombre: 'Dina Burlis', cargo: 'Filmmaker', foto: '/img/equipo/dina-burlis.webp' },
  { nombre: 'Tatiana González Martínez', cargo: 'Socióloga y formadora en perspectiva de género y liderazgo femenino', foto: '/img/equipo/tatiana-gonzalez-martinez.webp' },
]

export const equipoPresentacion = {
  antetitulo: 'Equipo y colaboradores',
  titulo: 'Un equipo que acompaña desde la experiencia',
  parrafos: [
    'En Masara, profesionales y colaboradores diseñamos e implementamos los proyectos de la Fundación. Nos une una mirada que reconoce a cada persona más allá de su origen o trayectoria. Trabajamos desde la escucha, el respeto a cada proceso y la compasión en acción. Aportamos experiencia en educación, acompañamiento psicosocial, creatividad y oficios, junto con años de formación y crecimiento personal.',
    'Todo el equipo incorpora a su trabajo «El hilo que nos une», la metodología de Masara. Combinamos aprendizaje práctico, creatividad y acompañamiento para fortalecer la autonomía y crear vínculos, adaptando cada propuesta a las personas y a la entidad con la que colaboramos.',
  ],
}

export const patronato = {
  texto: 'Órgano de gobierno que vela por el cumplimiento de la misión de la fundación',
  miembros: [
    { nombre: 'Magín Pont Clemente', cargo: 'Presidente y fundador', foto: '/img/patronato/magin-pont.jpg' },
    { nombre: 'Sara Compte Durán', cargo: 'Secretaria y fundadora', foto: '/img/patronato/sara-compte.jpg' },
    { nombre: 'Antonio Bononad Compte', cargo: 'Tesorero', foto: '/img/patronato/toni-bononad.jpg' },
    { nombre: 'María Olga Carte Iturbide', cargo: 'Vocal', foto: '/img/patronato/olga-carte.jpg' },
    { nombre: 'Cristina Culebras Pérez', cargo: 'Vocal', foto: '/img/patronato/cristina-culebras.jpg' },
  ],
}

export const transparencia = {
  antetitulo: 'Nuestro compromiso',
  titulo: 'Transparencia Total',
  texto:
    'Creemos en la importancia de la transparencia. Compartimos información sobre nuestras operaciones, impacto y gestión para que puedas conocer exactamente cómo trabajamos y el impacto que generamos.',
  documentos: [
    { nombre: 'Reportes Anuales', texto: 'Documentos detallados sobre nuestras actividades, resultados y gestión financiera.' },
    {
      nombre: 'Código de Conducta y Buenas Prácticas',
      texto: 'Nuestros principios éticos y estándares de comportamiento que guían nuestras operaciones.',
      url: 'https://drive.google.com/file/d/1_DuzzHO9Bv8eZ3TtAA27llZNpADNTR3B/preview',
    },
    {
      nombre: 'Gobernanza',
      texto: 'Información sobre nuestra estructura organizativa y toma de decisiones.',
      url: 'https://drive.google.com/file/d/17nv0_P8w84zBIIsqhk9s_YJ6W0x1iy_L/preview',
    },
    { nombre: 'Auditorías', texto: 'Verificaciones independientes de nuestras operaciones y cumplimiento normativo.' },
  ] as { nombre: string; texto: string; url?: string }[],
  documentosUrl: 'https://drive.google.com/file/d/1l2yY9Y75pxpde2ZL3TspCM-A4xmEem6J/preview',
}
