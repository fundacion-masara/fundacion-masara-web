import type { Metadata } from 'next'
import { Bricolage_Grotesque, Caveat } from 'next/font/google'
import { Cabecera } from '@/components/cabecera'
import { Pie } from '@/components/pie'
import { sitio } from '@/content/sitio'
import './globals.css'

// Fuente de los títulos: se descarga al compilar y se sirve desde la propia web (sin peticiones a terceros).
const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['500', '700'], variable: '--fuente-display', display: 'swap' })
// Letra manuscrita, solo para notas y la frase de la Fundación (el toque casero).
const mano = Caveat({ subsets: ['latin'], weight: ['500', '700'], variable: '--fuente-mano', display: 'swap' })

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
    <html lang="es" data-scroll-behavior="smooth" className={`${display.variable} ${mano.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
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
