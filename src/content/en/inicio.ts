// Versión en inglés de ../inicio.ts: mantener la misma forma.
import type * as es from '../inicio'

export const inicio: typeof es.inicio = {
  hero: {
    titulo: 'We educate, create and support.',
    frase: 'To reduce inequality, foster independence and weave community.',
    texto:
      'Alongside women, children, young people and older adults facing inequality, we create opportunities for learning, independence and community participation.',
    imagen: '/img/programas/escuela-oficios-taller.jpg',
    nota: 'A session at the Escuela de Oficios Creativos',
    alt: 'An educator leads a session for a group of older people seated around a U-shaped table',
  },
  quienes: {
    titulo: 'The art of transforming lives',
    rotulo: '/img/inicio/foto-quienes.png',
    parrafos: [
      'We are a social foundation born in Barcelona and dedicated to driving conscious social transformation. We work with women, children and young people in vulnerable situations through programmes that bring together education, creativity and therapeutic support as real tools for personal and community change.',
      'We believe human dignity grows stronger when people find safe spaces to express themselves, create, learn and rebuild their own path. That is why we combine direct work with communities and collaboration with other organisations to achieve a deep, lasting and human impact.',
    ],
    cita: 'Caring is our way of transforming',
  },
  modeloDual: {
    titulo: 'Our Dual Impact Model',
    subtitulo: 'Two complementary lines of work that maximise our transformative impact',
    lineas: [
      {
        titulo: 'Partnering with Organisations',
        parrafos: [
          'We strengthen the social sector through strategic alliances with organisations, institutions and public bodies.',
          'We co-create our own or tailor-made projects, built on our own methodology and adapted to each context and community.',
        ],
        cita: 'By working together on projects and methodologies, we not only strengthen organisations from within, but also amplify the positive impact on the people and communities they serve.',
        puntos: [
          'Strategic alliances with social organisations',
          'Our own and tailor-made projects',
          'Our own methodology and teamwork',
          'Greater community impact',
        ],
      },
      {
        titulo: 'Working with the Community',
        parrafos: [
          'We run hands-on projects for every stage of life: childhood, youth, adulthood and later life, with a special focus on women in vulnerable situations.',
        ],
        cita: 'Our programmes bring together education, creativity, art and emotional support to foster individual and collective awareness, personal development and social transformation.',
        puntos: [
          'Support at every stage of life',
          'Special focus on vulnerable women',
          'Artistic processes and emotional education',
          'Personal and community development',
        ],
      },
    ],
  },
  innovacion: {
    titulo: 'Social innovation through art and awareness',
    texto:
      'We are a leading organisation in social and educational innovation, driving inclusion, wellbeing and empowerment through artistic processes, creativity and emotional education.',
    ejes: [
      { nombre: 'Art', texto: 'A tool for social transformation', foto: '/img/programas/crear-para-sanar.png', encuadre: '45% 60%', alt: 'A person writing in a notebook during a workshop' },
      { nombre: 'Awareness', texto: 'Individual and collective awareness', foto: '/img/programas/territorio-creativo.png', encuadre: '45% 50%', alt: 'A hand resting on another person’s shoulder in a gesture of support' },
      { nombre: 'Regeneration', texto: 'Regenerative economy and conscious activism', foto: '/img/programas/masara-lab.png', encuadre: '20% 100%', alt: 'A group of older people sitting around a table, looking at a screen' },
    ],
  },
  seParte: {
    titulo: 'Be part of the change',
    subtitulo: 'Find out how you can join our cause and become part of our community.',
    opciones: [
      { titulo: 'Organisation', texto: 'Work with us from your social or cultural organisation.', href: '/colabora#entidad' },
      { titulo: 'Company', texto: 'Corporate social responsibility with real, measurable impact.', href: '/colabora#empresas' },
      { titulo: 'School', texto: 'Transformative educational programmes for your school.', href: '/colabora#centro-educativo' },
      { titulo: 'Volunteering', texto: 'Bring your time, talent and heart to our community.', href: '/colabora#voluntariado' },
    ],
  },
  apoya: {
    titulo: 'Join our mission',
    subtitulo: 'Your donation is an act of love that transforms lives.',
  },
}
