import Image from 'next/image'
import Link from '@/components/enlace'
import { colaboradores } from '@/content/sitio'
import { TituloVivo } from '@/components/titulo-vivo'
import { textos } from '@/content/textos'
import type { Idioma } from '@/lib/idioma'

/**
 * Los logos reales de las entidades que colaboran con la Fundación, en una cinta
 * que se desliza de izquierda a derecha. Se para al pasar el ratón o al enfocarla con el teclado;
 * con "reducir movimiento" activado en el dispositivo, los logos se quedan quietos.
 */
function Logos({ copia = false }: { copia?: boolean }) {
  return (
    <ul className="cinta-fila" aria-hidden={copia || undefined}>
      {colaboradores.map((c) => {
        const logo = (
          <Image
            src={c.logo}
            alt={copia ? '' : c.nombre}
            width={160}
            height={96}
            className="h-auto max-h-16 w-auto max-w-40 object-contain mix-blend-multiply"
          />
        )
        const caja = 'flex h-24 w-48 items-center justify-center rounded-card px-sm'
        return (
          <li key={c.nombre}>
            {c.url ? (
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={copia ? -1 : undefined}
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
  )
}

export function Colaboradores({ lang }: { lang: Idioma }) {
  const t = textos(lang).comun
  return (
    <section id="colaboradores" className="w-full border-t border-rule bg-paper py-section-gap-s">
      <div className="container flex flex-wrap items-end justify-between gap-md">
        <h2 className="text-section"><TituloVivo texto={t.colaboradores} /></h2>
        <p className="text-ink-2">
          {t.quieresColaborar}{' '}
          <Link
            href="/contacto"
            className="rounded-card text-accent underline underline-offset-4 hover:text-granate active:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            {t.ponteEnContacto}
          </Link>
        </p>
      </div>
      <div className="cinta mt-xl">
        <div className="cinta-pista">
          <Logos />
          <Logos copia />
        </div>
      </div>
    </section>
  )
}
