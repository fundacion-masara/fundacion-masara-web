export const colabora = {
  titulo: 'Cómo colaborar',
  // Rediseño (diciembre 2026): fotos reales de la Fundación en lugar de las de banco de imágenes.
  imagen: '/img/programas/territorio-creativo.png',
  alt: 'Una persona apoya la mano en el hombro de otra, en señal de acompañamiento',
  pestanas: [
    { id: 'voluntariado', texto: 'Voluntariado' },
    { id: 'empresas', texto: 'Empresas' },
    { id: 'centro-educativo', texto: 'Centros educativos' },
    { id: 'entidad', texto: 'Entidades sociales' },
  ],
  voluntariado: {
    titulo: '¿Te interesa el voluntariado?',
    texto:
      'Puedes participar en actividades y eventos o colaborar desde casa. Cuéntanos qué te gustaría hacer y de cuánto tiempo dispones.',
    modalidades: [
      { titulo: 'Voluntariado presencial', texto: 'Puedes participar junto al equipo en las actividades y los eventos solidarios.' },
      { titulo: 'Voluntariado puntual', texto: 'Puedes sumarte a una actividad concreta sin asumir un compromiso continuado.' },
    ],
  },
  empresas: {
    titulo: 'Cómo puede colaborar tu empresa',
    texto:
      'Hay varias formas de participar. Podéis patrocinar un proyecto, aportar bienes o servicios o colaborar a través de vuestro programa de responsabilidad social empresarial.',
    modalidades: [
      { titulo: 'Patrocinio', texto: 'Podéis vincular el nombre de la empresa a uno de nuestros proyectos.' },
      { titulo: 'Donación en especie', texto: 'Los talleres necesitan materiales, equipos y servicios que vuestra empresa puede aportar.' },
      { titulo: 'Responsabilidad social empresarial', texto: 'Podéis incluir la colaboración con Masara en vuestro programa de responsabilidad social.' },
    ],
  },
  // Confirmado por la Fundación (17/12/2026): testimonios reales y con permiso.
  testimonios: {
    titulo: 'Experiencias de colaboración',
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
    titulo: 'Colaboración con centros educativos',
    texto:
      'Si formas parte de una escuela, un instituto o una universidad, podemos trabajar juntos en propuestas que se adapten a vuestro alumnado.',
    puntos: [
      'Proyectos educativos para cada etapa',
      'Campañas de sensibilización en el aula',
      'Actividades solidarias y voluntariado del alumnado',
    ],
    imagen: '/img/programas/aula-masara.jpg',
    nota: 'Clase de costura en Aula Masara',
    alt: 'Un alumno de espaldas cose en un aula taller con máquinas de coser',
  },
  entidad: {
    titulo: 'Colaboración entre entidades',
    subtitulo: '¿Qué estáis trabajando en vuestro barrio?',
    parrafos: [
      'Las asociaciones, ONG y fundaciones que lleváis años en el barrio conocéis a las personas que viven en él. Nos interesa saber qué hacéis ya y dónde podría encajar nuestra experiencia.',
      'Si trabajáis desde el arte, la educación y el acompañamiento, nos gustaría conocer vuestra propuesta y pensar juntos cómo llevarla a cabo.',
    ],
  },
  fiscal: {
    titulo: '¿Puedo deducirme la donación?',
    texto:
      'Puedes consultar con la Fundación si tu aportación da derecho a una deducción y qué documentación necesitas según tu situación fiscal.',
    puntos: [
      'Requisitos para aplicar la deducción',
      'Cómo solicitar el certificado de donación',
      'Información sobre el uso de los fondos',
    ],
    imagen: '/img/actualidad/beneficios-fiscales.jpg',
    nota: 'Bolsitas de tela de Masara',
    alt: 'Bolsitas de tela estampada con la etiqueta de Masara',
  },
}
