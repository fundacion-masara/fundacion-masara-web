import type { Metadata } from 'next'
import { Cabecera } from '@/components/cabecera'
import { Pie } from '@/components/pie'
import { sitio } from '@/content/sitio'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(sitio.url),
  title: {
    default: `${sitio.nombre} · Arte, educación y acompañamiento emocional`,
    template: `%s · ${sitio.nombreCorto}`,
  },
  description: sitio.descripcion,
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    siteName: sitio.nombre,
    images: ['/img/inicio/hero.jpg'],
  },
  icons: { icon: '/img/marca/logo.png' },
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <body className="flex min-h-screen flex-col">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
        >
          Saltar al contenido
        </a>
        <Cabecera />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Pie />
      </body>
    </html>
  )
}
