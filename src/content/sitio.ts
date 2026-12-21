export const sitio = {
  nombre: 'Fundación Masara Karuna',
  nombreCorto: 'Fundación Masara',
  url: 'https://www.fundacionmasara.org',
  lema: 'Arte, educación y acompañamiento',
  descripcion:
    'En Barcelona, la Fundación Masara Karuna acompaña a mujeres, niñas, niños y jóvenes que afrontan desigualdades. Nuestros programas combinan arte, educación y apoyo emocional.',
  email: 'info@fundacionmasara.org',
  telefono: '+34 681 890 404',
  telefonoHref: 'tel:+34681890404',
  ubicacion: 'Barcelona, Cataluña',
  direccion: 'Rambla de Catalunya, 135, 4º 1ª, 08008 Barcelona',
  nif: 'G24974388',
  redes: {
    instagram: 'https://www.instagram.com/fundacion_masara/',
    linkedin: 'https://www.linkedin.com/company/fundacion-masara/',
    facebook: 'https://www.facebook.com/fundacionmasara',
  },
  bizum: '+34 681 890 404',
  // Confirmado por la Fundación (17/12/2026): el Bizum está a nombre de la Fundación.
  bizumConfirmado: true,
  // La Fundación no quiere publicar el IBAN en la web: se pide por correo.
  iban: '',
  beneficiario: 'Fundación Masara Karuna',
}

export type EnlaceNav = {
  texto: string
  href: string
  hijos?: { texto: string; href: string }[]
}

export const navegacion: EnlaceNav[] = [
  { texto: 'Inicio', href: '/' },
  {
    texto: 'Quiénes somos',
    href: '/quienes-somos',
    hijos: [
      { texto: 'Misión, visión y valores', href: '/quienes-somos#valores' },
      { texto: 'Nuestro equipo', href: '/quienes-somos#equipo' },
      { texto: 'Patronato', href: '/quienes-somos#patronato' },
      { texto: 'Transparencia', href: '/quienes-somos#transparencia' },
    ],
  },
  { texto: 'Impacto', href: '/impacto' },
  { texto: 'Programas', href: '/programas' },
  { texto: 'Actualidad', href: '/actualidad' },
  {
    texto: 'Participa',
    href: '/colabora',
    hijos: [
      { texto: 'Voluntariado', href: '/colabora#voluntariado' },
      { texto: 'Empresas', href: '/colabora#empresas' },
      { texto: 'Centros educativos', href: '/colabora#centro-educativo' },
      { texto: 'Entidades sociales', href: '/colabora#entidad' },
    ],
  },
  { texto: 'Contacto', href: '/contacto' },
]

export const navegacionPie = [
  { texto: 'Inicio', href: '/' },
  { texto: 'Quiénes somos', href: '/quienes-somos' },
  { texto: 'Impacto', href: '/impacto' },
  { texto: 'Programas', href: '/programas' },
  { texto: 'Participa', href: '/colabora' },
  { texto: 'Actualidad', href: '/actualidad' },
  { texto: 'Contacto', href: '/contacto' },
]

export const colaboradores = [
  { nombre: 'ALFFO', logo: '/img/colaboradores/alffo.png', url: 'https://www.alfahogar.com/' },
  { nombre: 'Casal dels Infants', logo: '/img/colaboradores/casal-dels-infants.png' },
  { nombre: 'La CIBA', logo: '/img/colaboradores/la-ciba.jpg', url: 'https://laciba.gramenet.cat/' },
  { nombre: 'Unió Segones Oportunitats', logo: '/img/colaboradores/unio-segones-oportunitats.jpg', url: 'https://uniosegonesoportunitats.com/' },
  { nombre: 'LaFACT Zona 60', logo: '/img/colaboradores/lafact.png', url: 'https://lafact.cat/zona60/' },
  {
    nombre: 'Magín Pont - Abogados y Asesores Tributarios',
    logo: '/img/colaboradores/magin-pont.png',
  },
  { nombre: 'Superacción - Sumando Huellas', logo: '/img/colaboradores/superaccion.png' },
  { nombre: 'Humaniza', logo: '/img/colaboradores/humaniza.png' },
  { nombre: 'NCCM', logo: '/img/colaboradores/nccm.png' },
  { nombre: 'Escola Peter Pan', logo: '/img/colaboradores/escola-peter-pan.png', url: 'https://peterpan.cat/' },
  { nombre: 'El Son de la Puntada', logo: '/img/colaboradores/el-son-de-la-puntada.png' },
  { nombre: 'Coser para Ti', logo: '/img/colaboradores/coser-para-ti.png', url: 'https://coserparati.com/' },
  // Añadido a petición de la Fundación (17/12/2026): Consta, el programa de gestión que usa la Fundación.
  { nombre: 'Consta', logo: '/img/colaboradores/consta.png', url: 'https://constagestion.app/' },
]
