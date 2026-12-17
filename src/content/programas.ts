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
  insignia?: {
    nombre: string
    texto: string
    derivados: { nombre: string; texto: string }[]
  }
}

export const introProgramas = {
  titulo: 'Programas',
  subtitulo: 'Transformamos vidas a través de la creatividad, el vínculo humano y la acción social.',
  tituloDetalle: 'Programas de la Fundación Masara',
  subtituloDetalle: 'Donde la creatividad, los oficios y la acción social generan transformación real',
  parrafos: [
    'La Fundación Masara impulsa programas sociales, educativos y creativos dirigidos a personas y colectivos en situación de vulnerabilidad, integrando formación técnica, acompañamiento psicosocial, creatividad y desarrollo comunitario.',
    'Creemos que los oficios no son solo técnicas, sino caminos hacia la autonomía, la dignidad y la transformación personal. El arte no es lujo, es necesidad. La educación es el camino hacia la libertad. La comunidad es el corazón de todo cambio real.',
    'En la Fundación Masara, integramos formación técnica rigurosa con procesos creativos, acompañamiento emocional y desarrollo comunitario. Cada taller, cada proyecto, cada encuentro es un espacio donde las manos crean, el corazón sana y la comunidad se fortalece.',
  ],
  // En la web antigua decía "cinco pilares" pero solo listaba cuatro.
  pilaresTitulo: 'Nuestros programas se basan en cuatro pilares fundamentales:',
  pilares: [
    { nombre: 'Creatividad Aplicada', texto: 'La creatividad como herramienta de transformación social y personal' },
    { nombre: 'Sostenibilidad', texto: 'Proyectos que generan impacto duradero y transformación real' },
    { nombre: 'Comunidad', texto: 'El poder de los vínculos humanos y el apoyo mutuo' },
    { nombre: 'Bienestar Integral', texto: 'Formación técnica, emocional y social integrada' },
  ],
  crecimiento: {
    titulo: 'Estamos en constante crecimiento',
    texto:
      'Próximamente ampliaremos nuestra oferta de programas. Si tienes una propuesta o quieres co-crear con nosotros, estaremos encantados de escucharte. Creemos en el poder de la colaboración y la co-creación para generar impacto social real.',
  },
}

const todosLosProgramas: Programa[] = [
  {
    slug: 'escuela-de-oficios-creativos',
    numero: '01',
    nombre: 'Escuela de Oficios Creativos',
    etiquetas: 'Inclusión · Autoestima · Oportunidades sociolaborales',
    resumen:
      'Los oficios —costura, textil, artesanía, carpintería creativa— como herramientas de inclusión, autoestima y oportunidades sociolaborales. El programa principal es Tejiendo Futuros, del que nacen proyectos derivados: Tejiendo Lazos, Costura Terapéutica, Chaqueta Trofeo y Formación en Costura.',
    imagen: '/img/programas/escuela-oficios-taller.jpg',
    imagenAlt: 'Participantes sentados alrededor de mesas durante una sesión formativa con una ponente y una pantalla.',
    detalle:
      'La Escuela de Oficios Creativos es el corazón de nuestra propuesta formativa. Creemos que los oficios no son solo técnicas, sino caminos hacia la autonomía, la dignidad y la transformación personal. Integramos formación técnica rigurosa con procesos creativos, acompañamiento emocional y desarrollo comunitario. Cada taller es un espacio donde las manos crean, el corazón sana y la comunidad se fortalece.',
    imagenDetalle: '/img/programas/detalle-escuela-oficios.jpg',
    puntos: [
      'Formación técnica rigurosa',
      'Procesos creativos transformadores',
      'Acompañamiento emocional',
      'Desarrollo comunitario',
      'Sostenibilidad y bienestar',
      'Inclusión social real',
    ],
    insignia: {
      nombre: 'Tejiendo Futuros',
      texto:
        'Tejiendo Futuros es el programa estrella de la Escuela de Oficios Creativos. A través de la costura, el textil y la artesanía, generamos procesos de transformación personal y comunitaria profundos.',
      derivados: [
        { nombre: 'Tejiendo Lazos', texto: 'Tejiendo Lazos es un programa socioeducativo anual que desarrollamos en alianza con el Casal dels Infants de Badalona. Combina formación en costura y upcycling con materiales recuperados, microemprendimiento y bienestar en un grupo de mujeres autogestionado. Mediante aprendizaje práctico y acompañamiento grupal, busca fortalecer competencias, autonomía, apoyo mutuo y participación comunitaria. Su metodología puede adaptarse a las necesidades de otras entidades y territorios.' },
        { nombre: 'Costura Terapéutica', texto: 'Procesos creativos terapéuticos donde la aguja se convierte en herramienta de sanación emocional.' },
        { nombre: 'Chaqueta Trofeo', texto: 'Proyecto de reconocimiento y celebración de logros personales a través de prendas únicas y significativas.' },
        { nombre: 'Formación en Costura', texto: 'Formación técnica integral en costura, diseño y producción textil para autonomía laboral.' },
      ],
    },
  },
  {
    slug: 'aula-masara',
    numero: '02',
    nombre: 'Aula Masara',
    etiquetas: 'Educación · Formación · Desarrollo personal',
    resumen:
      'Diseñamos e implementamos programas formativos para la infancia, la juventud, las personas adultas y las personas mayores. Adaptamos cada propuesta a los objetivos de la entidad y al grupo participante.',
    imagen: '/img/programas/aula-masara.jpg',
    detalle:
      'Diseñamos e implementamos programas formativos para la infancia, la juventud, las personas adultas y las personas mayores. Cada propuesta se adapta al grupo y a los objetivos de la entidad: definimos el itinerario, coordinamos al equipo, impartimos las sesiones y evaluamos los resultados y el impacto. Trabajamos habitualmente en programas anuales o bianuales. Combinamos aprendizaje práctico, metodologías participativas y atención a los distintos ritmos para fortalecer capacidades, autonomía y bienestar. Entre las entidades con las que trabajamos están LaFACT (Zona60) y Unió Segona Oportunitat.',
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
      'Un programa sensible y profundo, dirigido a personas que han vivido vulnerabilidad emocional, social o migratoria. A través del arte y la expresión emocional, acompañamos procesos de reconstrucción personal.',
    imagen: '/img/programas/crear-para-sanar.png',
    detalle:
      'Crear para Sanar es nuestro programa de arte terapéutico. Creemos en el poder transformador de la creatividad. A través de procesos artísticos, espacios de duelo, acompañamiento emocional y expresión creativa, facilitamos la reconstrucción personal y comunitaria. El arte no es lujo, es necesidad.',
    imagenDetalle: '/img/programas/detalle-crear-para-sanar.png',
    puntos: [
      'Procesos creativos terapéuticos',
      'Espacios de duelo y acompañamiento',
      'Arte y resiliencia comunitaria',
      'Expresión emocional',
      'Reconstrucción personal',
      'Sanación colectiva',
    ],
  },
  {
    slug: 'territorio-creativo',
    numero: '05',
    nombre: 'Territorio Creativo',
    etiquetas: 'Educación social · Comunidad · Cultura con impacto',
    resumen:
      'Educación, conciencia social y comunidad. Talleres de sensibilización, intervenciones creativas y proyectos culturales con impacto social, en colaboración con escuelas, entidades, administraciones y ciudadanía.',
    imagen: '/img/programas/territorio-creativo.png',
    detalle:
      'Territorio Creativo es nuestro programa de intervención cultural y educativa. Creemos que la creatividad es un derecho y una herramienta de transformación social. A través de talleres, intervenciones creativas, proyectos culturales y sensibilización comunitaria, generamos espacios donde la educación y la cultura se encuentran con la acción social.',
    imagenDetalle: '/img/programas/detalle-territorio-creativo.png',
    puntos: [
      'Talleres creativos comunitarios',
      'Sensibilización social',
      'Intervenciones creativas',
      'Proyectos culturales',
      'Educación participativa',
      'Impacto colectivo',
    ],
  },
  {
    slug: 'masara-lab',
    numero: '06',
    nombre: 'Masara Lab',
    etiquetas: 'Colaboración institucional · Metodología · Innovación social',
    resumen:
      'El espacio más institucional y profesional de la Fundación. Aquí colaboramos con entidades, empresas y administraciones para diseñar proyectos sociales, formar equipos y transferir nuestra metodología de impacto.',
    imagen: '/img/programas/masara-lab.png',
    detalle:
      'Masara Lab es nuestro espacio de innovación y colaboración. Aquí co-creamos soluciones sociales con entidades, administraciones y empresas. Creemos en la fuerza de la colaboración estratégica, la transferencia metodológica y el diseño de proyectos sostenibles. Masara Lab es donde la innovación social se hace realidad.',
    imagenDetalle: '/img/programas/detalle-masara-lab.png',
    puntos: [
      'Coproducción de programas',
      'Transferencia metodológica',
      'Formación profesional',
      'Diseño de proyectos sostenibles',
      'Programas culturales',
      'Colaboración estratégica',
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
