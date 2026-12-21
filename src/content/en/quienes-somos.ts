// Versión en inglés de ../quienes-somos.ts: mantener la misma forma.
import type * as es from '../quienes-somos'

export const quienesSomos: typeof es.quienesSomos = {
  titulo: 'About us',
  frase: 'We’re a social foundation based in Barcelona. We use education and art to explore our experiences as individuals and as a group.',
  texto:
    'We bring education, creativity and art together to support the changes people want for themselves and their communities. We work with women, children and young people facing inequality. Our workshops give them space to learn, express themselves and regain confidence in their abilities. We believe that alongside social policy, everyday relationships matter because they can respect each person’s dignity and foster a sense of belonging.',
  foto: '/img/programas/detalle-crear-para-sanar.png',
  nota: 'A Crear para Sanar workshop',
  alt: 'Several people working with fabrics, patterns and papers on a workshop table',
}

export const valores: typeof es.valores = [
  { nombre: 'Positive Activism', texto: 'We work with the people directly affected to find solutions, guided by care and hope.' },
  { nombre: 'Creativity', texto: 'Creating together can help us express how we feel and trust our judgement.' },
  { nombre: 'Closeness', texto: 'We listen to each person, respect their story and follow their pace.' },
  { nombre: 'Sensitivity', texto: 'We pay attention to our feelings and try to understand how others feel.' },
  { nombre: 'Social Transformation', texto: 'We work with communities to make improvements in everyday life last.' },
  { nombre: 'Awareness', texto: 'We take time to reflect on who we are and how we want to live.' },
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
  titulo: 'The Masara team',
  parrafos: [
    'Our team and the people who work with us design and run the Foundation’s projects. Our backgrounds include education, psychosocial support, the arts and practical trades. We share years of training and an approach that starts with listening to each person.',
    'We call our approach “El hilo que nos une” (The thread that connects us). It combines practical learning, creativity and support. We adapt each project with our partners so participants can become more independent and support one another.',
  ],
}

export const patronato: typeof es.patronato = {
  texto: 'The board of trustees governs the Foundation and makes sure it fulfils its mission.',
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
  titulo: 'Transparency',
  texto:
    'Find out how we work, what we achieve and how we manage the Foundation’s resources.',
  documentos: [
    { nombre: 'Annual reports', texto: 'Our activities, results and finances for each year.' },
    {
      nombre: 'Code of conduct and good practice',
      texto: 'The ethical principles and guidelines we follow in our daily work.',
      url: 'https://drive.google.com/file/d/1_DuzzHO9Bv8eZ3TtAA27llZNpADNTR3B/preview',
    },
    {
      nombre: 'Governance',
      texto: 'How we organise our work and make decisions.',
      url: 'https://drive.google.com/file/d/17nv0_P8w84zBIIsqhk9s_YJ6W0x1iy_L/preview',
    },
    { nombre: 'Audits', texto: 'Independent reviews of our work and compliance with regulations.' },
  ],
  documentosUrl: 'https://drive.google.com/file/d/1l2yY9Y75pxpde2ZL3TspCM-A4xmEem6J/preview',
}
