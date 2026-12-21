import type { CSSProperties } from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import { CabeceraPagina } from '@/components/cabecera-pagina'
import { Colaboradores } from '@/components/colaboradores'
import { Crecimiento } from '@/components/crecimiento'
import { Revelar } from '@/components/revelar'
import { tono } from '@/components/tonos'
import * as es from '@/content/programas'
import * as ca from '@/content/ca/programas'
import * as en from '@/content/en/programas'
import { textos } from '@/content/textos'
import { elegir, idiomaDe } from '@/lib/idioma'
import { TextoVivo, TituloVivo } from '@/components/titulo-vivo'
import { Cruz } from '@/components/costura'
import Link from '@/components/enlace'

export async function generateMetadata(props: PageProps<'/[lang]/programas/detalle'>): Promise<Metadata> {
  const { introProgramas } = elegir(await idiomaDe(props.params), { es, ca, en })
  return { title: introProgramas.tituloDetalle, description: introProgramas.subtituloDetalle }
}

export default async function DetalleProgramas(props: PageProps<'/[lang]/programas/detalle'>) {
  const lang = await idiomaDe(props.params)
  const { introProgramas, programas } = elegir(lang, { es, ca, en })
  const t = textos(lang).programas
  // Los textos de la introducción partidos en frases (sin cambiar ni una palabra).
  const frases = (texto: string) => texto.split(/(?<=\.)\s+/)
  const [creencia, ...afirmaciones] = frases(introProgramas.parrafos[1])
  const delComo = frases(introProgramas.parrafos[2])
  const como = delComo.slice(0, -1).join(' ')
  const comoFrase = delComo[delComo.length - 1]
  return (
    <>
      <CabeceraPagina titulo={introProgramas.tituloDetalle} frase={introProgramas.subtituloDetalle} />

      {/* El poder de la transformación, en tres tiempos y con el texto de la Fundación tal cual:
          1) la idea principal, grande, con el isotipo, sobre la acuarela de la marca;
          2) en qué creemos: la primera frase y, debajo, sus tres afirmaciones como notas cosidas de colores;
          3) cómo lo hacemos, cerrando con su última frase a pincel; y los cuatro pilares como retales. */}
      <section
        className="acuarela w-full py-section-gap"
        style={{ '--acuarela': 'url(/img/acuarelas/calida.webp)', '--acuarela-op': 0.55 } as CSSProperties}
      >
        <div className="container">
          <h2><TituloVivo texto={t.poder} /></h2>
          <div className="mt-xl grid items-center gap-xl md:grid-cols-[auto_minmax(0,1fr)] md:gap-2xl">
            <Image src="/img/marca/isotipo-rojo.png" alt="" width={480} height={457} className="isotipo h-auto w-24 md:w-36" />
            <p className="max-w-[40ch] font-subtitulo text-2xl leading-snug text-ink md:text-3xl">
              <TextoVivo texto={introProgramas.parrafos[0]} />
            </p>
          </div>
        </div>
      </section>

      <section className="w-full py-section-gap">
        <div className="container">
          <h3 className="text-3xl text-granate"><TituloVivo texto={t.enQueCreemos} /></h3>
          <p className="mt-md max-w-[52ch] text-lead text-ink-2">
            <TextoVivo texto={creencia} />
          </p>
          <ul className="mt-2xl grid items-start gap-xl md:grid-cols-3">
            {afirmaciones.map((a, k) => (
              <Revelar as="li" key={a} retraso={k * 80}>
                <div className={`nota-testimonio ${['nota--rojo', 'nota--azul', 'nota--verde'][k % 3]}`}>
                  <Cruz className="nota-cruz size-6" />
                  <p className="mt-sm font-subtitulo text-2xl leading-snug text-ink">
                    <TextoVivo texto={a} />
                  </p>
                </div>
              </Revelar>
            ))}
          </ul>

          <div className="mt-section-gap grid items-center gap-xl border-t-2 border-dashed border-rule pt-2xl lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-2xl">
            <div>
              <h3 className="text-3xl text-blau"><TituloVivo texto={t.comoLoHacemos} /></h3>
              <p className="mt-md max-w-[44ch] text-ink-2">
                <TextoVivo texto={como} />
              </p>
            </div>
            <p className="mano text-[clamp(2rem,2.4vw+1rem,3.25rem)] leading-tight text-granate">{comoFrase}</p>
          </div>

          <h3 className="mt-section-gap text-2xl"><TituloVivo texto={t.pilares} /></h3>
          <ul className="mt-lg grid gap-lg sm:grid-cols-2 lg:grid-cols-4">
            {introProgramas.pilares.map((pi, i) => (
              <li key={pi.nombre} tabIndex={0} className={`retal ${['retal--rojo', 'retal--verde', 'retal--azul', 'retal--granate'][i % 4]}`}>
                <Cruz className="retal-cruz" />
                <h4 className="retal-nombre">{pi.nombre}</h4>
                <p className="retal-texto">{pi.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Cada programa: texto y foto, alternando lados */}
      {programas.map((p, i) => {
        const invertido = i % 2 === 1
        const color = tono(i)
        return (
          <article key={p.slug} id={p.slug} className={`w-full scroll-mt-24 py-section-gap-s ${invertido ? 'bg-paper-2' : 'border-t border-rule'}`}>
            <div className="container">
              <div className="grid items-center gap-xl lg:grid-cols-2 lg:gap-2xl">
                <div className={invertido ? 'lg:order-2' : ''}>
                  <p className={`font-display text-5xl leading-none ${color}`}>{p.numero}</p>
                  <h2 className="mt-sm"><TituloVivo texto={p.nombre} /></h2>
                  <p className="mt-lg max-w-[56ch] text-ink-2">{p.detalle}</p>
                  <Link href={`/programas/${p.slug}`} className="boton boton--discreto mt-lg">
                    {t.verElPrograma}
                  </Link>
                  <ul className="lista-cruz mt-lg grid border-t border-rule sm:grid-cols-2">
                    {p.puntos.map((pt) => (
                      <li key={pt} className="border-b border-rule py-sm pr-md text-ink">
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
                <Revelar className={`foto foto--cosida relative aspect-[4/5] w-full lg:aspect-[4/3] ${invertido ? 'lg:order-1 lg:-rotate-1' : 'lg:rotate-1'}`}>
                  <Image
                    src={p.imagenDetalle}
                    alt={p.imagenAlt ?? p.nombre}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </Revelar>
              </div>

              {p.insignia && (
                <div className="mt-2xl border-t border-rule pt-xl">
                  <p className={`text-sm font-semibold ${color}`}>{t.insignia}</p>
                  <h3 className="mt-xs text-3xl"><TituloVivo texto={p.insignia.nombre} /></h3>
                  <p className="mt-md max-w-[60ch] text-ink-2">{p.insignia.texto}</p>
                  <ul className="mt-xl grid gap-x-lg md:grid-cols-2 lg:grid-cols-4">
                    {p.insignia.derivados.map((d) => (
                      <li key={d.nombre} className="border-t border-rule py-md">
                        <h4 className="font-subtitulo text-title font-bold text-ink">{d.nombre}</h4>
                        <p className="mt-xs text-ink-2">{d.texto}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </article>
        )
      })}

      <Crecimiento lang={lang} />
      <Colaboradores lang={lang} />
    </>
  )
}
