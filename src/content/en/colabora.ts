// Versión en inglés de ../colabora.ts: mantener la misma forma.
import type * as es from '../colabora'

export const colabora: typeof es.colabora = {
  titulo: 'Ways to get involved',
  imagen: '/img/programas/territorio-creativo.png',
  alt: 'A person rests a hand on someone else’s shoulder in a gesture of support',
  pestanas: [
    { id: 'voluntariado', texto: 'Volunteering' },
    { id: 'empresas', texto: 'Companies' },
    { id: 'centro-educativo', texto: 'Schools and universities' },
    { id: 'entidad', texto: 'Community organisations' },
  ],
  voluntariado: {
    titulo: 'Interested in volunteering?',
    texto:
      'You can join us at activities and events or volunteer from home. Tell us what you’d like to do and how much time you have.',
    modalidades: [
      { titulo: 'Volunteer in person', texto: 'Join our team at activities and fundraising events.' },
      { titulo: 'Occasional volunteering', texto: 'Take part in a single activity without making an ongoing commitment.' },
    ],
  },
  empresas: {
    titulo: 'How your company can get involved',
    texto:
      'You can sponsor a project, contribute goods or services or work with us through your corporate social responsibility programme.',
    modalidades: [
      { titulo: 'Sponsorship', texto: 'Associate your company’s name with one of our projects.' },
      { titulo: 'Donations in kind', texto: 'Your business can supply materials, equipment or services our workshops need.' },
      { titulo: 'Corporate social responsibility', texto: 'Include a partnership with Masara in your company’s social responsibility programme.' },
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
    titulo: 'Schools and universities',
    texto:
      'If you work at a school, college or university, we can develop activities together to suit your students.',
    puntos: [
      'Projects for different age groups',
      'Classroom awareness campaigns',
      'Community activities and student volunteering',
    ],
    imagen: '/img/programas/aula-masara.jpg',
    nota: 'A sewing class at Aula Masara',
    alt: 'A student, seen from behind, sewing in a workshop classroom with sewing machines',
  },
  entidad: {
    titulo: 'Working with other organisations',
    subtitulo: 'What’s happening in your neighbourhood?',
    parrafos: [
      'Local associations, NGOs and foundations have spent years getting to know the people in their neighbourhoods. We’d like to hear about your work and where our experience might be useful.',
      'If your work brings together art, education and personal support, we’d be glad to hear your ideas and explore how to put them into practice together.',
    ],
  },
  fiscal: {
    titulo: 'Can I claim tax relief on my donation?',
    texto:
      'Ask the Foundation whether your donation qualifies for a deduction and what documents you need for your circumstances.',
    puntos: [
      'Requirements for tax relief',
      'How to request a donation certificate',
      'How we use funds',
    ],
    imagen: '/img/actualidad/beneficios-fiscales.jpg',
    nota: 'Masara fabric pouches',
    alt: 'Small patterned fabric pouches with the Masara label',
  },
}
