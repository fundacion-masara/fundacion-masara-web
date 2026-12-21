// Versión en inglés de ../programas.ts: mantener la misma forma. Los nombres de los programas no se traducen.
import type * as es from '../programas'
import type { Programa } from '../programas'

export type { Programa } from '../programas'

export const introProgramas: typeof es.introProgramas = {
  titulo: 'Programmes',
  subtitulo: 'Interested in a workshop? Explore our programmes and contact us to find out where they run and how to join.',
  tituloDetalle: 'Masara Foundation Programmes',
  subtituloDetalle: 'How we plan activities with each group and partner.',
  parrafos: [
    'A school may want to help classmates get along. A community group might need help teaching people to use a phone. We start by asking what the group wants to achieve.',
    'It is easier to learn when we feel at ease. There is time for questions. We can make mistakes and try again. Everyone has something to teach.',
    'We agree on goals with our partner. During the sessions we see what works and adjust the activities. Each group sets its own pace.',
  ],
  pilaresTitulo: 'Our programmes rest on four fundamental pillars:',
  pilares: [
    { nombre: 'Creativity', texto: 'Try different ways of tackling a task' },
    { nombre: 'Sustainability', texto: 'Make good use of materials and find ways to reuse them' },
    { nombre: 'Community', texto: 'Share skills and ask for help' },
    { nombre: 'Wellbeing', texto: 'Have a say and feel heard' },
  ],
  crecimiento: {
    titulo: 'Have an idea?',
    texto:
      'Looking for a workshop for your group? Tell us where you are, who would take part and what you would like to learn. We can then explore how to organise it together.',
  },
}

const todosLosProgramas: Programa[] = [
  {
    slug: 'escuela-de-oficios-creativos',
    noticia: 'cuando-un-hombre-cose',
    numero: '01',
    nombre: 'Escuela de Oficios Creativos',
    etiquetas: 'Sewing · Crafts · Job skills',
    resumen:
      'Learn to work with fabric, wood and other materials. Our group workshops cover sewing, crafts and creative woodworking.',
    imagen: '/img/programas/escuela-oficios-taller.jpg',
    imagenAlt: 'Participants seated around tables during a training session with a speaker and a screen.',
    detalle:
      'Making a garment means choosing fabric, measuring, cutting and sewing. At each step there is time to practise and ask questions. These skills can also help people who want to train further or look for work in textiles.',
    imagenDetalle: '/img/programas/detalle-escuela-oficios.jpg',
    puntos: [
      'Using tools',
      'Design and sewing',
      'Emotional support',
      'Teamwork',
      'Reusing materials',
      'Working independently',
    ],
    insignia: {
      nombre: 'Tejiendo Futuros',
      texto:
        'Tejiendo Futuros brings together the school’s sewing and craft projects. Each group works towards a different goal.',
      derivados: [
        { nombre: 'Tejiendo Lazos', texto: 'Participants get to know one another as they sew and share techniques and stories.' },
        { nombre: 'Costura Terapéutica', texto: 'Sewing gives people time to focus, express feelings and share experiences at their own pace.' },
        { nombre: 'Chaqueta Trofeo', texto: 'Each participant makes a garment to mark a personal achievement.' },
        { nombre: 'Formación en Costura', texto: 'Practical training in sewing, design and garment making for people interested in working in textiles.' },
      ],
    },
  },
  {
    slug: 'aula-masara',
    numero: '02',
    nombre: 'Aula Masara',
    etiquetas: 'Education · Training · Personal development',
    resumen:
      'We run courses for all ages. We choose topics with each partner, from staying safe online to looking for work.',
    imagen: '/img/programas/aula-masara.jpg',
    detalle:
      'Courses usually last one or two years. We agree on goals with our partner, run the sessions and review the results. At LaFACT (Zona60), for example, older adults practise using technology safely. We also work with Unió Segones Oportunitats.',
    imagenDetalle: '/img/programas/detalle-aula-masara.jpg',
    puntos: [
      'Digital skills',
      'Wellbeing and personal growth',
      'Meditation and yoga',
      'Transferable skills and career guidance',
    ],
  },
  {
    slug: 'red-karuna',
    // Oculto a petición de la Fundación (16/12/2026) hasta que avisen. Para mostrarlo, quitar esta línea.
    publicado: false,
    numero: '03',
    nombre: 'Red Karuna – Social Mentoring',
    etiquetas: 'Mentoring · Community · Human connection',
    resumen:
      'A mentoring network in which volunteers, professionals, companies and the community support people in vulnerable situations. The focus is on human connection, active listening, independence and creating real opportunities.',
    imagen: '/img/programas/red-karuna.jpg',
    detalle:
      'In Red Karuna, participants can discuss their interests with a mentor and explore training options.',
    imagenDetalle: '/img/programas/detalle-red-karuna.png',
    puntos: [
      'Personal mentoring',
      'Emotional support',
      'Community support network',
      'Social skills',
      'Educational guidance',
      'Independence and empowerment',
    ],
  },
  {
    slug: 'crear-para-expresarse',
    numero: '04',
    nombre: 'Crear para Expresarse',
    etiquetas: 'Art · Feelings · Peer support',
    resumen:
      'Art workshops for feelings that can be hard to put into words. Each person chooses what to make and what to share.',
    imagen: '/img/programas/crear-para-sanar.png',
    detalle:
      'A drawing, an image or a piece of writing can open a conversation about loss or starting over in another country. Our team guides the group through each activity. You can also take part without telling your story.',
    imagenDetalle: '/img/programas/detalle-crear-para-sanar.png',
    puntos: [
      'Making art',
      'Spaces for grief and support',
      'Group listening',
      'Emotional expression',
      'Personal choices',
      'Peer support',
    ],
  },
  {
    slug: 'territorio-creativo',
    numero: '05',
    nombre: 'Territorio Creativo',
    etiquetas: 'Schools · Neighbourhoods · Culture',
    resumen:
      'Schools, community groups and local councils bring us issues that matter in their neighbourhood. We explore them together through art.',
    imagen: '/img/programas/territorio-creativo.png',
    detalle:
      'A shared artwork gives everyone a chance to contribute something of their own. At Escola Peter Pan, for example, 192 pupils took part in a textile art day. We adapt the activity to the space, time available and ages of the group.',
    imagenDetalle: '/img/programas/detalle-territorio-creativo.png',
    puntos: [
      'Creative community workshops',
      'Social awareness',
      'Creative interventions',
      'Cultural projects',
      'Participatory education',
      'Teamwork',
    ],
  },
  {
    slug: 'masara-lab',
    numero: '06',
    nombre: 'Masara Lab',
    etiquetas: 'Partners · Projects · Training',
    resumen:
      'We help charities, businesses and public bodies plan community projects and train their teams.',
    imagen: '/img/programas/masara-lab.png',
    detalle:
      'If your organisation wants to start a project, we first identify who it is for and what they need. Then we agree on activities, each team’s role and how we will assess whether the project helped.',
    imagenDetalle: '/img/programas/detalle-masara-lab.png',
    puntos: [
      'Co-production of programmes',
      'Tools for teams',
      'Professional training',
      'Sustainable project design',
      'Cultural programmes',
      'Reviewing results',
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
