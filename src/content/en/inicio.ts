// Versión en inglés de ../inicio.ts: mantener la misma forma.
import type * as es from '../inicio'

export const inicio: typeof es.inicio = {
  hero: {
    titulo: 'We educate, create and support.',
    frase: 'In our workshops you can learn to sew, make things with others or feel more confident using your phone.',
    texto:
      'Everyone should have the chance to learn something new, at any age.',
    imagen: '/img/programas/escuela-oficios-taller.jpg',
    nota: 'A session at the Escuela de Oficios Creativos',
    alt: 'An educator leads a session for a group of older people seated around a U-shaped table',
  },
  quienes: {
    titulo: 'The art of transforming lives',
    rotulo: '/img/inicio/foto-quienes.png',
    parrafos: [
      'We are a social foundation based in Barcelona. We work with schools and neighbourhood organisations to reach people who face barriers to learning.',
      'In the same workshop, one person might be sewing their first stitch while another shares a tip they learnt at home. Both have something to offer.',
    ],
    cita: 'We learn from you, too.',
  },
  modeloDual: {
    titulo: 'How we work',
    subtitulo: 'We listen to the people taking part and plan each workshop with the organisations that know the group.',
    lineas: [
      {
        titulo: 'With charities and institutions',
        parrafos: [
          'We start with what the organisation has already tried and what it knows about the group.',
          'Together we agree on learning goals, how to run the sessions and which results to review.',
        ],
        cita: 'Every project starts with a conversation.',
        puntos: [
          'Get to know the group',
          'Agree on goals',
          'Plan the sessions',
          'Review the results',
        ],
      },
      {
        titulo: 'In our workshops',
        parrafos: [
          'People come to our workshops at different ages and with different experiences. We adapt activities so everyone can work at their own pace.',
        ],
        cita: 'Sharing what you know is another way to learn.',
        puntos: [
          'Start with what you know',
          'Practise step by step',
          'Work through questions together',
          'Go at your own pace',
        ],
      },
    ],
  },
  innovacion: {
    titulo: 'What happens in a workshop?',
    texto:
      'Sometimes we start with a scrap of fabric. Other times someone asks how to keep their phone data safe. What we learn together is useful outside the classroom too.',
    ejes: [
      { nombre: 'Art', texto: 'Use images and materials to express an idea', foto: '/img/programas/crear-para-sanar.png', encuadre: '45% 60%', alt: 'A person writing in a notebook during a workshop' },
      { nombre: 'Peer support', texto: 'Ask for help and share what you know', foto: '/img/programas/territorio-creativo.png', encuadre: '45% 50%', alt: 'A hand resting on another person’s shoulder in a gesture of support' },
      { nombre: 'Technology', texto: 'Use your phone safely', foto: '/img/programas/masara-lab.png', encuadre: '20% 100%', alt: 'A group of older people sitting around a table, looking at a screen' },
    ],
  },
  seParte: {
    titulo: 'How would you like to get involved?',
    subtitulo: 'Volunteer with us or suggest an activity for your organisation.',
    opciones: [
      { titulo: 'Organisation', texto: 'Tell us what the people you work with need.', href: '/colabora#entidad' },
      { titulo: 'Company', texto: 'Sponsor a project or provide workshop materials.', href: '/colabora#empresas' },
      { titulo: 'School', texto: 'Plan an activity for your class with us.', href: '/colabora#centro-educativo' },
      { titulo: 'Volunteering', texto: 'Share your skills or help prepare an activity.', href: '/colabora#voluntariado' },
    ],
  },
  apoya: {
    titulo: 'Support our workshops',
    subtitulo: 'Your donation helps us keep our projects running.',
  },
}
