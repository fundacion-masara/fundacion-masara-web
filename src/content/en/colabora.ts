// Versión en inglés de ../colabora.ts: mantener la misma forma.
import type * as es from '../colabora'

export const colabora: typeof es.colabora = {
  titulo: 'Get involved',
  imagen: '/img/programas/territorio-creativo.png',
  alt: 'A person rests a hand on someone else’s shoulder in a gesture of support',
  pestanas: [
    { id: 'voluntariado', texto: 'Become a Volunteer' },
    { id: 'empresas', texto: 'Corporate Partnerships' },
    { id: 'centro-educativo', texto: 'Schools' },
    { id: 'entidad', texto: 'Organisations' },
  ],
  voluntariado: {
    titulo: 'Give your time and skills to transform lives',
    texto:
      'Give your time and skills to support our initiatives on the ground, at events or from home. Your help is invaluable.',
    modalidades: [
      { titulo: 'In-person volunteering', texto: 'Join us on the ground at our activities and charity events.' },
      { titulo: 'One-off volunteering', texto: 'Take part in specific actions without an ongoing commitment.' },
    ],
  },
  empresas: {
    titulo: 'Partner with us and make a real impact',
    texto:
      'Get your company involved through sponsorship, in-kind donations or Corporate Social Responsibility (CSR) programmes. Together we can go further.',
    modalidades: [
      { titulo: 'Sponsorship', texto: 'Link your company’s name to our initiatives and social projects.' },
      { titulo: 'In-kind donation', texto: 'Contribute the materials, equipment or services we need for our work.' },
      { titulo: 'CSR', texto: 'Make working with us part of your Corporate Social Responsibility programme.' },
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
    titulo: 'Get your school involved',
    texto:
      'Involve your school, college or university in educational projects, awareness campaigns and charity activities. Education is the foundation of change.',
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
    titulo: 'Partner as an organisation',
    subtitulo: 'We build networks with those who are already transforming realities.',
    parrafos: [
      'At Masara Karuna we believe social change is not built by a single organisation. Other foundations, NGOs and associations have spent years working with people, neighbourhoods and groups that we want to support too. So instead of competing for the same spaces, we would rather join forces.',
      'If you are part of a social organisation and share our outlook (art, education and human support as real tools for transformation), our door is open.',
    ],
  },
  fiscal: {
    titulo: 'Tax Benefits of Donating',
    texto:
      'Check with the Foundation whether your contribution may be tax-deductible and what documents you need for your tax situation.',
    puntos: [
      'Information on tax deduction requirements',
      'Find out how to request a donation certificate',
      'Full transparency in the use of funds',
    ],
    imagen: '/img/actualidad/beneficios-fiscales.jpg',
    nota: 'Masara fabric pouches',
    alt: 'Small patterned fabric pouches with the Masara label',
  },
}
