import type { CSSProperties } from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import { CabeceraPagina } from '@/components/cabecera-pagina'
import { FormularioContacto } from '@/components/formularios'
import { Redes } from '@/components/redes'
import { sitio } from '@/content/sitio'
import { TituloVivo } from '@/components/titulo-vivo'
import { textos } from '@/content/textos'
import { idiomaDe } from '@/lib/idioma'

export async function generateMetadata(props: PageProps<'/[lang]/contacto'>): Promise<Metadata> {
  const t = textos(await idiomaDe(props.params)).contacto
  return { title: t.titulo, description: t.frase }
}

const enlace =
  'rounded-card text-ink underline decoration-rule underline-offset-4 hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus'

export default async function Contacto(props: PageProps<'/[lang]/contacto'>) {
  const lang = await idiomaDe(props.params)
  const t = textos(lang).contacto
  return (
    <>
      <CabeceraPagina titulo={t.titulo} frase={t.frase} />

      {/* El formulario en un papel cosido y, al lado, los datos en una etiqueta con el isotipo, sobre la acuarela */}
      <section
        className="acuarela w-full py-section-gap"
        style={{ '--acuarela': 'url(/img/acuarelas/rosada.webp)', '--acuarela-op': 1 } as CSSProperties}
      >
        <div className="container grid items-start gap-2xl lg:grid-cols-12">
          <div className="papel-cosido lg:col-span-7">
            <h2 className="text-3xl"><TituloVivo texto={t.envianos} /></h2>
            <div className="mt-xl">
              <FormularioContacto />
            </div>
          </div>

          <div className="etiqueta lg:col-span-4 lg:col-start-9">
            <div className="flex items-start justify-between gap-md">
              <h2 className="min-w-0 text-2xl"><TituloVivo texto={t.info} /></h2>
              <Image src="/img/marca/isotipo-azul.png" alt="" width={480} height={457} className="isotipo h-auto w-10 shrink-0" />
            </div>
            <dl className="mt-lg">
              <div className="border-b-2 border-dashed border-rule py-md">
                <dt className="text-sm text-muted">{t.email}</dt>
                <dd className="mt-2xs text-lg">
                  <a href={`mailto:${sitio.email}`} className={enlace}>
                    {sitio.email}
                  </a>
                </dd>
              </div>
              <div className="border-b-2 border-dashed border-rule py-md">
                <dt className="text-sm text-muted">{t.telefono}</dt>
                <dd className="mt-2xs text-lg">
                  <a href={sitio.telefonoHref} className={enlace}>
                    {sitio.telefono}
                  </a>
                </dd>
              </div>
              <div className="py-md">
                <dt className="text-sm text-muted">{t.direccion}</dt>
                <dd className="mt-2xs text-lg text-ink">{sitio.direccion}</dd>
              </div>
            </dl>
            <h3 className="mt-md text-lg"><TituloVivo texto={t.redes} /></h3>
            <Redes className="mt-md text-ink" fondo="bg-paper-2" lang={lang} />
          </div>
        </div>
      </section>
    </>
  )
}
