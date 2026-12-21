import type { Metadata } from 'next'
import { encuadrePortada } from '@/content/noticias'
import Image from 'next/image'
import { GaleriaCosida } from '@/components/galeria-cosida'
import { TituloVivo } from '@/components/titulo-vivo'
import Link from '@/components/enlace'
import { notFound } from 'next/navigation'
import * as es from '@/content/noticias'
import type { Bloque } from '@/content/noticias'
import * as ca from '@/content/ca/noticias'
import * as en from '@/content/en/noticias'
import { textos } from '@/content/textos'
import { elegir, idiomaDe } from '@/lib/idioma'

export function generateStaticParams() {
  return es.noticiasPublicadas.map((n) => ({ slug: n.slug }))
}

export async function generateMetadata(props: PageProps<'/[lang]/actualidad/[slug]'>): Promise<Metadata> {
  const { slug } = await props.params
  const lang = await idiomaDe(props.params)
  const n = elegir(lang, { es, ca, en }).noticiaPorSlug(slug)
  if (!n) return {}
  return {
    title: n.titulo,
    description: n.resumen,
    openGraph: { type: 'article', publishedTime: n.fecha, images: [n.imagen] },
  }
}

const enlace =
  'rounded-card text-sm font-semibold text-accent underline underline-offset-4 hover:text-granate active:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus'

// El cuerpo lleva intertítulos, listas y citas.
function Contenido({ bloque }: { bloque: Bloque }) {
  switch (bloque.tipo) {
    case 'h2':
      return <h2 className="mt-2xl text-3xl"><TituloVivo texto={bloque.texto} /></h2>
    case 'cita':
      return (
        <blockquote className="my-xl border-l-4 border-terracota pl-lg">
          <p className="font-display text-2xl font-bold leading-snug text-ink">{bloque.texto}</p>
        </blockquote>
      )
    case 'lista':
      return (
        <ul className="mt-md list-disc space-y-xs pl-lg marker:text-terracota">
          {bloque.items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      )
    default:
      return <p className="mt-md">{bloque.texto}</p>
  }
}

export default async function Noticia(props: PageProps<'/[lang]/actualidad/[slug]'>) {
  const lang = await idiomaDe(props.params)
  const { formatearFecha, noticiaPorSlug, noticiasPublicadas } = elegir(lang, { es, ca, en })
  const t = textos(lang).actualidad
  const n = noticiaPorSlug((await props.params).slug)
  if (!n) notFound()

  const otras = noticiasPublicadas.filter((o) => o.slug !== n.slug).slice(0, 2)

  return (
    <>
      <article className="w-full py-2xl lg:py-3xl">
        <div className="container">
          <Link href="/actualidad" className={enlace}>
            {t.volver}
          </Link>
          <header className="mt-xl max-w-[52rem]">
            <time dateTime={n.fecha} className="text-sm text-muted">
              {formatearFecha(n.fecha)}
            </time>
            <h1 className="mt-sm text-display-s"><TituloVivo texto={n.titulo} /></h1>
            <p className="lead mt-lg text-ink-2">{n.resumen}</p>
          </header>
          {n.galeria ? (
            <GaleriaCosida fotos={n.galeria} className="mt-2xl" />
          ) : (
            <figure className="foto relative mt-2xl aspect-[16/9] max-h-[640px] w-full">
              <Image src={n.imagen} alt={n.imagenAlt ?? n.titulo} fill priority sizes="(min-width: 1440px) 1312px, 100vw" className={encuadrePortada(n.imagen)} />
            </figure>
          )}
          <div className="mx-auto mt-2xl max-w-[42rem] text-lg leading-relaxed text-ink-2">
            {n.cuerpo.map((b, i) => (
              <Contenido key={i} bloque={b} />
            ))}
            {n.etiquetas && (
              <ul className="mt-2xl flex flex-wrap gap-x-md gap-y-xs border-t border-rule pt-lg text-sm text-muted">
                {n.etiquetas.map((e) => (
                  <li key={e}>#{e}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </article>

      {otras.length > 0 && (
        <section className="w-full border-t border-rule bg-paper-2 py-section-gap-s">
          <div className="container">
            <h2 className="text-3xl"><TituloVivo texto={t.verMas} /></h2>
            <ul className="mt-xl grid gap-xl md:grid-cols-2">
              {otras.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/actualidad/${o.slug}`}
                    className="group grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-center gap-lg rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
                  >
                    <span className="foto relative block aspect-square">
                      <Image src={o.imagen} alt="" fill sizes="200px" className={encuadrePortada(o.imagen)} />
                    </span>
                    <span>
                      <span className="text-sm text-muted">{formatearFecha(o.fecha)}</span>
                      <span className="mt-xs block font-subtitulo text-title font-bold text-ink group-hover:text-accent">{o.titulo}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/actualidad" className={`${enlace} mt-xl inline-block`}>
              {t.verTodos}
            </Link>
          </div>
        </section>
      )}
    </>
  )
}
