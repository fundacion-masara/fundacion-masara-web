import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Colaboradores } from '@/components/colaboradores'
import { Revelar } from '@/components/revelar'
import { propuesta } from '@/content/programas-portada'

export const metadata: Metadata = { title: 'Programas', description: propuesta.entradilla }

const colores = {
  primary: { linea: 'bg-primary', texto: 'text-primary', fondo: 'bg-primary/10' },
  blau: { linea: 'bg-blau', texto: 'text-blau', fondo: 'bg-blau/10' },
  secondary: { linea: 'bg-secondary', texto: 'text-secondary', fondo: 'bg-secondary/10' },
}

export default function Programas() {
  return (
    <>
      <section className="border-b border-foreground/10 bg-background">
        <div className="mx-auto grid max-w-[100rem] items-center gap-12 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-2">
          <Revelar>
            <p className="mb-5 font-heading text-xs font-bold uppercase tracking-[.2em] text-primary">Programas y servicios para entidades</p>
            <h1 className="font-heading text-5xl font-bold leading-[1.08] text-foreground md:text-7xl">{propuesta.titulo}</h1>
            <p className="mt-7 max-w-2xl font-paragraph text-lg leading-relaxed text-foreground/75">{propuesta.entradilla}</p>
            <Link href="#formas-de-colaborar" className="mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-heading text-sm font-bold text-white hover:bg-primary/85">
              Explora cómo colaborar <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </Revelar>
          <Revelar retraso={100} className="grid h-[300px] grid-cols-3 gap-2 md:h-[420px]">
            {propuesta.programas.map((p, i) => (
              <div key={p.numero} className={`relative overflow-hidden rounded-xl bg-foreground/10 ${i === 1 ? 'translate-y-5' : ''}`}>
                {p.imagen ? (
                  <Image src={p.imagen} alt={p.alt} fill priority={i === 0} sizes="(min-width: 1024px) 16vw, 33vw" className="object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center bg-secondary/20 px-4 text-center">
                    <span className="border-y border-dashed border-secondary/50 py-5 font-heading text-lg font-bold text-secondary md:text-2xl">Arte textil<br />en comunidad</span>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-3 pb-4 pt-12">
                  <span className="font-heading text-sm font-bold text-white md:text-lg">{p.nombre}</span>
                </div>
              </div>
            ))}
          </Revelar>
        </div>
      </section>

      <section id="formas-de-colaborar" className="scroll-mt-24 bg-white/40 py-16 md:py-20">
        <div className="mx-auto max-w-[100rem] px-4 md:px-8">
          <Revelar>
            <p className="mb-3 font-heading text-xs font-bold uppercase tracking-[.2em] text-primary">Servicios para entidades</p>
            <h2 className="font-heading text-3xl font-bold text-foreground md:text-5xl">¿Cómo podemos trabajar juntos?</h2>
          </Revelar>
          <div className="mt-9 grid gap-4 lg:grid-cols-3">
            {propuesta.vias.map((via, i) => (
              <Revelar key={via.numero} retraso={i * 80} className="flex h-full flex-col rounded-xl border border-foreground/10 bg-background p-6 shadow-sm md:p-8">
                <span className="mb-7 font-heading text-4xl font-light text-primary/65">{via.numero}</span>
                <h3 className="mb-3 font-heading text-2xl font-bold text-foreground">{via.titulo}</h3>
                <p className="mb-7 flex-1 font-paragraph text-sm leading-relaxed text-foreground/75 md:text-base">{via.texto}</p>
                <Link href={via.href} className="inline-flex items-center gap-2 border-t border-foreground/10 pt-5 font-heading text-sm font-bold text-primary hover:underline">
                  {via.accion} <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </Revelar>
            ))}
          </div>
        </div>
      </section>

      <section id="nuestros-programas" className="scroll-mt-24 bg-background py-16 md:py-24">
        <div className="mx-auto max-w-[100rem] px-4 md:px-8">
          <Revelar className="mb-10 md:mb-14">
            <p className="mb-3 font-heading text-xs font-bold uppercase tracking-[.2em] text-primary">Nuestra propuesta</p>
            <h2 className="font-heading text-4xl font-bold text-foreground md:text-6xl">Nuestros tres programas</h2>
          </Revelar>
          <div className="grid gap-6 lg:grid-cols-3">
            {propuesta.programas.map((p, i) => {
              const c = colores[p.color]
              return (
                <Revelar key={p.numero} retraso={i * 90} className="flex h-full flex-col overflow-hidden rounded-xl border border-foreground/10 bg-white/55">
                  <div className="relative h-64 bg-foreground/5 md:h-72">
                    {p.imagen ? (
                      <Image src={p.imagen} alt={p.alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-secondary/15 px-8 text-center">
                        <span className="border-y border-dashed border-secondary/50 py-6 font-heading text-3xl font-bold text-secondary">Arte textil<br />en comunidad</span>
                      </div>
                    )}
                  </div>
                  <div className={`h-1.5 ${c.linea}`} aria-hidden="true" />
                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <span className={`mb-5 w-fit rounded-full px-3 py-1 font-heading text-xs font-bold ${c.texto} ${c.fondo}`}>PROGRAMA {p.numero}</span>
                    <h3 className="font-heading text-3xl font-bold text-foreground">{p.nombre}</h3>
                    <p className={`mt-2 font-heading text-sm font-bold ${c.texto}`}>{p.subtitulo}</p>
                    <p className="mt-5 flex-1 font-paragraph text-sm leading-relaxed text-foreground/75 md:text-base">{p.texto}</p>
                    <div className="mt-7 border-t border-foreground/10 pt-5">
                      <p className="font-heading text-xs font-bold uppercase tracking-wider text-foreground/55">En acción</p>
                      <p className="mt-2 font-paragraph text-sm text-foreground/80">{p.ejemplos}</p>
                    </div>
                  </div>
                </Revelar>
              )
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-foreground/10 bg-groc/15 py-16 md:py-20">
        <div className="mx-auto max-w-[100rem] px-4 md:px-8">
          <Revelar className="text-center">
            <p className="mb-3 font-heading text-xs font-bold uppercase tracking-[.2em] text-primary">Una misma manera de trabajar</p>
            <h2 className="font-heading text-3xl font-bold text-foreground md:text-5xl">Aprender · Crecer · Conectar</h2>
          </Revelar>
          <div className="mt-10 grid gap-6 md:grid-cols-3 md:gap-10">
            {propuesta.metodo.map((paso, i) => (
              <Revelar key={paso.titulo} retraso={i * 70} className="border-t-2 border-primary/45 pt-5">
                <h3 className="font-heading text-xl font-bold text-foreground">{paso.titulo}</h3>
                <p className="mt-2 font-paragraph text-sm leading-relaxed text-foreground/70">{paso.texto}</p>
              </Revelar>
            ))}
          </div>
          <p className="mt-12 border-t border-foreground/15 pt-5 font-paragraph text-sm leading-relaxed text-foreground/65">{propuesta.nota}</p>
        </div>
      </section>

      <section className="bg-background py-16 md:py-24">
        <Revelar className="mx-auto max-w-4xl px-4 text-center md:px-8">
          <h2 className="font-heading text-4xl font-bold text-foreground md:text-5xl">Hablemos de lo que necesita tu entidad</h2>
          <p className="mx-auto mt-5 max-w-2xl font-paragraph text-foreground/75">Podemos construir un programa contigo, adaptar uno de los nuestros o preparar un taller para tu grupo.</p>
          <Link href="/contacto" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 font-heading text-sm font-bold text-white hover:bg-primary/85">
            Solicitar una propuesta <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </Revelar>
      </section>
      <Colaboradores />
    </>
  )
}
