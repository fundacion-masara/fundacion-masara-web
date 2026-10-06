import Link from 'next/link'
import { introProgramas } from '@/content/programas'
import { Revelar } from './revelar'

/** Bloque final de Programas: "Estamos en constante crecimiento". */
export function Crecimiento() {
  return (
    <section className="mx-auto w-full max-w-[120rem] px-6 py-20 lg:py-32">
      <Revelar>
        <div
          className="space-y-8 overflow-hidden rounded-3xl border border-foreground/10 bg-cover bg-center p-8 sm:p-12 lg:p-20"
          style={{ backgroundImage: 'url(/img/programas/fondo-crecimiento.jpeg)' }}
        >
          <div className="max-w-3xl space-y-6">
            <h2 className="font-heading text-4xl font-bold text-foreground lg:text-5xl">{introProgramas.crecimiento.titulo}</h2>
            <p className="font-paragraph text-base text-foreground/80">{introProgramas.crecimiento.texto}</p>
          </div>
          <div className="flex flex-col gap-4 pt-8 sm:flex-row">
            <Link
              href="/contacto"
              className="rounded-lg bg-primary px-8 py-4 text-center font-heading text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Contactar
            </Link>
            <Link
              href="/colabora"
              className="rounded-lg border-2 border-primary bg-background/60 px-8 py-4 text-center font-heading text-sm font-bold text-primary transition-colors hover:bg-primary/5"
            >
              Colaborar con Masara
            </Link>
          </div>
        </div>
      </Revelar>
    </section>
  )
}
