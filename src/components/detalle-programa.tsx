'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

// Un detalle dibujado a puntadas para cada programa: se «cose» al aparecer en pantalla
// y vuelve a coserse al pasar el ratón. Sin JavaScript, o con el movimiento reducido,
// se ve ya terminado.

const tinta = 'var(--color-ink)'
const hilo = 'var(--color-terracota)'
const i = (n: number) => ({ '--i': n }) as CSSProperties

const trazo = {
  fill: 'none',
  stroke: tinta,
  strokeWidth: 3,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  pathLength: 1,
  className: 'cos-trazo',
} as const

const puntada = { stroke: hilo, strokeWidth: 3, strokeLinecap: 'round', className: 'cos-punto' } as const

function Chaqueta() {
  const puntadas = Array.from({ length: 10 }, (_, k) => 80 + k * 8)
  return (
    <>
      <path {...trazo} d="M95 35 L70 45 L40 70 L30 120 L50 125 L60 90 L62 160 L178 160 L180 90 L190 125 L210 120 L200 70 L170 45 L145 35" />
      <path {...trazo} style={i(2)} d="M95 35 Q120 55 145 35 M95 35 L110 85 L120 70 M145 35 L130 85 L120 70" />
      {puntadas.map((y, k) => (
        <line key={y} {...puntada} style={i(k)} x1="120" y1={y} x2="120" y2={y + 4} />
      ))}
      {[100, 120, 140].map((y, k) => (
        <circle key={y} className="cos-punto" style={i(10 + k)} cx="130" cy={y} r="3.5" fill="var(--color-groc)" stroke={tinta} strokeWidth="1.5" />
      ))}
      <g className="cos-aguja" style={{ '--ay': '80px' } as CSSProperties}>
        <line x1="120" y1="56" x2="120" y2="80" stroke={tinta} strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="120" cy="60" rx="1.4" ry="3" fill="var(--color-paper)" stroke={tinta} strokeWidth="1" />
        <path d="M120 60 Q132 48 128 34" fill="none" stroke={hilo} strokeWidth="1.5" />
      </g>
    </>
  )
}

function Libreta() {
  const renglones = [70, 86, 102, 118]
  return (
    <>
      <path {...trazo} d="M30 50 Q75 40 120 55 L120 150 Q75 135 30 145 Z M120 55 Q165 40 210 50 L210 145 Q165 135 120 150" />
      {renglones.map((y, k) => (
        <path key={`a${y}`} {...trazo} stroke={hilo} strokeWidth="2.5" style={i(4 + k)} d={`M42 ${y} Q70 ${y - 4} ${k === 3 ? 90 : 106} ${y + 2}`} />
      ))}
      {renglones.slice(0, 3).map((y, k) => (
        <path key={`b${y}`} {...trazo} stroke="var(--color-blau)" strokeWidth="2.5" style={i(8 + k)} d={`M134 ${y + 2} Q165 ${y - 4} ${k === 2 ? 175 : 198} ${y}`} />
      ))}
      <g className="cos-aguja" style={{ '--ax': '-70px', '--ay': '-40px' } as CSSProperties}>
        <g transform="rotate(35 205 135)">
          <rect x="199" y="100" width="12" height="44" rx="2" fill="var(--color-groc)" stroke={tinta} strokeWidth="2" />
          <path d="M199 144 L205 156 L211 144 Z" fill="var(--color-paper)" stroke={tinta} strokeWidth="2" strokeLinejoin="round" />
        </g>
      </g>
    </>
  )
}

function Red() {
  const personas: [number, number, string][] = [
    [40, 62, 'var(--color-terracota)'],
    [100, 36, 'var(--color-blau)'],
    [170, 50, 'var(--color-verde-oscuro)'],
    [205, 112, 'var(--color-granate)'],
    [140, 146, 'var(--color-groc)'],
    [60, 132, 'var(--color-blau)'],
  ]
  return (
    <>
      <path {...trazo} stroke={hilo} strokeWidth="2.5" d="M40 62 L100 36 L170 50 L205 112 L140 146 L60 132 Z" />
      <path {...trazo} stroke={hilo} strokeWidth="2" style={i(4)} d="M40 62 L140 146 M100 36 L205 112 M170 50 L60 132" />
      {personas.map(([x, y, c], k) => (
        <g key={`${x}${y}`} className="cos-punto" style={i(k)}>
          <circle cx={x} cy={y - 6} r="7" fill={c} stroke={tinta} strokeWidth="2" />
          <path d={`M${x - 11} ${y + 14} Q${x} ${y - 2} ${x + 11} ${y + 14}`} fill="var(--color-paper)" stroke={tinta} strokeWidth="2" />
        </g>
      ))}
    </>
  )
}

function Corazon() {
  const cosidas: [number, number][] = [
    [105, 70],
    [109, 86],
    [111, 102],
    [103, 118],
    [113, 134],
  ]
  return (
    <>
      <circle className="cos-punto" style={i(0)} cx="80" cy="80" r="34" fill="var(--color-groc)" fillOpacity="0.35" />
      <circle className="cos-punto" style={i(1)} cx="160" cy="100" r="28" fill="var(--color-blau)" fillOpacity="0.25" />
      <path {...trazo} d="M120 160 C40 110 20 60 65 40 C95 28 115 45 120 60 C125 45 145 28 175 40 C220 60 200 110 120 160 Z" />
      <path {...trazo} strokeWidth="2" style={i(3)} d="M120 60 L112 80 L126 98 L112 118 L124 138 L120 160" />
      {cosidas.map(([x, y], k) => (
        <line key={y} {...puntada} style={i(3 + k)} x1={x} y1={y} x2={x + 20} y2={y + 4} />
      ))}
    </>
  )
}

function Barrio() {
  const banderines: [number, number, string][] = [
    [81, 95, 'var(--color-terracota)'],
    [103, 91, 'var(--color-groc)'],
    [146, 89, 'var(--color-blau)'],
    [167, 96, 'var(--color-verde-oscuro)'],
  ]
  const ventanas: [number, number][] = [
    [52, 118],
    [118, 110],
    [118, 128],
    [182, 122],
  ]
  return (
    <>
      <path {...trazo} d="M15 150 Q120 136 225 150" />
      <path {...trazo} style={i(1)} d="M35 148 L35 105 L60 85 L85 105 L85 146 M100 145 L100 95 L125 72 L150 95 L150 144 M165 145 L165 110 L188 92 L211 110 L211 148" />
      {ventanas.map(([x, y], k) => (
        <rect key={`${x}${y}`} className="cos-punto" style={i(k)} x={x} y={y} width="12" height="12" rx="1.5" fill="var(--color-groc)" stroke={tinta} strokeWidth="2" />
      ))}
      <path {...trazo} stroke={hilo} strokeWidth="1.5" style={i(5)} d="M60 85 Q92 110 125 72 Q157 105 188 92" />
      {banderines.map(([x, y, c], k) => (
        <path key={x} className="cos-punto" style={i(4 + k)} d={`M${x - 6} ${y} L${x + 6} ${y} L${x} ${y + 12} Z`} fill={c} stroke={tinta} strokeWidth="1.5" strokeLinejoin="round" />
      ))}
    </>
  )
}

function Puzle() {
  return (
    <>
      <path {...trazo} fill="var(--color-verde)" fillOpacity="0.35" d="M50 60 H115 V80 C130 80 130 105 115 105 V125 H50 Z" />
      <g transform="translate(-10 0)">
        <g className="cos-encaje">
          <path d="M125 60 H190 V125 H125 V105 C140 105 140 80 125 80 Z" fill="var(--color-blau)" fillOpacity="0.3" stroke={tinta} strokeWidth="3" strokeLinejoin="round" />
        </g>
      </g>
      {[66, 76, 112, 120].map((y, k) => (
        <line key={y} {...puntada} style={i(k)} x1="111" y1={y} x2="119" y2={y} />
      ))}
      {[
        'M115 48 L115 34',
        'M100 52 L92 42',
        'M130 52 L138 42',
      ].map((d, k) => (
        <path key={d} className="cos-punto" style={i(5 + k)} d={d} stroke="var(--color-groc)" strokeWidth="3" strokeLinecap="round" />
      ))}
    </>
  )
}

const dibujos: Record<string, () => ReactNode> = {
  'escuela-de-oficios-creativos': Chaqueta,
  'aula-masara': Libreta,
  'red-karuna': Red,
  'crear-para-sanar': Corazon,
  'territorio-creativo': Barrio,
  'masara-lab': Puzle,
}

export function DetallePrograma({ slug, className = '' }: { slug: string; className?: string }) {
  const ref = useRef<SVGSVGElement>(null)
  const Dibujo = dibujos[slug]

  useEffect(() => {
    const svg = ref.current
    if (!svg) return
    const coser = () => {
      svg.classList.remove('cosiendo')
      void svg.getBoundingClientRect()
      svg.classList.add('cosiendo')
    }
    const vista = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          coser()
          vista.disconnect()
        }
      },
      { threshold: 0.5 },
    )
    vista.observe(svg)
    svg.addEventListener('pointerenter', coser)
    return () => {
      vista.disconnect()
      svg.removeEventListener('pointerenter', coser)
    }
  }, [])

  if (!Dibujo) return null
  return (
    <svg ref={ref} viewBox="0 0 240 180" aria-hidden="true" className={`detalle-programa ${className}`}>
      <Dibujo />
    </svg>
  )
}
