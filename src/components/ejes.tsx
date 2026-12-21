import type { CSSProperties } from 'react'
import Image from 'next/image'
import { TituloVivo } from './titulo-vivo'

const colores = ['var(--color-accent)', 'var(--color-blau)', 'var(--color-verde-oscuro)']

type Eje = { nombre: string; texto: string; foto: string; encuadre: string; alt: string }

/**
 * Arte, Conciencia y Regeneración: tres círculos a pincel (el trazo del símbolo de Masara) enlazados en cadena,
 * con una foto dentro. `encuadre` dice qué parte de la foto se ve ('50% 50%' es el centro).
 */
export function Ejes({ ejes }: { ejes: Eje[] }) {
  return (
    <ul className="ejes">
      {ejes.map((e, i) => (
        <li key={e.nombre} style={{ '--eje-color': colores[i % 3], '--eje-giro': `${i * 120}deg` } as CSSProperties}>
          <div className="eje-aro">
            <div className="eje-foto">
              <Image src={e.foto} alt={e.alt} fill sizes="22rem" style={{ objectPosition: e.encuadre }} />
            </div>
          </div>
          <h3 className="mt-lg text-3xl">
            <TituloVivo texto={e.nombre} />
          </h3>
          <p className="mt-xs max-w-[24ch] text-lg text-ink-2">{e.texto}</p>
        </li>
      ))}
    </ul>
  )
}
