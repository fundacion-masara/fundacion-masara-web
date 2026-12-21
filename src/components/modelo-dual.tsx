'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Cruz } from './costura'

type Linea = { frase: string; titulo: string; puntos: string[] }

/**
 * Modelo dual: dos círculos que se cruzan, con el isotipo en el cruce. En reposo solo se lee la frase;
 * el detalle aparece al pasar el cursor por encima, al tocar el círculo (móvil) o con Intro (teclado).
 */
export function ModeloDual({ lineas }: { lineas: Linea[] }) {
  const [abierto, setAbierto] = useState<number | null>(null)

  return (
    <div className="dual" onKeyDown={(e) => e.key === 'Escape' && setAbierto(null)}>
      {lineas.map((l, i) => (
        <div
          key={l.titulo}
          className={`dual-circulo ${i ? 'dual-circulo--b' : 'dual-circulo--a'}`}
          data-abierto={abierto === i || undefined}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setAbierto(i)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && setAbierto(null)}
        >
          <div className="dual-cara dual-frente">
            <p className="mano">{l.frase}</p>
            <Cruz className="dual-mas" />
          </div>
          <div id={`dual-${i}`} className="dual-cara dual-detalle">
            <h3>{l.titulo}</h3>
            <ul>
              {l.puntos.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          {/* Ocupa todo el círculo: es lo que se toca o se enfoca. */}
          <button
            type="button"
            className="dual-boton"
            aria-label={l.titulo}
            aria-expanded={abierto === i}
            aria-controls={`dual-${i}`}
            onClick={(e) => {
              // Con ratón ya lo abre el cursor; con el dedo o el teclado, se abre y se cierra.
              if ((e.nativeEvent as PointerEvent).pointerType === 'mouse') return
              setAbierto(abierto === i ? null : i)
            }}
          />
        </div>
      ))}
      <div className="dual-nudo" aria-hidden="true">
        <Image src="/img/marca/isotipo-rojo.png" alt="" width={480} height={457} className="h-auto w-full" />
      </div>
    </div>
  )
}
