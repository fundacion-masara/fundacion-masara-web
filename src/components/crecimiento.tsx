import Link from 'next/link'
import { introProgramas } from '@/content/programas'

/** Bloque final de Programas: "Estamos en constante crecimiento". */
export function Crecimiento() {
  return (
    <section className="w-full bg-verde-oscuro py-section-gap-s text-paper">
      <div className="container grid gap-xl lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 className="text-paper">{introProgramas.crecimiento.titulo}</h2>
          <p className="mt-lg max-w-[56ch] text-paper/90">{introProgramas.crecimiento.texto}</p>
        </div>
        <div className="flex flex-wrap gap-sm lg:col-span-5 lg:justify-end">
          <Link href="/contacto" className="boton boton--claro">
            Contactar
          </Link>
          <Link href="/colabora" className="boton boton--borde-claro">
            Colaborar con Masara
          </Link>
        </div>
      </div>
    </section>
  )
}
