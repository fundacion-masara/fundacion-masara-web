export const quienesSomos = {
  titulo: 'Quiénes Somos',
  // Frase corta de la cabecera, sacada del texto de abajo (rediseño, diciembre 2026).
  frase: 'Masara nació en Barcelona para acercar la educación, el arte y los oficios a personas de todas las edades.',
  texto:
    'Organizamos talleres de costura, expresión artística y habilidades digitales con escuelas, ONG y administraciones públicas. Participan niñas y niños, jóvenes, personas adultas y mayores, con especial atención a las mujeres que encuentran barreras para formarse. Creemos que cada persona debe poder elegir qué quiere aprender y cómo compartir lo que sabe.',
  // Rediseño (diciembre 2026): una foto real de un taller en lugar del carrusel de fotos de banco.
  foto: '/img/programas/detalle-crear-para-sanar.png',
  nota: 'Taller de Crear para Expresarse',
  alt: 'Varias personas trabajan con telas, patrones y papeles sobre una mesa de taller',
}

export const valores = [
  { nombre: 'Compromiso', texto: 'Cuando detectamos una dificultad, buscamos soluciones con las personas a las que afecta.' },
  { nombre: 'Creatividad', texto: 'Una tela, un dibujo o una palabra pueden ayudarnos a contar una historia.' },
  { nombre: 'Cercanía', texto: 'Nos tomamos tiempo para escuchar antes de proponer una actividad.' },
  { nombre: 'Sensibilidad', texto: 'Cada persona decide qué quiere compartir con el grupo.' },
  { nombre: 'Transformación Social', texto: 'Trabajamos para que más personas puedan aprender un oficio y participar en su barrio.' },
  { nombre: 'Autonomía', texto: 'Animamos a cada participante a tomar sus propias decisiones y probar lo aprendido por su cuenta.' },
]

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
  titulo: 'El equipo de los talleres',
  parrafos: [
    'En Masara trabajamos profesionales de la educación, el apoyo psicosocial, el arte y los oficios. Preparamos las sesiones junto con quienes conocen al grupo y estamos presentes durante el taller para resolver dudas y acompañar a cada participante.',
    'Llamamos «El hilo que nos une» a nuestra forma de trabajar. Partimos de una tarea concreta, como hacer una prenda. Mostramos cómo empezar, dejamos tiempo para practicar y adaptamos el siguiente paso a lo que necesita cada persona.',
  ],
}

export const patronato = {
  texto: 'El patronato dirige la Fundación y vela por que los recursos se destinen a cumplir su misión.',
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
  titulo: 'Cómo rendimos cuentas',
  texto:
    'Aquí puedes consultar qué documentos están disponibles sobre nuestras actividades, nuestras cuentas y cómo tomamos decisiones. Si necesitas más información, escríbenos.',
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
