// Noticias migradas de Wix. `publicada: false` = existía en Wix pero no se muestra:
// relleno de plantilla (cripto, energía solar, viajes…), duplicados, o noticias de ejemplo
// con datos inventados (campañas, informes de 2023…) anteriores a la propia Fundación.
// `wixId` permite redirigir las URLs antiguas /actualidad/<uuid>.

export type Bloque =
  | { tipo: 'p'; texto: string }
  | { tipo: 'h2'; texto: string }
  | { tipo: 'lista'; items: string[] }
  | { tipo: 'cita'; texto: string }

export type Noticia = {
  slug: string
  wixId: string
  fecha: string // ISO
  titulo: string
  resumen: string
  imagen: string
  /** Fotos pequeñas para mostrar sueltas en lugar de la imagen grande (cuando la imagen es una tira de poca resolución). */
  galeria?: { src: string; alt: string; ancho: number; alto: number }[]
  imagenAlt?: string
  cuerpo: Bloque[]
  publicada: boolean
  etiquetas?: string[]
}

const p = (texto: string): Bloque => ({ tipo: 'p', texto })
const h2 = (texto: string): Bloque => ({ tipo: 'h2', texto })
const lista = (...items: string[]): Bloque => ({ tipo: 'lista', items })

export const noticias: Noticia[] = [
  // BORRADOR, oculto (publicada: false) hasta que Lina y Sara escriban sus frases y lo aprueben.
  // Sus citas NO se inventan: los huecos [PENDIENTE…] los rellenan ellas con sus palabras.
  // Antes de publicarlo: cambiar la imagen por una foto real de ellas trabajando, poner la fecha
  // del día, pasar publicada a true y añadir la versión en catalán en src/content/ca/noticias.ts.
  {
    slug: 'inversion-humana',
    wixId: '',
    fecha: '2026-12-18',
    titulo: 'Inversión humana: el tiempo que recuperamos para las personas',
    resumen:
      'Cada hora que dedicamos a papeles es una hora que no pasamos con las personas. Lina y Sara cuentan cómo ordenar la gestión diaria de la Fundación con Consta les ha devuelto parte de ese tiempo.',
    imagen: '/img/colaboradores/consta.png',
    publicada: false,
    etiquetas: ['FundacionMasara', 'InversionHumana', 'TercerSector', 'Gestion'],
    cuerpo: [
      { tipo: 'cita', texto: '¿Cuánto tiempo de una fundación se queda en los papeles?' },
      p('En una fundación pequeña, las mismas personas que dan un taller por la mañana son las que por la tarde revisan facturas, cuadran pagos y preparan la documentación de una subvención. Es un trabajo invisible, necesario y que no se puede dejar de hacer. Pero cada hora que se va en eso es una hora que no está en el aula, en el taller o al lado de alguien que lo necesita.'),
      p('Por eso, cuando hablamos de inversión en la Fundación Masara Karuna, no hablamos solo de dinero. Hablamos de tiempo y de atención: de dónde ponemos a las personas que formamos el equipo.'),
      h2('El día a día antes'),
      p('[PENDIENTE: Lina cuenta, con sus palabras, cómo era la gestión diaria antes: facturas, pagos, papeles, cuánto tiempo se llevaba y cómo se vivía.]'),
      h2('Lo que cambió con Consta'),
      p('Consta es el programa de gestión que usa la Fundación y una de las entidades que colaboran con nosotros. Con él llevamos el día a día administrativo: las facturas y el resto de la gestión que antes estaba repartida entre hojas, correos y carpetas.'),
      p('[PENDIENTE: Sara cuenta, con sus palabras, qué ha cambiado en su día a día, sobre todo con las facturas: qué se ha simplificado y qué tiempo le ha devuelto.]'),
      h2('Lo que hacemos con ese tiempo'),
      p('[PENDIENTE: Lina o Sara cuentan a qué dedican ahora el tiempo que antes se iba en gestión: talleres, acompañamiento, nuevos proyectos.]'),
      p('Las herramientas no transforman vidas; las personas sí. Pero elegir bien las herramientas es también una forma de cuidar a quienes hacen ese trabajo, y de que su tiempo vaya a donde más falta hace.'),
    ],
  },
  {
    slug: 'costura-y-acompanamiento-con-jovenes-de-superaccio',
    wixId: '',
    fecha: '2026-12-17',
    titulo: 'Costura, creatividad y bienestar: 20 jóvenes de la mano de Superacció',
    resumen:
      'Cada martes, veinte jóvenes del proyecto de Superacció que afrontan situaciones de vulnerabilidad se reúnen en ESPAI junto a tres acompañantes para aprender costura, crear proyectos textiles y compartir un proceso de aprendizaje en grupo.',
    imagen: '/img/actualidad/costura-jovenes-superaccio.jpg',
    imagenAlt: 'Manos cortando tela con unas tijeras durante una sesión de costura',
    publicada: true,
    etiquetas: ['Juventud', 'Costura', 'Aprendizaje', 'Superaccio'],
    cuerpo: [
      p('Telas, hilos, agujas y muchas ideas se encuentran cada martes en ESPAI. Veinte jóvenes y tres acompañantes participan en sesiones de costura en las que elaboran pequeños proyectos textiles y aprenden haciendo.'),
      p('Cada joven llega con su propio ritmo, sus preguntas y su manera de crear. El equipo acompaña el proceso con escucha y atención a cada persona. La costura ofrece una oportunidad para practicar un oficio, expresarse y ganar confianza junto al grupo.'),
      p('Esta colaboración con Superacció refleja cómo entendemos el aprendizaje en la Fundación Masara Karunâ: un espacio compartido en el que las capacidades de cada persona tienen lugar y el trabajo colectivo también construye vínculos.'),
      p('La fotografía y los datos de las sesiones proceden de una publicación de Fundación Masara en Instagram del 23 de noviembre de 2026.'),
    ],
  },
  {
    slug: 'cuando-un-hombre-cose',
    wixId: '1c703639-11de-444f-9d31-623b62a8b0b0',
    fecha: '2026-09-18',
    titulo: 'Cuando un hombre cose (y el tejido social se fortalece)',
    resumen:
      'Un innovador taller de costura en Madrid está empoderando a jóvenes migrantes africanos, no solo enseñándoles un oficio, sino también fomentando la integración social y el desarrollo personal a través de la creatividad y el trabajo en comunidad.',
    imagen: '/img/actualidad/cuando-un-hombre-cose.png',
    // La imagen original es una tira de cinco fotos muy pequeñas; se muestran sueltas para que no se vean pixeladas.
    galeria: [
      { src: '/img/actualidad/cuando-un-hombre-cose-1.png', alt: 'Unas manos cosen una prenda de punto verde', ancho: 95, alto: 173 },
      { src: '/img/actualidad/cuando-un-hombre-cose-2.png', alt: 'Manga de una chaqueta gris con el puño forrado de tela de cuadros', ancho: 129, alto: 173 },
      { src: '/img/actualidad/cuando-un-hombre-cose-3.png', alt: 'Unas manos cosen a mano una tela de cuadros con aguja e hilo', ancho: 97, alto: 173 },
      { src: '/img/actualidad/cuando-un-hombre-cose-4.png', alt: 'Interior de una chaqueta con forro estampado y una etiqueta de cuero', ancho: 96, alto: 173 },
      { src: '/img/actualidad/cuando-un-hombre-cose-5.png', alt: 'Un joven trabaja en el taller junto a una formadora', ancho: 98, alto: 173 },
    ],
    publicada: true,
    etiquetas: [
      'FundacionMasara', 'BienestarEmocional', 'InnovacionSocial', 'ImpactoSocial', 'InclusionSocial',
      'IntervencionSocial', 'TransformacionSocial', 'EconomiaSocial', 'Alianzas', 'Juventud', 'Migracion',
      'ParticipacionComunitaria',
    ],
    cuerpo: [
      { tipo: 'cita', texto: '¿Qué sucede cuando alguien descubre que puede aprender algo que nunca imaginó?' },
      p('A menudo, cuando hablamos de inclusión social, lo hacemos desde lo que falta, la carencia en formación, empleo, redes de apoyo, oportunidades. Y sí, todo eso es necesario, pero hay otra manera de abordarlo, quizá más incómoda, porque nos obliga a mirar de otra forma, la pregunta no es solo qué necesita esta persona, sino qué tiene ya y, sobre todo, qué puede llegar a construir si encuentra el contexto adecuado.'),
      p('Esta fue la pregunta que movió un proyecto de la Fundación Masara Karuna con un grupo de jóvenes llegados de distintos países de África. Doce chicos, cuatro meses y una máquina de coser como punto de partida. La iniciativa, creada originalmente por el psicólogo Carlos Mogollón, no se aplicó aquí de forma genérica; su adaptación para este grupo concreto fue un trabajo conjunto entre él y el equipo de la fundación, ajustando cada pieza del proceso a las realidades, edades y trayectorias de los participantes.'),
      p('Porque, aunque suene paradójico, la costura no fue únicamente un oficio, fue el vehículo, el verdadero destino era otro: aprender a aprender, ganar autonomía, construir vínculos, recomponer la autoestima y, de paso, abrir una puerta hacia el futuro.'),
      h2('Empezar de cero (y lo que eso despierta)'),
      p('Vamos a situarnos, hablamos de jóvenes con trayectorias diversas, historias personales muy distintas, bagajes que no se pueden encasillar. En muchos países africanos existe una tradición textil masculina muy arraigada, ligada a la sastrería y el oficio, pero en este grupo, salvo excepciones, la mayoría nunca había tocado una máquina de coser.'),
      p('Así que empezaron desde el principio. Aprendieron a encender la máquina, a dominar el pedal, enhebrar la aguja, luego, a leer patrones, cortar con precisión y ensamblar piezas. Se equivocaron mucho y también aprendieron a gestionar el error, que es una de las habilidades más difíciles y valiosas.'),
      p('Con el tiempo, llegaron a confeccionar prendas completas. Solos. De principio a fin. Pero lo que realmente importaba no era demostrar que los hombres también pueden coser, eso es un estereotipo, sí, pero no era el centro. El núcleo de la cuestión era otro:'),
      { tipo: 'cita', texto: '¿Qué ocurre cuando pones a un joven frente a algo totalmente nuevo, en un entorno seguro, y le permites descubrir de lo que es capaz?' },
      h2('El momento en que todo cambia'),
      p('Al principio, como en cualquier aprendizaje, predominan la torpeza y la frustración. El hilo que se enreda, el pedal que se acelera, el patrón que no encaja, la pieza que se descose y hay que repetir.'),
      p('Pero en algún punto, casi sin avisar, llega el primer pequeño logro. La primera costura recta. La primera pieza que toma forma. La primera vez que alguien resuelve un problema él solo. Y ahí, de repente, lo imposible se vuelve posible.'),
      p('La memoria del proyecto recoge esa evolución con números: el paso del manejo básico de herramientas a la ejecución de patrones complejos, mangas, cuellos, bolsillos y acabados de alta precisión. Pero hay una evolución que ningún informe puede capturar del todo.'),
      p('Es ese instante en que un chico mira lo que ha hecho, sonríe y piensa: “Esto lo he hecho yo”. Porque la autoestima no se construye con palabras bonitas, se construye con experiencia además de hechos concretos que te demuestran que eres capaz.'),
      h2('Juventud y oportunidades: un desafío estructural'),
      p('Este tipo de experiencias no son un lujo, son una necesidad, sobre todo si miramos el contexto. Según la Organización Internacional del Trabajo (OIT), el 20,4% de los jóvenes del mundo no estudiaba ni trabajaba ni estaba en formación en 2023. Estaban fuera. Sin red. Sin rumbo. Son los llamados jóvenes NEET.'),
      p('En la Unión Europea, la cifra general es del 11%, pero entre los 20 y los 24 años sube al 12,8%. Y el 24,2% de los jóvenes europeos de 15 a 29 años está en riesgo de pobreza o exclusión social.'),
      p('Según el Informe Juventud en España 2024, con datos del INE (2023). En España viven más de 1,6 millones de jóvenes de entre 15 y 29 años nacidos en el extranjero. Representan el 21,8 % de la población joven de esa edad.'),
      p('Detrás de esta cifra hay personas con historias, capacidades, conocimientos y potencialidades diferentes. Un proyecto de vida en suspenso.'),
      p('No basta con dar ayudas puntuales, el cambio real exige crear oportunidades sostenidas de aprender, participar y, sobre todo, construir autonomía.'),
      h2('Más que un taller: un espacio de transformación'),
      p('En la Fundación Masara Karuna lo abordamos con una metodología concreta, sin dar espacio a la improvisación, el diseño, acompañamiento profesional y la evaluación constante hacen parte de este proceso.'),
      p('Con esos preceptos, el proyecto se ejecutó al 100%: 16 sesiones, 42 horas de acompañamiento, una asistencia media del 69,1%. Y, sobre todo, un impacto que trascendió lo técnico.'),
      p('Porque no se trata de decir que la creatividad lo cura todo, sería ingenuo. La exclusión social, los procesos migratorios y la salud mental son problemas complejos, con múltiples capas, pero hay evidencia sólida, avalada por la Organización Mundial de la Salud (OMS) tras revisar más de 3.000 estudios, de que las actividades artísticas y creativas favorecen el bienestar, la expresión emocional y la interacción social, especialmente en contextos de vulnerabilidad.'),
      p('Eso sí, con una condición: la actividad no es la metodología, lo que marca la diferencia es el rigor con que se diseña, se aplica y se evalúa. Sin eso, es un taller. Con eso, es una intervención social.'),
      h2('Una chaqueta que cuenta una historia'),
      p('En este proyecto, la costura fue el medio para trabajar varias dimensiones a la vez.'),
      lista(
        'Competencias técnicas: sólidas, transferibles, reales.',
        'Autonomía: tareas cada vez más complejas, asumidas con criterio propio.',
        'Autoestima: no regalada, sino ganada con cada puntada.',
        'Identidad: un espacio para conectar con el origen y proyectar el futuro.',
        'Comunidad: aprender juntos, compartir dificultades y celebrar los logros ajenos.',
      ),
      p('Y todo eso culminó en la confección de una Chaqueta como trofeo. Una prenda que no era un simple ejercicio, era una pieza cargada de simbolismo; Cada chaqueta incorporaba elementos de la historia personal de su creador, de sus raíces y de sus metas. Era, en esencia, un relato textil.'),
      p('Porque integrarse no debería significar desaparecer, esta es una premisa que nos parece fundamental.'),
      h2('El verdadero estereotipo que hay que derribar'),
      p('Quizá el prejuicio más dañino no sea que coser sea cosa de mujeres. Eso es un cliché, y se desmonta con hechos. El prejuicio más profundo es otro: creer que una persona en situación de vulnerabilidad es, ante todo, una persona definida por lo que le falta.'),
      p('Cuando miramos solo carencias, dejamos de ver capacidades, cuando etiquetamos, perdemos de vista a la persona y la persona, antes que cualquier etiqueta, tiene la capacidad de:'),
      lista('Aprender.', 'Crear.', 'Equivocarse y mejorar.', 'Trabajar.', 'Construir comunidad.'),
      p('Una intervención social de calidad no se limita a gestionar la emergencia debe ser capaz de reconocer, activar y proyectar ese potencial.'),
      h2('Los números detrás de la experiencia'),
      p('Los datos del proyecto son positivos: evolución emocional favorable en el 80% de los indicadores analizados; avances en autoestima, cohesión grupal y proyección de futuro; mejora sostenida en la autonomía técnica.'),
      p('Pero no nos engañemos: doce participantes no resuelven la exclusión juvenil, eso no es realista, lo que sí demuestra esta experiencia es que una metodología creativa, estructurada y acompañada puede generar resultados observables en un grupo concreto.'),
      p('Y eso es exactamente lo que necesita la innovación social: probar - evaluar - aprender - mejorar - compartir.'),
      h2('Una máquina, muchas puertas'),
      p('Una máquina de coser, en el contexto adecuado, puede ser mucho más que una herramienta. Puede ser:'),
      lista(
        'Una oportunidad real de aprendizaje.',
        'Un espacio seguro para crear relaciones.',
        'Una experiencia directa de autonomía.',
        'Una vía para recuperar la confianza.',
        'Un punto de partida para imaginar otro futuro.',
      ),
      p('Eso fue lo que vimos, no solo a un grupo de chicos aprendiendo a coser, vimos a jóvenes descubriendo que podían aprender y eso, en realidad, lo cambia todo.'),
      h2('La pregunta que nos queda'),
      p('Esta experiencia nos deja una pregunta abierta, que trasciende el oficio: ¿Qué capacidades estamos dejando de ver cuando diseñamos proyectos sociales sólo desde las necesidades?'),
      p('En Fundación Masara Karuna queremos seguir explorando esa pregunta. Con creatividad, con acompañamiento, con participación comunitaria y, sobre todo, con alianzas estratégicas con empresas, administraciones, entidades sociales y personas que compartan una visión clara:'),
      p('La inclusión va más allá de ayudar a superar dificultades puntuales, es co-crear las condiciones para que cada persona desarrolle su máximo potencial. La transformación social no ocurre cuando hacemos cosas para las personas, empieza cuando logramos construir procesos con ellas.'),
      p('La historia de estos chicos no termina con una chaqueta, esa fue solo una parte del camino, lo trascendental fue lo que descubrieron mientras la hacían:'),
      lista(
        'Que aprender siempre es posible.',
        'Que equivocarse no es fracasar.',
        'Que pedir ayuda también es avanzar.',
        'Que, con oportunidades reales, todos podemos construir un futuro diferente.',
      ),
      p('El cambio no llega de golpe. Se construye día a día. Puntada a puntada.'),
      h2('¿Y tú, qué crees?'),
      p('Nos gustaría mucho conocer tu opinión.'),
      lista(
        '¿Y si en el Tercer Sector dejáramos de mirar primero lo que falta y empezáramos por reconocer todo lo que ya existe dentro del ser?',
        '¿Cómo podemos, desde nuestras organizaciones y empresas, fomentar espacios que pongan el potencial de las personas en el centro?',
      ),
      h2('Fuentes'),
      lista(
        'Organización Internacional del Trabajo (OIT) – Datos sobre juventud, empleo y situación NEET: 20,4% de jóvenes del mundo fuera del empleo, educación o formación en 2023.',
        'Eurostat – 11% de jóvenes de 15-29 años en situación NEET en la UE en 2025; 12,8% entre 20-24 años.',
        'Eurostat – 24,2% de jóvenes de 15-29 años en riesgo de pobreza o exclusión social en la UE en 2025.',
        'Organización Mundial de la Salud (OMS) – Revisión de más de 3.000 estudios sobre artes y salud.',
        'Fuentes internas – Fundación Masara Karuna. Memoria técnica final. Proyecto Costura Terapéutica para Jóvenes.',
        'INJUVE: Informe Juventud en España 2024, con datos del INE (2023).',
      ),
    ],
  },
  {
    slug: 'arte-transformacion-social-bienestar-emocional',
    wixId: 'cedcabc1-49ee-436f-aa47-cbe39e613660',
    fecha: '2026-04-30',
    titulo: 'Cómo el arte impulsa la transformación social y el bienestar emocional',
    resumen:
      'Exploramos el poder del arte como herramienta para fomentar el cambio social, la inclusión y el desarrollo comunitario en diversos contextos.',
    imagen: '/img/actualidad/arte-transformacion-social.png',
    publicada: true,
    cuerpo: [
      p('El arte, en sus múltiples expresiones, ha demostrado ser una poderosa herramienta para la transformación social. Desde murales comunitarios que narran historias de resiliencia hasta talleres de teatro que empoderan a grupos marginados, las prácticas artísticas ofrecen espacios seguros para la expresión, el diálogo y la construcción de identidades colectivas. Este artículo profundiza en cómo el arte puede catalizar el cambio, promover la empatía y fortalecer el tejido social, abordando temas como la justicia social, la igualdad y la sostenibilidad a través de la creatividad.'),
    ],
  },
  {
    slug: 'apoyo-emocional-jovenes-vulnerables',
    wixId: '2b711e19-f947-4e3b-9343-ea493e9c8e46',
    fecha: '2026-04-30',
    titulo: 'La importancia del apoyo emocional en jóvenes en situación vulnerable',
    resumen:
      'Analizamos la importancia del apoyo emocional y las estrategias efectivas para acompañar a jóvenes que enfrentan situaciones de vulnerabilidad.',
    imagen: '/img/actualidad/apoyo-emocional-jovenes.png',
    publicada: true,
    cuerpo: [
      p('Los jóvenes en situación de vulnerabilidad a menudo enfrentan desafíos significativos que impactan su bienestar emocional y desarrollo. Este artículo subraya la necesidad crítica de programas de apoyo emocional que les proporcionen herramientas para gestionar el estrés, construir resiliencia y desarrollar habilidades sociales. Se exploran diferentes enfoques, desde la terapia individual y grupal hasta mentorías y actividades recreativas, destacando cómo estas intervenciones pueden marcar una diferencia sustancial en la vida de los jóvenes, ayudándoles a superar adversidades y a construir un futuro más prometedor.'),
    ],
  },
  {
    slug: 'como-colaborar-fundacion-social-barcelona',
    wixId: '378b6ddc-84dd-4aba-b3f8-b63c555793d8',
    fecha: '2026-04-30',
    titulo: 'Cómo colaborar con una fundación social en Barcelona: guía práctica',
    resumen:
      'Guía práctica para individuos y empresas interesados en apoyar causas sociales en Barcelona a través de la colaboración con fundaciones locales.',
    imagen: '/img/actualidad/colaborar-fundacion-barcelona.jpg',
    publicada: true,
    cuerpo: [
      p('Barcelona es una ciudad vibrante con una fuerte red de fundaciones sociales que trabajan incansablemente para mejorar la vida de sus ciudadanos. Si estás buscando cómo contribuir, ya sea como voluntario, donante o a través de alianzas corporativas, este artículo te ofrece una guía completa. Detallamos los pasos para identificar la fundación adecuada según tus intereses, las diferentes formas de colaboración (desde donaciones económicas hasta voluntariado de habilidades) y los beneficios de involucrarse en el tejido social de la ciudad. Descubre cómo tu apoyo puede generar un impacto positivo y duradero en la comunidad barcelonesa.'),
    ],
  },
  {
    slug: 'beneficios-fiscales-donar-fundacion-espana',
    wixId: 'd3a184fb-e3ad-4e3e-be8a-44e6dff5c0ce',
    fecha: '2026-04-30',
    titulo: 'Beneficios fiscales de donar a una fundación en España',
    resumen:
      'Información clave sobre las ventajas fiscales para particulares y empresas que realizan donaciones a fundaciones y ONGs en España.',
    imagen: '/img/actualidad/beneficios-fiscales.jpg',
    publicada: true,
    cuerpo: [
      p('Donar a una fundación no solo es un acto de generosidad, sino que en España también conlleva importantes beneficios fiscales tanto para personas físicas como jurídicas. Este artículo desglosa la normativa vigente, explicando cómo las donaciones pueden traducirse en deducciones en el IRPF (Impuesto sobre la Renta de las Personas Físicas) y en el Impuesto de Sociedades. Se abordan los requisitos para aplicar estas deducciones, los límites establecidos y la documentación necesaria para justificar las aportaciones. Conocer estos incentivos puede motivar a más individuos y empresas a apoyar causas sociales, maximizando el impacto de su contribución.'),
    ],
  },

  // ---- Ocultas: noticias de ejemplo de la plantilla con datos que no son de la Fundación ----
  {
    slug: 'programa-futuro-brillante',
    wixId: 'c41fcd39-ff40-40b3-a380-4bfdd080c710',
    fecha: '2024-07-20',
    titulo: "Lanzamiento del Programa 'Futuro Brillante' para Jóvenes Talentos",
    resumen:
      "La fundación se complace en anunciar el lanzamiento de su nuevo programa educativo, 'Futuro Brillante', diseñado para potenciar las habilidades de jóvenes en riesgo de exclusión social.",
    imagen: '/img/actualidad/futuro-brillante.png',
    publicada: false,
    cuerpo: [
      p("El programa 'Futuro Brillante' es una iniciativa integral que busca ofrecer oportunidades de desarrollo académico y profesional a jóvenes de entre 16 y 22 años. A través de talleres de formación, mentorías personalizadas y acceso a recursos tecnológicos, esperamos empoderar a la próxima generación de líderes. La primera fase del programa comenzará en septiembre de 2024, con plazas limitadas. Invitamos a todos los interesados a visitar nuestra sección de programas para más información y requisitos de inscripción."),
    ],
  },
  {
    slug: 'campana-manos-unidas',
    wixId: '6aad9e0f-4b40-4fd0-b17c-6fbc95b03540',
    fecha: '2024-07-18',
    titulo: "Éxito Rotundo en la Campaña Anual de Recaudación de Fondos 'Manos Unidas'",
    resumen:
      "Gracias al apoyo incondicional de nuestra comunidad, la campaña 'Manos Unidas' ha superado todas las expectativas, recaudando fondos vitales para nuestros proyectos sociales.",
    imagen: '/img/actualidad/manos-unidas.png',
    publicada: false,
    cuerpo: [
      p("La campaña 'Manos Unidas', que concluyó el pasado 15 de julio, ha sido un testimonio del poder de la solidaridad. Hemos logrado recaudar un total de 150,000 euros, que serán destinados íntegramente a la expansión de nuestros programas de alimentación y vivienda para familias vulnerables. Queremos expresar nuestro más sincero agradecimiento a cada donante, voluntario y colaborador que hizo posible este éxito. Su generosidad nos permite seguir marcando una diferencia real en la vida de muchas personas."),
    ],
  },
  {
    slug: 'alianza-tecnologia-para-todos',
    wixId: 'b95e47ac-c0f2-4e60-9ca2-9300a6188c8c',
    fecha: '2024-07-15',
    titulo: "Nueva Alianza Estratégica con 'Tecnología para Todos' para la Inclusión Digital",
    resumen:
      "Hemos firmado un acuerdo de colaboración con la ONG 'Tecnología para Todos' para impulsar la alfabetización digital en comunidades desfavorecidas.",
    imagen: '/img/actualidad/tecnologia-para-todos.png',
    publicada: false,
    cuerpo: [
      p("Esta emocionante alianza permitirá a nuestra fundación ampliar su alcance en el ámbito de la inclusión digital. Junto a 'Tecnología para Todos', implementaremos centros de acceso a internet y ofreceremos cursos gratuitos de informática básica y avanzada en varias localidades. El objetivo es reducir la brecha digital y proporcionar herramientas esenciales para el desarrollo personal y profesional. Los primeros centros piloto se inaugurarán en octubre de este año."),
    ],
  },
  {
    slug: 'historia-de-maria',
    wixId: '26111fe0-34e3-400b-bb08-540ae0b08b5c',
    fecha: '2024-07-12',
    titulo: 'Testimonio: La Historia de María y Cómo Encontró un Nuevo Comienzo',
    resumen:
      'Conoce la inspiradora historia de María, una de nuestras beneficiarias, quien gracias al apoyo de la fundación ha logrado reconstruir su vida y encontrar un empleo estable.',
    imagen: '/img/actualidad/historia-de-maria.png',
    publicada: false,
    cuerpo: [
      p('María llegó a nuestra fundación hace un año, enfrentando una situación de gran vulnerabilidad. A través de nuestro programa de apoyo integral, que incluye asesoramiento psicológico, formación laboral y ayuda para la búsqueda de empleo, María ha logrado superar sus desafíos. Hoy, trabaja como asistente administrativa y es un ejemplo de resiliencia y determinación. Su historia nos motiva a seguir trabajando cada día para ofrecer esperanza y oportunidades a quienes más lo necesitan.'),
    ],
  },
  {
    slug: 'informe-anual-impacto-2023',
    wixId: 'f9f23da4-f1ef-4401-a13b-6d4041a35795',
    fecha: '2024-07-11',
    titulo: 'Informe Anual de Impacto 2023: Un Año de Transformación y Crecimiento',
    resumen:
      'Presentamos nuestro informe anual de impacto, detallando los logros, desafíos y el progreso de nuestros programas durante el año 2023.',
    imagen: '/img/actualidad/informe-anual-2023.png',
    publicada: false,
    cuerpo: [
      p('El Informe Anual de Impacto 2023 resume un año de arduo trabajo y dedicación. En él, destacamos cómo nuestros programas han beneficiado a más de 5,000 personas, la expansión de nuestras iniciativas en nuevas regiones y el fortalecimiento de nuestras alianzas estratégicas. También abordamos los desafíos enfrentados y nuestras proyecciones para el futuro. Invitamos a todos nuestros colaboradores y al público en general a descargar el informe completo desde nuestra página web para conocer en detalle el impacto de su apoyo.'),
    ],
  },
  {
    slug: 'unete-equipo-voluntarios',
    wixId: '6305a8c7-6497-4b96-a3c0-a35637978f84',
    fecha: '2024-07-08',
    titulo: '¡Únete a Nuestro Equipo de Voluntarios! Tu Ayuda Hace la Diferencia',
    resumen:
      'Estamos buscando personas comprometidas y apasionadas que deseen dedicar su tiempo y talento a nuestras causas. ¡Conviértete en voluntario!',
    imagen: '/img/actualidad/unete-voluntarios.png',
    publicada: false,
    cuerpo: [
      p('El voluntariado es el corazón de nuestra fundación. Si tienes ganas de contribuir a la comunidad, aprender nuevas habilidades y conocer gente increíble, te invitamos a unirte a nuestro equipo. Ofrecemos diversas oportunidades de voluntariado, desde apoyo en eventos y campañas hasta mentorías y asistencia en nuestros programas diarios. No se requiere experiencia previa, solo ganas de ayudar. Visita nuestra sección de voluntariado para conocer las vacantes disponibles y cómo puedes inscribirte.'),
    ],
  },

  // ---- Ocultas: duplicados más antiguos de las noticias publicadas ----
  {
    slug: 'beneficios-fiscales-donar-fundacion-espana-2024',
    wixId: 'acbb636a-4c91-4d98-8a0a-10444073ce80',
    fecha: '2024-01-10',
    titulo: 'Beneficios fiscales de donar a una fundación en España',
    resumen:
      'Descubre las ventajas fiscales para particulares y empresas al realizar donaciones a fundaciones y ONGs en España, fomentando la solidaridad.',
    imagen: '/img/actualidad/beneficios-fiscales-2.png',
    publicada: false,
    cuerpo: [
      p('Donar a una fundación en España no solo es un acto de solidaridad, sino que también conlleva importantes beneficios fiscales tanto para personas físicas como jurídicas. La legislación española contempla deducciones en el Impuesto sobre la Renta de las Personas Físicas (IRPF) y en el Impuesto sobre Sociedades para las donaciones realizadas a entidades sin ánimo de lucro declaradas de utilidad pública. Estas deducciones varían en porcentaje y límites, incentivando la participación ciudadana y empresarial en el sostenimiento de proyectos sociales. Es recomendable informarse sobre la normativa vigente y los requisitos específicos para poder aplicar estas ventajas fiscales, maximizando así el impacto de la donación.'),
    ],
  },
  {
    slug: 'como-colaborar-fundacion-social-barcelona-2023',
    wixId: '21265dee-14bb-4361-b807-2d768a87af6a',
    fecha: '2023-12-01',
    titulo: 'Cómo colaborar con una fundación social en Barcelona',
    resumen:
      'Guía práctica sobre las diferentes formas en que individuos y empresas pueden contribuir al trabajo de las fundaciones sociales en Barcelona.',
    imagen: '/img/actualidad/colaborar-fundacion-barcelona-2.png',
    publicada: false,
    cuerpo: [
      p('Colaborar con una fundación social en Barcelona es una excelente manera de contribuir al bienestar de la comunidad y apoyar causas importantes. Existen múltiples vías para hacerlo, desde el voluntariado, ofreciendo tiempo y habilidades, hasta la realización de donaciones económicas puntuales o periódicas. Las empresas pueden participar a través de programas de responsabilidad social corporativa, patrocinios o donaciones en especie. Es fundamental investigar y elegir una fundación cuya misión y valores se alineen con los propios, asegurándose de que su trabajo tenga un impacto real y transparente en la sociedad barcelonesa. Cada contribución, grande o pequeña, marca una diferencia significativa.'),
    ],
  },
  {
    slug: 'apoyo-emocional-jovenes-vulnerables-2023',
    wixId: '32b8534b-e8d7-4f23-a96e-2188aef4e0d0',
    fecha: '2023-11-15',
    titulo: 'Apoyo emocional para jóvenes en situación vulnerable',
    resumen:
      'Analizamos la importancia del soporte emocional y las estrategias efectivas para acompañar a jóvenes que enfrentan situaciones de vulnerabilidad.',
    imagen: '/img/actualidad/apoyo-emocional-jovenes-2.png',
    publicada: false,
    cuerpo: [
      p('Los jóvenes en situación de vulnerabilidad a menudo enfrentan desafíos significativos que impactan su bienestar emocional y desarrollo. Proporcionar un apoyo emocional adecuado es crucial para ayudarles a construir resiliencia, desarrollar habilidades de afrontamiento y fomentar una autoestima saludable. Esto incluye el acceso a terapias psicológicas, programas de mentoría, espacios seguros para la expresión y actividades que promuevan la conexión social. Las fundaciones y organizaciones sociales juegan un papel vital en la implementación de estos programas, ofreciendo un entorno de confianza y recursos especializados que permiten a los jóvenes superar adversidades y construir un futuro más prometedor.'),
    ],
  },
  {
    slug: 'como-ayuda-el-arte-transformacion-social',
    wixId: 'e9378108-7336-4fdb-b4ef-47e6d820c2b4',
    fecha: '2023-10-26',
    titulo: 'Cómo ayuda el arte en procesos de transformación social',
    resumen:
      'Exploramos el poder del arte como herramienta para fomentar el cambio social, la inclusión y el desarrollo comunitario en diversos contextos.',
    imagen: '/img/actualidad/arte-transformacion-social-2.png',
    publicada: false,
    cuerpo: [
      p('El arte, en sus múltiples expresiones, ha demostrado ser una poderosa herramienta para la transformación social. Desde el teatro comunitario hasta los murales urbanos, las prácticas artísticas pueden generar espacios de diálogo, reflexión crítica y empoderamiento. Al involucrar a individuos y comunidades en procesos creativos, el arte facilita la expresión de identidades, la superación de traumas y la construcción de narrativas colectivas que impulsan el cambio. En contextos de vulnerabilidad, el arte ofrece una vía para la resiliencia, la cohesión social y la reivindicación de derechos, convirtiéndose en un catalizador esencial para el desarrollo humano y la justicia social.'),
    ],
  },

  // ---- Ocultas: relleno de plantilla sin relación con la Fundación ----
  ...([
    ['energias-renovables', 'bf90cbce-d46f-49b0-9b42-7354049db602', '2023-10-26', 'Innovación en Energías Renovables: El Futuro Sostenible', 'energias-renovables.png'],
    ['energia-solar', '661b4a3c-487e-4c7a-b82f-8971ec1a8d62', '2023-10-26', 'Innovación en Energía Solar: Nuevos Paneles Fotovoltaicos de Alta Eficiencia', 'energia-solar.png'],
    ['criptomonedas-2023', 'dc81c840-d769-4515-b9c4-87d2a5690fb8', '2023-10-25', 'Guía Completa para Invertir en Criptomonedas en 2023', 'criptomonedas.png'],
    ['ia-medicina-moderna', 'c52252d4-ee9f-41bc-9369-99ce7b2714e8', '2023-10-25', 'El Impacto de la Inteligencia Artificial en la Medicina Moderna', 'ia-medicina.png'],
    ['ia-medicina-moderna-2', 'a3518d00-032e-4b1c-a3a5-c18d1e5e4f2a', '2023-10-24', 'El Impacto de la Inteligencia Artificial en la Medicina Moderna', 'ia-medicina-2.png'],
    ['tendencias-viaje-2024', '2d46005c-455f-4c27-ab30-412fe194db47', '2023-10-24', 'Tendencias de Viaje para 2024: Destinos Sostenibles y Experiencias Inmersivas', 'tendencias-viaje.png'],
    ['turismo-sostenible', '2b034752-d8a7-4473-bab8-ddf5798a9ef9', '2023-10-23', 'Turismo Sostenible: Viajar con Conciencia y Respeto', 'turismo-sostenible.png'],
    ['futuro-trabajo-remoto', 'd78b6822-016d-4628-b18d-06fa5cc632fd', '2023-10-23', 'El Futuro del Trabajo Remoto: Desafíos y Oportunidades para las Empresas', 'trabajo-remoto.png'],
  ] as const).map(([slug, wixId, fecha, titulo, img]) => ({
    slug,
    wixId,
    fecha,
    titulo,
    resumen: '',
    imagen: `/img/actualidad/${img}`,
    publicada: false,
    cuerpo: [],
  })),
]

export const noticiasPublicadas = noticias
  .filter((n) => n.publicada)
  .sort((a, b) => b.fecha.localeCompare(a.fecha))

export function noticiaPorSlug(slug: string) {
  return noticiasPublicadas.find((n) => n.slug === slug)
}

export function formatearFecha(iso: string) {
  return new Date(iso + 'T12:00:00').toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

/** Encuadre de la portada: un logo se ve entero y con aire; una foto llena el hueco. */
export function encuadrePortada(src: string) {
  return src.includes('/colaboradores/') ? 'object-contain p-[14%]' : 'object-cover'
}
