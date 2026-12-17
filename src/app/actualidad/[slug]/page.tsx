import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Calendar } from 'lucide-react'
import { formatearFecha, noticiaPorSlug, noticiasPublicadas, type Bloque } from '@/content/noticias'

export function generateStaticParams() {
  return noticiasPublicadas.map((n) => ({ slug: n.slug }))
}

export async function generateMetadata(props: PageProps<'/actualidad/[slug]'>): Promise<Metadata> {
  const n = noticiaPorSlug((await props.params).slug)
  if (!n) return {}
  return {
    title: n.titulo,
    description: n.resumen,
    openGraph: { type: 'article', publishedTime: n.fecha, images: [n.imagen] },
  }
}

// En Wix el cuerpo era un único bloque de texto plano; aquí lleva intertítulos, listas y citas.
function Contenido({ bloque }: { bloque: Bloque }) {
  switch (bloque.tipo) {
    case 'h2':
      return <h2 className="mt-12 font-heading text-2xl font-bold text-foreground md:text-3xl">{bloque.texto}</h2>
    case 'cita':
      return (
        <p className="my-10 border-l-4 border-primary pl-6 font-helvetica-neue-italic text-xl leading-snug text-primary md:text-2xl">
          {bloque.texto}
        </p>
      )
    case 'lista':
      return (
        <ul className="mt-5 space-y-2">
          {bloque.items.map((it) => (
            <li key={it} className="flex gap-3">
              <span className="mt-2.5 size-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              <span>{it}</span>
            </li>
          ))}
        </ul>
      )
    default:
      return <p className="mt-5">{bloque.texto}</p>
  }
}

export default async function Noticia(props: PageProps<'/actualidad/[slug]'>) {
  const n = noticiaPorSlug((await props.params).slug)
  if (!n) notFound()

  const otras = noticiasPublicadas.filter((o) => o.slug !== n.slug).slice(0, 2)

  return (
    <div
      className="min-h-[600px] w-full bg-cover bg-center bg-no-repeat py-24 md:py-32"
      style={{ backgroundImage: 'url(/img/actualidad/fondo-articulo.png)' }}
    >
      <div className="mx-auto max-w-[100rem] px-6 md:px-16 lg:px-24">
        <div className="mb-8">
          <Link
            href="/actualidad"
            className="inline-flex items-center gap-2 font-paragraph text-sm font-semibold text-foreground/60 transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-5" aria-hidden="true" />
            Volver a Actualidad
          </Link>
        </div>

        <article className="mx-auto max-w-5xl">
          <div className="mb-6 flex items-center gap-2 text-foreground/60">
            <Calendar className="size-5" aria-hidden="true" />
            <time dateTime={n.fecha} className="font-paragraph text-base">
              {formatearFecha(n.fecha)}
            </time>
          </div>
          <h1 className="mb-8 font-heading text-4xl text-foreground md:text-5xl lg:text-7xl">{n.titulo}</h1>
          <p className="mb-12 font-paragraph text-lg leading-relaxed text-foreground/80 md:text-xl">{n.resumen}</p>
          <div className="relative mb-12 h-[400px] w-full overflow-hidden rounded-3xl md:h-[600px]">
            <Image src={n.imagen} alt={n.imagenAlt ?? n.titulo} fill priority sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
          </div>
          <div className="mx-auto max-w-3xl font-paragraph text-base leading-relaxed text-foreground/80 md:text-lg">
            {n.cuerpo.map((b, i) => (
              <Contenido key={i} bloque={b} />
            ))}
          </div>
          {n.etiquetas && (
            <ul className="mx-auto mt-12 flex max-w-3xl flex-wrap gap-2">
              {n.etiquetas.map((e) => (
                <li key={e} className="rounded-full bg-primary/10 px-3 py-1 font-paragraph text-sm text-foreground/70">
                  #{e}
                </li>
              ))}
            </ul>
          )}
        </article>

        {otras.length > 0 && (
          <div className="mx-auto mt-16 max-w-5xl border-t border-foreground/10 pt-12">
            <h2 className="mb-8 font-heading text-2xl font-bold text-foreground">Ver más artículos</h2>
            <ul className="grid gap-6 md:grid-cols-2">
              {otras.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/actualidad/${o.slug}`}
                    className="group flex gap-5 rounded-2xl border border-foreground/10 bg-background/80 p-4 transition-all hover:border-primary/40 hover:shadow-md"
                  >
                    <div className="relative size-24 shrink-0 overflow-hidden rounded-xl">
                      <Image src={o.imagen} alt="" fill sizes="96px" className="object-cover" />
                    </div>
                    <span>
                      <span className="font-paragraph text-sm text-foreground/60">{formatearFecha(o.fecha)}</span>
                      <span className="mt-1 block font-heading text-lg font-bold leading-snug text-foreground group-hover:text-primary">
                        {o.titulo}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/actualidad"
              className="mt-8 inline-flex items-center gap-2 font-paragraph text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            >
              <ArrowLeft className="size-5" aria-hidden="true" />
              Ver todos los artículos
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
