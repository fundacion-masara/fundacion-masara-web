import type { ReactNode } from 'react'

/** Maqueta común de las páginas legales: columna estrecha y tipografía de lectura. */
export function TextoLegal({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="w-full bg-background py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="font-heading text-4xl font-bold text-foreground md:text-5xl">{titulo}</h1>
        <div className="mt-10 space-y-4 font-paragraph leading-relaxed text-foreground/80 [&_a]:text-primary [&_a]:underline [&_a]:hover:text-primary/80 [&_h2]:mt-10 [&_h2]:font-heading [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-foreground [&_h3]:mt-6 [&_h3]:font-heading [&_h3]:font-bold [&_h3]:text-foreground [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_strong]:text-foreground [&_ul]:space-y-2">
          {children}
        </div>
      </div>
    </section>
  )
}
