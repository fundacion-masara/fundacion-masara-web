import type { CSSProperties } from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from '@/components/enlace'
import { notFound } from 'next/navigation'
import { CabeceraPagina } from '@/components/cabecera-pagina'
import { Colaboradores } from '@/components/colaboradores'
import { Cruz } from '@/components/costura'
import { Revelar } from '@/components/revelar'
import { TextoVivo, TituloVivo } from '@/components/titulo-vivo'
import { tono } from '@/components/tonos'
import * as es from '@/content/programas'
import * as ca from '@/content/ca/programas'
import * as en from '@/content/en/programas'
import { textos } from '@/content/textos'
import { elegir, idiomaDe } from '@/lib/idioma'
import * as noticiasEs from '@/content/noticias'
import * as noticiasCa from '@/content/ca/noticias'
import * as noticiasEn from '@/content/en/noticias'
import { GaleriaCosida } from '@/components/galeria-cosida'
import { DetallePrograma } from '@/components/detalle-programa'

// Una página propia por programa. Las direcciones viejas de Wix (/programas/:id…) que no
// corresponden a ningún programa visible van a la lista de programas.
export function generateStaticParams() {
  return es.programas.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata(props: PageProps<'/[lang]/programas/[slug]'>): Promise<Metadata> {
  const { slug } = await props.params
  const lang = await idiomaDe(props.params)
  const p = elegir(lang, { es, ca, en }).programaPorSlug(slug)
  if (!p) return {}
  return { title: p.nombre, description: p.resumen, openGraph: { images: [p.imagenDetalle] } }
}

const coloresNota = ['nota--rojo', 'nota--verde', 'nota--azul', 'nota--granate', 'nota--amarillo']
const coloresRetal = ['retal--rojo', 'retal--verde', 'retal--azul', 'retal--granate']

export default async function Programa(props: PageProps<'/[lang]/programas/[slug]'>) {
  const lang = await idiomaDe(props.params)
  const { slug } = await props.params
  const { programaPorSlug, programas } = elegir(lang, { es, ca, en })
  const t = textos(lang).programas
  const p = programaPorSlug(slug)
  // Las direcciones viejas de Wix se redirigen antes, en next.config.ts.
  if (!p) notFound()

  const i = programas.findIndex((x) => x.slug === p.slug)
  const anterior = programas[(i - 1 + programas.length) % programas.length]
  const siguiente = programas[(i + 1) % programas.length]
  const color = tono(i)
  const n = elegir(lang, { es: noticiasEs, ca: noticiasCa, en: noticiasEn })
  const noticia = p.noticia ? n.noticiaPorSlug(p.noticia) : undefined
  const t2 = textos(lang).programas2

  return (
    <>
      <CabeceraPagina titulo={p.nombre} frase={p.resumen} foto={p.imagenDetalle} alt={`${t.sesion} ${p.nombre}`}>
        <div className="flex flex-wrap gap-sm">
          <Link href="/contacto" className="boton">
            {t.participar}
          </Link>
          <Link href="/colabora" className="boton boton--discreto">
            {t.colaboraPrograma}
          </Link>
          <Link href="/programas" className="boton boton--discreto">
            {t.todos}
          </Link>
        </div>
      </CabeceraPagina>

      {/* Qué es: el número grande, el texto del programa y su otra foto */}
      <section className="w-full py-section-gap">
        <div className="container grid items-center gap-2xl lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <div className="flex max-w-[52ch] items-end justify-between gap-lg">
              <p className={`font-display text-6xl leading-none ${color}`}>{p.numero}</p>
              <DetallePrograma slug={p.slug} className="w-44 shrink-0 sm:w-72" />
            </div>
            <p className="mt-lg max-w-[52ch] font-subtitulo text-2xl leading-snug text-ink">
              <TextoVivo texto={p.detalle} />
            </p>
            <ul className="mt-xl flex flex-wrap gap-sm" aria-label={t.ejes}>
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
                <Image src={p.imagen} alt={p.imagenAlt ?? `${t.sesion} ${p.nombre}`} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </div>
            </figure>
          )}
        </div>
      </section>

      {/* Qué trabajamos: cada punto, una nota cosida de color */}
      <section className="w-full bg-paper-2 py-section-gap">
        <div className="container">
          <h2><TituloVivo texto={t.queTrabajamos} /></h2>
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
              <p className="mano text-3xl text-granate">{t.insignia}</p>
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

      {/* Del taller: las fotos reales del programa que salieron en Actualidad, y la historia completa */}
      {noticia && (
        <section className="w-full py-section-gap">
          <div className="container">
            <h2><TituloVivo texto={t2.delTaller} /></h2>
            {noticia.galeria && <GaleriaCosida fotos={noticia.galeria} className="mt-2xl" />}
            <Link
              href={`/actualidad/${noticia.slug}`}
              className="group mt-2xl block rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
            >
              <span className="nota-testimonio nota--granate block">
                <span className="block text-sm text-muted">{n.formatearFecha(noticia.fecha)}</span>
                <span className="mt-xs block font-subtitulo text-2xl font-bold text-ink group-hover:text-accent">{noticia.titulo}</span>
                <span className="mt-sm block max-w-[60ch] text-ink-2">{noticia.resumen}</span>
                <span className="mt-md inline-block text-sm font-semibold text-accent underline underline-offset-4">{t2.historia}</span>
              </span>
            </Link>
          </div>
        </section>
      )}

      {/* Los otros programas: anterior y siguiente */}
      <nav aria-label={t.otros} className="w-full border-t border-rule py-section-gap-s">
        <div className="container grid gap-lg md:grid-cols-2">
          {[
            { q: anterior, texto: t.anterior },
            { q: siguiente, texto: t.siguiente },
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

      <Colaboradores lang={lang} />
    </>
  )
}
