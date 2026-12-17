import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CabeceraPagina } from '@/components/cabecera-pagina'
import { Colaboradores } from '@/components/colaboradores'
import { NotaMano } from '@/components/costura'
import { FormularioColabora } from '@/components/formularios'
import { colabora as c } from '@/content/colabora'
import { TextoVivo, TituloVivo } from '@/components/titulo-vivo'

export const metadata: Metadata = {
  title: 'Colabora',
  description: 'Voluntariado, alianzas con empresas, centros educativos y entidades: súmate a la Fundación Masara Karuna.',
}

/** Lista de modalidades en una rejilla de líneas finas. */
function Modalidades({ items, columnas }: { items: { titulo: string; texto: string }[]; columnas: string }) {
  return (
    <ul className={`mt-2xl grid gap-x-xl border-t border-rule ${columnas}`}>
      {items.map((m) => (
        <li key={m.titulo} className="border-b border-rule py-lg">
          <h3 className="text-2xl"><TituloVivo texto={m.titulo} /></h3>
          <p className="mt-xs max-w-[40ch] text-ink-2">{m.texto}</p>
        </li>
      ))}
    </ul>
  )
}

export default function Colabora() {
  return (
    <>
      <CabeceraPagina titulo={c.titulo} frase={c.voluntariado.titulo} foto={c.imagen} alt={c.alt}>
        <Link href="#inscripcion" className="boton">
          Inscríbete
        </Link>
      </CabeceraPagina>

      {/* Las cuatro maneras de colaborar, como índice */}
      <nav aria-label="Formas de colaborar" className="w-full border-b border-rule">
        <ul className="container flex flex-wrap gap-x-xs gap-y-2xs py-md">
          {c.pestanas.map((p) => (
            <li key={p.id}>
              <a href={`#${p.id}`} className="enlace-nav">
                {p.texto}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="voluntariado" className="w-full scroll-mt-24 py-section-gap">
        <div className="container">
          <div className="flex max-w-[48rem] flex-col gap-md">
            <h2><TituloVivo texto={'Sé Voluntario'} /></h2>
            <p className="lead text-ink-2">{c.voluntariado.texto}</p>
          </div>
          <Modalidades items={c.voluntariado.modalidades} columnas="md:grid-cols-2" />
          <Link href="#inscripcion" className="boton mt-xl">
            Inscríbete como Voluntario
          </Link>
        </div>
      </section>

      <section id="empresas" className="w-full scroll-mt-24 bg-paper-2 py-section-gap">
        <div className="container">
          <div className="flex max-w-[48rem] flex-col gap-md">
            <div>
              <h2><TituloVivo texto={'Alianzas con Empresas'} /></h2>
              <p className="mt-md text-lg font-semibold text-verde-oscuro">{c.empresas.titulo}</p>
            </div>
            <p className="lead text-ink-2">{c.empresas.texto}</p>
          </div>
          <Modalidades items={c.empresas.modalidades} columnas="md:grid-cols-3" />
          <Link href="#inscripcion" className="boton mt-xl">
            Más Información
          </Link>
        </div>
      </section>

      <section className="w-full py-section-gap">
        <div className="container">
          <h2><TituloVivo texto={c.testimonios.titulo} /></h2>
          <ul className="mt-2xl grid gap-2xl md:grid-cols-2">
            {c.testimonios.lista.map((t) => (
              <li key={t.nombre}>
                <figure className="border-l-4 border-terracota pl-lg">
                  <blockquote>
                    <p className="text-lead text-ink">“<TextoVivo texto={t.texto} />”</p>
                  </blockquote>
                  <figcaption className="mt-md">
                    <span className="block font-bold text-ink">{t.nombre}</span>
                    <span className="text-sm text-ink-2">{t.rol}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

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
              Más Información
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
              Escríbenos
            </Link>
          </div>
        </div>
      </section>

      <section id="inscripcion" className="w-full scroll-mt-24 py-section-gap">
        <div className="container grid gap-2xl lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2><TituloVivo texto={'Súmate'} /></h2>
            <p className="mt-lg max-w-[34ch] text-ink-2">
              Cuéntanos cómo quieres colaborar y te escribiremos para conocernos. Sin compromiso.
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <FormularioColabora />
          </div>
        </div>
      </section>

      <section className="w-full bg-paper-2 py-section-gap">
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
                Donar Ahora
              </Link>
              <Link href="/donaciones#ventajas" className="boton boton--discreto">
                Ver Más
              </Link>
            </div>
          </div>
          <figure className="lg:rotate-1">
            <div className="foto foto--cosida relative aspect-[4/3] w-full">
              <Image src={c.fiscal.imagen} alt={c.fiscal.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <NotaMano className="text-right">{c.fiscal.nota}</NotaMano>
          </figure>
        </div>
      </section>

      <Colaboradores />
    </>
  )
}
