import type { NextConfig } from 'next'
import { noticias } from './src/content/noticias'
import { programas } from './src/content/programas'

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
    // Solo las que vienen de Wix (las nuevas no tienen wixId).
    const deNoticias = noticias.filter((n) => n.wixId).map((n) => ({
      source: `/actualidad/${n.wixId}`,
      destination: n.publicada ? `/actualidad/${n.slug}` : '/actualidad',
      permanent: true,
    }))
    const conocidos = ['detalle', 'weaving-futures', ...programas.map((p) => p.slug)].join('$|')
    return [
      ...deNoticias,
      ...['', '/ca', '/en'].map((prefijo) => ({
        source: `${prefijo}/programas/crear-para-sanar`,
        destination: `${prefijo}/programas/crear-para-expresarse`,
        permanent: true,
      })),
      { source: '/programas/weaving-futures', destination: '/programas/detalle', permanent: true },
      // Las direcciones viejas de Wix (/programas/<id>) y los programas ocultos van a la lista de programas.
      { source: `/programas/:id((?!${conocidos}$).+)`, destination: '/programas', permanent: true },
      { source: `/ca/programas/:id((?!${conocidos}$).+)`, destination: '/ca/programas', permanent: true },
      { source: `/en/programas/:id((?!${conocidos}$).+)`, destination: '/en/programas', permanent: true },
    ]
  },
}

export default nextConfig
