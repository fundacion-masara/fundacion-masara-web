import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ChartColumn, CircleCheckBig, Eye, FileText, HeartHandshake, Recycle, UsersRound } from 'lucide-react'
import { CarruselHero } from '@/components/carrusel-hero'
import { Colaboradores } from '@/components/colaboradores'
import { Revelar } from '@/components/revelar'
import { equipo, equipoPresentacion, patronato, quienesSomos, sostenibilidadSocial, transparencia, valores } from '@/content/quienes-somos'

export const metadata: Metadata = {
  title: 'Quiénes Somos',
  description: 'Misión, valores, equipo, patronato y transparencia de la Fundación Masara Karuna.',
}

// En Wix cada tarjeta del equipo llevaba un color al azar (y una ninguno); aquí rotan en orden.
const bordes = ['border-primary', 'border-secondary', 'border-groc', 'border-blau']
const iconosDocs = [FileText, ChartColumn, Eye, CircleCheckBig]
const iconosSostenibilidad = [HeartHandshake, UsersRound, Recycle]

export default function QuienesSomos() {
  return (
    <>
      <CarruselHero imagenes={quienesSomos.carrusel}>
        <Revelar>
          <h1 className="mb-12 text-center font-heading text-5xl font-bold text-background lg:text-7xl">
            {quienesSomos.titulo}
          </h1>
          <p className="mx-auto max-w-4xl text-center font-paragraph text-base leading-relaxed text-background/95 md:text-lg">
            {quienesSomos.texto}
          </p>
        </Revelar>
      </CarruselHero>

      {/* Valores */}
      <section id="valores" className="w-full bg-background">
        <div className="mx-auto max-w-[100rem] px-6 py-20 md:px-16 lg:px-24">
          <Revelar className="mb-16 flex justify-center">
            <Image
              src={quienesSomos.imagenValores}
              alt="Nuestros Valores"
              width={1200}
              height={200}
              className="h-auto w-full max-w-xl"
            />
          </Revelar>
          <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {valores.map((v, i) => (
              <Revelar as="li" key={v.nombre} retraso={(i % 3) * 100} className={`h-full rounded-3xl border-2 bg-background p-8 ${i % 2 ? 'border-secondary/20' : 'border-primary/20'}`}>
                  <h3 className="mb-4 font-heading text-xl font-bold text-foreground">{v.nombre}</h3>
                  <p className="font-paragraph text-sm text-foreground/80">{v.texto}</p>
                </Revelar>
            ))}
          </ul>
        </div>
      </section>

      {/* Sostenibilidad social */}
      <section id="sostenibilidad-social" className="w-full border-y border-foreground/10 bg-groc/10">
        <div className="mx-auto max-w-[100rem] px-6 py-20 md:px-16 lg:px-24">
          <Revelar className="mx-auto max-w-3xl text-center">
            <p className="mb-4 font-paragraph text-sm font-bold uppercase tracking-widest text-primary">{sostenibilidadSocial.antetitulo}</p>
            <h2 className="mb-6 font-heading text-4xl text-foreground md:text-5xl">{sostenibilidadSocial.titulo}</h2>
            <p className="font-paragraph text-base leading-relaxed text-foreground/80 md:text-lg">{sostenibilidadSocial.introduccion}</p>
          </Revelar>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {sostenibilidadSocial.ejes.map((eje, i) => {
              const Icono = iconosSostenibilidad[i]
              return (
                <Revelar as="li" key={eje.titulo} retraso={i * 80} className="rounded-3xl border border-primary/15 bg-background p-7 shadow-sm">
                  <Icono className="mb-5 size-9 text-primary" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="mb-3 font-heading text-xl text-foreground">{eje.titulo}</h3>
                  <p className="font-paragraph text-sm leading-relaxed text-foreground/75">{eje.texto}</p>
                </Revelar>
              )
            })}
          </ul>
          <Revelar className="mx-auto mt-8 flex max-w-4xl flex-col gap-5 rounded-2xl border border-secondary/20 bg-background p-7 md:flex-row md:items-center md:justify-between md:p-8">
            <p className="max-w-2xl font-paragraph text-sm leading-relaxed text-foreground/80 md:text-base">{sostenibilidadSocial.ejemplo}</p>
            <Link href={sostenibilidadSocial.enlaceUrl} className="inline-flex shrink-0 items-center gap-2 font-paragraph text-sm font-semibold text-primary hover:underline">
              {sostenibilidadSocial.enlaceTexto}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Revelar>
        </div>
      </section>

      {/* Equipo */}
      <section
        id="equipo"
        className="fondo-fijo w-full bg-background"
        style={{ backgroundImage: 'url(/img/quienes/fondo-equipo.png)' }}
      >
        <div className="mx-auto max-w-[100rem] px-6 py-20 md:px-16 lg:px-24">
          <Revelar className="mx-auto mb-14 max-w-4xl rounded-3xl bg-background/90 px-5 py-8 text-center shadow-sm md:mb-16 md:px-12 md:py-12">
            <p className="mb-4 font-paragraph text-sm font-bold uppercase tracking-widest text-primary">{equipoPresentacion.antetitulo}</p>
            <h2 className="mb-7 font-heading text-4xl text-foreground md:text-6xl">{equipoPresentacion.titulo}</h2>
            <div className="space-y-4 font-paragraph text-base leading-relaxed text-foreground/80 md:text-lg">
              {equipoPresentacion.parrafos.map((parrafo) => <p key={parrafo.slice(0, 30)}>{parrafo}</p>)}
            </div>
          </Revelar>
          <ul className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {equipo.map((p, i) => (
              <Revelar as="li" key={p.nombre} retraso={(i % 4) * 80} className={`group flex h-full flex-col overflow-hidden rounded-3xl border-4 bg-background shadow-xl transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl ${bordes[i % bordes.length]}`}>
                  <div className="relative isolate aspect-square bg-retrato-fondo">
                    <Image
                      src={p.foto}
                      alt={`Retrato de ${p.nombre}`}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                      className={`${p.nombre === 'Tatiana González Martínez' ? 'object-cover object-top pt-5 brightness-[1.1]' : `object-cover ${['Lina Hernández Pareja', 'Sonia Marín', 'Dina Burlis'].includes(p.nombre) ? 'object-top' : 'object-[50%_30%]'}`} ${['Alba del Cid Sainz', 'Lourdes Soriano Samper'].includes(p.nombre) ? '' : 'mix-blend-multiply'}`}
                    />
                  </div>
                  <div className="flex-1 border-t-2 border-foreground/20 bg-background p-4">
                    <h3 className="mb-1 font-heading text-sm font-bold text-foreground transition-colors duration-300 group-hover:text-primary md:text-base">
                      {p.nombre}
                    </h3>
                    <p className="font-paragraph text-xs leading-snug text-foreground/70">{p.cargo}</p>
                  </div>
                </Revelar>
            ))}
          </ul>
        </div>
      </section>

      {/* Patronato */}
      <section id="patronato" className="w-full bg-background">
        <div className="mx-auto max-w-[100rem] px-6 py-24 md:px-16 lg:px-24">
          <Revelar className="mb-16 text-center">
            <h2 className="mb-6 font-heading text-5xl text-foreground">Patronato</h2>
            <p className="mx-auto max-w-3xl font-paragraph text-base text-foreground/80">{patronato.texto}</p>
          </Revelar>
          <ul className="flex flex-wrap justify-center gap-6">
            {patronato.miembros.map((m, i) => (
              <Revelar as="li" key={m.nombre} retraso={i * 80} className="group flex w-36 flex-col items-center md:w-44">
                  <div className="relative h-40 w-32 overflow-hidden rounded-2xl border-4 border-primary bg-foreground/5 transition-all duration-300 hover:shadow-lg md:h-52 md:w-40">
                    <Image src={m.foto} alt={m.nombre} fill sizes="160px" className="object-cover" />
                  </div>
                  <h3 className="mt-4 text-center font-heading text-base leading-snug text-primary md:text-lg">{m.nombre}</h3>
                  <p className="mt-1 text-center font-paragraph text-sm font-semibold tracking-wider text-foreground/60">
                    {m.cargo}
                  </p>
                </Revelar>
            ))}
          </ul>
        </div>
      </section>

      {/* Transparencia */}
      <section
        id="transparencia"
        className="fondo-fijo relative w-full overflow-hidden py-24 md:py-32"
        style={{ backgroundImage: 'url(/img/quienes/fondo-transparencia.png)' }}
      >
        <div className="mx-auto max-w-[100rem] px-6 md:px-12 lg:px-16">
          <Revelar className="mb-20 text-center md:mb-28">
            <p className="mb-4 font-paragraph text-xs font-bold uppercase tracking-wide text-destructive md:text-sm">
              {transparencia.antetitulo}
            </p>
            <h2 className="mb-8 font-heading text-5xl leading-tight text-foreground md:text-6xl lg:text-7xl">
              {transparencia.titulo}
            </h2>
            <p className="mx-auto max-w-3xl font-paragraph text-base font-bold text-foreground/70">{transparencia.texto}</p>
          </Revelar>

          <ul className="mb-20 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {transparencia.documentos.map((d, i) => {
              const Icono = iconosDocs[i]
              const tarjeta = (
                <div className="relative h-full overflow-hidden rounded-2xl border border-foreground/10 bg-background p-8 transition-all duration-300 hover:border-primary/40">
                  <div className="mb-6 flex size-16 items-center justify-center rounded-xl bg-primary p-3">
                    <Icono className="size-8 text-white" aria-hidden="true" />
                  </div>
                  <h3 className="mb-3 font-heading text-xl text-foreground transition-colors duration-300 group-hover:text-primary">
                    {d.nombre}
                  </h3>
                  <p className="mb-4 font-paragraph text-sm text-foreground/70">{d.texto}</p>
                  {d.url ? (
                    <span className="flex items-center gap-1 font-paragraph text-sm font-semibold text-primary">
                      Saber más
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  ) : (
                    <p className="font-paragraph text-sm font-semibold italic text-foreground/60">Próximamente</p>
                  )}
                </div>
              )
              return (
                <Revelar as="li" key={d.nombre} retraso={i * 100} className="group h-full">
                    {d.url ? (
                      <a href={d.url} target="_blank" rel="noopener noreferrer" className="block h-full">
                        {tarjeta}
                      </a>
                    ) : (
                      tarjeta
                    )}
                  </Revelar>
              )
            })}
          </ul>

          <Revelar className="rounded-2xl border border-primary/20 bg-background p-12 text-center md:p-16">
            <h3 className="mb-4 font-heading text-3xl text-foreground md:text-4xl">¿Quieres conocer más detalles?</h3>
            <p className="mx-auto mb-8 max-w-2xl font-paragraph text-base text-foreground/70">
              Accede a nuestros documentos y reportes de impacto.
            </p>
            <a
              href={transparencia.documentosUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              Ver Documentos
              <ArrowRight className="size-5" aria-hidden="true" />
            </a>
          </Revelar>
        </div>
      </section>

      <Colaboradores />
    </>
  )
}
