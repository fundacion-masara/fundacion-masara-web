import Image from 'next/image'
import Link from 'next/link'
import { sitio } from '@/content/sitio'
import { Hilos } from './costura'
import { Redes } from './redes'

const secciones = [
  { texto: 'Inicio', href: '/' },
  { texto: 'Quiénes Somos', href: '/quienes-somos' },
  { texto: 'Impacto', href: '/impacto' },
  { texto: 'Programas', href: '/programas' },
  { texto: 'Colabora', href: '/colabora' },
  { texto: 'Actualidad', href: '/actualidad' },
  { texto: 'Contacto', href: '/contacto' },
]

const enlace =
  'rounded-card text-ink-2 underline-offset-4 transition-colors hover:text-accent hover:underline active:text-granate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus'

/** Pie en mástil: el logo grande sobre los enlaces, la dirección y la línea legal. */
export function Pie() {
  return (
    <footer className="w-full bg-paper-2">
      <Hilos />
      <div className="container py-3xl">
        <div className="grid gap-2xl lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              href="/"
              aria-label="Fundación Masara Karuna, inicio"
              className="inline-block rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
            >
              <span className="flex items-center gap-lg">
                <Image src="/img/marca/isotipo-azul.png" alt="" width={480} height={457} className="h-auto w-20 md:w-24 isotipo" />
                <Image src="/img/marca/logo-footer.png" alt="" width={320} height={160} className="h-auto w-48 md:w-60" />
              </span>
            </Link>
            <p className="mt-lg max-w-[34ch] text-lead text-ink-2">{sitio.lema}</p>
          </div>

          <nav aria-label="Secciones" className="lg:col-span-3">
            <ul className="flex flex-col gap-sm">
              {secciones.map((e) => (
                <li key={e.href}>
                  <Link href={e.href} className={enlace}>
                    {e.texto}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-md lg:col-span-4">
            <address className="not-italic text-ink-2">
              {sitio.direccion}
              <br />
              <a href={`mailto:${sitio.email}`} className={enlace}>
                {sitio.email}
              </a>
            </address>
            <Redes className="text-ink" fondo="bg-paper" />
          </div>
        </div>

        {/* Los Objetivos de Desarrollo Sostenible, pequeños y centrados al pie */}
        <div className="mt-2xl flex justify-center">
          <Image src="/img/marca/ods.png" alt="Objetivos de Desarrollo Sostenible" width={260} height={90} className="h-auto w-24" />
        </div>

        <div className="mt-xl flex flex-col gap-md border-t border-rule pt-lg text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {sitio.nombre}
          </p>
          <ul className="flex gap-lg">
            <li>
              <Link href="/legal" className={enlace}>
                Aviso Legal
              </Link>
            </li>
            <li>
              <Link href="/privacy" className={enlace}>
                Política de Privacidad
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
