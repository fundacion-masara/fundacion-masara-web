import type { Metadata } from 'next'
import Image from 'next/image'
import { CabeceraPagina } from '@/components/cabecera-pagina'
import { Colaboradores } from '@/components/colaboradores'
import { Crecimiento } from '@/components/crecimiento'
import { Revelar } from '@/components/revelar'
import { tono } from '@/components/tonos'
import { introProgramas, programas } from '@/content/programas'
import { TituloVivo } from '@/components/titulo-vivo'

export const metadata: Metadata = {
  title: introProgramas.tituloDetalle,
  description: introProgramas.subtituloDetalle,
}

export default function DetalleProgramas() {
  return (
    <>
      <CabeceraPagina titulo={introProgramas.tituloDetalle} frase={introProgramas.subtituloDetalle} />

      {/* El poder de la transformación y los cuatro pilares */}
      <section className="w-full border-t border-rule pb-section-gap pt-2xl">
        <div className="container grid gap-2xl lg:grid-cols-12">
          <h2 className="lg:col-span-4"><TituloVivo texto={'El Poder de la Transformación'} /></h2>
          <div className="flex flex-col gap-md text-ink-2 lg:col-span-7 lg:col-start-6">
            {introProgramas.parrafos.map((p, i) => (
              <p key={p.slice(0, 24)} className={i === 0 ? 'lead text-ink' : ''}>
                {p}
              </p>
            ))}
            <p className="mt-md font-semibold text-ink">{introProgramas.pilaresTitulo}</p>
            <dl className="grid border-t border-rule sm:grid-cols-2">
              {introProgramas.pilares.map((pi) => (
                <div key={pi.nombre} className="border-b border-rule py-md sm:pr-lg">
                  <dt className="font-subtitulo text-title font-bold text-ink">{pi.nombre}</dt>
                  <dd className="mt-2xs text-ink-2">{pi.texto}</dd>
                </div>
              ))}
            </dl>
          </div>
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
                  <p className={`text-sm font-semibold ${color}`}>Programa insignia</p>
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

      <Crecimiento />
      <Colaboradores />
    </>
  )
}
