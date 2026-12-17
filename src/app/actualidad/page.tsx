import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CabeceraPagina } from '@/components/cabecera-pagina'
import { Colaboradores } from '@/components/colaboradores'
import { GaleriaCosida } from '@/components/galeria-cosida'
import { formatearFecha, noticiasPublicadas } from '@/content/noticias'

const subtitulo =
  'Noticias, artículos, proyectos, notas de prensa y contenido multimedia sobre las iniciativas, alianzas e impacto social.'

export const metadata: Metadata = { title: 'Actualidad', description: subtitulo }

const enlaceTarjeta =
  'group block rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus'

export default function Actualidad() {
  const [principal, ...resto] = noticiasPublicadas

  return (
    <>
      <CabeceraPagina titulo="Actualidad" frase={subtitulo} />

      <section className="w-full pb-section-gap-s pt-lg">
        <div className="container">
          {/* La noticia más reciente, grande */}
          {principal && (
            <Link href={`/actualidad/${principal.slug}`} className={enlaceTarjeta}>
              <article className="grid gap-xl lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center">
                {principal.galeria ? (
                  <GaleriaCosida fotos={principal.galeria} className="py-md" />
                ) : (
                  <div className="foto relative aspect-[3/2]">
                    <Image
                      src={principal.imagen}
                      alt={principal.titulo}
                      fill
                      priority
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div>
                  <time dateTime={principal.fecha} className="text-sm text-muted">
                    {formatearFecha(principal.fecha)}
                  </time>
                  <h2 className="mt-sm group-hover:text-accent">{principal.titulo}</h2>
                  <p className="mt-md max-w-[52ch] text-ink-2">{principal.resumen}</p>
                  <span className="mt-lg inline-block text-sm font-semibold text-accent underline underline-offset-4">Leer más</span>
                </div>
              </article>
            </Link>
          )}

          {/* El resto, en dos columnas */}
          {resto.length > 0 && (
            <ul className="mt-2xl grid gap-x-xl gap-y-2xl border-t border-rule pt-2xl md:grid-cols-2">
              {resto.map((n) => (
                <li key={n.slug}>
                  <Link href={`/actualidad/${n.slug}`} className={enlaceTarjeta} aria-label={`Leer más: ${n.titulo}`}>
                    <article>
                      <div className="foto relative aspect-[3/2]">
                        <Image
                          src={n.imagen}
                          alt={n.titulo}
                          fill
                          sizes="(min-width: 768px) 45vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                      <time dateTime={n.fecha} className="mt-md block text-sm text-muted">
                        {formatearFecha(n.fecha)}
                      </time>
                      <h3 className="mt-xs text-2xl group-hover:text-accent">{n.titulo}</h3>
                      <p className="mt-sm line-clamp-3 text-ink-2">{n.resumen}</p>
                    </article>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <Colaboradores />
    </>
  )
}
