import type { Metadata } from 'next'
import Image from 'next/image'
import { Colaboradores } from '@/components/colaboradores'
import { Crecimiento } from '@/components/crecimiento'
import { Revelar } from '@/components/revelar'
import { introProgramas, programas } from '@/content/programas'

export const metadata: Metadata = {
  title: introProgramas.tituloDetalle,
  description: introProgramas.subtituloDetalle,
}

export default function DetalleProgramas() {
  return (
    <>
      <section className="relative flex min-h-[calc(100svh-6rem)] w-full items-center overflow-hidden py-32">
        <div className="absolute inset-0 z-0">
          <Image src="/img/programas/detalle-hero.png" alt="" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-black/45" />
        </div>
        <Revelar className="relative z-10 mx-auto w-full max-w-[120rem] px-8 md:px-16 lg:px-24">
          <h1 className="mb-12 text-center font-heading text-5xl font-bold text-background md:text-6xl lg:text-7xl">
            {introProgramas.tituloDetalle}
          </h1>
          <p className="mx-auto max-w-5xl text-center font-paragraph text-lg leading-relaxed tracking-wide text-background/95">
            {introProgramas.subtituloDetalle}
          </p>
        </Revelar>
      </section>

      <section className="mx-auto w-full max-w-[120rem] px-6 py-20 lg:py-32">
        <div className="mx-auto max-w-4xl space-y-8">
          <Revelar className="flex justify-center">
            <Image
              src="/img/programas/detalle-transformacion.png"
              alt="El Poder de la Transformación"
              width={1600}
              height={200}
              className="h-auto w-full max-w-4xl"
            />
          </Revelar>
          <div className="space-y-6 font-paragraph text-base leading-relaxed text-foreground/80">
            {introProgramas.parrafos.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <p>{introProgramas.pilaresTitulo}</p>
            <ul className="grid gap-6 pt-4 md:grid-cols-2">
              {introProgramas.pilares.map((pi, i) => (
                <Revelar as="li" key={pi.nombre} retraso={i * 80} className="rounded-xl border border-foreground/10 bg-background/50 p-6">
                  <h2 className="mb-2 font-heading text-lg font-bold text-foreground">{pi.nombre}</h2>
                  <p className="text-sm text-foreground/70">{pi.texto}</p>
                </Revelar>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        className="fondo-fijo relative w-full py-20 lg:py-32"
        style={{ backgroundImage: 'url(/img/programas/detalle-fondo.png)' }}
      >
        <div className="mx-auto max-w-[120rem] space-y-20 px-6">
          {programas.map((p, i) => {
            const invertido = i % 2 === 1
            return (
              <article key={p.slug} id={p.slug} className="scroll-mt-28 space-y-12">
                <div className="grid items-center gap-12 md:grid-cols-2">
                  <Revelar className={invertido ? 'md:order-2' : ''}>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <p className="font-heading text-sm font-bold uppercase tracking-wider text-primary">Programa {p.numero}</p>
                        <h2 className="font-heading text-4xl font-bold text-foreground lg:text-5xl">{p.nombre}</h2>
                      </div>
                      <p className="font-paragraph text-base text-foreground/80">{p.detalle}</p>
                      <ul className="space-y-3 pt-4">
                        {p.puntos.map((pt) => (
                          <li key={pt} className="flex items-center gap-3 text-foreground/80">
                            <span className="size-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                            <span className="font-paragraph text-sm">{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Revelar>
                  <Revelar
                    retraso={120}
                    className={`relative h-96 overflow-hidden rounded-2xl bg-gradient-to-br from-groc/20 to-secondary/20 lg:h-[500px] ${invertido ? 'md:order-1' : ''}`}
                  >
                    <Image
                      src={p.imagenDetalle}
                      alt={p.nombre}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </Revelar>
                </div>

                {p.insignia && (
                  <div id="tejiendo-futuros" className="scroll-mt-28 space-y-8 border-t border-foreground/10 pt-12">
                    <Revelar className="space-y-4">
                      <p className="inline-block rounded-full border border-primary/20 px-4 py-2 font-heading text-sm font-bold uppercase tracking-wider text-primary">
                        Programa Insignia
                      </p>
                      <h3 className="font-heading text-3xl font-bold text-foreground lg:text-4xl">{p.insignia.nombre}</h3>
                      <p className="max-w-2xl font-paragraph text-base text-foreground/80">{p.insignia.texto}</p>
                    </Revelar>
                    {p.insignia.sostenibilidad && (
                      <Revelar className="max-w-4xl rounded-2xl border-l-4 border-secondary bg-background/85 p-6 md:p-8">
                        <h4 className="mb-3 font-heading text-xl text-foreground">Sostenibilidad social en acción</h4>
                        <p className="font-paragraph text-sm leading-relaxed text-foreground/80 md:text-base">{p.insignia.sostenibilidad}</p>
                      </Revelar>
                    )}
                    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                      {p.insignia.derivados.map((d, j) => (
                        <Revelar
                          as="li"
                          key={d.nombre}
                          retraso={j * 80}
                          className="space-y-4 rounded-xl border border-foreground/10 bg-background/70 p-6 transition-all hover:border-primary/30"
                        >
                          <h4 className="font-heading text-lg font-bold text-foreground">{d.nombre}</h4>
                          <p className="font-paragraph text-sm leading-relaxed text-foreground/70">{d.texto}</p>
                        </Revelar>
                      ))}
                    </ul>
                  </div>
                )}

                {i < programas.length - 1 && (
                  <div className="h-px bg-gradient-to-r from-transparent via-foreground/20 to-transparent" />
                )}
              </article>
            )
          })}
        </div>
      </section>

      <Crecimiento />
      <Colaboradores />
    </>
  )
}
