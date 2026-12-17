import Image from 'next/image'
import Link from 'next/link'
import { Colaboradores } from '@/components/colaboradores'
import { Hilo, NotaMano } from '@/components/costura'
import { Revelar } from '@/components/revelar'
import { Rotulo } from '@/components/rotulo'
import { inicio } from '@/content/inicio'
import { sitio } from '@/content/sitio'

// Colores de la marca para identificar cada línea y cada eje (los del logo).
const sellos = ['text-granate', 'text-verde-oscuro']
const ejes = ['text-blau', 'text-verde-oscuro', 'text-granate']

export default function Inicio() {
  const { hero, quienes, modeloDual, innovacion, seParte, apoya } = inicio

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
                Colabora con nosotros
              </Link>
              <Link href="/programas" className="boton boton--discreto">
                Conoce nuestros proyectos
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
        <div className="container grid gap-xl lg:grid-cols-12">
          <h2 className="lg:col-span-5">
            {/* El rótulo a mano de la Fundación; el texto queda para lectores de pantalla y buscadores. */}
            <span className="sr-only">{quienes.titulo}</span>
            <Image src={quienes.rotulo} alt="" width={2240} height={226} className="h-auto w-full max-w-[560px]" />
          </h2>
          <div className="flex flex-col gap-md lg:col-span-6 lg:col-start-7">
            <p className="lead text-ink">{hero.texto}</p>
            {quienes.parrafos.map((p) => (
              <p key={p.slice(0, 24)} className="text-ink-2">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* La frase de la Fundación, a pincel, junto al isotipo de las dos figuras de la mano */}
      <section className="w-full bg-paper-2 py-section-gap-s">
        <div className="container grid items-center gap-xl md:grid-cols-[auto_minmax(0,1fr)] md:gap-2xl">
          <Image src="/img/marca/isotipo-rojo.png" alt="" width={480} height={457} className="h-auto w-32 md:w-48" />
          <blockquote>
            <p className="mano max-w-[22ch] text-[clamp(2.75rem,5vw+1rem,5.5rem)] leading-[1] text-granate">“{quienes.cita}”</p>
          </blockquote>
        </div>
      </section>

      {/* Modelo dual: dos líneas lado a lado, separadas por una línea fina */}
      <section className="w-full py-section-gap">
        <div className="container">
          <div className="flex max-w-[48rem] flex-col gap-md">
            <h2>{modeloDual.titulo}</h2>
            <p className="lead text-ink-2">{modeloDual.subtitulo}</p>
          </div>
          <div className="mt-2xl grid gap-2xl border-t border-rule pt-xl lg:grid-cols-2 lg:gap-0">
            {modeloDual.lineas.map((l, i) => (
              <Revelar
                key={l.titulo}
                retraso={i * 80}
                className={`flex flex-col gap-lg ${i ? 'lg:border-l lg:border-rule lg:pl-xl' : 'lg:pr-xl'}`}
              >
                <h3 className={`text-2xl ${sellos[i]}`}>{l.titulo}</h3>
                {l.parrafos.map((p) => (
                  <p key={p.slice(0, 24)} className="text-ink-2">
                    {p}
                  </p>
                ))}
                <p className="border-l-2 border-current pl-md text-ink">
                  <span className={sellos[i]}>“</span>
                  {l.cita}
                  <span className={sellos[i]}>”</span>
                </p>
                <ul className="lista-cruz divide-y divide-rule border-y border-rule">
                  {l.puntos.map((pt) => (
                    <li key={pt} className="py-sm text-ink">
                      {pt}
                    </li>
                  ))}
                </ul>
              </Revelar>
            ))}
          </div>
        </div>
      </section>

      {/* Innovación social: franja de papel tostado con los tres ejes */}
      <section className="w-full bg-paper-2 py-section-gap-s">
        <div className="container grid gap-2xl lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2>{innovacion.titulo}</h2>
            <p className="mt-lg text-ink-2">{innovacion.texto}</p>
          </div>
          <dl className="flex flex-col divide-y divide-rule border-y border-rule lg:col-span-6 lg:col-start-7">
            {innovacion.ejes.map((e, i) => (
              <div key={e.nombre} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-lg gap-y-2xs py-lg">
                <Image src={e.icono} alt="" width={32} height={32} className="row-span-2 mt-2xs size-8 object-contain" />
                <dt className={`font-subtitulo text-title font-bold ${ejes[i]}`}>{e.nombre}</dt>
                <dd className="text-ink-2">{e.texto}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Sé parte del cambio: cuatro maneras de sumarse, en filas */}
      <section className="w-full py-section-gap">
        <div className="container grid gap-2xl lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2>{seParte.titulo}</h2>
            <p className="mt-lg text-ink-2">{seParte.subtitulo}</p>
          </div>
          <ul className="border-t border-rule lg:col-span-8">
            {seParte.opciones.map((o) => (
              <li key={o.titulo} className="border-b border-rule">
                <Link
                  href={o.href}
                  className="group grid gap-xs rounded-card py-lg transition-colors hover:bg-paper-2 active:bg-paper-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-lg md:px-md"
                >
                  <span className="font-subtitulo text-title font-bold text-ink group-hover:text-accent">{o.titulo}</span>
                  <span className="text-ink-2">{o.texto}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Apoya nuestra misión: el Bizum grande, la transferencia al lado */}
      <section className="w-full bg-ink py-section-gap-s text-paper">
        <div className="container grid gap-2xl lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <h2>{apoya.titulo}</h2>
            <p className="mt-lg text-paper-3">{apoya.subtitulo}</p>
          </div>
          <div className="grid gap-xl sm:grid-cols-2 lg:col-span-7">
            <div className="border-t border-paper/25 pt-md">
              <h3 className="text-paper">Bizum</h3>
              <p className="mt-xs font-display text-3xl font-bold text-groc">
                {sitio.bizum.replace('+34 ', '')}
              </p>
              <p className="mt-xs text-sm text-paper-3">A nombre de la Fundación Masara</p>
            </div>
            <div className="border-t border-paper/25 pt-md">
              <h3 className="text-paper">Transferencia bancaria</h3>
              <p className="mt-xs text-paper-3">Realiza una transferencia directa a nuestra cuenta.</p>
              <p className="mt-xs text-sm text-paper-3">Contacta con nosotros para los datos</p>
            </div>
            <Link
              href="/donaciones"
              className="boton boton--claro justify-self-start sm:col-span-2"
            >
              Donar ahora
            </Link>
          </div>
        </div>
      </section>

      <Colaboradores />
    </>
  )
}
