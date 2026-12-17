import type { MetadataRoute } from 'next'
import { noticiasPublicadas } from '@/content/noticias'
import { programas } from '@/content/programas'
import { sitio } from '@/content/sitio'

export default function sitemap(): MetadataRoute.Sitemap {
  const paginas = ['', '/quienes-somos', '/impacto', '/programas', '/actualidad', '/colabora', '/donaciones', '/contacto']
  return [
    ...paginas.map((p) => ({ url: `${sitio.url}${p}`, changeFrequency: 'monthly' as const, priority: p ? 0.8 : 1 })),
    { url: `${sitio.url}/programas/detalle`, priority: 0.7 },
    ...programas.map((p) => ({ url: `${sitio.url}/programas/${p.slug}`, priority: 0.7 })),
    ...noticiasPublicadas.map((n) => ({ url: `${sitio.url}/actualidad/${n.slug}`, lastModified: n.fecha, priority: 0.6 })),
  ]
}
