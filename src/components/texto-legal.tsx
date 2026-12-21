import type { ReactNode } from 'react'
import { TituloVivo } from '@/components/titulo-vivo'

/** Maqueta común de las páginas legales: columna estrecha y tipografía de lectura. */
/** En catalán y en inglés, el texto legal se muestra en castellano con este aviso hasta tener una traducción revisada. */
export function TextoLegal({ titulo, children, lang = 'es' }: { titulo: string; children: ReactNode; lang?: string }) {
  return (
    <section className="w-full py-2xl lg:py-3xl">
      <div className="container">
        <h1 className="text-display-s"><TituloVivo texto={titulo} /></h1>
        {lang !== 'es' && (
          <p className="mt-lg max-w-[42rem] border-l-4 border-groc pl-md text-ink">
            {lang === 'ca' ? 'Aquest text legal només està disponible en castellà.' : 'This legal text is only available in Spanish.'}
          </p>
        )}
        <div lang="es" className="mt-2xl max-w-[42rem] space-y-md leading-relaxed text-ink-2 [&_a]:rounded-card [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4 [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-focus [&_a:hover]:text-granate [&_h2]:mt-2xl [&_h2]:text-2xl [&_h2]:text-ink [&_h3]:mt-lg [&_h3]:text-lg [&_h3]:text-ink [&_li]:ml-lg [&_li]:list-disc [&_li]:pl-2xs [&_strong]:text-ink [&_ul]:space-y-xs">
          {children}
        </div>
      </div>
    </section>
  )
}
