// Versión en inglés de ../quienes-somos.ts: mantener la misma forma.
import type * as es from '../quienes-somos'

export const quienesSomos: typeof es.quienesSomos = {
  titulo: 'About Us',
  frase: 'Masara began in Barcelona to make education, art and crafts accessible to people of all ages.',
  texto:
    'We run sewing, art and digital skills workshops with schools, charities and public bodies. We work with children, young people and adults of all ages, paying particular attention to women who face barriers to education. We believe everyone should be able to choose what to learn and how to share their skills.',
  foto: '/img/programas/detalle-crear-para-sanar.png',
  nota: 'A Crear para Expresarse workshop',
  alt: 'Several people working with fabrics, patterns and papers on a workshop table',
}

export const valores: typeof es.valores = [
  { nombre: 'Commitment', texto: 'When we see a problem, we work with the people affected to find a solution.' },
  { nombre: 'Creativity', texto: 'A piece of fabric, a drawing or a word can help us tell a story.' },
  { nombre: 'Closeness', texto: 'We take time to listen before suggesting an activity.' },
  { nombre: 'Sensitivity', texto: 'Each person decides what to share with the group.' },
  { nombre: 'Social Transformation', texto: 'We want more people to be able to learn a craft and get involved in their neighbourhood.' },
  { nombre: 'Independence', texto: 'We encourage everyone to make their own decisions and try out new skills independently.' },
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
  titulo: 'Meet the workshop team',
  parrafos: [
    'Our team brings together educators, psychosocial support workers, artists and craftspeople. We plan each session with people who know the group and work alongside participants to answer questions as they arise.',
    'We call our approach “El hilo que nos une”, the thread that connects us. We start with a practical task, such as making a garment. We show how to begin, leave time to practise and adapt the next step to each person.',
  ],
}

export const patronato: typeof es.patronato = {
  texto: 'The board of trustees oversees the Foundation and makes sure its resources serve its mission.',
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
  titulo: 'How we report on our work',
  texto:
    'See which documents are available about our work, finances and decisions. Contact us if you need more information.',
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
