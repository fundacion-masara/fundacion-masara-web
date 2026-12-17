import type { MetadataRoute } from 'next'
import { noticiasPublicadas } from '@/content/noticias'
import { programas } from '@/content/programas'
import { sitio } from '@/content/sitio'

// Cada página en castellano y su versión en catalán (/ca/…), enlazadas entre sí.
function conCatalan(entradas: MetadataRoute.Sitemap): MetadataRoute.Sitemap {
  return entradas.flatMap((e) => {
    const ca = `${sitio.url}/ca${e.url.slice(sitio.url.length)}`
    const alternates = { languages: { es: e.url, ca } }
    return [
      { ...e, alternates },
      { ...e, url: ca, alternates },
    ]
  })
}

export default function sitemap(): MetadataRoute.Sitemap {
  const paginas = ['', '/quienes-somos', '/impacto', '/programas', '/actualidad', '/colabora', '/donaciones', '/contacto']
  return conCatalan([
    ...paginas.map((p) => ({ url: `${sitio.url}${p}`, changeFrequency: 'monthly' as const, priority: p ? 0.8 : 1 })),
    { url: `${sitio.url}/programas/detalle`, priority: 0.7 },
    ...programas.map((p) => ({ url: `${sitio.url}/programas/${p.slug}`, priority: 0.7 })),
    ...noticiasPublicadas.map((n) => ({ url: `${sitio.url}/actualidad/${n.slug}`, lastModified: n.fecha, priority: 0.6 })),
  ])
}
