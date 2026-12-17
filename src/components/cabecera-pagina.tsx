import Image from 'next/image'
import type { ReactNode } from 'react'
import { NotaMano } from './costura'
import { Rotulo } from './rotulo'

/**
 * Cabecera de las páginas interiores: título y frase a la izquierda,
 * y una foto real de la Fundación a la derecha cuando la hay.
 */
export function CabeceraPagina({
  titulo,
  frase,
  foto,
  alt = '',
  encuadre = 'object-center',
  nota,
  children,
}: {
  titulo: string
  frase?: ReactNode
  foto?: string
  alt?: string
  /** Clase de Tailwind para elegir qué parte de la foto se ve (object-top, object-[50%_30%]…). */
  encuadre?: string
  /** Nota escrita a mano bajo la foto. */
  nota?: string
  children?: ReactNode
}) {
  return (
    <section className={`w-full ${foto ? 'border-b border-rule' : ''}`}>
      <div
        className={`container grid gap-xl ${
          foto ? 'py-2xl lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:items-center lg:gap-2xl lg:py-3xl' : 'pb-lg pt-2xl lg:pt-3xl'
        }`}
      >
        <div className="animate-aparecer">
          <h1 className="max-w-[16ch]">
            <Rotulo texto={titulo} />
          </h1>
          {frase && <div className="lead mt-lg max-w-[52ch] text-ink-2">{frase}</div>}
          {children && <div className="mt-xl flex flex-wrap gap-sm">{children}</div>}
        </div>
        {foto && (
          <figure className="lg:rotate-[0.6deg]">
            <div className="foto foto--cosida relative aspect-[4/3] w-full">
              <Image src={foto} alt={alt} fill priority sizes="(min-width: 64rem) 50vw, 100vw" className={`object-cover ${encuadre}`} />
            </div>
            {nota && <NotaMano className="text-right">{nota}</NotaMano>}
          </figure>
        )}
      </div>
    </section>
  )
}
