import type { Metadata } from 'next'
import { Barrio } from 'next/font/google'
import localFont from 'next/font/local'
import { Cabecera } from '@/components/cabecera'
import { Pie } from '@/components/pie'
import { notFound } from 'next/navigation'
import { ProveedorIdioma } from '@/components/idioma'
import { sitio } from '@/content/sitio'
import { textosSitio } from '@/content/ca/sitio'
import { textos } from '@/content/textos'
import { esIdioma, idiomas } from '@/lib/idioma'
import '../globals.css'

// Tipografías de la identidad de Masara (manual de marca, diciembre 2026). Se sirven desde la propia web.
// Barrio: las letras recortadas del logo, para los títulos grandes.
const display = Barrio({ subsets: ['latin'], weight: '400', variable: '--fuente-display', display: 'swap' })
// Avera Sans: el texto; su versión Brush, a pincel, para las notas a mano.
const texto = localFont({
  src: [
    { path: '../fuentes/avera-regular.otf', weight: '400', style: 'normal' },
    { path: '../fuentes/avera-bold.otf', weight: '700', style: 'normal' },
  ],
  variable: '--fuente-texto',
  display: 'swap',
})
const mano = localFont({ src: '../fuentes/avera-brush.otf', weight: '400', variable: '--fuente-mano', display: 'swap' })

// Solo existen /… (castellano) y /ca/… (catalán); cualquier otro idioma da 404 (ver más abajo).
export function generateStaticParams() {
  return idiomas.map((lang) => ({ lang }))
}

export async function generateMetadata(props: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await props.params
  const ca = lang === 'ca'
  return {
  metadataBase: new URL(sitio.url),
  title: {
    default: ca
      ? 'Fundació Masara Karuna · Art, educació i acompanyament emocional'
      : `${sitio.nombre} · Arte, educación y acompañamiento emocional`,
    template: ca ? '%s · Fundació Masara' : `%s · ${sitio.nombreCorto}`,
  },
  description: ca ? textosSitio.descripcion : sitio.descripcion,
  openGraph: {
    type: 'website',
    locale: ca ? 'ca_ES' : 'es_ES',
    siteName: sitio.nombre,
    images: ['/img/inicio/hero.jpg'],
  },
  icons: { icon: '/img/marca/logo.png' },
  }
}

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params
  if (!esIdioma(lang)) notFound()
  const t = textos(lang).comun
  return (
    <html lang={lang} data-scroll-behavior="smooth" className={`overflow-x-clip ${display.variable} ${texto.variable} ${mano.variable}`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col overflow-x-clip">
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          {t.saltar}
        </a>
        <ProveedorIdioma lang={lang}>
          <Cabecera />
          <main id="contenido" className="flex-1">
            {children}
          </main>
          <Pie lang={lang} />
        </ProveedorIdioma>
      </body>
    </html>
  )
}
