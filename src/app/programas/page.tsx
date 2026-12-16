import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Colaboradores } from '@/components/colaboradores'
import { Revelar } from '@/components/revelar'
import { introProgramas, programas } from '@/content/programas'

export const metadata: Metadata = {
  title: 'Programas',
  description: introProgramas.subtitulo,
}

export default function Programas() {
  return (
    <>
      <section className="w-full border-b border-foreground/10 bg-background py-16 md:py-24">
        <Revelar className="mx-auto max-w-[100rem] px-4 md:px-8">
          <h1 className="mb-6 font-heading text-5xl font-bold text-foreground md:text-7xl">{introProgramas.titulo}</h1>
          <p className="max-w-2xl font-paragraph text-base text-foreground/70">{introProgramas.subtitulo}</p>
        </Revelar>
      </section>

      <section className="w-full flex-1 bg-background py-12 md:py-20">
        <ul className="mx-auto grid max-w-[100rem] gap-6 px-4 md:grid-cols-2 md:gap-8 md:px-8 lg:grid-cols-3">
          {programas.map((p, i) => (
            <Revelar as="li" key={p.slug} retraso={(i % 3) * 100} className="group h-full">
              <Link
                href={`/programas/detalle#${p.slug}`}
                className="flex h-full w-full flex-col overflow-hidden rounded-lg border border-foreground/15 bg-background text-left transition-all duration-300 hover:border-foreground/30 hover:shadow-lg"
              >
                <div className="relative h-48 overflow-hidden bg-foreground/5 md:h-56">
                  <Image
                    src={p.imagen}
                    alt={p.imagenAlt ?? p.nombre}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <div className="mb-4 flex size-10 items-center justify-center rounded-full bg-foreground/8">
                    <span className="font-heading text-sm font-bold text-foreground/70">{p.numero}</span>
                  </div>
                  <h2 className="mb-2 font-heading text-lg font-bold text-foreground transition-colors group-hover:text-primary md:text-xl">
                    {p.nombre}
                  </h2>
                  <p className="mb-4 font-paragraph text-sm text-foreground/60">{p.etiquetas}</p>
                  <p className="mb-4 line-clamp-3 flex-1 font-paragraph text-sm text-foreground/70">{p.resumen}</p>
                  <div className="border-t border-foreground/10 pt-4">
                    <span className="font-heading text-sm font-bold text-primary transition-colors group-hover:text-primary/80">
                      Ver más →
                    </span>
                  </div>
                </div>
              </Link>
            </Revelar>
          ))}
        </ul>
      </section>

      <Colaboradores />
    </>
  )
}
