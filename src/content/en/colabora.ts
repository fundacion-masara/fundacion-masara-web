// Versión en inglés de ../colabora.ts: mantener la misma forma.
import type * as es from '../colabora'

export const colabora: typeof es.colabora = {
  titulo: 'Get involved with Masara',
  imagen: '/img/programas/territorio-creativo.png',
  alt: 'A person rests a hand on someone else’s shoulder in a gesture of support',
  pestanas: [
    { id: 'voluntariado', texto: 'Become a Volunteer' },
    { id: 'empresas', texto: 'Corporate Partnerships' },
    { id: 'centro-educativo', texto: 'Schools' },
    { id: 'entidad', texto: 'Charity or public body' },
  ],
  voluntariado: {
    titulo: 'Share your time or skills.',
    texto:
      'Would you like to help at a workshop, prepare an event or volunteer from home? Tell us what you enjoy and when you are free. We can look for a suitable role together.',
    modalidades: [
      { titulo: 'In-person volunteering', texto: 'Help the team prepare materials or support the group during an activity.' },
      { titulo: 'One-off volunteering', texto: 'If you only have a day to spare, ask about upcoming events.' },
    ],
  },
  empresas: {
    titulo: 'Support a project through your business.',
    texto:
      'We can agree on a project, identify the resources it needs and decide how to review the results with your team.',
    modalidades: [
      { titulo: 'Sponsorship', texto: 'Help fund a workshop or programme.' },
      { titulo: 'In-kind donation', texto: 'Check what our workshops need before sending materials or equipment.' },
      { titulo: 'Joint project', texto: 'Plan an activity with us as part of your company’s social responsibility work.' },
    ],
  },
  testimonios: {
    titulo: 'What our partners say',
    lista: [
      {
        texto:
          'Working with this organisation has transformed the way our company understands social impact. Their projects are inspiring and measurable.',
        nombre: 'María García',
        rol: 'Head of CSR, TechCorp España',
      },
      {
        texto:
          'The team’s professionalism and dedication are exceptional. We have seen real results in the communities where we work together.',
        nombre: 'Carlos López',
        rol: 'CEO, Fundación Sostenible',
      },
    ],
  },
  centroEducativo: {
    titulo: 'A workshop for your class',
    texto:
      'Tell us the age of your students and what you want to explore. We can plan a one-day activity or a project spanning several sessions.',
    puntos: [
      'Educational projects adapted to each stage',
      'Awareness campaigns in the classroom',
      'Charity activities and student volunteering',
    ],
    imagen: '/img/programas/aula-masara.jpg',
    nota: 'A sewing class at Aula Masara',
    alt: 'A student, seen from behind, sewing in a workshop classroom with sewing machines',
  },
  entidad: {
    titulo: 'Charities and public bodies',
    subtitulo: 'Plan a project for your community.',
    parrafos: [
      'If you work for a charity, foundation or public body, you know your community well. Tell us what you have tried and what you would like to do next.',
      'We can adapt a workshop, train your team or design a programme together. To get started, tell us the location, group size and possible dates.',
    ],
  },
  fiscal: {
    titulo: 'Can you claim tax relief?',
    texto:
      'Contact us before donating if you need information about eligibility or how to request a certificate.',
    puntos: [
      'Information on tax deduction requirements',
      'Find out how to request a donation certificate',
      'Ask how we use donations',
    ],
    imagen: '/img/actualidad/beneficios-fiscales.jpg',
    nota: 'Masara fabric pouches',
    alt: 'Small patterned fabric pouches with the Masara label',
  },
}
