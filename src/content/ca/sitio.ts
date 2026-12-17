// Versión en catalán de ../sitio.ts: mantener la misma forma.
// Solo las partes traducibles (navegación y textos); datos de contacto, redes y colaboradores siguen en ../sitio.ts.
import type { EnlaceNav } from '../sitio'
import type * as es from '../sitio'

export type { EnlaceNav } from '../sitio'

export const textosSitio: { lema: string; descripcion: string; ubicacion: string } = {
  lema: 'Transformació social conscient',
  descripcion:
    'Fundació social de Barcelona que transforma vides a través de l\'art, l\'educació i l\'acompanyament emocional de dones, infància i joves en situació vulnerable.',
  ubicacion: 'Barcelona, Catalunya',
}

export const navegacion: EnlaceNav[] = [
  { texto: 'Inici', href: '/' },
  {
    texto: 'Qui Som',
    href: '/quienes-somos',
    hijos: [
      { texto: 'Missió, Visió i Valors', href: '/quienes-somos#valores' },
      { texto: 'El Nostre Equip', href: '/quienes-somos#equipo' },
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
      { texto: 'Sigues Voluntari', href: '/colabora#voluntariado' },
      { texto: 'Aliances amb Empreses', href: '/colabora#empresas' },
      { texto: 'Centre Educatiu', href: '/colabora#centro-educativo' },
      { texto: 'Entitat', href: '/colabora#entidad' },
    ],
  },
  { texto: 'Contacte', href: '/contacto' },
]

export const navegacionPie: typeof es.navegacionPie = [
  { texto: 'Inici', href: '/' },
  { texto: 'Qui Som', href: '/quienes-somos' },
  { texto: 'Impacte', href: '/impacto' },
  { texto: 'Programes', href: '/programas' },
  { texto: 'Col·labora', href: '/colabora' },
  { texto: 'Actualitat', href: '/actualidad' },
  { texto: 'Contacte', href: '/contacto' },
]
