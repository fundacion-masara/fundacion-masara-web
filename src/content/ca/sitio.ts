// Versión en catalán de ../sitio.ts: mantener la misma forma.
// Solo las partes traducibles (navegación y textos); datos de contacto, redes y colaboradores siguen en ../sitio.ts.
import type { EnlaceNav } from '../sitio'
import type * as es from '../sitio'

export type { EnlaceNav } from '../sitio'

export const textosSitio: { lema: string; descripcion: string; ubicacion: string } = {
  lema: 'Art, educació i acompanyament',
  descripcion:
    'A Barcelona, la Fundació Masara Karuna acompanya dones, infants i joves que afronten desigualtats. Els nostres programes combinen art, educació i suport emocional.',
  ubicacion: 'Barcelona, Catalunya',
}

export const navegacion: EnlaceNav[] = [
  { texto: 'Inici', href: '/' },
  {
    texto: 'Qui som',
    href: '/quienes-somos',
    hijos: [
      { texto: 'Missió, visió i valors', href: '/quienes-somos#valores' },
      { texto: 'El nostre equip', href: '/quienes-somos#equipo' },
      { texto: 'Patronat', href: '/quienes-somos#patronato' },
      { texto: 'Transparència', href: '/quienes-somos#transparencia' },
    ],
  },
  { texto: 'Impacte', href: '/impacto' },
  { texto: 'Programes', href: '/programas' },
  { texto: 'Actualitat', href: '/actualidad' },
  {
    texto: 'Col·labora',
    href: '/colabora',
    hijos: [
      { texto: 'Voluntariat', href: '/colabora#voluntariado' },
      { texto: 'Empreses', href: '/colabora#empresas' },
      { texto: 'Centres educatius', href: '/colabora#centro-educativo' },
      { texto: 'Entitats socials', href: '/colabora#entidad' },
    ],
  },
  { texto: 'Contacte', href: '/contacto' },
]

export const navegacionPie: typeof es.navegacionPie = [
  { texto: 'Inici', href: '/' },
  { texto: 'Qui som', href: '/quienes-somos' },
  { texto: 'Impacte', href: '/impacto' },
  { texto: 'Programes', href: '/programas' },
  { texto: 'Col·labora', href: '/colabora' },
  { texto: 'Actualitat', href: '/actualidad' },
  { texto: 'Contacte', href: '/contacto' },
]
