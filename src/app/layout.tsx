import type { Metadata } from 'next'
import { Barrio } from 'next/font/google'
import localFont from 'next/font/local'
import { Cabecera } from '@/components/cabecera'
import { Pie } from '@/components/pie'
import { sitio } from '@/content/sitio'
import './globals.css'

// Tipografías de la identidad de Masara (manual de marca, diciembre 2026). Se sirven desde la propia web.
// Barrio: las letras recortadas del logo, para los títulos grandes.
const display = Barrio({ subsets: ['latin'], weight: '400', variable: '--fuente-display', display: 'swap' })
// Avera Sans: el texto; su versión Brush, a pincel, para las notas a mano.
const texto = localFont({
  src: [
    { path: './fuentes/avera-regular.otf', weight: '400', style: 'normal' },
    { path: './fuentes/avera-bold.otf', weight: '700', style: 'normal' },
  ],
  variable: '--fuente-texto',
  display: 'swap',
})
const mano = localFont({ src: './fuentes/avera-brush.otf', weight: '400', variable: '--fuente-mano', display: 'swap' })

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
    <html lang="es" data-scroll-behavior="smooth" className={`${display.variable} ${texto.variable} ${mano.variable}`} suppressHydrationWarning>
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
