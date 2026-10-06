'use client'

import Image from 'next/image'
import { useEffect, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

/** Cabecera con fotos que se funden cada pocos segundos y el contenido encima. */
export function CarruselHero({ imagenes, children }: { imagenes: string[]; children: ReactNode }) {
  const [actual, setActual] = useState(0)
  const [pausado, setPausado] = useState(false)
  const total = imagenes.length

  useEffect(() => {
    if (pausado || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setActual((i) => (i + 1) % total), 6000)
    return () => clearInterval(t)
  }, [pausado, total])

  const ir = (i: number) => setActual((i + total) % total)

  return (
    <section
      className="relative flex min-h-[calc(100svh-6rem)] w-full items-center overflow-hidden py-32"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
    >
      <div className="absolute inset-0 z-0">
        {imagenes.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className={`object-cover transition-opacity duration-1000 ${i === actual ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/55 to-black/65" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[120rem] px-8 md:px-16 lg:px-24">{children}</div>

      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-4">
        <button
          type="button"
          onClick={() => ir(actual - 1)}
          aria-label="Foto anterior"
          className="rounded-full bg-background/40 p-3 text-foreground transition-all hover:bg-background/70"
        >
          <ChevronLeft className="size-6" />
        </button>
        <button
          type="button"
          onClick={() => ir(actual + 1)}
          aria-label="Foto siguiente"
          className="rounded-full bg-background/40 p-3 text-foreground transition-all hover:bg-background/70"
        >
          <ChevronRight className="size-6" />
        </button>
      </div>
      <div className="absolute bottom-10 right-8 z-20 hidden gap-2 sm:flex">
        {imagenes.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => ir(i)}
            aria-label={`Ver foto ${i + 1}`}
            aria-current={i === actual}
            className={`h-2 rounded-full transition-all ${i === actual ? 'w-8 bg-background' : 'w-2 bg-background/50 hover:bg-background/80'}`}
          />
        ))}
      </div>
    </section>
  )
}
