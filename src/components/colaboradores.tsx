import Image from 'next/image'
import Link from 'next/link'
import { colaboradores } from '@/content/sitio'

/** Franja de logos que cerraba todas las páginas en la web original. */
export function Colaboradores() {
  return (
    <section id="colaboradores" className="flex w-full justify-center bg-background py-8 md:py-12">
      <div className="max-w-[100rem] px-8 md:px-16 lg:px-24">
        <div className="mb-8 text-center">
          <h2 className="mb-1 font-heading text-base font-bold text-primary">Nuestros Colaboradores</h2>
        </div>
        <ul className="flex flex-wrap justify-center gap-6 px-4 py-6">
          {colaboradores.map((c) => {
            const logoCuadrado = c.nombre === 'La CIBA' || c.nombre === 'Unió Segones Oportunitats'
            const logo = (
              <Image src={c.logo} alt={c.nombre} width={160} height={96} className={`h-auto w-auto object-contain ${logoCuadrado ? 'max-h-20' : 'max-h-16'}`} />
            )
            const caja = 'flex h-24 w-48 items-center justify-center rounded-lg p-2 transition-shadow duration-300 hover:shadow-md'
            return (
              <li key={c.nombre}>
                {c.url ? (
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className={caja}>
                    {logo}
                  </a>
                ) : (
                  <div className={caja}>{logo}</div>
                )}
              </li>
            )
          })}
        </ul>
        <div className="mt-6 text-center">
          <p className="font-paragraph text-xs text-secondary-foreground">
            ¿Quieres colaborar con nosotros?{' '}
            <Link href="/contacto" className="text-primary hover:underline">
              Ponte en contacto
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
