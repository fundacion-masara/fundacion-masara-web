import Image from 'next/image'
import Link from 'next/link'
import { colaboradores } from '@/content/sitio'

/** Los logos reales de las entidades que colaboran con la Fundación, en una fila sobre una línea fina. */
export function Colaboradores() {
  return (
    <section id="colaboradores" className="w-full border-t border-rule bg-paper py-3xl">
      <div className="container grid gap-xl lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-3">
          <h2 className="text-title">Nuestros Colaboradores</h2>
          <p className="mt-sm text-sm text-ink-2">
            ¿Quieres colaborar con nosotros?{' '}
            <Link
              href="/contacto"
              className="rounded-card text-accent underline underline-offset-4 hover:text-granate active:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              Ponte en contacto
            </Link>
          </p>
        </div>
        <ul className="grid grid-cols-3 gap-md lg:col-span-9">
          {colaboradores.map((c) => {
            const logo = (
              <Image
                src={c.logo}
                alt={c.nombre}
                width={160}
                height={96}
                className="h-auto max-h-14 w-auto object-contain mix-blend-multiply"
              />
            )
            const caja = 'flex h-24 items-center justify-center rounded-card px-sm'
            return (
              <li key={c.nombre}>
                {c.url ? (
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${caja} transition-colors hover:bg-paper-2 active:bg-paper-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus`}
                  >
                    {logo}
                  </a>
                ) : (
                  <div className={caja}>{logo}</div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
