import Image from 'next/image'
import Link from 'next/link'
import { Mail, MapPin } from 'lucide-react'
import { sitio } from '@/content/sitio'
import { Redes } from './redes'

const columnas = [
  [
    { texto: 'Inicio', href: '/' },
    { texto: 'Quiénes Somos', href: '/quienes-somos' },
    { texto: 'Impacto', href: '/impacto' },
  ],
  [
    { texto: 'Programas', href: '/programas' },
    { texto: 'Colabora', href: '/colabora' },
    { texto: 'Actualidad', href: '/actualidad' },
    { texto: 'Contacto', href: '/contacto' },
  ],
]

const enlace = 'font-paragraph text-secondary-foreground transition-colors hover:text-primary'

export function Pie() {
  return (
    <footer className="w-full bg-background">
      <div className="mx-auto max-w-[80rem] bg-primary-foreground px-8 py-16 md:px-16 md:py-24 lg:px-24">
        <div className="mb-12 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="mb-4 flex items-center">
              <Image src="/img/marca/logo-footer.png" alt="Masara Karuna Logo" width={160} height={80} className="h-auto w-40" />
            </Link>
            <div className="mb-4 flex items-start gap-2 text-secondary-foreground">
              <MapPin className="mt-1 size-5 shrink-0" aria-hidden="true" />
              <p className="font-paragraph text-base">
                {sitio.ubicacion}
                <br />
                {sitio.lema}
              </p>
            </div>
          </div>

          {columnas.map((col, i) => (
            <nav key={i} aria-label={i ? 'Más secciones' : 'Secciones'} className="flex flex-col gap-3">
              {col.map((e) => (
                <Link key={e.href} href={e.href} className={`${enlace} text-base`}>
                  {e.texto}
                </Link>
              ))}
            </nav>
          ))}

          <div>
            <h4 className="mb-4 font-heading text-xl text-secondary-foreground">Síguenos</h4>
            <Redes className="mb-6 text-secondary-foreground" />
            <a href={`mailto:${sitio.email}`} className={`${enlace} flex items-center gap-2 text-base`}>
              <Mail className="size-5" aria-hidden="true" />
              {sitio.email}
            </a>
          </div>
        </div>

        <div className="border-t border-foreground/10 pt-8">
          <div className="mb-8 flex justify-center">
            <Image src="/img/marca/ods.png" alt="Objetivos de Desarrollo Sostenible" width={260} height={90} className="h-auto w-64" />
          </div>
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="font-paragraph text-sm text-secondary-foreground">
              © {new Date().getFullYear()} {sitio.nombre}. Todos los derechos reservados.
            </p>
            <div className="flex gap-6">
              <Link href="/legal" className={`${enlace} text-sm`}>
                Aviso Legal
              </Link>
              <Link href="/privacy" className={`${enlace} text-sm`}>
                Política de Privacidad
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
