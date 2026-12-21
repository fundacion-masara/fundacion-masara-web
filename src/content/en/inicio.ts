// Versión en inglés de ../inicio.ts: mantener la misma forma.
import type * as es from '../inicio'

export const inicio: typeof es.inicio = {
  hero: {
    titulo: 'We teach, create and support one another.',
    frase: 'We work to reduce inequality so people can make their own choices and take part in community life.',
    texto:
      'Some people come to our workshops to learn to sew. Others want to feel safer using their phones. We work with women, children, young people and older adults facing inequality.',
    imagen: '/img/programas/escuela-oficios-taller.jpg',
    nota: 'A session at the Escuela de Oficios Creativos',
    alt: 'An educator leads a session for a group of older people seated around a U-shaped table',
  },
  quienes: {
    titulo: 'Learning and creating together',
    rotulo: '/img/inicio/foto-quienes.png',
    parrafos: [
      'Our foundation began in Barcelona. We work with women, children and young people facing difficult circumstances. Our programmes combine education, creative work and therapeutic support.',
      'Learning takes room to ask questions, make mistakes and try again. We work with local groups and organisations to create spaces where people feel safe expressing themselves and deciding what comes next.',
    ],
    cita: 'Care starts with listening',
  },
  modeloDual: {
    titulo: 'How we work',
    subtitulo: 'We design projects with partner organisations and work directly with local groups.',
    lineas: [
      {
        titulo: 'With partner organisations',
        parrafos: [
          'Schools, associations and local councils know their communities well.',
          'Sometimes we start with an existing Masara programme. Other times we design a project from scratch with a partner. Either way, we adapt our approach to the group.',
        ],
        cita: 'We share practical methods that partner teams can use in their daily work.',
        puntos: [
          'Partnerships with local organisations',
          'Existing programmes and tailored projects',
          'Methods we share with partner teams',
          'More ways to take part in local life',
        ],
      },
      {
        titulo: 'With local groups',
        parrafos: [
          'We work with people of all ages, from children to older adults. We pay particular attention to women facing inequality.',
        ],
        cita: 'In our workshops there’s time to create, talk about how we feel and listen to other people’s experiences.',
        puntos: [
          'Activities for all ages',
          'Programmes for women facing inequality',
          'Art and emotional learning',
          'Personal growth and community participation',
        ],
      },
    ],
  },
  innovacion: {
    titulo: 'Art and emotional learning',
    texto:
      'A piece of fabric can tell a story. Sharing what they make gives people a way to express how they feel and get to know one another.',
    ejes: [
      { nombre: 'Art', texto: 'Give an idea a shape and share it.', foto: '/img/programas/crear-para-sanar.png', encuadre: '45% 60%', alt: 'A person writing in a notebook during a workshop' },
      { nombre: 'Awareness', texto: 'Notice how we feel and listen to others.', foto: '/img/programas/territorio-creativo.png', encuadre: '45% 50%', alt: 'A hand resting on another person’s shoulder in a gesture of support' },
      { nombre: 'Regeneration', texto: 'Regenerative economics and thoughtful social action.', foto: '/img/programas/masara-lab.png', encuadre: '20% 100%', alt: 'A group of older people sitting around a table, looking at a screen' },
    ],
  },
  seParte: {
    titulo: 'Get involved',
    subtitulo: 'You can take part on your own or through an organisation.',
    opciones: [
      { titulo: 'Organisation', texto: 'Have a project in mind for your social or cultural organisation? We can design it together.', href: '/colabora#entidad' },
      { titulo: 'Company', texto: 'Your company can sponsor a project or contribute materials and services.', href: '/colabora#empresas' },
      { titulo: 'School', texto: 'We adapt workshops to the ages of the pupils at your school.', href: '/colabora#centro-educativo' },
      { titulo: 'Volunteering', texto: 'You can volunteer at activities and events or contribute from home.', href: '/colabora#voluntariado' },
    ],
  },
  apoya: {
    titulo: 'Support Masara’s programmes',
    subtitulo: 'Your donation helps keep workshops and ongoing support available to participants.',
  },
}
