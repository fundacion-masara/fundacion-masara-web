import type { Metadata } from 'next'
import { CabeceraPagina } from '@/components/cabecera-pagina'
import { Colaboradores } from '@/components/colaboradores'
import { Contador } from '@/components/contador'
import { IconoImpacto } from '@/components/icono-impacto'
import { Revelar } from '@/components/revelar'
import * as es from '@/content/impacto'
import * as ca from '@/content/ca/impacto'
import * as en from '@/content/en/impacto'
import { textos } from '@/content/textos'
import { elegir, idiomaDe } from '@/lib/idioma'
import { TextoVivo, TituloVivo } from '@/components/titulo-vivo'
import { MapaCatalunya } from '@/components/mapa-catalunya'

export async function generateMetadata(props: PageProps<'/[lang]/impacto'>): Promise<Metadata> {
  const lang = await idiomaDe(props.params)
  return { title: textos(lang).impacto.metaTitulo, description: elegir(lang, { es, ca, en }).impacto.subtitulo }
}

const coloresCifras = ['text-terracota', 'text-verde-oscuro', 'text-blau', 'text-granate']

// Color de cada nota de testimonio
const notas = ['nota--rojo', 'nota--verde', 'nota--azul', 'nota--granate', 'nota--amarillo']

// Cada programa, siempre con el mismo color
const notaPrograma: Record<string, string> = {
  'Tejiendo Futuros': 'nota--rojo',
  'Aula Masara': 'nota--azul',
  'Territorio Creativo': 'nota--verde',
}

export default async function Impacto(props: PageProps<'/[lang]/impacto'>) {
  const lang = await idiomaDe(props.params)
  const { impacto } = elegir(lang, { es, ca, en })
  const tx = textos(lang).impacto
  const [destacado, ...resto] = [...impacto.testimonios].sort((a, b) => b.texto.length - a.texto.length)

  return (
    <>
      <CabeceraPagina
        titulo={impacto.titulo}
        frase={impacto.subtitulo}
        foto={impacto.imagen}
        alt={impacto.alt}
        encuadre="object-[50%_35%]"
        nota={tx.notaFoto}
      />

      {/* Las cifras del año, grandes, en una rejilla de líneas finas */}
      <section id="cifras" className="w-full scroll-mt-24 py-section-gap">
        <div className="container">
          <h2><TituloVivo texto={`${tx.impactoEn} ${impacto.anioCifras}`} /></h2>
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

      {/* En acción: las seis iniciativas del año, como notas cosidas */}
      <section id="proyectos-2026" className="w-full scroll-mt-24 border-t border-rule py-section-gap">
        <div className="container">
          <div className="flex max-w-[48rem] flex-col gap-md">
            <h2><TituloVivo texto={`${tx.enAccion} ${impacto.anioCifras}`} /></h2>
            <p className="lead text-ink-2">{tx.enAccionTexto}</p>
          </div>
          <ul className="mt-2xl grid gap-xl md:grid-cols-2 lg:grid-cols-3">
            {impacto.iniciativas.map((n, i) => (
              <Revelar as="li" key={n.nombre} retraso={(i % 3) * 80}>
                <article className={`nota-testimonio flex h-full flex-col ${notaPrograma[n.programa] ?? 'nota--amarillo'}`}>
                  <div className="flex items-center gap-md">
                    <div
                      role="img"
                      aria-label={n.fotoAlt}
                      className="size-[122px] shrink-0 rounded-card bg-no-repeat"
                      style={{
                        backgroundImage: 'url(/img/impacto/experiencia-2026.webp)',
                        backgroundSize: '1000px 516px',
                        backgroundPosition: `-${n.fotoX}px -97px`,
                      }}
                    />
                    <p className="min-w-0">
                      <span className="block font-display text-display-s font-bold leading-none tabular-nums text-ink">{n.cifra}</span>
                      <span className="mt-2xs block text-ink-2">{n.unidad}</span>
                    </p>
                  </div>
                  <p className="mt-lg"><span className="etiqueta-tela inline-block">{n.programa}</span></p>
                  <h3 className="mt-sm text-2xl">{n.nombre}</h3>
                  <p className="mt-xs text-ink-2">{n.descripcion}</p>
                  <p className="mt-auto pt-lg text-sm">
                    <span className="block font-bold text-ink">{n.entidad}</span>
                    <span className="text-ink-2">{n.lugar} · {n.duracion}</span>
                  </p>
                </article>
              </Revelar>
            ))}
          </ul>
        </div>
      </section>

      {/* Dónde trabajamos: mapa de Cataluña; al señalar una ciudad, su zona se marca en rojo */}
      <section className="w-full bg-paper-2 py-section-gap">
        <div className="container">
          <div className="flex max-w-[48rem] flex-col gap-md">
            <h2><TituloVivo texto={impacto.tituloDonde} /></h2>
            <p className="lead text-ink-2">{impacto.subtituloDonde}</p>
          </div>
          <div className="mt-2xl">
            <MapaCatalunya lugares={impacto.lugares} />
          </div>
        </div>
      </section>

      {/* Testimonios: el más largo destacado y grande, el resto en dos columnas */}
      <section className="w-full py-section-gap">
        <div className="container">
          <div className="flex max-w-[48rem] flex-col gap-md">
            <h2><TituloVivo texto={impacto.tituloTestimonios} /></h2>
            <p className="lead text-ink-2">{impacto.subtituloTestimonios}</p>
          </div>

          <figure className="mt-2xl border-l-4 border-terracota pl-lg md:pl-xl">
            <blockquote>
              <p className="max-w-[60ch] text-lead text-ink">“<TextoVivo texto={destacado.texto} />”</p>
            </blockquote>
            <figcaption className="mt-lg">
              <span className="block font-bold text-ink">{destacado.nombre}</span>
              <span className="text-sm text-ink-2">{destacado.rol}</span>
            </figcaption>
          </figure>

          {/* El resto, como notas de papel cosidas, cada una con su color de la marca */}
          <ul className="mt-2xl grid items-start gap-xl md:grid-cols-2 lg:grid-cols-3">
            {resto.map((t, i) => (
              <Revelar as="li" key={t.nombre} retraso={(i % 3) * 80}>
                <figure className={`nota-testimonio ${notas[i % notas.length]}`}>
                  <span className="nota-comillas" aria-hidden="true">“</span>
                  <blockquote>
                    <p className="text-ink">
                      <TextoVivo texto={t.texto} />
                    </p>
                  </blockquote>
                  <figcaption className="mt-lg flex items-center gap-sm">
                    <span className="nota-inicial" aria-hidden="true">{t.nombre.charAt(0)}</span>
                    <span>
                      <span className="block font-bold text-ink">{t.nombre}</span>
                      <span className="text-sm text-ink-2">{t.rol}</span>
                    </span>
                  </figcaption>
                </figure>
              </Revelar>
            ))}
          </ul>
        </div>
      </section>

      <Colaboradores lang={lang} />
    </>
  )
}
