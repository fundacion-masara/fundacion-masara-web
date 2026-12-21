// Versión en inglés de ../programas.ts: mantener la misma forma. Los nombres de los programas no se traducen.
import type * as es from '../programas'
import type { Programa } from '../programas'

export type { Programa } from '../programas'

export const introProgramas: typeof es.introProgramas = {
  titulo: 'Programmes',
  subtitulo: 'We transform lives through creativity, human connection and social action.',
  tituloDetalle: 'Masara Foundation Programmes',
  subtituloDetalle: 'Where creativity, crafts and social action bring about real transformation',
  parrafos: [
    'The Masara Foundation runs social, educational and creative programmes for people and groups in vulnerable situations, bringing together technical training, psychosocial support, creativity and community development.',
    'We believe crafts are not just techniques, but paths to independence, dignity and personal transformation. Art is not a luxury, it is a necessity. Education is the path to freedom. Community is at the heart of all real change.',
    'At the Masara Foundation we combine rigorous technical training with creative processes, emotional support and community development. Every workshop, every project and every gathering is a space where hands create, the heart heals and the community grows stronger.',
  ],
  pilaresTitulo: 'Our programmes rest on four fundamental pillars:',
  pilares: [
    { nombre: 'Applied Creativity', texto: 'Creativity as a tool for social and personal transformation' },
    { nombre: 'Sustainability', texto: 'Projects that create lasting impact and real transformation' },
    { nombre: 'Community', texto: 'The power of human connection and mutual support' },
    { nombre: 'Holistic Wellbeing', texto: 'Technical, emotional and social learning combined' },
  ],
  crecimiento: {
    titulo: 'We are constantly growing',
    texto:
      'We will soon be expanding our range of programmes. If you have a proposal or would like to co-create with us, we would love to hear from you. We believe in the power of collaboration and co-creation to achieve real social impact.',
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
      'Our School of Creative Crafts: sewing, textiles, handicrafts and creative woodwork as tools for inclusion, self-esteem and job opportunities. The main programme is Tejiendo Futuros (Weaving Futures), which has given rise to other projects: Tejiendo Lazos, Costura Terapéutica, Chaqueta Trofeo and Formación en Costura.',
    imagen: '/img/programas/escuela-oficios-taller.jpg',
    imagenAlt: 'Participants seated around tables during a training session with a speaker and a screen.',
    detalle:
      'The Escuela de Oficios Creativos is the heart of our training offer. We believe crafts are not just techniques, but paths to independence, dignity and personal transformation. We combine rigorous technical training with creative processes, emotional support and community development. Every workshop is a space where hands create, the heart heals and the community grows stronger.',
    imagenDetalle: '/img/programas/detalle-escuela-oficios.jpg',
    puntos: [
      'Rigorous technical training',
      'Transformative creative processes',
      'Emotional support',
      'Community development',
      'Sustainability and wellbeing',
      'Real social inclusion',
    ],
    insignia: {
      nombre: 'Tejiendo Futuros',
      texto:
        'Tejiendo Futuros (Weaving Futures) is the flagship programme of the Escuela de Oficios Creativos. Through sewing, textiles and crafts, we bring about deep personal and community transformation.',
      derivados: [
        { nombre: 'Tejiendo Lazos', texto: 'A community programme where sewing is the thread that joins stories, people and hopes.' },
        { nombre: 'Costura Terapéutica', texto: 'Therapeutic creative processes in which the needle becomes a tool for emotional healing.' },
        { nombre: 'Chaqueta Trofeo', texto: 'A project that recognises and celebrates personal achievements through unique, meaningful garments.' },
        { nombre: 'Formación en Costura', texto: 'Comprehensive technical training in sewing, design and textile production for independence at work.' },
      ],
    },
  },
  {
    slug: 'aula-masara',
    numero: '02',
    nombre: 'Aula Masara',
    etiquetas: 'Education · Training · Personal development',
    resumen:
      'We design and run training programmes for children, young people, adults and older people. We adapt each proposal to the organisation’s goals and to the group taking part.',
    imagen: '/img/programas/aula-masara.jpg',
    detalle:
      'We design and run training programmes for children, young people, adults and older people. Each proposal is adapted to the group and to the organisation’s goals: we plan the learning path, coordinate the team, deliver the sessions and evaluate the results and impact. We usually work on one- or two-year programmes. We combine hands-on learning, participatory methods and attention to different paces to strengthen skills, independence and wellbeing. The organisations we work with include LaFACT (Zona60) and Unió Segona Oportunitat.',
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
      'Creating to heal: a sensitive, in-depth programme for people who have experienced emotional, social or migration-related vulnerability. Through art and emotional expression, we support people as they rebuild their lives.',
    imagen: '/img/programas/crear-para-sanar.png',
    detalle:
      'Crear para Sanar is our therapeutic art programme. We believe in the transformative power of creativity. Through artistic processes, spaces for grief, emotional support and creative expression, we help people and communities rebuild. Art is not a luxury, it is a necessity.',
    imagenDetalle: '/img/programas/detalle-crear-para-sanar.png',
    puntos: [
      'Therapeutic creative processes',
      'Spaces for grief and support',
      'Art and community resilience',
      'Emotional expression',
      'Personal rebuilding',
      'Collective healing',
    ],
  },
  {
    slug: 'territorio-creativo',
    numero: '05',
    nombre: 'Territorio Creativo',
    etiquetas: 'Social education · Community · Culture with impact',
    resumen:
      'Education, social awareness and community. Awareness workshops, creative interventions and cultural projects with social impact, in partnership with schools, organisations, public bodies and citizens.',
    imagen: '/img/programas/territorio-creativo.png',
    detalle:
      'Territorio Creativo is our cultural and educational programme. We believe creativity is a right and a tool for social transformation. Through workshops, creative interventions, cultural projects and community awareness, we create spaces where education and culture meet social action.',
    imagenDetalle: '/img/programas/detalle-territorio-creativo.png',
    puntos: [
      'Creative community workshops',
      'Social awareness',
      'Creative interventions',
      'Cultural projects',
      'Participatory education',
      'Collective impact',
    ],
  },
  {
    slug: 'masara-lab',
    numero: '06',
    nombre: 'Masara Lab',
    etiquetas: 'Institutional partnerships · Methodology · Social innovation',
    resumen:
      'The Foundation’s most institutional and professional space. Here we work with organisations, companies and public bodies to design social projects, train teams and share our impact methodology.',
    imagen: '/img/programas/masara-lab.png',
    detalle:
      'Masara Lab is our space for innovation and collaboration. Here we co-create social solutions with organisations, public bodies and companies. We believe in the strength of strategic partnerships, sharing methodology and designing sustainable projects. Masara Lab is where social innovation becomes a reality.',
    imagenDetalle: '/img/programas/detalle-masara-lab.png',
    puntos: [
      'Co-production of programmes',
      'Sharing our methodology',
      'Professional training',
      'Sustainable project design',
      'Cultural programmes',
      'Strategic partnerships',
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
