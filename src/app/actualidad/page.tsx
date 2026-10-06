import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Calendar } from 'lucide-react'
import { Colaboradores } from '@/components/colaboradores'
import { FormularioNewsletter } from '@/components/formularios'
import { Revelar } from '@/components/revelar'
import { formatearFecha, noticiasPublicadas } from '@/content/noticias'

const subtitulo =
  'Noticias, artículos, proyectos, notas de prensa y contenido multimedia sobre las iniciativas, alianzas e impacto social.'

export const metadata: Metadata = { title: 'Actualidad', description: subtitulo }

export default function Actualidad() {
  return (
    <>
      <section
        className="fondo-fijo relative w-full overflow-hidden py-24 md:py-32"
        style={{ backgroundImage: 'url(/img/actualidad/hero.png)' }}
      >
        <div className="absolute inset-0 bg-black/30" />
        <Revelar className="relative z-10 mx-auto max-w-[100rem] px-8 md:px-16 lg:px-24">
          <h1 className="mb-8 text-center font-heading text-5xl text-primary-foreground md:text-7xl lg:text-8xl">Actualidad</h1>
          <p className="mx-auto max-w-4xl text-center font-paragraph text-base text-primary-foreground md:text-lg">{subtitulo}</p>
        </Revelar>
      </section>

      <section className="w-full bg-background py-24 md:py-32">
        <ul className="mx-auto grid max-w-[100rem] grid-cols-1 gap-8 px-6 md:grid-cols-2 md:px-16 lg:gap-12 lg:px-24">
          {noticiasPublicadas.map((n, i) => (
            <Revelar as="li" key={n.slug} retraso={(i % 2) * 120} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-foreground/10 bg-white transition-all duration-300 hover:border-primary/30 hover:shadow-lg">
                <div className="relative h-64 overflow-hidden bg-foreground/5 md:h-72">
                  <Image
                    src={n.imagen}
                    alt={n.titulo}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="relative flex flex-grow flex-col overflow-hidden rounded-lg border-2 border-primary/20 bg-gradient-to-br from-background to-secondary/5 p-6 transition-all duration-500 group-hover:border-primary md:p-8">
                  <div className="absolute inset-0 z-0 bg-gradient-to-tl from-primary/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative z-10 flex h-full flex-col">
                    <div className="mb-4 flex items-center gap-3 self-start rounded-full bg-primary/10 px-3 py-1 text-sm text-foreground/70 shadow-inner">
                      <Calendar className="size-4" aria-hidden="true" />
                      <time dateTime={n.fecha} className="font-paragraph font-medium tracking-wide">
                        {formatearFecha(n.fecha)}
                      </time>
                    </div>
                    <h2 className="mb-4 line-clamp-3 font-heading text-xl font-bold text-foreground transition-colors duration-300 group-hover:text-primary">
                      {n.titulo}
                    </h2>
                    <p className="mb-6 line-clamp-4 flex-grow font-paragraph text-sm text-foreground/80">{n.resumen}</p>
                    <Link
                      href={`/actualidad/${n.slug}`}
                      className="mt-auto inline-flex items-center gap-3 self-end rounded-full bg-primary/10 px-5 py-2 font-paragraph text-sm font-bold text-primary shadow-md transition-all duration-300 after:absolute after:inset-0 hover:bg-primary hover:text-primary-foreground hover:shadow-lg"
                      aria-label={`Leer más: ${n.titulo}`}
                    >
                      Leer más
                      <ArrowRight className="size-5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Revelar>
          ))}
        </ul>
      </section>

      {/* En Wix este bloque decía "suscríbete" pero solo enlazaba a Contacto; ahora suscribe de verdad. */}
      <section
        className="fondo-fijo relative w-full overflow-hidden py-24 text-background md:py-32"
        style={{ backgroundImage: 'url(/img/actualidad/fondo-newsletter.png)' }}
      >
        <div className="absolute inset-0 bg-black/30" />
        <Revelar className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-8 text-center">
          <h2 className="mb-6 font-heading text-4xl md:text-5xl">Mantente informado</h2>
          <p className="mb-8 font-paragraph text-base text-background/90">
            Suscríbete a nuestra newsletter para recibir las últimas novedades sobre nuestros programas, eventos y el impacto
            de nuestro trabajo en las comunidades.
          </p>
          <FormularioNewsletter />
        </Revelar>
      </section>

      <Colaboradores />
    </>
  )
}
