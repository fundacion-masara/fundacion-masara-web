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
  subtitulo: '¿Te interesa un taller? Explora los programas y escríbenos para saber dónde se hacen y cómo participar.',
  tituloDetalle: 'Programas de la Fundación Masara',
  subtituloDetalle: 'Así preparamos las actividades con cada grupo y cada entidad.',
  parrafos: [
    'Una escuela puede querer trabajar la convivencia en clase. Una asociación puede necesitar apoyo para enseñar a usar el móvil. El primer paso es escuchar qué quiere conseguir el grupo.',
    'Aprender resulta más fácil cuando hay confianza. Hay tiempo para preguntar. Podemos equivocarnos y volver a probar. Todos tenemos algo que enseñar.',
    'Acordamos con la entidad qué vamos a trabajar. Durante las sesiones observamos qué funciona y adaptamos las actividades. Cada grupo marca su ritmo.',
  ],
  // En la web antigua decía "cinco pilares" pero solo listaba cuatro.
  pilaresTitulo: 'Nuestros programas se basan en cuatro pilares fundamentales:',
  pilares: [
    { nombre: 'Creatividad', texto: 'Probar distintas maneras de resolver una tarea' },
    { nombre: 'Sostenibilidad', texto: 'Aprovechar los materiales y darles nuevos usos' },
    { nombre: 'Comunidad', texto: 'Compartir conocimientos y pedir ayuda' },
    { nombre: 'Bienestar', texto: 'Poder expresarse y sentirse escuchado' },
  ],
  crecimiento: {
    titulo: '¿Tienes una propuesta?',
    texto:
      'Si buscas un taller para tu grupo, dinos dónde estáis, quiénes participarían y qué os gustaría aprender. Así podremos valorar juntos cómo organizarlo.',
  },
}

const todosLosProgramas: Programa[] = [
  {
    slug: 'escuela-de-oficios-creativos',
    noticia: 'cuando-un-hombre-cose',
    numero: '01',
    nombre: 'Escuela de Oficios Creativos',
    etiquetas: 'Costura · Artesanía · Formación laboral',
    resumen:
      'Aprende a trabajar con telas, madera y otros materiales. En la Escuela combinamos costura, artesanía y carpintería creativa con la práctica de un oficio en grupo.',
    imagen: '/img/programas/escuela-oficios-taller.jpg',
    imagenAlt: 'Participantes sentados alrededor de mesas durante una sesión formativa con una ponente y una pantalla.',
    detalle:
      'Hacer una prenda implica elegir el tejido, tomar medidas, cortar y coser. En cada paso hay tiempo para practicar y resolver dudas con el grupo. Estas habilidades también pueden servir a quienes quieren seguir formándose o buscar trabajo en el sector textil.',
    imagenDetalle: '/img/programas/detalle-escuela-oficios.jpg',
    puntos: [
      'Uso de herramientas',
      'Diseño y confección',
      'Acompañamiento emocional',
      'Trabajo en equipo',
      'Reutilización de materiales',
      'Autonomía en el taller',
    ],
    insignia: {
      nombre: 'Tejiendo Futuros',
      texto:
        'Tejiendo Futuros reúne los proyectos de costura y artesanía de la Escuela. Cada grupo trabaja con un propósito distinto.',
      derivados: [
        { nombre: 'Tejiendo Lazos', texto: 'Las participantes se conocen mientras cosen y comparten técnicas e historias.' },
        { nombre: 'Costura Terapéutica', texto: 'La costura ofrece un momento para concentrarse, expresar emociones y compartir experiencias al ritmo de cada persona.' },
        { nombre: 'Chaqueta Trofeo', texto: 'Cada participante crea una prenda que representa un logro personal.' },
        { nombre: 'Formación en Costura', texto: 'Práctica de costura, diseño y confección para quienes quieren trabajar en el sector textil.' },
      ],
    },
  },
  {
    slug: 'aula-masara',
    numero: '02',
    nombre: 'Aula Masara',
    etiquetas: 'Educación · Formación · Desarrollo personal',
    resumen:
      'Organizamos cursos para todas las edades. Con cada entidad elegimos los temas, desde la seguridad en internet hasta la búsqueda de empleo.',
    imagen: '/img/programas/aula-masara.jpg',
    detalle:
      'La formación suele durar uno o dos años. Acordamos los objetivos con la entidad, organizamos las sesiones y revisamos los resultados. Por ejemplo, con las personas mayores de LaFACT (Zona60) trabajamos el uso seguro de la tecnología. También colaboramos con Unió Segones Oportunitats.',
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
      'En Red Karuna, cada participante puede hablar con una persona mentora sobre sus intereses y explorar opciones de formación.',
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
    slug: 'crear-para-expresarse',
    numero: '04',
    nombre: 'Crear para Expresarse',
    etiquetas: 'Arte · Emociones · Apoyo mutuo',
    resumen:
      'Talleres de arte para expresar lo que a veces cuesta decir con palabras. Cada persona elige qué crear y qué compartir.',
    imagen: '/img/programas/crear-para-sanar.png',
    detalle:
      'Un dibujo, una imagen o un texto pueden ser el punto de partida para hablar de una pérdida o de lo que supone empezar de nuevo en otro país. El equipo propone actividades y acompaña al grupo. También puedes participar sin contar tu historia.',
    imagenDetalle: '/img/programas/detalle-crear-para-sanar.png',
    puntos: [
      'Creación artística',
      'Espacios de duelo y acompañamiento',
      'Escucha en grupo',
      'Expresión emocional',
      'Decisiones personales',
      'Apoyo entre participantes',
    ],
  },
  {
    slug: 'territorio-creativo',
    numero: '05',
    nombre: 'Territorio Creativo',
    etiquetas: 'Escuelas · Barrios · Cultura',
    resumen:
      'Escuelas, asociaciones y ayuntamientos nos proponen un tema que importa en su barrio. Lo trabajamos juntos a través del arte.',
    imagen: '/img/programas/territorio-creativo.png',
    detalle:
      'Una obra colectiva permite que muchas personas aporten algo propio. En la Escola Peter Pan, por ejemplo, 192 alumnos participaron en una jornada de arte textil. Adaptamos la actividad al espacio, al tiempo disponible y a las edades del grupo.',
    imagenDetalle: '/img/programas/detalle-territorio-creativo.png',
    puntos: [
      'Talleres creativos comunitarios',
      'Sensibilización social',
      'Intervenciones creativas',
      'Proyectos culturales',
      'Educación participativa',
      'Trabajo en equipo',
    ],
  },
  {
    slug: 'masara-lab',
    numero: '06',
    nombre: 'Masara Lab',
    etiquetas: 'Entidades · Proyectos · Formación',
    resumen:
      'Ayudamos a ONG, empresas y administraciones públicas a diseñar proyectos sociales y a formar a sus equipos.',
    imagen: '/img/programas/masara-lab.png',
    detalle:
      'Si tu organización quiere poner en marcha un proyecto, empezamos por concretar a quién va dirigido y qué necesidad aborda. Después acordamos las actividades, el papel de cada equipo y cómo sabremos si el proyecto ha sido útil.',
    imagenDetalle: '/img/programas/detalle-masara-lab.png',
    puntos: [
      'Coproducción de programas',
      'Herramientas para los equipos',
      'Formación profesional',
      'Diseño de proyectos sostenibles',
      'Programas culturales',
      'Evaluación de resultados',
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
