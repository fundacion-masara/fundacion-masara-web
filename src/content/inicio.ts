export const inicio = {
  hero: {
    // El titular largo se partió en dos: titular y frase (rediseño Hallmark, diciembre 2026).
    titulo: 'Educamos, creamos y acompañamos.',
    frase: 'En nuestros talleres puedes aprender a coser, crear con otras personas o ganar confianza al usar el móvil.',
    texto:
      'Queremos que aprender algo nuevo esté al alcance de todos, a cualquier edad.',
    imagen: '/img/programas/escuela-oficios-taller.jpg',
    nota: 'Una sesión de la Escuela de Oficios Creativos',
    alt: 'Una educadora da una sesión a un grupo de personas mayores sentadas alrededor de una mesa en forma de U',
  },
  quienes: {
    // Antes era una imagen con el texto escrito a mano; ahora es un título de verdad.
    titulo: 'El arte de transformar vidas',
    // El rótulo escrito a mano de la Fundación (el texto de arriba es su versión para lectores de pantalla).
    rotulo: '/img/inicio/foto-quienes.png',
    parrafos: [
      'Somos una fundación social nacida en Barcelona. Trabajamos con escuelas y entidades del barrio para acercar la formación a quienes encuentran más dificultades para acceder a ella.',
      'En un mismo taller, una persona puede estar dando su primera puntada y otra enseñando un truco que aprendió en casa. Las dos tienen algo que aportar.',
    ],
    cita: 'Aquí también aprendemos de ti.',
  },
  modeloDual: {
    titulo: 'Cómo trabajamos',
    subtitulo: 'Escuchamos a quienes van a participar y preparamos cada taller con las organizaciones que conocen al grupo.',
    lineas: [
      {
        titulo: 'Con ONG e instituciones',
        parrafos: [
          'Partimos de lo que ya ha hecho la entidad y de lo que conoce del grupo.',
          'Juntos acordamos qué aprender, cómo organizar las sesiones y qué resultados revisar.',
        ],
        cita: 'Cada proyecto comienza con una conversación.',
        puntos: [
          'Conocemos al grupo',
          'Acordamos objetivos',
          'Preparamos las sesiones',
          'Revisamos los resultados',
        ],
      },
      {
        titulo: 'En los talleres',
        parrafos: [
          'En los talleres hay personas de distintas edades y experiencias. Adaptamos las actividades para que cada participante pueda seguirlas a su ritmo.',
        ],
        cita: 'Compartir lo que sabes es otra forma de aprender.',
        puntos: [
          'Partimos de lo que ya sabes',
          'Practicamos paso a paso',
          'Resolvemos dudas en grupo',
          'Respetamos tu ritmo',
        ],
      },
    ],
  },
  innovacion: {
    titulo: 'Qué hacemos en los talleres',
    texto:
      'A veces empezamos con un retal de tela. Otras, con una pregunta sobre cómo proteger los datos del móvil. Lo que aprendemos en grupo sirve también fuera del aula.',
    ejes: [
      { nombre: 'Arte', texto: 'Expresar una idea con imágenes y materiales', foto: '/img/programas/crear-para-sanar.png', encuadre: '45% 60%', alt: 'Una persona escribe en un cuaderno durante un taller' },
      { nombre: 'Apoyo mutuo', texto: 'Pedir ayuda y compartir lo que sabes', foto: '/img/programas/territorio-creativo.png', encuadre: '45% 50%', alt: 'Una mano apoyada en el hombro de otra persona, en gesto de apoyo' },
      { nombre: 'Tecnología', texto: 'Usar el móvil con seguridad', foto: '/img/programas/masara-lab.png', encuadre: '20% 100%', alt: 'Un grupo de personas mayores sentadas alrededor de una mesa mira una pantalla' },
    ],
  },
  seParte: {
    titulo: '¿Cómo quieres participar?',
    subtitulo: 'Puedes venir como voluntario o proponer una actividad desde tu organización.',
    opciones: [
      { titulo: 'Entidad', texto: 'Cuéntanos qué necesita el grupo con el que trabajas.', href: '/colabora#entidad' },
      { titulo: 'Empresa', texto: 'Patrocina un proyecto o aporta materiales para los talleres.', href: '/colabora#empresas' },
      { titulo: 'Centro educativo', texto: 'Prepara con nosotros una actividad para tu clase.', href: '/colabora#centro-educativo' },
      { titulo: 'Voluntariado', texto: 'Comparte lo que sabes o ayuda a preparar una actividad.', href: '/colabora#voluntariado' },
    ],
  },
  apoya: {
    titulo: 'Apoya los talleres',
    subtitulo: 'Tu aportación nos ayuda a dar continuidad a los proyectos.',
  },
}
