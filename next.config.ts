import type { NextConfig } from 'next'
import { noticias } from './src/content/noticias'

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: '.*\\.vercel\\.app' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ]
  },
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
