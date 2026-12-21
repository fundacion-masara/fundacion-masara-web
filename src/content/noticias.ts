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
    titulo: 'Veinte jóvenes aprenden costura con Superacció',
    resumen:
      'Cada martes, veinte jóvenes del proyecto de Superacció que afrontan situaciones de vulnerabilidad se reúnen en ESPAI con tres acompañantes para aprender a coser.',
    imagen: '/img/actualidad/costura-jovenes-superaccio.jpg',
    imagenAlt: 'Manos cortando tela con unas tijeras durante una sesión de costura',
    publicada: true,
    etiquetas: ['Juventud', 'Costura', 'Aprendizaje', 'Superaccio'],
    cuerpo: [
      p('Los martes, en ESPAI, el grupo se reúne entre telas, hilos y agujas. Los jóvenes aprenden a coser mientras trabajan en pequeños proyectos textiles.'),
      p('Cada joven llega con sus preguntas y su manera de crear. El equipo escucha y se adapta a los distintos ritmos. Coser en grupo permite practicar un oficio, expresarse y ganar confianza.'),
      p('Así entendemos el aprendizaje en la Fundación Masara Karuna. En este taller con Superacció, cada joven aporta lo que sabe hacer y va conociendo a los demás mientras trabaja.'),
      p('La fotografía y los datos de las sesiones proceden de una publicación de Fundación Masara en Instagram del 23 de noviembre de 2026.'),
    ],
  },
  {
    slug: 'cuando-un-hombre-cose',
    wixId: '1c703639-11de-444f-9d31-623b62a8b0b0',
    fecha: '2026-09-18',
    titulo: 'Cuando un hombre cose',
    resumen:
      'Durante cuatro meses, doce jóvenes llegados de distintos países de África aprendieron a coser en Madrid. Empezaron por el pedal de la máquina y terminaron confeccionando una chaqueta que contaba algo de su historia.',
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
      p('Al hablar de inclusión social solemos pensar en el acceso a la formación, al empleo, a redes de apoyo y a oportunidades. También merece la pena preguntarse qué sabe hacer ya cada persona y qué podría construir si contara con las condiciones adecuadas.'),
      p('Esa pregunta guio un proyecto de la Fundación Masara Karuna con doce jóvenes llegados de distintos países de África. Durante cuatro meses trabajaron con una máquina de coser. El psicólogo Carlos Mogollón, creador de la propuesta, y el equipo de la Fundación la adaptaron a las edades, experiencias y circunstancias del grupo.'),
      p('A través de la costura nos propusimos trabajar la autonomía, la autoestima y los vínculos. Queríamos que cada joven descubriera cómo aprende y qué posibilidades podía explorar después.'),
      h2('Aprender a usar la máquina'),
      p('Las trayectorias de los jóvenes eran distintas. Aunque en muchos países africanos hay una larga tradición de hombres dedicados a la sastrería, la mayoría del grupo nunca había usado una máquina de coser.'),
      p('Primero aprendieron a encenderla, controlar el pedal y enhebrar la aguja. Después practicaron la lectura de patrones, el corte y la unión de piezas. Equivocarse y volver a intentarlo también formó parte del aprendizaje.'),
      p('Con el tiempo, llegaron a confeccionar prendas completas por sí mismos. La pregunta que guio el taller iba más allá de los estereotipos sobre quién puede coser.'),
      { tipo: 'cita', texto: '¿Qué puede descubrir un joven sobre sus capacidades cuando prueba algo nuevo en un entorno seguro?' },
      h2('La primera costura recta'),
      p('Al principio, el hilo se enreda, el pedal se acelera o el patrón no encaja. A veces toca descoser y empezar de nuevo. Es fácil frustrarse.'),
      p('Un día sale la primera costura recta. Una pieza toma forma o alguien resuelve por sí mismo un problema que antes le costaba.'),
      p('La memoria del proyecto recoge el paso del manejo básico de las herramientas a los patrones complejos, con mangas, cuellos, bolsillos y acabados de precisión.'),
      p('Hay algo más difícil de recoger en un informe. Al mirar una prenda terminada, cada joven puede reconocer lo que ha sido capaz de hacer. Esa experiencia puede reforzar la confianza en sus capacidades.'),
      h2('El acceso al empleo y a la formación'),
      p('Según la Organización Internacional del Trabajo (OIT), en 2023 el 20,4 % de la población joven del mundo no tenía empleo ni cursaba estudios o formación. Es la situación que se identifica con las siglas inglesas NEET.'),
      p('En la Unión Europea, en 2025, el porcentaje era del 11 % entre los 15 y los 29 años y del 12,8 % entre los 20 y los 24. Ese año, el 24,2 % de las personas de 15 a 29 años estaba en riesgo de pobreza o exclusión social, según Eurostat.'),
      p('El Informe Juventud en España 2024 recoge datos del INE de 2023. En España vivían más de 1,6 millones de jóvenes de entre 15 y 29 años nacidos en el extranjero, el 21,8 % de la población de esa edad.'),
      p('El lugar de nacimiento dice poco sobre lo que sabe hacer cada joven, su historia o sus proyectos.'),
      p('Además de los apoyos puntuales, hacen falta oportunidades continuadas para aprender, participar y ganar autonomía.'),
      h2('Cómo organizamos el taller'),
      p('En la Fundación Masara Karuna diseñamos las sesiones, acompañamos al grupo con un equipo profesional y evaluamos el proceso de forma continua.'),
      p('Realizamos el 100 % de lo previsto, con 16 sesiones y 42 horas de acompañamiento. La asistencia media fue del 69,1 %. También observamos avances más allá del aprendizaje técnico.'),
      p('La exclusión social, las experiencias migratorias y la salud mental requieren una mirada atenta a cada situación. Una revisión de la Organización Mundial de la Salud (OMS) que reunió más de 3.000 estudios señala que las actividades artísticas y creativas pueden favorecer el bienestar, la expresión emocional y las relaciones sociales, también en contextos de vulnerabilidad.'),
      p('Para entender qué aporta un taller como este, importa cómo se diseña, cómo se acompaña al grupo y cómo se evalúan los resultados.'),
      h2('Una chaqueta que cuenta una historia'),
      p('A través de la costura trabajamos cinco aspectos.'),
      lista(
        'Técnica. Practicar habilidades que pueden aplicarse a otras tareas.',
        'Autonomía. Resolver tareas cada vez más complejas con criterio propio.',
        'Autoestima. Reconocer los avances en el propio trabajo.',
        'Identidad. Explorar las raíces personales y los proyectos de futuro.',
        'Comunidad. Aprender juntos, compartir dificultades y celebrar los logros del grupo.',
      ),
      p('Al final, cada joven confeccionó una chaqueta a modo de trofeo. Incorporó a la prenda elementos de su historia, sus raíces y sus metas.'),
      p('Para nosotros, formar parte de una comunidad debería permitir a cada persona conservar y expresar su identidad.'),
      h2('Qué dejamos de ver cuando etiquetamos'),
      p('La idea de que coser es cosa de mujeres sigue presente. En el trabajo social también pesa otro prejuicio, el de definir a una persona por las dificultades que atraviesa.'),
      p('Cuando solo miramos lo que falta, podemos pasar por alto lo que cada persona es capaz de hacer.'),
      lista('Aprender.', 'Crear.', 'Equivocarse y mejorar.', 'Trabajar.', 'Construir comunidad.'),
      p('Una intervención social de calidad atiende las necesidades urgentes y crea oportunidades para que cada persona desarrolle sus capacidades.'),
      h2('Qué observamos en el grupo'),
      p('El 80 % de los indicadores emocionales analizados mostró una evolución favorable. Observamos avances en autoestima, cohesión del grupo y proyección de futuro, y una mejora sostenida de la autonomía técnica.'),
      p('Estos resultados describen la experiencia de doce jóvenes. Nos permiten identificar avances en este grupo, aunque no podemos generalizarlos a toda la población joven.'),
      p('Para mejorar el programa necesitamos probar, evaluar, aprender de los resultados y compartir lo aprendido.'),
      h2('Lo que puede empezar con una máquina de coser'),
      p('En un entorno adecuado, aprender a coser puede ofrecer distintas oportunidades.'),
      lista(
        'Practicar un oficio.',
        'Relacionarse en un espacio seguro.',
        'Tomar decisiones por cuenta propia.',
        'Recuperar la confianza.',
        'Imaginar otras posibilidades de futuro.',
      ),
      p('Al cabo de cuatro meses, quienes habían empezado por enhebrar una aguja ya sabían confeccionar una prenda entera.'),
      h2('Una pregunta para quienes diseñamos proyectos'),
      p('¿Qué capacidades dejamos de ver cuando diseñamos proyectos sociales solo a partir de las necesidades?'),
      p('En la Fundación Masara Karuna queremos seguir explorando esta pregunta con quienes participan en los programas y con empresas, administraciones, entidades sociales y otras personas que compartan esta inquietud.'),
      p('Entendemos la inclusión como una tarea compartida. Junto a las personas que participan, buscamos crear las condiciones para que puedan desarrollar sus capacidades mediante la creatividad, el acompañamiento y la participación comunitaria.'),
      p('La chaqueta fue una parte de la experiencia. Mientras la confeccionaban, los jóvenes pudieron explorar otras formas de aprender.'),
      lista(
        'Se puede seguir aprendiendo.',
        'Equivocarse forma parte de la práctica.',
        'Pedir ayuda también permite avanzar.',
        'Contar con oportunidades abre nuevas opciones de futuro.',
      ),
      p('Ese aprendizaje se construye en la práctica diaria.'),
      h2('¿Qué piensas?'),
      p('Nos gustaría conocer tu experiencia.'),
      lista(
        'En el tercer sector, ¿cómo podemos empezar por reconocer lo que cada persona ya sabe y puede hacer?',
        '¿Qué podemos cambiar en nuestras organizaciones y empresas para que las personas desarrollen esas capacidades?',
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
    titulo: 'Arte, bienestar emocional y vida en comunidad',
    resumen:
      'Un mural o un taller de teatro pueden abrir un espacio para expresarse, escuchar otras experiencias y participar en la comunidad.',
    imagen: '/img/actualidad/arte-transformacion-social.png',
    publicada: true,
    cuerpo: [
      p('Un mural comunitario puede contar cómo un barrio ha afrontado una dificultad. En un taller de teatro, quienes suelen quedar al margen pueden contar su propia historia y escuchar otras voces. Cuando el grupo encuentra un espacio seguro para crear, puede hablar de lo que comparte y de lo que quiere cambiar. Así, cuestiones como la justicia social, la igualdad y la sostenibilidad se pueden abordar desde la experiencia de las personas y la empatía.'),
    ],
  },
  {
    slug: 'apoyo-emocional-jovenes-vulnerables',
    wixId: '2b711e19-f947-4e3b-9343-ea493e9c8e46',
    fecha: '2026-04-30',
    titulo: 'Cómo acompañar a jóvenes que atraviesan dificultades',
    resumen:
      'El apoyo emocional puede ayudar a jóvenes que afrontan desigualdades a manejar el estrés y a relacionarse con otras personas.',
    imagen: '/img/actualidad/apoyo-emocional-jovenes.png',
    publicada: true,
    cuerpo: [
      p('Las dificultades que atraviesa cada joven pueden afectar a cómo se siente, se desarrolla y se relaciona. El acompañamiento emocional puede ofrecer recursos para manejar el estrés, afrontar experiencias difíciles y desarrollar habilidades sociales. Según la situación, ese apoyo puede incluir terapia individual o de grupo, mentorías o actividades de ocio. Cada propuesta tiene un propósito distinto y conviene valorar con cada joven qué necesita.'),
    ],
  },
  {
    slug: 'como-colaborar-fundacion-social-barcelona',
    wixId: '378b6ddc-84dd-4aba-b3f8-b63c555793d8',
    fecha: '2026-04-30',
    titulo: 'Cómo colaborar con una fundación social en Barcelona',
    resumen:
      'Si quieres colaborar a título personal o desde tu empresa, puedes empezar por identificar qué te interesa y qué puedes aportar.',
    imagen: '/img/actualidad/colaborar-fundacion-barcelona.jpg',
    publicada: true,
    cuerpo: [
      p('En Barcelona hay una amplia red de fundaciones sociales. Para elegir una, piensa en los temas que te interesan y conoce los proyectos de las entidades que trabajan en ellos. Después valora qué encaja con tu disponibilidad. Puedes hacer una aportación económica, compartir tus conocimientos como persona voluntaria o explorar una alianza desde tu empresa. Hablar con la entidad te ayudará a saber cómo encaja tu propuesta en el trabajo que ya desarrolla en la ciudad.'),
    ],
  },
  {
    slug: 'beneficios-fiscales-donar-fundacion-espana',
    wixId: 'd3a184fb-e3ad-4e3e-be8a-44e6dff5c0ce',
    fecha: '2026-04-30',
    titulo: 'Deducciones fiscales por donar a una fundación en España',
    resumen:
      'Qué deben tener en cuenta las personas y las empresas que aportan fondos a fundaciones y ONG en España.',
    imagen: '/img/actualidad/beneficios-fiscales.jpg',
    publicada: true,
    cuerpo: [
      p('En España, algunas donaciones pueden dar derecho a una deducción. Si donas como particular, la deducción puede aplicarse en el impuesto sobre la renta de las personas físicas (IRPF). Si dona tu empresa, puede aplicarse en el impuesto sobre sociedades. Antes de contar con ella, conviene comprobar qué requisitos y límites se aplican a tu caso y qué documentación necesitas para justificar la aportación.'),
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
