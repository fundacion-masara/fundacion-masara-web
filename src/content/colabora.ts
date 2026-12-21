export const colabora = {
  titulo: 'Participa en Masara',
  // Rediseño (diciembre 2026): fotos reales de la Fundación en lugar de las de banco de imágenes.
  imagen: '/img/programas/territorio-creativo.png',
  alt: 'Una persona apoya la mano en el hombro de otra, en señal de acompañamiento',
  pestanas: [
    { id: 'voluntariado', texto: 'Sé Voluntario' },
    { id: 'empresas', texto: 'Alianzas con Empresas' },
    { id: 'centro-educativo', texto: 'Centro Educativo' },
    { id: 'entidad', texto: 'ONG o institución' },
  ],
  voluntariado: {
    titulo: 'Comparte tu tiempo o tus conocimientos.',
    texto:
      '¿Te gustaría ayudar en un taller, preparar un encuentro o colaborar desde casa? Dinos qué te gusta hacer y cuándo tienes tiempo. Buscaremos contigo una tarea que encaje.',
    modalidades: [
      { titulo: 'Voluntariado presencial', texto: 'Ayuda al equipo a preparar los materiales o a acompañar al grupo durante una actividad.' },
      { titulo: 'Voluntariado puntual', texto: 'Si solo tienes un día libre, pregunta por las próximas actividades.' },
    ],
  },
  empresas: {
    titulo: 'Apoya un proyecto desde tu empresa.',
    texto:
      'Podemos acordar qué proyecto apoyar, qué recursos hacen falta y cómo revisar los resultados con tu equipo.',
    modalidades: [
      { titulo: 'Patrocinio', texto: 'Ayuda a financiar un taller o un programa.' },
      { titulo: 'Donación en especie', texto: 'Antes de enviar materiales o equipos, consulta qué necesitan los talleres.' },
      { titulo: 'Proyecto compartido', texto: 'Diseñemos una actividad que encaje en el plan de responsabilidad social de tu empresa.' },
    ],
  },
  // Confirmado por la Fundación (17/12/2026): testimonios reales y con permiso.
  testimonios: {
    titulo: 'Lo que dicen nuestros colaboradores',
    lista: [
      {
        texto:
          'Colaborar con esta organización ha transformado la forma en que nuestra empresa entiende el impacto social. Sus proyectos son inspiradores y medibles.',
        nombre: 'María García',
        rol: 'Directora de RSE, TechCorp España',
      },
      {
        texto:
          'La profesionalidad y dedicación del equipo es excepcional. Hemos visto resultados reales en las comunidades donde trabajamos juntos.',
        nombre: 'Carlos López',
        rol: 'CEO, Fundación Sostenible',
      },
    ],
  },
  centroEducativo: {
    titulo: 'Un taller para tu clase',
    texto:
      'Cuéntanos qué edades tiene el alumnado y qué queréis trabajar. Podemos preparar una actividad para una jornada o un proyecto que dure varias sesiones.',
    puntos: [
      'Proyectos educativos adaptados a cada etapa',
      'Campañas de sensibilización en el aula',
      'Actividades solidarias y voluntariado estudiantil',
    ],
    imagen: '/img/programas/aula-masara.jpg',
    nota: 'Clase de costura en Aula Masara',
    alt: 'Un alumno de espaldas cose en un aula taller con máquinas de coser',
  },
  entidad: {
    titulo: 'ONG e instituciones',
    subtitulo: 'Preparemos un proyecto para tu comunidad.',
    parrafos: [
      'Si trabajas en una asociación, una fundación o una administración pública, conoces de cerca las necesidades de tu comunidad. Cuéntanos qué habéis probado y qué os gustaría hacer ahora.',
      'Podemos adaptar un taller, formar a vuestro equipo o diseñar un programa juntos. Para empezar, indícanos el municipio, el tamaño del grupo y las fechas que tenéis en mente.',
    ],
  },
  fiscal: {
    titulo: '¿Puedes deducir tu aportación?',
    texto:
      'Escríbenos antes de hacer la aportación si necesitas saber qué requisitos se aplican o cómo pedir un certificado.',
    puntos: [
      'Información sobre los requisitos de deducción fiscal',
      'Consulta cómo solicitar el certificado de donación',
      'Pregúntanos cómo usamos los fondos',
    ],
    imagen: '/img/actualidad/beneficios-fiscales.jpg',
    nota: 'Bolsitas de tela de Masara',
    alt: 'Bolsitas de tela estampada con la etiqueta de Masara',
  },
}
