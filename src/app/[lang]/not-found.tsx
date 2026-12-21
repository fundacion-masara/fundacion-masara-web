'use client'

import Image from 'next/image'
import Link from '@/components/enlace'
import { Rotulo } from '@/components/rotulo'
import { useIdioma } from '@/components/idioma'
import { textos } from '@/content/textos'

export default function NoEncontrada() {
  const t = textos(useIdioma()).noEncontrada
  return (
    <section className="w-full py-section-gap">
      <div className="container">
        <Image src="/img/marca/isotipo-azul.png" alt="" width={160} height={152} className="h-auto w-28 isotipo" />
        <p className="mt-lg font-display text-display leading-none text-terracota">404</p>
        <h1 className="mt-lg text-display-s">
          <Rotulo texto={t.titulo} />
        </h1>
        <p className="lead mt-md text-ink-2">
          {t.texto}
        </p>
        <div className="mt-xl flex flex-wrap gap-sm">
          <Link href="/" className="boton">
            {t.inicio}
          </Link>
          <Link href="/contacto" className="boton boton--discreto">
            {t.contacto}
          </Link>
        </div>
      </div>
    </section>
  )
}
