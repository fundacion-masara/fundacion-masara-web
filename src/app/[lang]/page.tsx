import type { CSSProperties } from 'react'
import Image from 'next/image'
import Link from '@/components/enlace'
import { Colaboradores } from '@/components/colaboradores'
import { Copiar } from '@/components/copiar'
import { Cruz, Hilo, NotaMano } from '@/components/costura'
import { Ejes } from '@/components/ejes'
import { ModeloDual } from '@/components/modelo-dual'
import { Rotulo } from '@/components/rotulo'
import * as es from '@/content/inicio'
import * as ca from '@/content/ca/inicio'
import * as en from '@/content/en/inicio'
import { textos } from '@/content/textos'
import { elegir, idiomaDe } from '@/lib/idioma'
import { sitio } from '@/content/sitio'
import { TextoVivo, TituloVivo } from '@/components/titulo-vivo'

export default async function Inicio(props: PageProps<'/[lang]'>) {
  const lang = await idiomaDe(props.params)
  const { hero, quienes, modeloDual, innovacion, seParte, apoya } = elegir(lang, { es, ca, en }).inicio
  const t = textos(lang).inicio
  const tc = textos(lang).comun

  return (
    <>
      {/* Portada: la promesa a la izquierda, una sesión real de la Fundación a la derecha */}
      <section className="w-full">
        <div className="container grid min-h-[calc(100svh-5rem)] items-center gap-xl py-2xl lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-2xl">
          <div className="animate-aparecer">
            <h1 className="text-[clamp(3rem,4vw+1rem,5.75rem)]">
              <Rotulo texto={hero.titulo} />
            </h1>
            <p className="lead mt-lg text-ink-2">{hero.frase}</p>
            <div className="mt-xl flex flex-wrap gap-sm">
              <Link href="/colabora" className="boton">
                {t.colabora}
              </Link>
              <Link href="/programas" className="boton boton--discreto">
                {t.proyectos}
              </Link>
            </div>
          </div>
          <figure className="lg:rotate-[0.8deg]">
            <div className="foto foto--cosida relative aspect-[4/3] w-full lg:aspect-auto lg:h-[min(60svh,580px)]">
              <Image
                src={hero.imagen}
                alt={hero.alt}
                fill
                priority
                sizes="(min-width: 64rem) 50vw, 100vw"
                className="object-cover object-[50%_45%]"
              />
            </div>
            <NotaMano className="text-right">{hero.nota}</NotaMano>
          </figure>
        </div>
      </section>

      <Hilo className="-mb-lg" />

      {/* Quiénes somos: el rótulo, la frase sobre la acuarela y dos tarjetas */}
      <section className="w-full py-section-gap">
        <div className="container">
          {/* El rótulo a mano de la Fundación, a todo el ancho como en la web anterior; el texto queda para lectores de pantalla y buscadores. */}
          {lang !== 'es' ? (
            // El rótulo dibujado está en castellano; en los otros idiomas, el mismo título con las letras de la marca.
            <h2 className="max-w-none text-center text-[clamp(2.5rem,6vw+0.5rem,6.5rem)] leading-none">
              <Rotulo texto={quienes.titulo} />
            </h2>
          ) : (
            <h2 className="max-w-none">
              <span className="sr-only">{quienes.titulo}</span>
              <span aria-hidden="true" className="rotulo-dibujado" style={{ '--dibujo': `url(${quienes.rotulo})` } as CSSProperties} />
            </h2>
          )}
        </div>
        {/* La frase principal sobre un panel de acuarela, y los dos textos en tarjetas montadas encima */}
        <div className="container mt-2xl">
          <div className="presenta-panel">
            <p className="presenta-frase"><TextoVivo texto={hero.texto} /></p>
          </div>
          <div className="presenta-tarjetas">
            {quienes.parrafos.map((p, i) => (
              <div key={p.slice(0, 24)} className="presenta-tarjeta">
                <h3 className={`mano ${i ? 'text-blau' : 'text-granate'}`}>{i ? t.enQueCreemos : t.quienesSomos}</h3>
                <p className="mt-lg text-lg text-ink-2"><TextoVivo texto={p} /></p>
              </div>
            ))}
          </div>
          <div className="mt-2xl flex justify-center">
            <Link href="/quienes-somos" className="boton">
              {t.conoce}
            </Link>
          </div>
        </div>
      </section>

      {/* La frase de la Fundación, a pincel, junto al isotipo de las dos figuras de la mano */}
      <section
        className="acuarela w-full py-section-gap-s"
        style={{ '--acuarela': 'url(/img/acuarelas/hilo-cruces.webp)', '--acuarela-op': 0.5 } as CSSProperties}
      >
        <div className="container grid items-center gap-xl md:grid-cols-[auto_minmax(0,1fr)] md:gap-2xl">
          <Image src="/img/marca/isotipo-rojo.png" alt="" width={480} height={457} className="h-auto w-32 md:w-48 isotipo" />
          <blockquote>
            <p className="mano max-w-[22ch] text-[clamp(2.75rem,5vw+1rem,5.5rem)] leading-[1] text-granate">“{quienes.cita}”</p>
          </blockquote>
        </div>
      </section>

      {/* Modelo dual: dos círculos que se cruzan; el detalle sale al señalarlos */}
      <section className="w-full py-section-gap">
        <div className="container">
          <div className="mx-auto flex max-w-[60rem] flex-col items-center gap-md text-center">
            <h2 className="text-display-s"><TituloVivo texto={modeloDual.titulo} /></h2>
            <p className="text-xl text-ink-2 md:text-2xl">{modeloDual.subtitulo}</p>
          </div>
          <ModeloDual
            lineas={modeloDual.lineas.map((l, i) => ({
              frase: i ? t.manoPersonas : t.manoEntidades,
              titulo: l.titulo,
              puntos: l.puntos,
            }))}
          />
        </div>
      </section>

      {/* Innovación social: los tres ejes en tres círculos a pincel enlazados */}
      <section className="w-full bg-paper-2 py-section-gap">
        <div className="container">
          <div className="flex max-w-[48rem] flex-col gap-md">
            <h2><TituloVivo texto={innovacion.titulo} /></h2>
            <p className="lead text-ink-2">
              <TextoVivo texto={innovacion.texto} />
            </p>
          </div>
          <Ejes ejes={innovacion.ejes} />
        </div>
      </section>

      {/* Sé parte del cambio: las cuatro maneras de sumarse, como retales de colores */}
      <section className="w-full py-section-gap">
        <div className="container">
          <div className="flex max-w-[48rem] flex-col gap-md">
            <h2><TituloVivo texto={seParte.titulo} /></h2>
            <p className="lead text-ink-2">{seParte.subtitulo}</p>
          </div>
          <ul className="mt-2xl grid gap-lg sm:grid-cols-2 lg:grid-cols-4">
            {seParte.opciones.map((o, i) => (
              <li key={o.titulo} className="flex">
                <Link href={o.href} className={`retal retal--abierto w-full ${['retal--granate', 'retal--verde', 'retal--azul', 'retal--rojo'][i % 4]}`}>
                  <Cruz className="retal-cruz" />
                  <span>
                    <span className="retal-nombre block">{o.titulo}</span>
                    <span className="retal-texto block">{o.texto}</span>
                  </span>
                  <span className="retal-ir">{tc.verComo}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Apoya nuestra misión: sobre la acuarela de la marca, el número de Bizum cosido como una etiqueta */}
      <section
        className="acuarela w-full py-section-gap"
        style={{ '--acuarela': 'url(/img/acuarelas/hilo.webp)', '--acuarela-op': 0.85 } as CSSProperties}
      >
        <div className="container grid items-center gap-2xl lg:grid-cols-12">
          <div className="flex flex-col gap-md lg:col-span-6">
            <h2 className="text-display-s"><TituloVivo texto={apoya.titulo} /></h2>
            <p className="mano text-3xl text-granate">{apoya.subtitulo}</p>
          </div>
          <div className="etiqueta lg:col-span-5 lg:col-start-8">
            <div className="flex items-center justify-between gap-md">
              <p className="text-ink-2">{sitio.bizumConfirmado ? t.bizumNombre : t.sinBizum}</p>
              <Image src="/img/marca/isotipo-rojo.png" alt="" width={480} height={457} className="isotipo h-auto w-14" />
            </div>
            {sitio.bizumConfirmado ? (
              <div className="mt-sm flex items-center gap-sm">
                <p className="whitespace-nowrap font-display text-[clamp(2rem,2.6vw+0.75rem,3.25rem)] leading-none text-ink">{sitio.bizum.replace('+34 ', '')}</p>
                <Copiar valor={sitio.bizum} etiqueta={t.numeroBizum} />
              </div>
            ) : (
              <p className="mt-sm">
                <a href={`mailto:${sitio.email}`} className="rounded-card text-lg text-accent underline underline-offset-4 hover:text-granate focus-visible:outline-2 focus-visible:outline-focus">
                  {sitio.email}
                </a>
              </p>
            )}
            <Link href="/donaciones" className="boton mt-lg">
              {sitio.bizumConfirmado ? tc.donarAhora : textos(lang).dona.comoDonar}
            </Link>
          </div>
        </div>
      </section>

      <Colaboradores lang={lang} />
    </>
  )
}
