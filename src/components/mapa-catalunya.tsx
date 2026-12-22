'use client'

import { textos } from '@/content/textos'
import { useIdioma } from './idioma'
import { useState } from 'react'

type Lugar = { nombre: string; texto: string; lon: number; lat: number }

/* Contorno simplificado de Cataluña (longitud, latitud), dibujado a mano alzada como un hilo. */
const contorno: [number, number][] = [
  [0.52, 40.52], [0.6, 40.6], [0.75, 40.66], [0.87, 40.72], [0.83, 40.8], [0.9, 40.95], [1.05, 41.06],
  [1.25, 41.11], [1.5, 41.18], [1.75, 41.23], [2.0, 41.27], [2.17, 41.37], [2.25, 41.45], [2.45, 41.55],
  [2.8, 41.67], [2.95, 41.72], [3.2, 41.9], [3.2, 42.05], [3.12, 42.15], [3.32, 42.32], [3.17, 42.43],
  [2.7, 42.4], [2.3, 42.42], [2.0, 42.4], [1.8, 42.45], [1.72, 42.5], [1.45, 42.44], [1.42, 42.6],
  [1.0, 42.7], [0.85, 42.84], [0.7, 42.86], [0.65, 42.6], [0.75, 42.35], [0.6, 42.2], [0.55, 41.95],
  [0.33, 41.68], [0.38, 41.48], [0.35, 41.2], [0.23, 41.0], [0.17, 40.73], [0.52, 40.52],
]
const x = (lon: number) => (lon - 0.05) * 150
const y = (lat: number) => (42.95 - lat) * 200
const trazo = contorno.map(([lo, la], i) => `${i ? 'L' : 'M'}${x(lo).toFixed(1)} ${y(la).toFixed(1)}`).join(' ') + 'Z'

/* Dónde va el nombre de cada ciudad en el mapa (desplazamiento desde el punto), para que no se pisen. */
const etiquetas: Record<string, { dx: number; dy: number; ancla: 'start' | 'end' }> = {
  Badalona: { dx: 74, dy: -6, ancla: 'start' },
  'Santa Coloma de Gramenet': { dx: -48, dy: 22, ancla: 'end' },
  Barcelona: { dx: 62, dy: 48, ancla: 'start' },
  Terrassa: { dx: -16, dy: -64, ancla: 'end' },
  Girona: { dx: -30, dy: -74, ancla: 'end' },
}
/* Radio de la zona de cada ciudad: el área donde llegan los programas, no solo el punto. */
const radios: Record<string, number> = { Badalona: 46, 'Santa Coloma de Gramenet': 46, Barcelona: 50, Terrassa: 50, Girona: 56 }
/* El punto de cada ciudad es el isotipo de Masara. Las cuatro de la zona de Barcelona están casi pegadas:
   se separan un poco de su sitio exacto para que todos se vean enteros. */
const LOGO = 13
const separa: Record<string, [number, number]> = {
  Badalona: [12, -9],
  'Santa Coloma de Gramenet': [-12, -9],
  Barcelona: [6, 6],
  Terrassa: [-10, -8],
}
const centro = (l: Lugar): [number, number] => {
  const [dx, dy] = separa[l.nombre] ?? [0, 0]
  return [x(l.lon) + dx, y(l.lat) + dy]
}

export function MapaCatalunya({ lugares }: { lugares: Lugar[] }) {
  const tx = textos(useIdioma()).impacto
  const [activo, setActivo] = useState<string | null>(null)

  return (
    <div className="grid items-center gap-2xl lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
      {/* El mapa se acerca a la zona donde trabaja la Fundación (Barcelona y Girona);
          en la esquina, Cataluña entera con el recuadro de la zona ampliada. */}
      <svg viewBox="170 60 340 330" role="img" aria-label={tx.mapa} className="mapa h-auto w-full overflow-hidden">
        <path d={trazo} className="mapa-tierra" />
        {/* Primero todas las zonas y encima los logos, para que ninguna zona tape el logo de al lado. */}
        {lugares.map((l) => {
          const [cx, cy] = centro(l)
          return (
            <g
              key={l.nombre}
              className={`mapa-lugar ${activo === l.nombre ? 'is-on' : ''}`}
              onMouseEnter={() => setActivo(l.nombre)}
              onMouseLeave={() => setActivo(null)}
            >
              <circle cx={cx} cy={cy} r={radios[l.nombre] ?? 44} className="mapa-zona" />
            </g>
          )
        })}
        {lugares.map((l) => {
          const [cx, cy] = centro(l)
          const e = etiquetas[l.nombre] ?? { dx: 14, dy: -10, ancla: 'start' as const }
          const on = activo === l.nombre
          return (
            <g
              key={l.nombre}
              className={`mapa-lugar ${on ? 'is-on' : ''}`}
              onMouseEnter={() => setActivo(l.nombre)}
              onMouseLeave={() => setActivo(null)}
            >
              <line x1={cx} y1={cy} x2={cx + e.dx * 0.9} y2={cy + e.dy * 0.9} className="mapa-guia" />
              <circle cx={cx} cy={cy} r={LOGO} className="mapa-punto" />
              <image href="/img/marca/isotipo-rojo.png" x={cx - LOGO} y={cy - LOGO} width={LOGO * 2} height={LOGO * 2} />
              <text x={cx + e.dx} y={cy + e.dy} textAnchor={e.ancla} className="mapa-nombre">
                {/* Los nombres largos, en dos líneas (Santa Coloma / de Gramenet) */}
                {l.nombre.includes(' de ')
                  ? l.nombre.split(/ (?=de )/).map((parte, k) => (
                      <tspan key={k} x={cx + e.dx} dy={k ? 18 : 0}>
                        {parte}
                      </tspan>
                    ))
                  : l.nombre}
              </text>
            </g>
          )
        })}
        <g transform="translate(428 66) scale(0.15)" aria-hidden="true" className="mapa-mini">
          <rect x="-20" y="-20" width="540" height="530" rx="30" className="mapa-mini-fondo" />
          <path d={trazo} className="mapa-mini-tierra" />
          <rect x="170" y="60" width="340" height="330" className="mapa-mini-zona" />
        </g>
      </svg>
      <ol className="border-t border-rule">
        {lugares.map((l) => (
          <li
            key={l.nombre}
            tabIndex={0}
            onMouseEnter={() => setActivo(l.nombre)}
            onMouseLeave={() => setActivo(null)}
            onFocus={() => setActivo(l.nombre)}
            onBlur={() => setActivo(null)}
            className={`mapa-fila border-b border-rule py-md outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${activo === l.nombre ? 'is-on' : ''}`}
          >
            <h3 className="text-2xl">{l.nombre}</h3>
            <p className="mt-2xs text-ink-2">{l.texto}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
