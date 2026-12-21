// Versión en inglés de ../noticias.ts: mantener la misma forma.
// Aquí solo están las noticias publicadas; las ocultas (`publicada: false`) no se traducen hasta que se publiquen.

export type { Bloque, Noticia } from '../noticias'
import type { Bloque, Noticia } from '../noticias'

const p = (texto: string): Bloque => ({ tipo: 'p', texto })
const h2 = (texto: string): Bloque => ({ tipo: 'h2', texto })
const lista = (...items: string[]): Bloque => ({ tipo: 'lista', items })

export const noticias: Noticia[] = [
  {
    slug: 'costura-y-acompanamiento-con-jovenes-de-superaccio',
    wixId: '',
    fecha: '2026-12-17',
    titulo: 'Twenty young people learn to sew with Superacció',
    resumen:
      'Every Tuesday, twenty young people facing difficult circumstances meet at ESPAI with three mentors to learn to sew as part of a Superacció project.',
    imagen: '/img/actualidad/costura-jovenes-superaccio.jpg',
    imagenAlt: 'Hands cutting fabric with scissors during a sewing session',
    publicada: true,
    etiquetas: ['Juventud', 'Costura', 'Aprendizaje', 'Superaccio'],
    cuerpo: [
      p('At ESPAI, Tuesday’s ideas take shape in fabric and thread. The group learns to sew by working on small textile projects.'),
      p('Each young person brings their own questions and ideas. The team listens and adjusts to each person’s pace. Sewing together gives everyone a chance to practise a craft, express themselves and grow in confidence.'),
      p('This workshop with Superacció illustrates what learning means to us at Fundación Masara Karuna. Each young person brings skills to the group and gets to know the others as they work.'),
      p('The photograph and the session details come from a Masara Foundation Instagram post of 23 November 2026.'),
    ],
  },
  {
    slug: 'cuando-un-hombre-cose',
    wixId: '1c703639-11de-444f-9d31-623b62a8b0b0',
    fecha: '2026-09-18',
    titulo: 'When a man sews',
    resumen:
      'Twelve young men from different African countries spent four months learning to sew in Madrid. They started with the foot pedal. By the end, each had made a jacket that told part of his story.',
    imagen: '/img/actualidad/cuando-un-hombre-cose.png',
    // La imagen original es una tira de cinco fotos muy pequeñas; se muestran sueltas para que no se vean pixeladas.
    galeria: [
      { src: '/img/actualidad/cuando-un-hombre-cose-1.png', alt: 'Hands sewing a green knitted garment', ancho: 95, alto: 173 },
      { src: '/img/actualidad/cuando-un-hombre-cose-2.png', alt: 'Sleeve of a grey jacket with the cuff lined in checked fabric', ancho: 129, alto: 173 },
      { src: '/img/actualidad/cuando-un-hombre-cose-3.png', alt: 'Hands sewing checked fabric with needle and thread', ancho: 97, alto: 173 },
      { src: '/img/actualidad/cuando-un-hombre-cose-4.png', alt: 'Inside of a jacket with a patterned lining and a leather label', ancho: 96, alto: 173 },
      { src: '/img/actualidad/cuando-un-hombre-cose-5.png', alt: 'A young man working in the workshop next to a trainer', ancho: 98, alto: 173 },
    ],
    publicada: true,
    etiquetas: [
      'FundacionMasara', 'BienestarEmocional', 'InnovacionSocial', 'ImpactoSocial', 'InclusionSocial',
      'IntervencionSocial', 'TransformacionSocial', 'EconomiaSocial', 'Alianzas', 'Juventud', 'Migracion',
      'ParticipacionComunitaria',
    ],
    cuerpo: [
      { tipo: 'cita', texto: 'What happens when someone discovers they can learn something they never imagined?' },
      p('When we talk about inclusion, we often think about access to training, work and support networks. It’s worth asking what someone can already do and what they could build under the right conditions.'),
      p('That question guided a Fundación Masara Karuna project with twelve young men from different African countries. They spent four months working with a sewing machine. Psychologist Carlos Mogollón, who developed the idea, worked with our team to adapt it to the group’s ages, experiences and circumstances.'),
      p('Through sewing, we wanted to encourage independence, self-esteem and friendships. We hoped each young person would discover how they learn and what they might try next.'),
      h2('Learning to use the machine'),
      p('The young men came from different backgrounds. Many African countries have a long tradition of male tailoring, yet most of the group had never used a sewing machine.'),
      p('They began by switching it on, controlling the pedal and threading the needle. Then came reading patterns, cutting fabric and joining pieces. Making mistakes and trying again was part of learning.'),
      p('In time, they could make whole garments on their own. The question behind the workshop went beyond stereotypes about who can sew.'),
      { tipo: 'cita', texto: 'What can a young person discover about their abilities when they try something new in a safe setting?' },
      h2('The first straight seam'),
      p('The thread tangles, the machine runs too fast or the pattern doesn’t fit. Sometimes you have to unpick a seam and start again. It can be frustrating.'),
      p('Then one day the first straight seam appears. A piece takes shape or someone works out how to fix a problem on his own.'),
      p('The project report traces the group’s progress from handling basic tools to working with complex patterns, including sleeves, collars, pockets and precise finishes.'),
      p('Something else is harder to capture in a report. Looking at a finished garment, each young man can see what he has achieved. That experience can help build confidence.'),
      h2('Access to work and education'),
      p('According to the International Labour Organization (ILO), 20.4% of young people worldwide were not in employment, education or training (NEET) in 2023.'),
      p('In the EU in 2025 the figure was 11% for those aged 15 to 29 and 12.8% for those aged 20 to 24. That year, 24.2% of people aged 15 to 29 were at risk of poverty or social exclusion, according to Eurostat.'),
      p('The Informe Juventud en España 2024 cites 2023 figures from Spain’s National Statistics Institute (INE). More than 1.6 million people aged 15 to 29 living in Spain were born abroad, accounting for 21.8% of that age group.'),
      p('A person’s birthplace tells us little about their abilities, their experiences or their plans.'),
      p('Alongside short-term support, young people need ongoing opportunities to learn, participate and gain independence.'),
      h2('How we ran the workshop'),
      p('At Fundación Masara Karuna, our professional team plans the sessions, works alongside the group and evaluates progress throughout.'),
      p('We delivered 100% of the planned programme, with 16 sessions and 42 hours of support. Average attendance was 69.1%. We also saw progress beyond technical skills.'),
      p('Social exclusion, migration experiences and mental health call for attention to individual circumstances. A World Health Organization (WHO) review of more than 3,000 studies suggests that creative activities can support wellbeing, emotional expression and social interaction, including in difficult circumstances.'),
      p('To understand what a workshop contributes, we need to look at how it was designed, how the group was supported and how the results were assessed.'),
      h2('A jacket that tells a story'),
      p('We used sewing to work on five areas.'),
      lista(
        'Technique. Practising skills that carry over to other tasks.',
        'Independence. Using judgement to handle increasingly complex tasks.',
        'Self-esteem. Recognising progress in your own work.',
        'Identity. Exploring personal roots and future plans.',
        'Community. Learning together, sharing difficulties and celebrating each other’s progress.',
      ),
      p('Each young man finished by making a jacket as a trophy. He included elements of his own history, roots and ambitions in the design.'),
      p('We believe people should be able to keep and express their identity as part of a community.'),
      h2('What labels hide'),
      p('Some people still think sewing is women’s work. In social work, another prejudice persists when we define people by the difficulties they face.'),
      p('Focusing only on what’s missing can make us overlook what someone can do.'),
      lista('Learn.', 'Create.', 'Make mistakes and improve.', 'Work.', 'Build community.'),
      p('Good social work meets urgent needs and creates opportunities for people to develop their abilities.'),
      h2('What we observed'),
      p('Of the emotional indicators we assessed, 80% improved. We saw progress in self-esteem, group cohesion and outlook for the future, as well as steady gains in independent sewing skills.'),
      p('These results describe twelve young people. They tell us about progress within this group and cannot be generalised to all young people.'),
      p('Improving the programme means trying things out, evaluating the results and sharing what we learn.'),
      h2('What can start with a sewing machine'),
      p('In the right setting, sewing can give people a chance to do several things.'),
      lista(
        'Practise a trade.',
        'Meet others in a safe space.',
        'Make their own decisions.',
        'Regain confidence.',
        'Imagine different futures.',
      ),
      p('Four months after learning to thread a needle, the young men could make a whole garment.'),
      h2('A question for those of us who design projects'),
      p('What abilities do we overlook when we design social projects around needs alone?'),
      p('At Fundación Masara Karuna, we want to keep exploring this question with participants, businesses, public authorities, social organisations and others who share this concern.'),
      p('We see inclusion as a shared responsibility. We work with participants to create opportunities to develop their abilities through creative work, personal support and involvement in the community.'),
      p('The jacket was one part of the experience. Making it gave the young men a chance to explore different ways of learning.'),
      lista(
        'There’s always more to learn.',
        'Mistakes are part of practice.',
        'Asking for help can move things forward.',
        'Opportunities open up new choices for the future.',
      ),
      p('These lessons come from everyday practice.'),
      h2('What do you think?'),
      p('We’d like to hear about your experience.'),
      lista(
        'How can we in the non-profit sector start by recognising what people already know and can do?',
        'What could we change in our organisations and businesses so people can develop those abilities?',
      ),
      h2('Sources'),
      lista(
        'International Labour Organization (ILO) – Data on youth, employment and NEET status: 20.4% of the world’s young people not in employment, education or training in 2023.',
        'Eurostat – 11% of 15- to 29-year-olds in the EU were NEET in 2025; 12.8% among those aged 20–24.',
        'Eurostat – 24.2% of 15- to 29-year-olds at risk of poverty or social exclusion in the EU in 2025.',
        'World Health Organization (WHO) – Review of more than 3,000 studies on the arts and health.',
        'Internal sources – Fundación Masara Karuna. Final technical report. Therapeutic Sewing for Young People project.',
        'INJUVE: Informe Juventud en España 2024, with data from INE (2023).',
      ),
    ],
  },
  {
    slug: 'arte-transformacion-social-bienestar-emocional',
    wixId: 'cedcabc1-49ee-436f-aa47-cbe39e613660',
    fecha: '2026-04-30',
    titulo: 'Art, wellbeing and community life',
    resumen:
      'A mural or a theatre workshop can give people a way to express themselves, hear other perspectives and take part in local life.',
    imagen: '/img/actualidad/arte-transformacion-social.png',
    publicada: true,
    cuerpo: [
      p('A mural can tell the story of how a neighbourhood faced a challenge. In a theatre workshop, people who are often left out can tell their stories and hear others. When people feel safe creating together, they can talk about what they share and what they want to change. These experiences can build empathy and make issues such as social justice, equality and sustainability personal.'),
    ],
  },
  {
    slug: 'apoyo-emocional-jovenes-vulnerables',
    wixId: '2b711e19-f947-4e3b-9343-ea493e9c8e46',
    fecha: '2026-04-30',
    titulo: 'Supporting young people through difficult times',
    resumen:
      'Emotional support can help young people facing inequality manage stress and build relationships.',
    imagen: '/img/actualidad/apoyo-emocional-jovenes.png',
    publicada: true,
    cuerpo: [
      p('Difficult experiences can affect how young people feel, develop and relate to others. Emotional support can help them manage stress, cope with setbacks and build social skills. Depending on the situation, support might include individual or group therapy, mentoring or leisure activities. Each serves a different purpose. It’s worth asking young people themselves what they need.'),
    ],
  },
  {
    slug: 'como-colaborar-fundacion-social-barcelona',
    wixId: '378b6ddc-84dd-4aba-b3f8-b63c555793d8',
    fecha: '2026-04-30',
    titulo: 'How to work with a social foundation in Barcelona',
    resumen:
      'Whether you want to get involved on your own or through your company, start with what interests you and what you can offer.',
    imagen: '/img/actualidad/colaborar-fundacion-barcelona.jpg',
    publicada: true,
    cuerpo: [
      p('Barcelona has a large network of social foundations. Think about the issues you care about and look at the projects of organisations working on them. Then consider how much time you have. You could make a donation, share your skills as a volunteer or explore a partnership through your company. A conversation with the organisation can help you see how your contribution would fit into its work in the city.'),
    ],
  },
  {
    slug: 'beneficios-fiscales-donar-fundacion-espana',
    wixId: 'd3a184fb-e3ad-4e3e-be8a-44e6dff5c0ce',
    fecha: '2026-04-30',
    titulo: 'Tax relief on donations to foundations in Spain',
    resumen:
      'What individuals and companies should consider when donating to foundations and NGOs in Spain.',
    imagen: '/img/actualidad/beneficios-fiscales.jpg',
    publicada: true,
    cuerpo: [
      p('In Spain, some donations qualify for tax relief. Individuals may claim a deduction against personal income tax (IRPF), while companies may qualify for a corporate income tax deduction. Before relying on it, check which conditions and limits apply to you and what documents you need to show you made the donation.'),
    ],
  },
]

export const noticiasPublicadas = noticias
  .filter((n) => n.publicada)
  .sort((a, b) => b.fecha.localeCompare(a.fecha))

export function noticiaPorSlug(slug: string) {
  return noticiasPublicadas.find((n) => n.slug === slug)
}

export function formatearFecha(iso: string) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(iso + 'T12:00:00'))
}
