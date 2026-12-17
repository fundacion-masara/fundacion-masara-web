import type { CSSProperties } from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { permanentRedirect } from 'next/navigation'
import { CabeceraPagina } from '@/components/cabecera-pagina'
import { Colaboradores } from '@/components/colaboradores'
import { Cruz } from '@/components/costura'
import { Revelar } from '@/components/revelar'
import { TextoVivo, TituloVivo } from '@/components/titulo-vivo'
import { tono } from '@/components/tonos'
import { programaPorSlug, programas } from '@/content/programas'

// Una página propia por programa. Las direcciones viejas de Wix (/programas/:id…) que no
// corresponden a ningún programa visible van a la lista de programas.
export function generateStaticParams() {
  return programas.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata(props: PageProps<'/programas/[slug]'>): Promise<Metadata> {
  const { slug } = await props.params
  const p = programaPorSlug(slug)
  if (!p) return {}
  return { title: p.nombre, description: p.resumen, openGraph: { images: [p.imagenDetalle] } }
}

const coloresNota = ['nota--rojo', 'nota--verde', 'nota--azul', 'nota--granate', 'nota--amarillo']
const coloresRetal = ['retal--rojo', 'retal--verde', 'retal--azul', 'retal--granate']

export default async function Programa(props: PageProps<'/programas/[slug]'>) {
  const { slug } = await props.params
  const p = programaPorSlug(slug)
  if (!p) permanentRedirect('/programas')

  const i = programas.findIndex((x) => x.slug === p.slug)
  const anterior = programas[(i - 1 + programas.length) % programas.length]
  const siguiente = programas[(i + 1) % programas.length]
  const color = tono(i)

  return (
    <>
      <CabeceraPagina titulo={p.nombre} frase={p.resumen} foto={p.imagenDetalle} alt={`Una sesión del programa ${p.nombre}`}>
        <div className="flex flex-wrap gap-sm">
          <Link href="/colabora" className="boton">
            Colabora con este programa
          </Link>
          <Link href="/programas" className="boton boton--discreto">
            Todos los programas
          </Link>
        </div>
      </CabeceraPagina>

      {/* Qué es: el número grande, el texto del programa y su otra foto */}
      <section className="w-full py-section-gap">
        <div className="container grid items-center gap-2xl lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <p className={`font-display text-6xl leading-none ${color}`}>{p.numero}</p>
            <p className="mt-lg max-w-[52ch] font-subtitulo text-2xl leading-snug text-ink">
              <TextoVivo texto={p.detalle} />
            </p>
            <ul className="mt-xl flex flex-wrap gap-sm" aria-label="Ejes del programa">
              {p.etiquetas.split(' · ').map((e) => (
                <li key={e} className="etiqueta-tela">
                  {e}
                </li>
              ))}
            </ul>
          </div>
          {p.imagen !== p.imagenDetalle && (
            <figure className="rotate-1">
              <div className="foto foto--cosida relative aspect-[4/3] w-full">
                <Image src={p.imagen} alt={p.imagenAlt ?? `Una sesión del programa ${p.nombre}`} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </div>
            </figure>
          )}
        </div>
      </section>

      {/* Qué trabajamos: cada punto, una nota cosida de color */}
      <section className="w-full bg-paper-2 py-section-gap">
        <div className="container">
          <h2><TituloVivo texto="Qué trabajamos" /></h2>
          <ul className="mt-2xl grid items-start gap-lg sm:grid-cols-2 lg:grid-cols-3">
            {p.puntos.map((pt, k) => (
              <Revelar as="li" key={pt} retraso={(k % 3) * 60}>
                <div className={`nota-testimonio ${coloresNota[k % coloresNota.length]}`}>
                  <Cruz className="nota-cruz size-6" />
                  <h3 className="mt-sm text-2xl">
                    <TituloVivo texto={pt} />
                  </h3>
                </div>
              </Revelar>
            ))}
          </ul>
        </div>
      </section>

      {/* El programa insignia, si lo tiene, sobre la acuarela de la marca, con sus proyectos derivados como retales */}
      {p.insignia && (
        <section
          className="acuarela w-full py-section-gap"
          style={{ '--acuarela': 'url(/img/acuarelas/calida.webp)', '--acuarela-op': 0.45 } as CSSProperties}
        >
          <div className="container">
            <div className="flex max-w-[48rem] flex-col gap-md">
              <p className="mano text-3xl text-granate">Programa insignia</p>
              <h2><TituloVivo texto={p.insignia.nombre} /></h2>
              <p className="lead text-ink-2">{p.insignia.texto}</p>
            </div>
            <ul className="mt-2xl grid gap-lg sm:grid-cols-2 lg:grid-cols-4">
              {p.insignia.derivados.map((d, k) => (
                <li key={d.nombre} tabIndex={0} className={`retal ${coloresRetal[k % coloresRetal.length]}`}>
                  <Cruz className="retal-cruz" />
                  <h3 className="retal-nombre">{d.nombre}</h3>
                  <p className="retal-texto">{d.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Los otros programas: anterior y siguiente */}
      <nav aria-label="Otros programas" className="w-full border-t border-rule py-section-gap-s">
        <div className="container grid gap-lg md:grid-cols-2">
          {[
            { q: anterior, texto: 'Programa anterior' },
            { q: siguiente, texto: 'Programa siguiente' },
          ].map(({ q, texto }, k) => (
            <Link
              key={texto}
              href={`/programas/${q.slug}`}
              className={`group flex items-center gap-lg rounded-card p-md transition-colors hover:bg-paper-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${k ? 'md:flex-row-reverse md:text-right' : ''}`}
            >
              <span className="foto relative block aspect-square w-24 shrink-0">
                <Image src={q.imagen} alt="" fill sizes="96px" className="object-cover" />
              </span>
              <span>
                <span className="block text-sm text-muted">{texto}</span>
                <span className="block font-subtitulo text-2xl font-bold text-ink group-hover:text-accent">{q.nombre}</span>
              </span>
            </Link>
          ))}
        </div>
      </nav>

      <Colaboradores />
    </>
  )
}
