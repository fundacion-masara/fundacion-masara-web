// Versión en inglés de ../sitio.ts: mantener la misma forma.
// Solo las partes traducibles (navegación y textos); datos de contacto, redes y colaboradores siguen en ../sitio.ts.
import type { EnlaceNav } from '../sitio'
import type * as es from '../sitio'

export type { EnlaceNav } from '../sitio'

export const textosSitio: { lema: string; descripcion: string; ubicacion: string } = {
  lema: 'Conscious social transformation',
  descripcion:
    'A Barcelona-based social foundation transforming lives through art, education and emotional support for women, children and young people in vulnerable situations.',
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
      { texto: 'Become a Volunteer', href: '/colabora#voluntariado' },
      { texto: 'Corporate Partnerships', href: '/colabora#empresas' },
      { texto: 'Schools', href: '/colabora#centro-educativo' },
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
