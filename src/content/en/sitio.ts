// Versión en inglés de ../sitio.ts: mantener la misma forma.
// Solo las partes traducibles (navegación y textos); datos de contacto, redes y colaboradores siguen en ../sitio.ts.
import type { EnlaceNav } from '../sitio'
import type * as es from '../sitio'

export type { EnlaceNav } from '../sitio'

export const textosSitio: { lema: string; descripcion: string; ubicacion: string } = {
  lema: 'Art, education and support',
  descripcion:
    'At Fundación Masara Karuna in Barcelona, we work with women, children and young people facing inequality. Our programmes bring together art, education and emotional support.',
  ubicacion: 'Barcelona, Catalonia',
}

export const navegacion: EnlaceNav[] = [
  { texto: 'Home', href: '/' },
  {
    texto: 'About Us',
    href: '/quienes-somos',
    hijos: [
      { texto: 'Mission, Vision and Values', href: '/quienes-somos#valores' },
      { texto: 'Our Team', href: '/quienes-somos#equipo' },
      { texto: 'Board of Trustees', href: '/quienes-somos#patronato' },
      { texto: 'Transparency', href: '/quienes-somos#transparencia' },
    ],
  },
  { texto: 'Impact', href: '/impacto' },
  { texto: 'Programmes', href: '/programas' },
  { texto: 'News', href: '/actualidad' },
  {
    texto: 'Get Involved',
    href: '/colabora',
    hijos: [
      { texto: 'Volunteering', href: '/colabora#voluntariado' },
      { texto: 'Companies', href: '/colabora#empresas' },
      { texto: 'Schools and universities', href: '/colabora#centro-educativo' },
      { texto: 'Organisations', href: '/colabora#entidad' },
    ],
  },
  { texto: 'Contact', href: '/contacto' },
]

export const navegacionPie: typeof es.navegacionPie = [
  { texto: 'Home', href: '/' },
  { texto: 'About Us', href: '/quienes-somos' },
  { texto: 'Impact', href: '/impacto' },
  { texto: 'Programmes', href: '/programas' },
  { texto: 'Get Involved', href: '/colabora' },
  { texto: 'News', href: '/actualidad' },
  { texto: 'Contact', href: '/contacto' },
]
