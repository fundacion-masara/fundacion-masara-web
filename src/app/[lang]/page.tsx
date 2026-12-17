import type { CSSProperties } from 'react'
import Image from 'next/image'
import Link from '@/components/enlace'
import { Colaboradores } from '@/components/colaboradores'
import { Copiar } from '@/components/copiar'
import { Cruz, Hilo, NotaMano } from '@/components/costura'
import { Rotulo } from '@/components/rotulo'
import * as es from '@/content/inicio'
import * as ca from '@/content/ca/inicio'
import { textos } from '@/content/textos'
import { idiomaDe } from '@/lib/idioma'
import { sitio } from '@/content/sitio'
import { TextoVivo, TituloVivo } from '@/components/titulo-vivo'

// Colores de la marca para identificar cada línea y cada eje (los del logo).
const mitades = ['bg-granate', 'bg-blau']
const botones = ['boton-coser--rojo', 'boton-coser--azul', 'boton-coser--verde']

export default async function Inicio(props: PageProps<'/[lang]'>) {
  const lang = await idiomaDe(props.params)
  const { hero, quienes, modeloDual, innovacion, seParte, apoya } = (lang === 'ca' ? ca : es).inicio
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

      {/* Quiénes somos: el título a la izquierda, el texto a la derecha */}
      <section className="w-full py-section-gap">
        <div className="container">
          {/* El rótulo a mano de la Fundación, a todo el ancho como en la web anterior; el texto queda para lectores de pantalla y buscadores. */}
          {lang === 'ca' ? (
            // El rótulo dibujado está en castellano; en catalán, el mismo título con las letras de la marca.
            <h2 className="max-w-none text-center text-[clamp(2.5rem,6vw+0.5rem,6.5rem)] leading-none">
              <Rotulo texto={quienes.titulo} />
            </h2>
          ) : (
            <h2 className="max-w-none">
              <span className="sr-only">{quienes.titulo}</span>
              <Image src={quienes.rotulo} alt="" width={2240} height={226} sizes="(min-width: 1440px) 1312px, 100vw" className="h-auto w-full" />
            </h2>
          )}
        </div>
        <div className="container mt-2xl">
          {/* La frase principal centrada bajo el rótulo, y debajo dos columnas con su propio título */}
          <p className="lead mx-auto max-w-[44ch] text-center text-2xl text-ink"><TextoVivo texto={hero.texto} /></p>
          <div className="mx-auto mt-2xl grid max-w-[64rem] gap-xl md:grid-cols-2 md:gap-2xl">
            {quienes.parrafos.map((p, i) => (
              <div key={p.slice(0, 24)} className="relative border-t-2 border-dashed border-rule pt-lg">
                <h3 className={`text-xl ${i ? 'text-blau' : 'text-granate'}`}><TituloVivo texto={i ? t.enQueCreemos : t.quienesSomos} /></h3>
                <p className="mt-sm text-ink-2"><TextoVivo texto={p} /></p>
              </div>
            ))}
          </div>
          <div className="mt-xl flex justify-center">
            <Link href="/quienes-somos" className="boton boton--discreto">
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

      {/* Modelo dual: dos mitades de color (el rojo y el azul de las dos figuras del isotipo),
          unidas en el centro por el isotipo, que se inclina hacia la mitad que se señala. */}
      <section className="dual w-full py-section-gap">
        <div className="container">
          <div className="flex max-w-[48rem] flex-col gap-md">
            <h2><TituloVivo texto={modeloDual.titulo} /></h2>
            <p className="lead text-ink-2">{modeloDual.subtitulo}</p>
          </div>
        </div>
        <div className="container mt-2xl">
          <div className="relative grid lg:grid-cols-2">
            {modeloDual.lineas.map((l, i) => (
              <div key={l.titulo} className={`dual-mitad dual-mitad--${i ? 'b' : 'a'} ${mitades[i]} ${i ? 'order-3' : 'order-1'}`}>
                <div className="dual-contenido flex flex-col gap-lg">
                  <p className="mano text-2xl text-paper/85">{i ? t.manoPersonas : t.manoEntidades}</p>
                  <h3 className="text-3xl text-paper">{l.titulo}</h3>
                  {l.parrafos.map((p) => (
                    <p key={p.slice(0, 24)} className="text-paper/90">
                      {p}
                    </p>
                  ))}
                  <ul className="lista-cruz lista-cruz--clara divide-y divide-paper/20 border-y border-paper/20">
                    {l.puntos.map((pt) => (
                      <li key={pt} className="py-sm text-paper">
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <p className="text-paper/85">“{l.cita}”</p>
                </div>
              </div>
            ))}
            {/* El nudo: el isotipo de las dos figuras de la mano, cosido sobre la costura central */}
            <div className="dual-nudo order-2" aria-hidden="true">
              <Image src="/img/marca/isotipo-rojo.png" alt="" width={480} height={457} className="h-auto w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Innovación social: los tres ejes como tres grandes botones de coser, que giran al señalarlos */}
      <section className="w-full bg-paper-2 py-section-gap">
        <div className="container">
          <div className="flex max-w-[48rem] flex-col gap-md">
            <h2><TituloVivo texto={innovacion.titulo} /></h2>
            <p className="lead text-ink-2">
              <TextoVivo texto={innovacion.texto} />
            </p>
          </div>
          <ul className="mt-2xl grid gap-2xl sm:grid-cols-3">
            {innovacion.ejes.map((e, i) => (
              <li key={e.nombre} tabIndex={0} className="boton-coser-grupo flex flex-col items-center text-center outline-none">
                <span className={`boton-coser ${botones[i % botones.length]}`} aria-hidden="true">
                  <span className="boton-coser-agujeros">
                    <span />
                    <span />
                    <span />
                    <span />
                  </span>
                </span>
                <h3 className="mt-lg text-3xl">
                  <TituloVivo texto={e.nombre} />
                </h3>
                <p className="mt-xs max-w-[24ch] text-ink-2">{e.texto}</p>
              </li>
            ))}
          </ul>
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
        style={{ '--acuarela': 'url(/img/acuarelas/hilo-cruces.webp)', '--acuarela-op': 0.85 } as CSSProperties}
      >
        <div className="container grid items-center gap-2xl lg:grid-cols-12">
          <div className="flex flex-col gap-md lg:col-span-6">
            <h2 className="text-display-s"><TituloVivo texto={apoya.titulo} /></h2>
            <p className="mano text-3xl text-granate">{apoya.subtitulo}</p>
          </div>
          <div className="etiqueta lg:col-span-5 lg:col-start-8">
            <div className="flex items-center justify-between gap-md">
              <p className="text-ink-2">{t.bizumNombre}</p>
              <Image src="/img/marca/isotipo-rojo.png" alt="" width={480} height={457} className="isotipo h-auto w-14" />
            </div>
            <div className="mt-sm flex items-center gap-sm">
              <p className="whitespace-nowrap font-display text-[clamp(2rem,2.6vw+0.75rem,3.25rem)] leading-none text-ink">{sitio.bizum.replace('+34 ', '')}</p>
              <Copiar valor={sitio.bizum} etiqueta={t.numeroBizum} />
            </div>
            <Link href="/donaciones" className="boton mt-lg">
              {tc.donarAhora}
            </Link>
          </div>
        </div>
      </section>

      <Colaboradores lang={lang} />
    </>
  )
}
