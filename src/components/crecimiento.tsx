import type { CSSProperties } from 'react'
import Link from '@/components/enlace'
import { introProgramas as introEs } from '@/content/programas'
import { introProgramas as introCa } from '@/content/ca/programas'
import { introProgramas as introEn } from '@/content/en/programas'
import { textos } from '@/content/textos'
import { elegir, type Idioma } from '@/lib/idioma'
import { TituloVivo } from '@/components/titulo-vivo'

/** Bloque final de Programas: "Estamos en constante crecimiento". */
export function Crecimiento({ lang }: { lang: Idioma }) {
  const t = textos(lang).comun
  const introProgramas = elegir(lang, { es: introEs, ca: introCa, en: introEn })
  return (
    <section
      className="acuarela w-full py-section-gap-s"
      style={{ '--acuarela': 'url(/img/acuarelas/rosada.webp)', '--acuarela-op': 1 } as CSSProperties}
    >
      <div className="container grid gap-xl lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2><TituloVivo texto={introProgramas.crecimiento.titulo} /></h2>
          <p className="mt-lg max-w-[56ch] text-ink-2">{introProgramas.crecimiento.texto}</p>
        </div>
        <div className="flex flex-wrap gap-sm lg:col-span-5 lg:justify-end">
          <Link href="/contacto" className="boton">
            {t.contactar}
          </Link>
          <Link href="/colabora" className="boton boton--discreto">
            {t.colaborarConMasara}
          </Link>
        </div>
      </div>
    </section>
  )
}
