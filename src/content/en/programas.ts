// Versión en inglés de ../programas.ts: mantener la misma forma. Los nombres de los programas no se traducen.
import type * as es from '../programas'
import type { Programa } from '../programas'

export type { Programa } from '../programas'

export const introProgramas: typeof es.introProgramas = {
  titulo: 'Programmes',
  subtitulo: 'In our workshops, people learn by doing and sharing what they know.',
  tituloDetalle: 'Masara Foundation programmes',
  subtituloDetalle: 'Practical skills, creativity and social action',
  parrafos: [
    'At Masara we work with people facing inequality. Our programmes combine technical training, creative activities, psychosocial support and community work.',
    'Learning a trade can give people more independence. Art gives us a way to express ourselves. Education helps us make our own choices. In a group we learn from one another.',
    'In workshops we practise the skills of a trade and develop our own ideas. The team pays attention to how each person feels as they learn.',
  ],
  pilaresTitulo: 'Four principles behind our programmes',
  pilares: [
    { nombre: 'Applied creativity', texto: 'Try out ideas to address individual and shared challenges.' },
    { nombre: 'Sustainability', texto: 'Design projects with lasting benefits in mind.' },
    { nombre: 'Community', texto: 'Learn together and support one another.' },
    { nombre: 'Wellbeing', texto: 'Learn a skill, express feelings and build relationships.' },
  ],
  crecimiento: {
    titulo: 'New programmes',
    texto:
      'We’ll be adding more programmes soon. If you have an idea or would like to design a project with our team, we’d love to hear from you.',
  },
}

const todosLosProgramas: Programa[] = [
  {
    slug: 'escuela-de-oficios-creativos',
    noticia: 'cuando-un-hombre-cose',
    numero: '01',
    nombre: 'Escuela de Oficios Creativos',
    etiquetas: 'Inclusion · Self-esteem · Job opportunities',
    resumen:
      'The school offers sewing, textile work, crafts and creative woodworking. Our aim is to foster inclusion, build confidence and open up job opportunities. Our main programme, Tejiendo Futuros, gave rise to Tejiendo Lazos, Costura Terapéutica, Chaqueta Trofeo and Formación en Costura.',
    imagen: '/img/programas/escuela-oficios-taller.jpg',
    imagenAlt: 'Participants seated around tables during a training session with a speaker and a screen.',
    detalle:
      'At Escuela de Oficios Creativos you can learn to use a sewing machine, read a pattern and make a garment. The team combines technical training with emotional support. There’s room to try out your ideas and learn alongside others.',
    imagenDetalle: '/img/programas/detalle-escuela-oficios.jpg',
    puntos: [
      'Technical training',
      'Individual creative projects',
      'Emotional support',
      'Community work',
      'Sustainability and wellbeing',
      'Social inclusion',
    ],
    insignia: {
      nombre: 'Tejiendo Futuros',
      texto:
        'Tejiendo Futuros is the main programme at Escuela de Oficios Creativos. Participants learn sewing, textile techniques and crafts while sharing experiences and working together.',
      derivados: [
        { nombre: 'Tejiendo Lazos', texto: 'A place to sew together, share stories and meet neighbours.' },
        { nombre: 'Costura Terapéutica', texto: 'Sewing with therapeutic support to help people express their feelings.' },
        { nombre: 'Chaqueta Trofeo', texto: 'Each participant makes a unique garment to celebrate what they’ve achieved.' },
        { nombre: 'Formación en Costura', texto: 'Training in sewing, design and textile production to build independence at work.' },
      ],
    },
  },
  {
    slug: 'aula-masara',
    numero: '02',
    nombre: 'Aula Masara',
    etiquetas: 'Education · Training · Personal development',
    resumen:
      'We design and deliver courses for children, young people, adults and older people. We tailor each course to the group and the partner organisation’s goals.',
    imagen: '/img/programas/aula-masara.jpg',
    detalle:
      'Aula Masara works with people of all ages. With each partner, we plan what the group will learn and in what order. We coordinate the team, run the sessions and evaluate results and impact. Programmes usually last one or two years. Participants learn through practice at their own pace, with a focus on skills, independence and wellbeing. Our partners include LaFACT (Zona60) and Unió Segona Oportunitat.',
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
      'Red Karuna is our support network. Karuna means compassion in Sanskrit, and that is what moves us: supporting others from the heart. We believe in the power of human connection, deep listening and mutual support. Through mentoring, guidance and emotional support, we strengthen people’s independence and wellbeing.',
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
    slug: 'crear-para-sanar',
    numero: '04',
    nombre: 'Crear para Sanar',
    etiquetas: 'Art · Emotional expression · Personal rebuilding',
    resumen:
      'If you’re going through a difficult time, perhaps after moving to another country, Crear para Sanar offers a way to express what you’re experiencing through art.',
    imagen: '/img/programas/crear-para-sanar.png',
    detalle:
      'Crear para Sanar is our therapeutic arts programme. We offer creative activities, emotional support and spaces to share experiences of grief. We see art as a basic human need and a way to reconnect with others.',
    imagenDetalle: '/img/programas/detalle-crear-para-sanar.png',
    puntos: [
      'Therapeutic art activities',
      'Space to grieve with support',
      'Art and community resilience',
      'Emotional expression',
      'Personal recovery',
      'Care and recovery in a group',
    ],
  },
  {
    slug: 'territorio-creativo',
    numero: '05',
    nombre: 'Territorio Creativo',
    etiquetas: 'Social education · Community · Culture with impact',
    resumen:
      'We organise workshops, creative activities and cultural projects that explore social issues with schools, organisations, public authorities and local residents.',
    imagen: '/img/programas/territorio-creativo.png',
    detalle:
      'At Territorio Creativo we believe everyone has the right to create. During a textile art day, for example, pupils can explore a theme such as peace while making a piece together. We work with schools, organisations, public authorities and residents to explore social issues through art.',
    imagenDetalle: '/img/programas/detalle-territorio-creativo.png',
    puntos: [
      'Community workshops',
      'Social awareness',
      'Creative interventions',
      'Cultural projects',
      'Participatory learning',
      'Community impact',
    ],
  },
  {
    slug: 'masara-lab',
    numero: '06',
    nombre: 'Masara Lab',
    etiquetas: 'Institutional partnerships · Methodology · Social innovation',
    resumen:
      'At Masara Lab we design social projects with organisations, companies and public authorities. We train their teams and share our methods.',
    imagen: '/img/programas/masara-lab.png',
    detalle:
      'If you work for a local council, organisation or business, we can design a social project together. At Masara Lab we share our methods with teams and explore how to adapt them to their work and keep the project going.',
    imagenDetalle: '/img/programas/detalle-masara-lab.png',
    puntos: [
      'Joint programme design and delivery',
      'Sharing methods with other teams',
      'Professional training',
      'Designing sustainable projects',
      'Cultural programmes',
      'Partnerships between organisations',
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
