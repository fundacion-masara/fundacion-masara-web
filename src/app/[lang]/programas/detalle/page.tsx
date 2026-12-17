import type { Metadata } from 'next'
import Image from 'next/image'
import { CabeceraPagina } from '@/components/cabecera-pagina'
import { Colaboradores } from '@/components/colaboradores'
import { Crecimiento } from '@/components/crecimiento'
import { Revelar } from '@/components/revelar'
import { tono } from '@/components/tonos'
import * as es from '@/content/programas'
import * as ca from '@/content/ca/programas'
import { textos } from '@/content/textos'
import { idiomaDe } from '@/lib/idioma'
import { TextoVivo, TituloVivo } from '@/components/titulo-vivo'
import { Cruz } from '@/components/costura'
import Link from '@/components/enlace'

export async function generateMetadata(props: PageProps<'/[lang]/programas/detalle'>): Promise<Metadata> {
  const { introProgramas } = (await idiomaDe(props.params)) === 'ca' ? ca : es
  return { title: introProgramas.tituloDetalle, description: introProgramas.subtituloDetalle }
}

export default async function DetalleProgramas(props: PageProps<'/[lang]/programas/detalle'>) {
  const lang = await idiomaDe(props.params)
  const { introProgramas, programas } = lang === 'ca' ? ca : es
  const t = textos(lang).programas
  return (
    <>
      <CabeceraPagina titulo={introProgramas.tituloDetalle} frase={introProgramas.subtituloDetalle} />

      {/* El poder de la transformación: la idea principal grande con el isotipo, la frase que lo resume
          a pincel, y los cuatro pilares como retales de colores */}
      <section className="w-full pb-section-gap pt-2xl">
        <div className="container">
          <h2><TituloVivo texto={t.poder} /></h2>
          <div className="mt-xl grid items-center gap-xl md:grid-cols-[auto_minmax(0,1fr)] md:gap-2xl">
            <Image src="/img/marca/isotipo-rojo.png" alt="" width={480} height={457} className="isotipo h-auto w-24 md:w-32" />
            <p className="max-w-[44ch] font-subtitulo text-2xl leading-snug text-ink md:text-3xl">
              <TextoVivo texto={introProgramas.parrafos[0]} />
            </p>
          </div>
          <div className="mt-2xl grid gap-xl md:grid-cols-2 md:gap-2xl">
            {introProgramas.parrafos.slice(1).map((p, i) => (
              <div key={p.slice(0, 24)} className="border-t-2 border-dashed border-rule pt-lg">
                <h3 className={`text-2xl ${i ? 'text-blau' : 'text-granate'}`}><TituloVivo texto={i ? t.comoLoHacemos : t.enQueCreemos} /></h3>
                <p className="mt-sm text-ink-2">
                  <TextoVivo texto={p} />
                </p>
              </div>
            ))}
          </div>
          <p className="mano mt-2xl text-center text-3xl text-granate">{t.frase}</p>
          <h3 className="mt-2xl text-2xl"><TituloVivo texto={t.pilares} /></h3>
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
