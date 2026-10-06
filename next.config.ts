import type { NextConfig } from 'next'
import { noticias } from './src/content/noticias'

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 85],
  },
  async redirects() {
    // Las noticias de Wix vivían en /actualidad/<uuid>; ahora tienen slug legible.
    const deNoticias = noticias.map((n) => ({
      source: `/actualidad/${n.wixId}`,
      destination: n.publicada ? `/actualidad/${n.slug}` : '/actualidad',
      permanent: true,
    }))
    return [
      ...deNoticias,
      // "/programas/:id" se redirige en la propia página, aquí ":id" sería un parámetro.
      { source: '/programas/weaving-futures', destination: '/programas/detalle', permanent: true },
    ]
  },
}

export default nextConfig
