import type { Metadata } from 'next'
import { encuadrePortada } from '@/content/noticias'
import Image from 'next/image'
import Link from '@/components/enlace'
import { TituloVivo } from '@/components/titulo-vivo'
import { CabeceraPagina } from '@/components/cabecera-pagina'
import { Colaboradores } from '@/components/colaboradores'
import { GaleriaCosida } from '@/components/galeria-cosida'
import * as es from '@/content/noticias'
import * as ca from '@/content/ca/noticias'
import * as en from '@/content/en/noticias'
import { textos } from '@/content/textos'
import { elegir, idiomaDe } from '@/lib/idioma'

export async function generateMetadata(props: PageProps<'/[lang]/actualidad'>): Promise<Metadata> {
  const t = textos(await idiomaDe(props.params)).actualidad
  return { title: t.titulo, description: t.subtitulo }
}

const enlaceTarjeta =
  'group block rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus'

export default async function Actualidad(props: PageProps<'/[lang]/actualidad'>) {
  const lang = await idiomaDe(props.params)
  const { formatearFecha, noticiasPublicadas } = elegir(lang, { es, ca, en })
  const t = textos(lang).actualidad
  const [principal, ...resto] = noticiasPublicadas

  return (
    <>
      <CabeceraPagina titulo={t.titulo} frase={t.subtitulo} />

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
                      className={encuadrePortada(principal.imagen)}
                    />
                  </div>
                )}
                <div>
                  <time dateTime={principal.fecha} className="text-sm text-muted">
                    {formatearFecha(principal.fecha)}
                  </time>
                  <h2 className="mt-sm"><TituloVivo texto={principal.titulo} /></h2>
                  <p className="mt-md max-w-[52ch] text-ink-2">{principal.resumen}</p>
                  <span className="mt-lg inline-block text-sm font-semibold text-accent underline underline-offset-4">{t.leerMas}</span>
                </div>
              </article>
            </Link>
          )}

          {/* El resto, en dos columnas */}
          {resto.length > 0 && (
            <ul className="mt-2xl grid gap-x-xl gap-y-2xl border-t border-rule pt-2xl md:grid-cols-2">
              {resto.map((n) => (
                <li key={n.slug}>
                  <Link href={`/actualidad/${n.slug}`} className={enlaceTarjeta} aria-label={`${t.leerMas}: ${n.titulo}`}>
                    <article>
                      <div className="foto relative aspect-[3/2]">
                        <Image
                          src={n.imagen}
                          alt={n.titulo}
                          fill
                          sizes="(min-width: 768px) 45vw, 100vw"
                          className={encuadrePortada(n.imagen)}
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

      <Colaboradores lang={lang} />
    </>
  )
}
