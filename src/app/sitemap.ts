import type { MetadataRoute } from 'next'
import { noticiasPublicadas } from '@/content/noticias'
import { programas } from '@/content/programas'
import { sitio } from '@/content/sitio'

// Cada página en castellano y sus versiones en catalán (/ca/…) y en inglés (/en/…), enlazadas entre sí.
function conIdiomas(entradas: MetadataRoute.Sitemap): MetadataRoute.Sitemap {
  return entradas.flatMap((e) => {
    const pagina = e.url.slice(sitio.url.length)
    const ca = `${sitio.url}/ca${pagina}`
    const en = `${sitio.url}/en${pagina}`
    const alternates = { languages: { es: e.url, ca, en } }
    return [
      { ...e, alternates },
      { ...e, url: ca, alternates },
      { ...e, url: en, alternates },
    ]
  })
}

export default function sitemap(): MetadataRoute.Sitemap {
  const paginas = ['', '/quienes-somos', '/impacto', '/programas', '/actualidad', '/colabora', '/donaciones', '/contacto']
  return conIdiomas([
    ...paginas.map((p) => ({ url: `${sitio.url}${p}`, changeFrequency: 'monthly' as const, priority: p ? 0.8 : 1 })),
    { url: `${sitio.url}/programas/detalle`, priority: 0.7 },
    ...programas.map((p) => ({ url: `${sitio.url}/programas/${p.slug}`, priority: 0.7 })),
    ...noticiasPublicadas.map((n) => ({ url: `${sitio.url}/actualidad/${n.slug}`, lastModified: n.fecha, priority: 0.6 })),
  ])
}
