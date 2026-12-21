export const colabora = {
  titulo: 'Colabora con nosotros',
  // Rediseño (diciembre 2026): fotos reales de la Fundación en lugar de las de banco de imágenes.
  imagen: '/img/programas/territorio-creativo.png',
  alt: 'Una persona apoya la mano en el hombro de otra, en señal de acompañamiento',
  pestanas: [
    { id: 'voluntariado', texto: 'Sé Voluntario' },
    { id: 'empresas', texto: 'Alianzas con Empresas' },
    { id: 'centro-educativo', texto: 'Centro Educativo' },
    { id: 'entidad', texto: 'Entidad' },
  ],
  voluntariado: {
    titulo: 'Ofrece tu tiempo y habilidades para transformar vidas',
    texto:
      'Ofrece tu tiempo y habilidades para apoyar nuestras iniciativas en el terreno, en eventos o desde casa. Tu ayuda es invaluable.',
    modalidades: [
      { titulo: 'Voluntariado presencial', texto: 'Acompáñanos en el terreno en nuestras actividades y eventos solidarios.' },
      { titulo: 'Voluntariado puntual', texto: 'Participa en acciones concretas sin necesidad de un compromiso continuado.' },
    ],
  },
  empresas: {
    titulo: 'Colabora con tu empresa y genera un impacto real',
    texto:
      'Colabora con tu empresa a través de patrocinios, donaciones en especie o programas de Responsabilidad Social Empresarial (RSE). Juntos podemos llegar más lejos.',
    modalidades: [
      { titulo: 'Patrocinio', texto: 'Asocia el nombre de tu empresa a nuestras iniciativas y proyectos solidarios.' },
      { titulo: 'Donación en especie', texto: 'Aporta materiales, equipos o servicios que necesitamos para nuestra labor.' },
      { titulo: 'RSE', texto: 'Integra la colaboración con nosotros en tu programa de Responsabilidad Social Empresarial.' },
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
    titulo: 'Colabora con tu Centro Educativo',
    texto:
      'Involucra a tu escuela, instituto o universidad en proyectos educativos, campañas de sensibilización y actividades solidarias. La educación es la base del cambio.',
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
    titulo: 'Colabora como entidad',
    subtitulo: 'Tejemos red con quienes ya están transformando realidades.',
    parrafos: [
      'En Masara Karuna creemos que el cambio social no se construye desde una sola organización. Otras fundaciones, ONG y asociaciones llevan años trabajando con personas, barrios y colectivos que nosotros también queremos acompañar. Por eso, en lugar de competir por los mismos espacios, preferimos sumar.',
      'Si formas parte de una entidad social y compartes nuestra mirada (el arte, la educación y el acompañamiento humano como herramientas reales de transformación), aquí tienes la puerta abierta.',
    ],
  },
  fiscal: {
    titulo: 'Ventajas Fiscales por Donar',
    texto:
      'Consulta con la Fundación si tu aportación puede tener derecho a deducción y qué documentación necesitas según tu situación tributaria.',
    puntos: [
      'Información sobre los requisitos de deducción fiscal',
      'Consulta cómo solicitar el certificado de donación',
      'Transparencia total en el uso de fondos',
    ],
    imagen: '/img/actualidad/beneficios-fiscales.jpg',
    nota: 'Bolsitas de tela de Masara',
    alt: 'Bolsitas de tela estampada con la etiqueta de Masara',
  },
}
