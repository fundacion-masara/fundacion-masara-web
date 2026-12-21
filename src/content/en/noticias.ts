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
    titulo: 'Sewing, creativity and wellbeing: 20 young people hand in hand with Superacció',
    resumen:
      'Every Tuesday, twenty young people from Superacció’s project who are facing vulnerable situations meet at ESPAI with three mentors to learn to sew, create textile projects and share a group learning experience.',
    imagen: '/img/actualidad/costura-jovenes-superaccio.jpg',
    imagenAlt: 'Hands cutting fabric with scissors during a sewing session',
    publicada: true,
    etiquetas: ['Juventud', 'Costura', 'Aprendizaje', 'Superaccio'],
    cuerpo: [
      p('Fabrics, threads, needles and plenty of ideas come together every Tuesday at ESPAI. Twenty young people and three mentors take part in sewing sessions where they make small textile projects and learn by doing.'),
      p('Each young person arrives with their own pace, their own questions and their own way of creating. The team supports the process by listening and paying attention to each person. Sewing offers a chance to practise a craft, express themselves and gain confidence as part of the group.'),
      p('This partnership with Superacció reflects how we understand learning at the Masara Karunâ Foundation: a shared space where each person’s abilities have a place and where working together also builds bonds.'),
      p('The photograph and the session details come from a Masara Foundation Instagram post of 23 November 2026.'),
    ],
  },
  {
    slug: 'cuando-un-hombre-cose',
    wixId: '1c703639-11de-444f-9d31-623b62a8b0b0',
    fecha: '2026-09-18',
    titulo: 'When a man sews (and the social fabric grows stronger)',
    resumen:
      'An innovative sewing workshop in Madrid is empowering young African migrants, not only by teaching them a trade but also by fostering social integration and personal development through creativity and working as a community.',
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
      p('When we talk about social inclusion, we often start from what is missing: training, work, support networks, opportunities. And yes, all of that is necessary. But there is another way to approach it, perhaps a more uncomfortable one, because it forces us to look differently. The question is not only what this person needs, but what they already have and, above all, what they could build if they found the right setting.'),
      p('That was the question behind a Masara Karuna Foundation project with a group of young men from different African countries. Twelve boys, four months and a sewing machine as a starting point. The initiative, originally created by psychologist Carlos Mogollón, was not applied here in a generic way. He and the foundation’s team worked together to adapt it to this particular group, adjusting every part of the process to the participants’ circumstances, ages and life paths.'),
      p('Because, paradoxical as it may sound, sewing was not just a trade. It was the vehicle. The real destination was another: learning to learn, gaining independence, building bonds, rebuilding self-esteem and, along the way, opening a door to the future.'),
      h2('Starting from scratch (and what that awakens)'),
      p('Let’s set the scene. We are talking about young people with diverse paths, very different personal stories and backgrounds that cannot be pigeonholed. Many African countries have a deep-rooted male textile tradition linked to tailoring and craftsmanship, but in this group, with a few exceptions, most had never touched a sewing machine.'),
      p('So they started at the beginning. They learned to switch on the machine, control the pedal and thread the needle; then to read patterns, cut precisely and assemble pieces. They made plenty of mistakes, and they also learned to deal with mistakes, which is one of the hardest and most valuable skills.'),
      p('In time, they were making complete garments. On their own. From start to finish. But what really mattered was not proving that men can sew too. That is a stereotype, yes, but it was not the point. The heart of the matter was something else:'),
      { tipo: 'cita', texto: 'What happens when you put a young person in front of something completely new, in a safe environment, and let them discover what they are capable of?' },
      h2('The moment everything changes'),
      p('At first, as with any learning, clumsiness and frustration prevail. The thread that tangles, the pedal that races, the pattern that doesn’t fit, the piece that comes apart and has to be done again.'),
      p('But at some point, almost without warning, the first small achievement arrives. The first straight seam. The first piece that takes shape. The first time someone solves a problem on his own. And suddenly, the impossible becomes possible.'),
      p('The project report records that progress in numbers: from basic handling of tools to making complex patterns, sleeves, collars, pockets and high-precision finishes. But there is a kind of progress no report can fully capture.'),
      p('It is that instant when a boy looks at what he has made, smiles and thinks: “I made this.” Because self-esteem is not built with kind words. It is built through experience and concrete facts that show you that you are capable.'),
      h2('Youth and opportunity: a structural challenge'),
      p('Experiences like this are not a luxury but a necessity, especially if we look at the context. According to the International Labour Organization (ILO), 20.4% of the world’s young people were not in education, employment or training in 2023. They were outside. Without a network. Without direction. They are the so-called NEETs.'),
      p('In the European Union the overall figure is 11%, but among 20- to 24-year-olds it rises to 12.8%. And 24.2% of Europeans aged 15 to 29 are at risk of poverty or social exclusion.'),
      p('According to the Informe Juventud en España 2024 (Youth in Spain Report), with data from Spain’s National Statistics Institute, INE (2023), more than 1.6 million people aged 15 to 29 who were born abroad live in Spain. They make up 21.8% of the population of that age.'),
      p('Behind that figure are people with different stories, abilities, knowledge and potential. Lives on hold.'),
      p('One-off help is not enough. Real change means creating lasting opportunities to learn, take part and, above all, build independence.'),
      h2('More than a workshop: a space for transformation'),
      p('At the Masara Karuna Foundation we approach this with a specific methodology that leaves no room for improvisation: design, professional support and constant evaluation are all part of the process.'),
      p('On that basis, the project was completed in full: 16 sessions, 42 hours of support and an average attendance of 69.1%. And, above all, an impact that went beyond the technical.'),
      p('This is not about saying that creativity cures everything; that would be naive. Social exclusion, migration and mental health are complex problems with many layers. But there is solid evidence, endorsed by the World Health Organization (WHO) after reviewing more than 3,000 studies, that artistic and creative activities support wellbeing, emotional expression and social interaction, especially in vulnerable contexts.'),
      p('On one condition, though: the activity is not the methodology. What makes the difference is the rigour with which it is designed, applied and evaluated. Without that, it is a workshop. With it, it is a social intervention.'),
      h2('A jacket that tells a story'),
      p('In this project, sewing was the means of working on several dimensions at once.'),
      lista(
        'Technical skills: solid, transferable, real.',
        'Independence: increasingly complex tasks, taken on with their own judgement.',
        'Self-esteem: not given away, but earned with every stitch.',
        'Identity: a space to connect with their roots and look to the future.',
        'Community: learning together, sharing difficulties and celebrating each other’s achievements.',
      ),
      p('It all culminated in the making of a jacket as a trophy. This was no simple exercise but a piece full of symbolism: each jacket included elements of its maker’s personal story, his roots and his goals. It was, in essence, a story told in fabric.'),
      p('Because integrating should not mean disappearing. For us, that is a fundamental premise.'),
      h2('The real stereotype to break down'),
      p('Perhaps the most harmful prejudice is not that sewing is for women. That is a cliché, and facts dismantle it. The deeper prejudice is another: believing that a person in a vulnerable situation is, above all, defined by what they lack.'),
      p('When we look only at what is missing, we stop seeing abilities. When we label, we lose sight of the person. And the person, before any label, has the ability to:'),
      lista('Learn.', 'Create.', 'Make mistakes and improve.', 'Work.', 'Build community.'),
      p('Good social intervention does not stop at managing emergencies. It must be able to recognise, activate and project that potential.'),
      h2('The numbers behind the experience'),
      p('The project’s figures are positive: favourable emotional progress in 80% of the indicators analysed; advances in self-esteem, group cohesion and outlook on the future; and steady improvement in technical independence.'),
      p('But let’s not fool ourselves: twelve participants do not solve youth exclusion. That is not realistic. What this experience does show is that a creative, structured and supported methodology can produce observable results in a specific group.'),
      p('And that is exactly what social innovation needs: test – evaluate – learn – improve – share.'),
      h2('One machine, many doors'),
      p('In the right setting, a sewing machine can be much more than a tool. It can be:'),
      lista(
        'A real opportunity to learn.',
        'A safe space to build relationships.',
        'A direct experience of independence.',
        'A way to regain confidence.',
        'A starting point for imagining another future.',
      ),
      p('That is what we saw. Not just a group of boys learning to sew, but young people discovering that they could learn. And that, in truth, changes everything.'),
      h2('The question that remains'),
      p('This experience leaves us with an open question that goes beyond the craft: what abilities are we failing to see when we design social projects based only on needs?'),
      p('At the Masara Karuna Foundation we want to keep exploring that question. With creativity, with support, with community participation and, above all, through strategic alliances with companies, public bodies, social organisations and people who share a clear vision:'),
      p('Inclusion goes beyond helping people overcome one-off difficulties. It means co-creating the conditions for each person to reach their full potential. Social transformation does not happen when we do things for people; it begins when we manage to build processes with them.'),
      p('The story of these boys does not end with a jacket. That was only part of the journey. What mattered most was what they discovered while making it:'),
      lista(
        'That learning is always possible.',
        'That making a mistake is not failing.',
        'That asking for help is also a step forward.',
        'That, with real opportunities, we can all build a different future.',
      ),
      p('Change does not come all at once. It is built day by day. Stitch by stitch.'),
      h2('And you, what do you think?'),
      p('We would love to hear your opinion.'),
      lista(
        'What if those of us in the non-profit sector stopped looking first at what is missing and began by recognising everything that already exists within each person?',
        'How can our organisations and companies foster spaces that put people’s potential at the centre?',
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
    titulo: 'How art drives social transformation and emotional wellbeing',
    resumen:
      'We explore the power of art as a tool to foster social change, inclusion and community development in different contexts.',
    imagen: '/img/actualidad/arte-transformacion-social.png',
    publicada: true,
    cuerpo: [
      p('Art, in its many forms, has proved to be a powerful tool for social transformation. From community murals that tell stories of resilience to theatre workshops that empower marginalised groups, artistic practices offer safe spaces for expression, dialogue and the building of collective identities. This article looks at how art can spark change, promote empathy and strengthen the social fabric, addressing issues such as social justice, equality and sustainability through creativity.'),
    ],
  },
  {
    slug: 'apoyo-emocional-jovenes-vulnerables',
    wixId: '2b711e19-f947-4e3b-9343-ea493e9c8e46',
    fecha: '2026-04-30',
    titulo: 'The importance of emotional support for young people in vulnerable situations',
    resumen:
      'We look at the importance of emotional support and at effective ways to accompany young people facing vulnerable situations.',
    imagen: '/img/actualidad/apoyo-emocional-jovenes.png',
    publicada: true,
    cuerpo: [
      p('Young people in vulnerable situations often face significant challenges that affect their emotional wellbeing and development. This article highlights the critical need for emotional support programmes that give them tools to manage stress, build resilience and develop social skills. It explores different approaches, from individual and group therapy to mentoring and recreational activities, and shows how these interventions can make a substantial difference in young people’s lives, helping them overcome adversity and build a more promising future.'),
    ],
  },
  {
    slug: 'como-colaborar-fundacion-social-barcelona',
    wixId: '378b6ddc-84dd-4aba-b3f8-b63c555793d8',
    fecha: '2026-04-30',
    titulo: 'How to support a social foundation in Barcelona: a practical guide',
    resumen:
      'A practical guide for individuals and companies interested in supporting social causes in Barcelona by working with local foundations.',
    imagen: '/img/actualidad/colaborar-fundacion-barcelona.jpg',
    publicada: true,
    cuerpo: [
      p('Barcelona is a vibrant city with a strong network of social foundations working tirelessly to improve the lives of its citizens. If you are looking for a way to contribute, whether as a volunteer, a donor or through corporate partnerships, this article offers a complete guide. We set out the steps to find the right foundation for your interests, the different ways to get involved (from financial donations to skills-based volunteering) and the benefits of becoming part of the city’s social fabric. Find out how your support can have a positive, lasting impact on the Barcelona community.'),
    ],
  },
  {
    slug: 'beneficios-fiscales-donar-fundacion-espana',
    wixId: 'd3a184fb-e3ad-4e3e-be8a-44e6dff5c0ce',
    fecha: '2026-04-30',
    titulo: 'Tax benefits of donating to a foundation in Spain',
    resumen:
      'Key information on the tax advantages for individuals and companies that donate to foundations and NGOs in Spain.',
    imagen: '/img/actualidad/beneficios-fiscales.jpg',
    publicada: true,
    cuerpo: [
      p('Donating to a foundation is not only an act of generosity; in Spain it also brings significant tax benefits for both individuals and companies. This article breaks down the current rules, explaining how donations can translate into deductions in personal income tax (IRPF) and corporate income tax (Impuesto de Sociedades). It covers the requirements for applying these deductions, the established limits and the documents needed to justify contributions. Knowing about these incentives can encourage more individuals and companies to support social causes, maximising the impact of their contribution.'),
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
