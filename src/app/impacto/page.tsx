import type { Metadata } from 'next'
import { CabeceraPagina } from '@/components/cabecera-pagina'
import { Colaboradores } from '@/components/colaboradores'
import { Contador } from '@/components/contador'
import { IconoImpacto } from '@/components/icono-impacto'
import { Revelar } from '@/components/revelar'
import { impacto } from '@/content/impacto'

export const metadata: Metadata = {
  title: 'Impacto e Historias',
  description: impacto.subtitulo,
}

const coloresCifras = ['text-terracota', 'text-verde-oscuro', 'text-blau', 'text-granate']

export default function Impacto() {
  const [destacado, ...resto] = [...impacto.testimonios].sort((a, b) => b.texto.length - a.texto.length)

  return (
    <>
      <CabeceraPagina
        titulo={impacto.titulo}
        frase={impacto.subtitulo}
        foto={impacto.imagen}
        alt={impacto.alt}
        encuadre="object-[50%_35%]"
        nota="Taller en un aula"
      />

      {/* Las cifras del año, grandes, en una rejilla de líneas finas */}
      <section id="cifras" className="w-full scroll-mt-24 py-section-gap">
        <div className="container">
          <h2>Nuestro impacto en {impacto.anioCifras}</h2>
          <dl className="mt-2xl grid grid-cols-2 border-t border-rule lg:grid-cols-4">
            {impacto.cifras.map((c, i) => (
              <div key={c.texto} className="flex flex-col-reverse justify-end gap-xs border-b border-rule py-xl pr-md">
                <dt className="text-ink-2">{c.texto}</dt>
                <dd className={`flex items-center gap-sm font-display text-display-s font-bold leading-none tabular-nums ${coloresCifras[i % coloresCifras.length]}`}>
                  <Contador valor={c.valor} />
                  <IconoImpacto tipo={c.icono} className="size-8 shrink-0 opacity-80" />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Dónde trabajamos: las cinco ciudades en filas */}
      <section className="w-full bg-paper-2 py-section-gap">
        <div className="container grid gap-2xl lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2>{impacto.tituloDonde}</h2>
            <p className="mt-lg max-w-[34ch] text-ink-2">{impacto.subtituloDonde}</p>
          </div>
          <ol className="border-t border-rule lg:col-span-8">
            {impacto.lugares.map((l) => (
              <li key={l.nombre} className="grid gap-2xs border-b border-rule py-lg md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-lg">
                <h3 className="text-2xl">{l.nombre}</h3>
                <p className="text-ink-2">{l.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Testimonios: el más largo destacado y grande, el resto en dos columnas */}
      <section className="w-full py-section-gap">
        <div className="container">
          <div className="flex max-w-[48rem] flex-col gap-md">
            <h2>{impacto.tituloTestimonios}</h2>
            <p className="lead text-ink-2">{impacto.subtituloTestimonios}</p>
          </div>

          <figure className="mt-2xl border-l-4 border-terracota pl-lg md:pl-xl">
            <blockquote>
              <p className="max-w-[60ch] text-lead text-ink">“{destacado.texto}”</p>
            </blockquote>
            <figcaption className="mt-lg">
              <span className="block font-bold text-ink">{destacado.nombre}</span>
              <span className="text-sm text-ink-2">{destacado.rol}</span>
            </figcaption>
          </figure>

          <ul className="mt-2xl grid gap-x-2xl gap-y-xl border-t border-rule pt-xl md:grid-cols-2">
            {resto.map((t, i) => (
              <Revelar as="li" key={t.nombre} retraso={(i % 2) * 80}>
                <figure>
                  <blockquote>
                    <p className="text-ink">“{t.texto}”</p>
                  </blockquote>
                  <figcaption className="mt-md">
                    <span className="block font-bold text-ink">{t.nombre}</span>
                    <span className="text-sm text-ink-2">{t.rol}</span>
                  </figcaption>
                </figure>
              </Revelar>
            ))}
          </ul>
        </div>
      </section>

      <Colaboradores />
    </>
  )
}
