import type { Metadata } from 'next'
import Image from 'next/image'
import Link from '@/components/enlace'
import { CabeceraPagina } from '@/components/cabecera-pagina'
import { Colaboradores } from '@/components/colaboradores'
import { Cruz, NotaMano } from '@/components/costura'
import { CalculadoraFiscal } from '@/components/calculadora-fiscal'
import { FormularioColabora } from '@/components/formularios'
import { colabora as colaboraEs } from '@/content/colabora'
import { colabora as colaboraCa } from '@/content/ca/colabora'
import { colabora as colaboraEn } from '@/content/en/colabora'
import { textos } from '@/content/textos'
import { elegir, idiomaDe } from '@/lib/idioma'
import { TextoVivo, TituloVivo } from '@/components/titulo-vivo'

export async function generateMetadata(props: PageProps<'/[lang]/colabora'>): Promise<Metadata> {
  const lang = await idiomaDe(props.params)
  return { title: elegir(lang, { es: 'Colabora', ca: 'Col·labora', en: 'Get Involved' }), description: textos(lang).colabora.metaDescripcion }
}

/** Las maneras de colaborar dentro de cada opción, como notas de papel cosidas de colores. */
const coloresNota = ['nota--rojo', 'nota--verde', 'nota--azul', 'nota--granate', 'nota--amarillo']
function Modalidades({ items, columnas, desde = 0 }: { items: { titulo: string; texto: string }[]; columnas: string; desde?: number }) {
  return (
    <ul className={`mt-2xl grid items-start gap-xl ${columnas}`}>
      {items.map((m, i) => (
        <li key={m.titulo}>
          <div className={`nota-testimonio ${coloresNota[(i + desde) % coloresNota.length]}`}>
            <h3 className="text-2xl"><TituloVivo texto={m.titulo} /></h3>
            <p className="mt-sm text-ink-2">{m.texto}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default async function Colabora(props: PageProps<'/[lang]/colabora'>) {
  const lang = await idiomaDe(props.params)
  const c = elegir(lang, { es: colaboraEs, ca: colaboraCa, en: colaboraEn })
  const t = textos(lang).colabora
  const tc = textos(lang).comun
  /** Las cuatro opciones de la portada de Colabora: color de cada retal y frase corta. */
  const opciones = [
    { id: 'voluntariado', clase: 'retal--rojo', texto: c.voluntariado.titulo },
    { id: 'empresas', clase: 'retal--verde', texto: c.empresas.titulo },
    { id: 'centro-educativo', clase: 'retal--azul', texto: t.centroCorto },
    { id: 'entidad', clase: 'retal--granate', texto: c.entidad.subtitulo },
  ]
  return (
    <>
      <CabeceraPagina titulo={c.titulo} frase={c.voluntariado.titulo} foto={c.imagen} alt={c.alt}>
        <Link href="#inscripcion" className="boton">
          {t.inscribete}
        </Link>
      </CabeceraPagina>

      {/* Las cuatro maneras de colaborar, como cuatro retales de colores que llevan a cada apartado */}
      <section aria-labelledby="cuatro-maneras" className="w-full py-section-gap-s">
        <div className="container">
          <h2 id="cuatro-maneras"><TituloVivo texto={t.cuatro} /></h2>
          <ul className="mt-2xl grid gap-lg sm:grid-cols-2 lg:grid-cols-4">
            {opciones.map((o) => {
              const p = c.pestanas.find((x) => x.id === o.id)
              return (
                <li key={o.id} className="flex">
                  <a href={`#${o.id}`} className={`retal retal--abierto w-full ${o.clase}`}>
                    <Cruz className="retal-cruz" />
                    <span>
                      <span className="retal-nombre block">{p?.texto}</span>
                      <span className="retal-texto block">{o.texto}</span>
                    </span>
                    <span className="retal-ir">{tc.verComo}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section id="voluntariado" className="w-full scroll-mt-24 py-section-gap">
        <div className="container">
          <div className="flex max-w-[48rem] flex-col gap-md">
            <h2><TituloVivo texto={t.seVoluntario} /></h2>
            <p className="lead text-ink-2">{c.voluntariado.texto}</p>
          </div>
          <Modalidades items={c.voluntariado.modalidades} columnas="md:grid-cols-2" />
          <Link href="#inscripcion" className="boton mt-xl">
            {t.inscribeteVoluntario}
          </Link>
        </div>
      </section>

      <section id="empresas" className="w-full scroll-mt-24 bg-paper-2 py-section-gap">
        <div className="container">
          <div className="flex max-w-[48rem] flex-col gap-md">
            <div>
              <h2><TituloVivo texto={t.alianzas} /></h2>
              <p className="mt-md text-lg font-semibold text-verde-oscuro">{c.empresas.titulo}</p>
            </div>
            <p className="lead text-ink-2">{c.empresas.texto}</p>
          </div>
          <Modalidades items={c.empresas.modalidades} columnas="md:grid-cols-3" desde={2} />
          <Link href="#inscripcion" className="boton mt-xl">
            {t.masInfo}
          </Link>
        </div>
      </section>

      {/* Testimonios de colaboradores: ocultos. Los dos de src/content/colabora.ts parecen texto de
          ejemplo de la plantilla de Wix (TechCorp España, Fundación Sostenible). Se vuelven a mostrar
          cuando la Fundación confirme testimonios reales. */}

      <section id="centro-educativo" className="w-full scroll-mt-24 border-t border-rule py-section-gap">
        <div className="container grid items-center gap-2xl lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <h2><TituloVivo texto={c.centroEducativo.titulo} /></h2>
            <p className="mt-lg max-w-[52ch] text-ink-2">{c.centroEducativo.texto}</p>
            <ul className="lista-cruz mt-xl border-t border-rule">
              {c.centroEducativo.puntos.map((pt) => (
                <li key={pt} className="border-b border-rule py-sm text-ink">
                  {pt}
                </li>
              ))}
            </ul>
            <Link href="#inscripcion" className="boton mt-xl">
              {t.masInfo}
            </Link>
          </div>
          <figure className="lg:-rotate-1">
            <div className="foto foto--cosida relative aspect-[4/5] w-full">
              <Image src={c.centroEducativo.imagen} alt={c.centroEducativo.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[50%_30%]" />
            </div>
            <NotaMano>{c.centroEducativo.nota}</NotaMano>
          </figure>
        </div>
      </section>

      <section id="entidad" className="w-full scroll-mt-24 bg-blau py-section-gap text-paper">
        <div className="container grid gap-2xl lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-paper">{c.entidad.titulo}</h2>
            <p className="mt-lg text-lead font-semibold text-paper">{c.entidad.subtitulo}</p>
          </div>
          <div className="flex flex-col gap-md text-paper/90 lg:col-span-6 lg:col-start-7">
            {c.entidad.parrafos.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <Link href="#inscripcion" className="boton boton--claro mt-md self-start">
              {t.escribenos}
            </Link>
          </div>
        </div>
      </section>

      <section id="inscripcion" className="w-full scroll-mt-24 py-section-gap">
        <div className="container grid gap-2xl lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2><TituloVivo texto={t.sumate} /></h2>
            <p className="mt-lg max-w-[34ch] text-ink-2">
              {t.sumateTexto}
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <FormularioColabora />
          </div>
        </div>
      </section>

      <section id="ventajas-fiscales" className="w-full scroll-mt-24 bg-paper-2 py-section-gap">
        <div className="container grid items-center gap-2xl lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <h2><TituloVivo texto={c.fiscal.titulo} /></h2>
            <p className="mt-lg max-w-[52ch] text-ink-2">{c.fiscal.texto}</p>
            <ul className="lista-cruz mt-xl border-t border-rule">
              {c.fiscal.puntos.map((pt) => (
                <li key={pt} className="border-b border-rule py-sm text-ink">
                  {pt}
                </li>
              ))}
            </ul>
            <div className="mt-xl flex flex-wrap gap-sm">
              <Link href="/donaciones" className="boton">
                {tc.donarAhora}
              </Link>
              <Link href="/donaciones#ventajas" className="boton boton--discreto">
                {t.verMas}
              </Link>
            </div>
          </div>
          <CalculadoraFiscal />
        </div>
      </section>

      <Colaboradores lang={lang} />
    </>
  )
}
