// Versión en inglés de ../quienes-somos.ts: mantener la misma forma.
import type * as es from '../quienes-somos'

export const quienesSomos: typeof es.quienesSomos = {
  titulo: 'About Us',
  frase: 'A social foundation in Barcelona working with education, creativity, art and the development of awareness.',
  texto:
    'We are a social foundation that drives personal and community transformation through education, creativity, art and the development of awareness. We work with women, children and young people in vulnerable situations, creating safe spaces where they can learn, express themselves and regain confidence. This becomes a real way to rebuild opportunities, strengthen self-esteem and open up new paths in life. We believe that social transformation does not come from policies or structures alone, but also from the human processes that strengthen dignity, creativity and a sense of community.',
  foto: '/img/programas/detalle-crear-para-sanar.png',
  nota: 'A Crear para Sanar workshop',
  alt: 'Several people working with fabrics, patterns and papers on a workshop table',
}

export const valores: typeof es.valores = [
  { nombre: 'Positive Activism', texto: 'We believe in transformative action rooted in love, hope and building solutions together.' },
  { nombre: 'Creativity', texto: 'Art and creativity are powerful tools for expression, healing and personal and collective empowerment.' },
  { nombre: 'Closeness', texto: 'We work through closeness, active listening and deep respect for each person and their story.' },
  { nombre: 'Sensitivity', texto: 'We nurture empathy, compassion and the ability to connect with our own emotions and those of others.' },
  { nombre: 'Social Transformation', texto: 'We work for deep, lasting change that improves the quality of life of people and communities.' },
  { nombre: 'Awareness', texto: 'We encourage self-knowledge, reflection and conscious decision-making for a fuller life.' },
]

export const equipo: typeof es.equipo = [
  { nombre: 'Sara Compte Duran', cargo: 'Executive Director | Head of Projects', foto: '/img/equipo/sara-compte-duran.jpg' },
  { nombre: 'Lina Hernández Pareja', cargo: 'Project Coordinator | Operations', foto: '/img/equipo/lina-hernandez-pareja.jpg' },
  { nombre: 'Sonia Marín', cargo: 'Lawyer [Magín Pont Abogados y Asesores Tributarios]', foto: '/img/equipo/sonia-marin.jpg' },
  { nombre: 'Carlos Eduardo Mogollón Espitia', cargo: 'Clinical psychologist', foto: '/img/equipo/carlos-mogollon.jpg' },
  { nombre: 'Lourdes Soriano Samper', cargo: 'Psychologist', foto: '/img/equipo/lourdes-soriano-v2.webp' },
  { nombre: 'Alba del Cid Sainz', cargo: 'EMDR and Perinatal Psychotherapy', foto: '/img/equipo/alba-del-cid.webp' },
  { nombre: 'Roser Duran Bada', cargo: 'Therapeutic facilitator | Graphologist', foto: '/img/equipo/roser-duran-bada.jpg' },
  { nombre: 'Adriana Patricia Zapata Ortega', cargo: 'Garment-making trainer: design, pattern making, cutting and sewing.', foto: '/img/equipo/adriana-zapata.jpg' },
  { nombre: 'Olga Serantes Fernández', cargo: 'Certified trainer (grado C) in materials assembly', foto: '/img/equipo/olga-serantes.webp' },
  { nombre: 'Erola Coma', cargo: 'Textile and Graphic Designer', foto: '/img/equipo/erola-coma.jpg' },
  { nombre: 'Dina Burlis', cargo: 'Filmmaker', foto: '/img/equipo/dina-burlis.webp' },
  { nombre: 'Tatiana González Martínez', cargo: 'Sociologist and trainer in gender perspective and women’s leadership', foto: '/img/equipo/tatiana-gonzalez-martinez.webp' },
]

export const equipoPresentacion: typeof es.equipoPresentacion = {
  antetitulo: 'Team and Collaborators',
  titulo: 'A team whose support is rooted in experience',
  parrafos: [
    'At Masara, professionals and collaborators design and carry out the Foundation’s projects together. We share an outlook that recognises each person beyond their background or path in life. We work through listening, respect for each process and compassion in action. We bring experience in education, psychosocial support, creativity and crafts, along with years of training and personal growth.',
    'The whole team brings “The thread that unites us”, Masara’s methodology, into their work. We combine hands-on learning, creativity and support to strengthen independence and build bonds, adapting each proposal to the people and the organisation we work with.',
  ],
}

export const patronato: typeof es.patronato = {
  texto: 'The governing body that ensures the foundation fulfils its mission',
  miembros: [
    { nombre: 'Magín Pont Clemente', cargo: 'Chair and founder', foto: '/img/patronato/magin-pont.jpg' },
    { nombre: 'Sara Compte Durán', cargo: 'Secretary and founder', foto: '/img/patronato/sara-compte.jpg' },
    { nombre: 'Antonio Bononad Compte', cargo: 'Treasurer', foto: '/img/patronato/toni-bononad.jpg' },
    { nombre: 'María Olga Carte Iturbide', cargo: 'Trustee', foto: '/img/patronato/olga-carte.jpg' },
    { nombre: 'Cristina Culebras Pérez', cargo: 'Trustee', foto: '/img/patronato/cristina-culebras.jpg' },
  ],
}

export const transparencia: typeof es.transparencia = {
  antetitulo: 'Our commitment',
  titulo: 'Full Transparency',
  texto:
    'We believe transparency matters. We share information about our operations, impact and management so you can see exactly how we work and the impact we create.',
  documentos: [
    { nombre: 'Annual Reports', texto: 'Detailed documents on our activities, results and financial management.' },
    {
      nombre: 'Code of Conduct and Good Practice',
      texto: 'The ethical principles and standards of behaviour that guide our work.',
      url: 'https://drive.google.com/file/d/1_DuzzHO9Bv8eZ3TtAA27llZNpADNTR3B/preview',
    },
    {
      nombre: 'Governance',
      texto: 'Information about our organisational structure and decision-making.',
      url: 'https://drive.google.com/file/d/17nv0_P8w84zBIIsqhk9s_YJ6W0x1iy_L/preview',
    },
    { nombre: 'Audits', texto: 'Independent checks of our operations and regulatory compliance.' },
  ],
  documentosUrl: 'https://drive.google.com/file/d/1l2yY9Y75pxpde2ZL3TspCM-A4xmEem6J/preview',
}
