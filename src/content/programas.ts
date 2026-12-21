export type Programa = {
  slug: string
  publicado?: boolean // false = oculto en la web, sin borrarlo
  numero: string
  nombre: string
  etiquetas: string
  resumen: string
  imagen: string
  imagenAlt?: string
  detalle: string
  imagenDetalle: string
  puntos: string[]
  /** slug de una noticia de Actualidad sobre el programa: su página enseña las fotos y enlaza a la historia. */
  noticia?: string
  insignia?: {
    nombre: string
    texto: string
    derivados: { nombre: string; texto: string }[]
  }
}

export const introProgramas = {
  titulo: 'Programas',
  subtitulo: 'En nuestros talleres se aprende practicando y compartiendo lo que cada persona sabe.',
  tituloDetalle: 'Programas de la Fundación Masara',
  subtituloDetalle: 'Oficios, creatividad y acción social',
  parrafos: [
    'En Masara trabajamos con personas que afrontan desigualdades. Nuestros programas combinan formación técnica, creatividad, acompañamiento psicosocial y trabajo comunitario.',
    'Aprender un oficio puede dar autonomía. El arte permite expresarse. La educación ayuda a decidir con más libertad. En grupo aprendemos unos de otros.',
    'En los talleres practicamos técnicas de oficio y damos forma a ideas propias. El equipo está pendiente de cómo se siente cada persona mientras aprende.',
  ],
  // En la web antigua decía "cinco pilares" pero solo listaba cuatro.
  pilaresTitulo: 'Cuatro principios que guían los programas',
  pilares: [
    { nombre: 'Creatividad aplicada', texto: 'Probar ideas propias para abordar retos personales y compartidos.' },
    { nombre: 'Sostenibilidad', texto: 'Diseñar proyectos cuyas mejoras puedan mantenerse en el tiempo.' },
    { nombre: 'Comunidad', texto: 'Aprender en grupo y apoyarnos mutuamente.' },
    { nombre: 'Bienestar integral', texto: 'Aprender una técnica, expresar emociones y relacionarnos con otras personas.' },
  ],
  crecimiento: {
    titulo: 'Nuevos programas',
    texto:
      'Pronto ampliaremos los programas. Si tienes una propuesta o te gustaría diseñar un proyecto con nuestro equipo, nos encantará escucharte.',
  },
}

const todosLosProgramas: Programa[] = [
  {
    slug: 'escuela-de-oficios-creativos',
    noticia: 'cuando-un-hombre-cose',
    numero: '01',
    nombre: 'Escuela de Oficios Creativos',
    etiquetas: 'Inclusión · Autoestima · Oportunidades sociolaborales',
    resumen:
      'En la Escuela puedes aprender costura, técnicas textiles, artesanía y carpintería creativa. Buscamos favorecer la inclusión, la autoestima y las oportunidades laborales. Nuestro programa principal, Tejiendo Futuros, dio origen a Tejiendo Lazos, Costura Terapéutica, Chaqueta Trofeo y Formación en Costura.',
    imagen: '/img/programas/escuela-oficios-taller.jpg',
    imagenAlt: 'Participantes sentados alrededor de mesas durante una sesión formativa con una ponente y una pantalla.',
    detalle:
      'En la Escuela de Oficios Creativos puedes aprender a manejar una máquina de coser, interpretar un patrón y confeccionar una prenda. El equipo combina la formación técnica con el acompañamiento emocional. Hay espacio para probar tus propias ideas y aprender con otras personas.',
    imagenDetalle: '/img/programas/detalle-escuela-oficios.jpg',
    puntos: [
      'Formación técnica rigurosa',
      'Creación de proyectos propios',
      'Acompañamiento emocional',
      'Trabajo comunitario',
      'Sostenibilidad y bienestar',
      'Inclusión social',
    ],
    insignia: {
      nombre: 'Tejiendo Futuros',
      texto:
        'Tejiendo Futuros es el programa principal de la Escuela de Oficios Creativos. Quienes participan aprenden costura, técnicas textiles y artesanía mientras comparten experiencias y trabajan en grupo.',
      derivados: [
        { nombre: 'Tejiendo Lazos', texto: 'Un espacio para coser en grupo, compartir historias y conocer a otras personas de la comunidad.' },
        { nombre: 'Costura Terapéutica', texto: 'Un espacio de costura con acompañamiento terapéutico para favorecer la expresión emocional.' },
        { nombre: 'Chaqueta Trofeo', texto: 'Cada participante crea una prenda única para reconocer y celebrar sus logros.' },
        { nombre: 'Formación en Costura', texto: 'Formación en costura, diseño y producción textil para ganar autonomía en el trabajo.' },
      ],
    },
  },
  {
    slug: 'aula-masara',
    numero: '02',
    nombre: 'Aula Masara',
    etiquetas: 'Educación · Formación · Desarrollo personal',
    resumen:
      'Diseñamos e impartimos formación para niñas, niños, jóvenes, personas adultas y mayores. Adaptamos cada propuesta al grupo y a los objetivos de la entidad.',
    imagen: '/img/programas/aula-masara.jpg',
    detalle:
      'En Aula Masara trabajamos con personas de todas las edades. Con cada entidad definimos qué aprenderá el grupo y en qué orden. Coordinamos al equipo, impartimos las sesiones y evaluamos los resultados y el impacto. Los programas suelen durar uno o dos años. Combinamos práctica y participación, respetando los distintos ritmos de aprendizaje para favorecer la autonomía, el desarrollo de capacidades y el bienestar. Colaboramos, entre otras entidades, con LaFACT (Zona60) y Unió Segona Oportunitat.',
    imagenDetalle: '/img/programas/detalle-aula-masara.jpg',
    puntos: [
      'Competencias digitales',
      'Bienestar y crecimiento personal',
      'Meditación y yoga',
      'Habilidades transversales y orientación sociolaboral',
    ],
  },
  {
    slug: 'red-karuna',
    // Oculto a petición de la Fundación (16/12/2026) hasta que avisen. Para mostrarlo, quitar esta línea.
    publicado: false,
    numero: '03',
    nombre: 'Red Karuna – Mentoría Social',
    etiquetas: 'Mentoría · Comunidad · Vínculos humanos',
    resumen:
      'Una red de mentoría donde personas voluntarias, profesionales, empresas y comunidad acompañan a personas en situación de vulnerabilidad. El foco está en el vínculo humano, la escucha activa, la autonomía y la creación de oportunidades reales.',
    imagen: '/img/programas/red-karuna.jpg',
    detalle:
      'Red Karuna es nuestra red de apoyo y acompañamiento. Karuna significa compasión en sánscrito, y eso es lo que nos mueve: acompañar con el corazón. Creemos en el poder de los vínculos humanos, la escucha profunda y el apoyo mutuo. A través de mentoría, orientación y acompañamiento emocional, fortalecemos la autonomía y el bienestar de las personas.',
    imagenDetalle: '/img/programas/detalle-red-karuna.png',
    puntos: [
      'Mentoría personalizada',
      'Acompañamiento emocional',
      'Red de apoyo comunitaria',
      'Habilidades sociales',
      'Orientación formativa',
      'Autonomía y empoderamiento',
    ],
  },
  {
    slug: 'crear-para-sanar',
    numero: '04',
    nombre: 'Crear para Sanar',
    etiquetas: 'Arte · Expresión emocional · Reconstrucción personal',
    resumen:
      'Si atraviesas dificultades personales o sociales, quizá a raíz de una experiencia migratoria, en Crear para Sanar puedes expresar a través del arte lo que estás viviendo.',
    imagen: '/img/programas/crear-para-sanar.png',
    detalle:
      'Crear para Sanar es nuestro programa de arte terapéutico. Ofrecemos actividades creativas, acompañamiento emocional y espacios para compartir el duelo. Para nosotros, el arte es una necesidad y una forma de volver a conectar con otras personas.',
    imagenDetalle: '/img/programas/detalle-crear-para-sanar.png',
    puntos: [
      'Creación con fines terapéuticos',
      'Espacios para compartir el duelo y recibir acompañamiento',
      'Arte y capacidad de afrontar dificultades en comunidad',
      'Expresión emocional',
      'Reconstrucción personal',
      'Cuidado y recuperación en grupo',
    ],
  },
  {
    slug: 'territorio-creativo',
    numero: '05',
    nombre: 'Territorio Creativo',
    etiquetas: 'Educación social · Comunidad · Cultura con impacto',
    resumen:
      'Organizamos talleres de sensibilización, actividades creativas y proyectos culturales con escuelas, entidades, administraciones y personas de la comunidad.',
    imagen: '/img/programas/territorio-creativo.png',
    detalle:
      'En Territorio Creativo defendemos el derecho a crear. En una jornada de arte textil, por ejemplo, el alumnado puede trabajar un tema como la paz mientras elabora una pieza en grupo. Así abordamos cuestiones sociales con escuelas, entidades, administraciones y vecinos.',
    imagenDetalle: '/img/programas/detalle-territorio-creativo.png',
    puntos: [
      'Talleres de creación en comunidad',
      'Sensibilización social',
      'Intervenciones creativas',
      'Proyectos culturales',
      'Aprendizaje participativo',
      'Cambios en la comunidad',
    ],
  },
  {
    slug: 'masara-lab',
    numero: '06',
    nombre: 'Masara Lab',
    etiquetas: 'Colaboración institucional · Metodología · Innovación social',
    resumen:
      'En Masara Lab diseñamos proyectos sociales con entidades, empresas y administraciones. Formamos a sus equipos y compartimos nuestra metodología de trabajo.',
    imagen: '/img/programas/masara-lab.png',
    detalle:
      'Si trabajas en un ayuntamiento, una entidad o una empresa, podemos diseñar juntos un proyecto social. En Masara Lab compartimos nuestra metodología con los equipos y estudiamos cómo adaptarla a su trabajo y dar continuidad al proyecto.',
    imagenDetalle: '/img/programas/detalle-masara-lab.png',
    puntos: [
      'Diseño y desarrollo conjunto de programas',
      'Aplicación de la metodología en otros equipos',
      'Formación profesional',
      'Diseño de proyectos sostenibles',
      'Programas culturales',
      'Alianzas entre organizaciones',
    ],
  },
]

// Solo los visibles, numerados seguidos aunque haya alguno oculto.
export const programas: Programa[] = todosLosProgramas
  .filter((p) => p.publicado !== false)
  .map((p, i) => ({ ...p, numero: String(i + 1).padStart(2, '0') }))

export function programaPorSlug(slug: string) {
  return programas.find((p) => p.slug === slug)
}
