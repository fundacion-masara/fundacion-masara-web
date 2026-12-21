import type { CSSProperties } from 'react'
import { TituloVivo } from './titulo-vivo'

export const colores = ['var(--color-accent)', 'var(--color-blau)', 'var(--color-verde-oscuro)']

// Un dibujo a trazo por eje, en el mismo orden que en el contenido: pincel, cabeza con corazón y brote.
export const dibujos = [
  'M27 31C34 21 43 11 50 7c4-2 8 2 6 6-4 8-13 17-22 25zM27 31c-8 0-12 5-13 12-1 6-4 9-8 10 10 5 26 2 28-15',
  'M22 58V47C11 42 8 31 11 22 15 10 28 5 39 9c10 3 14 12 13 20l5 9-6 2v6c0 3-3 4-6 4h-5v8M31 36c-8-5-11-9-9-14 2-4 7-3 9 1 2-4 7-5 9-1 2 5-1 9-9 14z',
  'M32 57c-1-11 0-19 0-29M32 38c-12 1-20-6-21-18 13-1 21 6 21 18zM32 28c0-12 8-19 21-19 1 12-7 20-21 19zM14 57c11-3 25-3 36 0',
]

/** Arte, Conciencia y Regeneración: tres círculos a pincel (el trazo del símbolo de Masara) enlazados en cadena. */
export function Ejes({ ejes }: { ejes: { nombre: string; texto: string }[] }) {
  return (
    <ul className="ejes">
      {ejes.map((e, i) => (
        <li key={e.nombre} style={{ '--eje-color': colores[i % 3], '--eje-giro': `${i * 120}deg` } as CSSProperties}>
          <div className="eje-aro" aria-hidden="true">
            <svg viewBox="0 0 64 64">
              <path d={dibujos[i % 3]} />
            </svg>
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
