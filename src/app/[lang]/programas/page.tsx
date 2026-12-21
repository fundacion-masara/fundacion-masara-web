import type { Metadata } from 'next'
import Image from 'next/image'
import Link from '@/components/enlace'
import { CabeceraPagina } from '@/components/cabecera-pagina'
import { Colaboradores } from '@/components/colaboradores'
import { tono } from '@/components/tonos'
import * as es from '@/content/programas'
import * as ca from '@/content/ca/programas'
import * as en from '@/content/en/programas'
import { textos } from '@/content/textos'
import { elegir, idiomaDe } from '@/lib/idioma'

export async function generateMetadata(props: PageProps<'/[lang]/programas'>): Promise<Metadata> {
  const lang = await idiomaDe(props.params)
  return { title: textos(lang).programas.metaTitulo, description: elegir(lang, { es, ca, en }).introProgramas.subtitulo }
}

export default async function Programas(props: PageProps<'/[lang]/programas'>) {
  const lang = await idiomaDe(props.params)
  const { introProgramas, programas } = elegir(lang, { es, ca, en })
  const t = textos(lang).programas
  return (
    <>
      <CabeceraPagina titulo={introProgramas.titulo} frase={introProgramas.subtitulo} />

      {/* Cada programa en una fila: número, nombre y resumen, y su foto */}
      <section className="w-full flex-1 pb-section-gap-s pt-lg">
        <ul className="container">
          {programas.map((p, i) => (
            <li key={p.slug} className="border-b border-rule first:border-t">
              <Link
                href={`/programas/${p.slug}`}
                className="group grid gap-lg rounded-card py-xl transition-colors hover:bg-paper-2 active:bg-paper-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus md:grid-cols-[minmax(0,1fr)_minmax(0,6fr)_minmax(0,4fr)] md:items-center md:px-md"
              >
                <span className={`font-display text-5xl leading-none ${tono(i)}`}>{p.numero}</span>
                <span className="flex flex-col gap-sm">
                  <span className="font-subtitulo text-2xl font-bold text-ink group-hover:text-accent">{p.nombre}</span>
                  <span className="text-sm text-muted">{p.etiquetas.replaceAll(' · ', ', ')}</span>
                  <span className="max-w-[56ch] text-ink-2">{p.resumen}</span>
                  <span className="text-sm font-semibold text-accent underline underline-offset-4">{t.verPrograma}</span>
                </span>
                <span className="foto relative block aspect-[3/2]">
                  <Image
                    src={p.imagen}
                    alt={p.imagenAlt ?? p.nombre}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Colaboradores lang={lang} />
    </>
  )
}
