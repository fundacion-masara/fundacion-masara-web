export const sitio = {
  nombre: 'Fundación Masara Karuna',
  nombreCorto: 'Fundación Masara',
  url: 'https://www.fundacionmasara.org',
  lema: 'Transformación social consciente',
  descripcion:
    'Fundación social de Barcelona que transforma vidas a través del arte, la educación y el acompañamiento emocional de mujeres, infancia y jóvenes en situación vulnerable.',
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
  // Interruptor del Bizum: con false, la web no invita a donar por Bizum y dice que las donaciones llegarán pronto.
  // Pasar a true cuando la Fundación confirme que ya recibe donaciones. Si el banco da otro número o código, se cambia arriba, en `bizum`.
  bizumConfirmado: false,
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
    texto: 'Quiénes Somos',
    href: '/quienes-somos',
    hijos: [
      { texto: 'Misión, Visión y Valores', href: '/quienes-somos#valores' },
      { texto: 'Nuestro Equipo', href: '/quienes-somos#equipo' },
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
      { texto: 'Sé Voluntario', href: '/colabora#voluntariado' },
      { texto: 'Alianzas con Empresas', href: '/colabora#empresas' },
      { texto: 'Centro Educativo', href: '/colabora#centro-educativo' },
      { texto: 'Entidad', href: '/colabora#entidad' },
    ],
  },
  { texto: 'Contacto', href: '/contacto' },
]

export const navegacionPie = [
  { texto: 'Inicio', href: '/' },
  { texto: 'Quiénes Somos', href: '/quienes-somos' },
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
