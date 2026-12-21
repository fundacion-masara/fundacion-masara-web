'use client'

import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from 'react'

// Un detalle dibujado a puntadas para cada programa: se «cose» al aparecer en pantalla
// y vuelve a coserse al pasar el ratón. Sin JavaScript, o con el movimiento reducido,
// se ve ya terminado.

const tinta = 'var(--color-ink)'
const papel = 'var(--color-paper)'
const c = {
  terracota: 'var(--color-terracota)',
  granate: 'var(--color-granate)',
  groc: 'var(--color-groc)',
  blau: 'var(--color-blau)',
  verde: 'var(--color-verde)',
  verdeOscuro: 'var(--color-verde-oscuro)',
}
const i = (n: number) => ({ '--i': n }) as CSSProperties

/** Línea que se dibuja sola. */
const trazo = {
  fill: 'none',
  stroke: tinta,
  strokeWidth: 3,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  pathLength: 1,
  className: 'cos-trazo',
} as const
/** Puntada o detalle que aparece uno tras otro. */
const punto = { className: 'cos-punto' } as const
/** Tela de color que se tiñe por debajo del dibujo. */
const tela = { className: 'cos-tela', stroke: 'none' } as const
/** Hilván: costura discontinua que aparece de golpe. */
const hilvan = { className: 'cos-hilvan', fill: 'none', strokeWidth: 1.6, strokeDasharray: '3 3', strokeLinecap: 'round' } as const

function estrella(cx: number, cy: number, r: number) {
  const p = Array.from({ length: 10 }, (_, k) => {
    const a = ((-90 + 36 * k) * Math.PI) / 180
    const rr = k % 2 ? r * 0.45 : r
    return `${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`
  })
  return `M${p.join(' L')} Z`
}

function Chaqueta() {
  const cuerpo =
    'M98 30 L74 40 Q56 48 50 70 L36 138 L58 144 L70 92 L70 162 L170 162 L170 92 L182 144 L204 138 L190 70 Q184 48 166 40 L142 30'
  return (
    <>
      {/* Cinta métrica */}
      <path {...trazo} stroke={c.groc} strokeWidth="8" strokeLinecap="butt" style={i(0)} d="M6 174 Q120 160 234 174" />
      {Array.from({ length: 13 }, (_, k) => 18 + k * 17).map((x, k) => (
        <line key={x} {...punto} style={i(k)} x1={x} y1={171 - Math.sin((x / 240) * Math.PI) * 9} x2={x} y2={175 - Math.sin((x / 240) * Math.PI) * 9} stroke={tinta} strokeWidth="1.2" />
      ))}
      {/* Bobina e hilo */}
      <path {...trazo} stroke={c.terracota} strokeWidth="1.5" style={i(3)} d="M212 24 Q176 4 128 44" />
      <g {...punto} style={i(0)}>
        <rect x="205" y="18" width="15" height="20" fill={c.terracota} stroke={tinta} strokeWidth="2" />
        <path d="M205 23 H220 M205 28 H220 M205 33 H220" stroke={tinta} strokeWidth="0.8" />
        <rect x="201" y="14" width="23" height="5" rx="1.5" fill={papel} stroke={tinta} strokeWidth="2" />
        <rect x="201" y="37" width="23" height="5" rx="1.5" fill={papel} stroke={tinta} strokeWidth="2" />
      </g>
      {/* La tela de la chaqueta, las solapas y los puños de cuadros */}
      <path {...tela} style={i(1)} fill={c.blau} fillOpacity="0.75" d={`${cuerpo} Q120 46 98 30 Z`} />
      <path {...tela} style={i(2)} fill={c.terracota} d="M98 30 L108 84 L120 68 Z M142 30 L132 84 L120 68 Z" />
      <g {...tela} style={i(3)}>
        <path d="M36 138 L58 144 L56 153 L34 147 Z M204 138 L182 144 L184 153 L206 147 Z" fill={c.groc} />
        <path d="M41 140 L39 149 M47 141 L45 151 M53 143 L51 152 M35 143 L57 148 M199 140 L201 149 M193 141 L195 151 M187 143 L189 152 M205 143 L183 148" stroke={c.granate} strokeWidth="1.2" />
      </g>
      <path {...trazo} d={cuerpo} />
      <path {...trazo} style={i(2)} d="M98 30 Q120 46 142 30 M98 30 L108 84 L120 68 L132 84 L142 30 M36 138 L34 147 L56 153 L58 144 M204 138 L206 147 L184 153 L182 144" />
      {/* Bolsillos y costuras de las mangas */}
      <path {...trazo} strokeWidth="2.5" style={i(4)} d="M80 122 H104 M136 122 H160" />
      <rect {...hilvan} style={i(4)} stroke={papel} x="82" y="124" width="20" height="20" rx="2" />
      <rect {...hilvan} style={i(5)} stroke={papel} x="138" y="124" width="20" height="20" rx="2" />
      <path {...hilvan} style={i(6)} stroke={papel} d="M55 74 L43 132 M185 74 L197 132 M75 96 V158 M165 96 V158" />
      {/* Parche de trofeo en el pecho */}
      <g {...punto} style={i(13)}>
        <circle cx="88" cy="100" r="10" fill={c.groc} stroke={tinta} strokeWidth="2" />
        <path d={estrella(88, 100, 6)} fill={c.terracota} />
      </g>
      {/* Costura central, puntada a puntada, y los botones */}
      {Array.from({ length: 11 }, (_, k) => 74 + k * 8).map((y, k) => (
        <line key={y} {...punto} style={i(k)} x1="120" y1={y} x2="120" y2={y + 4} stroke={c.groc} strokeWidth="2.5" strokeLinecap="round" />
      ))}
      {[98, 118, 138].map((y, k) => (
        <g key={y} {...punto} style={i(11 + k)}>
          <circle cx="129" cy={y} r="4" fill={papel} stroke={tinta} strokeWidth="1.6" />
          <path d={`M127.5 ${y - 1.5} L130.5 ${y + 1.5} M130.5 ${y - 1.5} L127.5 ${y + 1.5}`} stroke={c.terracota} strokeWidth="1" />
        </g>
      ))}
      {/* La aguja baja cosiendo */}
      <g className="cos-aguja" style={{ '--ay': '86px' } as CSSProperties}>
        <path d="M120 50 Q133 40 128 26" fill="none" stroke={c.terracota} strokeWidth="1.5" />
        <line x1="120" y1="48" x2="120" y2="74" stroke={tinta} strokeWidth="2.2" strokeLinecap="round" />
        <ellipse cx="120" cy="52" rx="1.4" ry="3" fill={papel} stroke={tinta} strokeWidth="1" />
      </g>
    </>
  )
}

function Libreta() {
  return (
    <>
      {/* Sombra y hojas */}
      <path {...tela} style={i(0)} fill="var(--color-paper-3)" d="M36 56 Q81 46 126 61 Q171 46 216 56 L216 156 Q171 142 126 158 Q81 142 36 152 Z" />
      <path {...tela} style={i(1)} fill={papel} d="M30 50 Q75 40 120 55 Q165 40 210 50 L210 145 Q165 135 120 150 Q75 135 30 145 Z" />
      <path {...trazo} d="M30 50 Q75 40 120 55 L120 150 Q75 135 30 145 Z M120 55 Q165 40 210 50 L210 145 Q165 135 120 150" />
      {/* Cinta de marcapáginas */}
      <path {...tela} style={i(3)} fill={c.terracota} d="M156 46 L156 166 L161 159 L166 166 L166 45 Z" />
      {/* Anillas */}
      {Array.from({ length: 8 }, (_, k) => 62 + k * 12).map((y, k) => (
        <circle key={y} {...punto} style={i(k)} cx="120" cy={y} r="3.2" fill={papel} stroke={tinta} strokeWidth="1.6" />
      ))}
      {/* Página izquierda: renglones escritos y un sol dibujado */}
      {[70, 84, 98, 112].map((y, k) => (
        <path key={y} {...trazo} stroke={c.terracota} strokeWidth="2.2" style={i(3 + k)} d={`M42 ${y} q8 -3 16 0 t16 0 t16 0 t${k === 3 ? 6 : 16} 0`} />
      ))}
      <g {...punto} style={i(9)}>
        <circle cx="60" cy="128" r="6" fill={c.groc} stroke={tinta} strokeWidth="1.6" />
        <path d="M60 116 V119 M60 137 V140 M48 128 H51 M69 128 H72 M52 120 L54 122 M66 134 L68 136 M68 120 L66 122 M52 136 L54 134" stroke={c.groc} strokeWidth="1.8" strokeLinecap="round" />
      </g>
      <path {...trazo} stroke={c.blau} strokeWidth="2" style={i(9)} d="M78 132 q6 -10 12 0 t12 0" />
      {/* Página derecha: lista con casillas que se marcan */}
      {[66, 84, 102].map((y, k) => (
        <g key={y}>
          <rect {...punto} style={i(k)} x="133" y={y} width="9" height="9" rx="1.5" fill={papel} stroke={tinta} strokeWidth="1.6" />
          <path {...trazo} stroke={c.blau} strokeWidth="2.2" style={i(5 + k)} d={`M148 ${y + 5} q10 -3 20 0 t${k === 1 ? 12 : 28} 0`} />
          <path {...punto} style={i(6 + k)} d={`M134 ${y + 4} L137.5 ${y + 8} L145 ${y - 3}`} fill="none" stroke={c.terracota} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      <path {...trazo} stroke={c.verdeOscuro} strokeWidth="2.2" style={i(10)} d="M134 128 q7 -4 14 0 t14 0 t14 0 t14 0" />
      {/* El lápiz escribe la última línea */}
      <g className="cos-aguja" style={{ '--ax': '56px', '--ay': '0px' } as CSSProperties}>
        <g transform="translate(134 128) rotate(35)">
          <path d="M0 0 L-4.5 -11 L4.5 -11 Z" fill={papel} stroke={tinta} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M0 0 L-1.6 -4 L1.6 -4 Z" fill={tinta} />
          <rect x="-4.5" y="-46" width="9" height="35" fill={c.groc} stroke={tinta} strokeWidth="1.6" />
          <rect x="-4.5" y="-54" width="9" height="8" rx="2" fill={c.terracota} stroke={tinta} strokeWidth="1.6" />
        </g>
      </g>
    </>
  )
}

function Red() {
  const personas: [number, number, string][] = [
    [40, 62, c.terracota],
    [100, 36, c.blau],
    [170, 50, c.verdeOscuro],
    [205, 112, c.granate],
    [140, 146, c.groc],
    [60, 132, c.blau],
  ]
  return (
    <>
      <path {...trazo} stroke={c.terracota} strokeWidth="2.5" d="M40 62 L100 36 L170 50 L205 112 L140 146 L60 132 Z" />
      <path {...trazo} stroke={c.terracota} strokeWidth="1.5" style={i(4)} d="M40 62 L140 146 M100 36 L205 112 M170 50 L60 132" />
      <path {...punto} style={i(7)} d="M120 104 C96 88 104 70 120 82 C136 70 144 88 120 104 Z" fill={c.terracota} stroke={tinta} strokeWidth="2" />
      {personas.map(([x, y, col], k) => (
        <g key={`${x}${y}`} {...punto} style={i(k)}>
          <path d={`M${x - 12} ${y + 15} Q${x} ${y - 3} ${x + 12} ${y + 15} Z`} fill={col} fillOpacity="0.5" stroke={tinta} strokeWidth="2" />
          <circle cx={x} cy={y - 6} r="7" fill={col} stroke={tinta} strokeWidth="2" />
        </g>
      ))}
    </>
  )
}

function Corazon() {
  const grieta = 'L124 138 L112 118 L126 98 L112 80 Z'
  const pinturas: [number, number, string][] = [
    [30, 146, c.terracota],
    [44, 138, c.groc],
    [60, 138, c.blau],
    [36, 159, c.verde],
  ]
  return (
    <>
      {/* Paleta con pintura */}
      <g {...punto} style={i(0)}>
        <path d="M14 150 C14 128 56 118 76 130 C88 138 74 147 82 155 C90 166 56 174 34 170 C20 167 14 160 14 150 Z" fill="var(--color-paper-3)" stroke={tinta} strokeWidth="2" />
        <circle cx="68" cy="157" r="4" fill={papel} stroke={tinta} strokeWidth="1.5" />
      </g>
      {pinturas.map(([x, y, col], k) => (
        <circle key={x} {...punto} style={i(1 + k)} cx={x} cy={y} r="5" fill={col} />
      ))}
      {/* El corazón, teñido a dos colores */}
      <path {...tela} style={i(1)} fill={c.groc} fillOpacity="0.6" d={`M120 60 C115 45 95 28 65 40 C20 60 40 110 120 160 ${grieta}`} />
      <path {...tela} style={i(2)} fill={c.terracota} fillOpacity="0.5" d={`M120 60 C125 45 145 28 175 40 C220 60 200 110 120 160 ${grieta}`} />
      <path {...trazo} d="M120 160 C40 110 20 60 65 40 C95 28 115 45 120 60 C125 45 145 28 175 40 C220 60 200 110 120 160 Z" />
      <path {...trazo} strokeWidth="2" style={i(3)} d="M120 60 L112 80 L126 98 L112 118 L124 138 L120 160" />
      {/* Puntadas en cruz que cierran la grieta */}
      {[
        [116, 70],
        [119, 89],
        [119, 108],
        [118, 128],
        [122, 149],
      ].map(([x, y], k) => (
        <path key={y} {...punto} style={i(4 + k)} d={`M${x - 6} ${y - 4} L${x + 6} ${y + 4} M${x + 6} ${y - 4} L${x - 6} ${y + 4}`} stroke={c.blau} strokeWidth="2.4" strokeLinecap="round" />
      ))}
      {/* Pincel y su pincelada */}
      <path {...trazo} stroke={c.groc} strokeWidth="7" style={i(5)} d="M150 172 Q190 158 230 167" />
      <g {...punto} style={i(9)}>
        <line x1="232" y1="16" x2="186" y2="74" stroke={c.verdeOscuro} strokeWidth="5" strokeLinecap="round" />
        <path d="M186 74 L180 82 L175 78 L181 70 Z" fill="var(--color-paper-3)" stroke={tinta} strokeWidth="1.5" />
        <path d="M178 80 Q170 90 168 96 Q176 92 181 84 Z" fill={c.terracota} stroke={tinta} strokeWidth="1.5" />
      </g>
      {/* Chispas */}
      {[
        [36, 26],
        [212, 100],
        [150, 18],
      ].map(([x, y], k) => (
        <path key={x} {...punto} style={i(10 + k)} d={`M${x} ${y - 6} V${y + 6} M${x - 6} ${y} H${x + 6}`} stroke={c.groc} strokeWidth="2.4" strokeLinecap="round" />
      ))}
    </>
  )
}

function Barrio() {
  const banderines: [number, number, string][] = [
    [80, 92, c.terracota],
    [102, 88, c.groc],
    [146, 86, c.blau],
    [167, 93, c.verdeOscuro],
  ]
  const ventanas: [number, number][] = [
    [44, 116],
    [66, 116],
    [182, 120],
  ]
  const mural: [number, number, string][] = [
    [106, 104, c.terracota],
    [134, 104, c.blau],
    [106, 116, c.groc],
    [136, 116, c.verde],
  ]
  const vecinos: [number, number, string][] = [
    [92, 158, c.terracota],
    [158, 160, c.blau],
    [170, 161, c.groc],
  ]
  return (
    <>
      {/* Sol */}
      <g {...punto} style={i(0)}>
        <circle cx="212" cy="30" r="11" fill={c.groc} stroke={tinta} strokeWidth="2" />
        <path d="M212 12 V15 M212 45 V48 M194 30 H197 M227 30 H230 M199 17 L201 19 M223 41 L225 43 M225 17 L223 19 M199 43 L201 41" stroke={c.groc} strokeWidth="2.2" strokeLinecap="round" />
      </g>
      {/* Colina */}
      <path {...tela} style={i(0)} fill={c.verde} fillOpacity="0.4" d="M0 150 Q120 134 240 150 L240 180 L0 180 Z" />
      <path {...trazo} d="M0 150 Q120 134 240 150" />
      {/* Árbol */}
      <circle {...tela} style={i(2)} fill={c.verdeOscuro} fillOpacity="0.55" cx="17" cy="118" r="13" />
      <path {...trazo} style={i(1)} d="M17 150 V128 M17 138 L10 130 M17 105 a13 13 0 1 0 0.1 0" />
      {/* Casas: paredes de color, tejados y la escuela en medio */}
      <path {...tela} style={i(1)} fill={c.groc} fillOpacity="0.5" d="M35 148 L35 105 L85 105 L85 146 Z" />
      <path {...tela} style={i(2)} fill={papel} d="M100 145 L100 95 L150 95 L150 144 Z" />
      <path {...tela} style={i(3)} fill={c.blau} fillOpacity="0.45" d="M165 145 L165 110 L211 110 L211 148 Z" />
      <path {...tela} style={i(2)} fill={c.granate} d="M30 107 L60 82 L90 107 Z" />
      <path {...tela} style={i(3)} fill={c.terracota} d="M95 97 L125 70 L155 97 Z" />
      <path {...tela} style={i(4)} fill={c.verdeOscuro} d="M160 112 L188 90 L216 112 Z" />
      <path {...trazo} style={i(1)} d="M35 148 L35 105 L85 105 L85 146 M30 107 L60 82 L90 107 Z M100 145 L100 95 L150 95 L150 144 M95 97 L125 70 L155 97 Z M165 145 L165 110 L211 110 L211 148 M160 112 L188 90 L216 112 Z" />
      {/* Puerta y reloj de la escuela, bandera en el tejado */}
      <rect {...punto} style={i(3)} x="118" y="122" width="14" height="22" rx="1.5" fill={c.verdeOscuro} stroke={tinta} strokeWidth="2" />
      <circle {...punto} style={i(4)} cx="125" cy="86" r="5" fill={papel} stroke={tinta} strokeWidth="1.6" />
      <g {...punto} style={i(10)}>
        <path d="M125 70 V54" stroke={tinta} strokeWidth="1.8" />
        <path d="M125 54 L139 58 L125 62 Z" fill={c.groc} stroke={tinta} strokeWidth="1.4" strokeLinejoin="round" />
      </g>
      {/* Mural en la pared de la escuela */}
      {mural.map(([x, y, col], k) => (
        <rect key={`${x}${y}`} {...punto} style={i(5 + k)} x={x} y={y} width="8" height="7" rx="1" fill={col} />
      ))}
      {/* Ventanas que se encienden */}
      {ventanas.map(([x, y], k) => (
        <rect key={`${x}${y}`} {...punto} style={i(2 + k)} x={x} y={y} width="11" height="11" rx="1.5" fill={c.groc} stroke={tinta} strokeWidth="1.8" />
      ))}
      {/* Guirnalda de banderines */}
      <path {...trazo} stroke={c.terracota} strokeWidth="1.3" style={i(5)} d="M60 82 Q92 108 125 70 Q157 104 188 90" />
      {banderines.map(([x, y, col], k) => (
        <path key={x} {...punto} style={i(6 + k)} d={`M${x - 6} ${y} L${x + 6} ${y} L${x} ${y + 12} Z`} fill={col} stroke={tinta} strokeWidth="1.4" strokeLinejoin="round" />
      ))}
      {/* Vecinos */}
      {vecinos.map(([x, y, col], k) => (
        <g key={x} {...punto} style={i(11 + k)}>
          <path d={`M${x - 6} ${y + 12} Q${x} ${y - 2} ${x + 6} ${y + 12} Z`} fill={col} stroke={tinta} strokeWidth="1.6" />
          <circle cx={x} cy={y - 4} r="4" fill={papel} stroke={tinta} strokeWidth="1.6" />
        </g>
      ))}
    </>
  )
}

function Puzle() {
  const engranaje = Array.from({ length: 8 }, (_, k) => {
    const a = (k * 45 * Math.PI) / 180
    return `M${(34 + 12 * Math.cos(a)).toFixed(1)} ${(130 + 12 * Math.sin(a)).toFixed(1)} L${(34 + 18 * Math.cos(a)).toFixed(1)} ${(130 + 18 * Math.sin(a)).toFixed(1)}`
  }).join(' ')
  const pestanas: [number, number, string][] = [
    [120, 75, c.groc],
    [95, 100, c.groc],
    [145, 100, c.blau],
    [120, 125, c.verde],
  ]
  return (
    <>
      {/* Hilván alrededor del puzle */}
      <rect {...hilvan} style={i(0)} stroke={c.terracota} x="60" y="40" width="120" height="120" rx="6" />
      {/* Tres piezas puestas… */}
      <rect {...tela} style={i(0)} fill={c.groc} fillOpacity="0.6" x="70" y="50" width="50" height="50" />
      <rect {...tela} style={i(1)} fill={c.blau} fillOpacity="0.5" x="120" y="50" width="50" height="50" />
      <rect {...tela} style={i(2)} fill={c.verde} fillOpacity="0.6" x="70" y="100" width="50" height="50" />
      <path {...trazo} d="M70 50 H170 V100 M70 50 V150 H120 M120 50 V100 M70 100 H170" />
      {/* …y la cuarta, que llega y encaja */}
      <g className="cos-encaje">
        <rect x="120" y="100" width="50" height="50" fill={c.terracota} fillOpacity="0.6" stroke={tinta} strokeWidth="3" strokeLinejoin="round" />
      </g>
      {/* Las pestañas que unen las piezas */}
      {pestanas.map(([x, y, col], k) => (
        <circle key={`${x}${y}`} {...punto} style={i(k)} cx={x} cy={y} r="8" fill={col} stroke={tinta} strokeWidth="2" />
      ))}
      {/* Bombilla de la idea */}
      <g {...punto} style={i(5)}>
        <circle cx="206" cy="40" r="14" fill={c.groc} fillOpacity="0.6" stroke={tinta} strokeWidth="2" />
        <path d="M201 52 L201 60 H211 L211 52 M201 56 H211" fill="none" stroke={tinta} strokeWidth="2" strokeLinejoin="round" />
        <path d="M202 42 Q206 34 210 42" fill="none" stroke={c.terracota} strokeWidth="1.6" />
      </g>
      {['M206 18 V12', 'M188 26 L184 22', 'M224 26 L228 22', 'M184 40 H178', 'M228 40 H234'].map((d, k) => (
        <path key={d} {...punto} style={i(6 + k)} d={d} stroke={c.groc} strokeWidth="2.6" strokeLinecap="round" />
      ))}
      {/* Engranaje que gira */}
      <g {...punto} style={i(2)}>
        <g className="cos-gira">
          <path d={engranaje} stroke={tinta} strokeWidth="5" strokeLinecap="round" />
          <circle cx="34" cy="130" r="13" fill={papel} stroke={tinta} strokeWidth="2.4" />
          <circle cx="34" cy="130" r="4" fill={c.terracota} />
        </g>
      </g>
      {/* Puntadas en las uniones */}
      {[58, 92, 108, 142].map((y, k) => (
        <line key={y} {...punto} style={i(9 + k)} x1="116" y1={y} x2="124" y2={y} stroke={c.granate} strokeWidth="2" strokeLinecap="round" />
      ))}
    </>
  )
}

const dibujos: Record<string, () => ReactNode> = {
  'escuela-de-oficios-creativos': Chaqueta,
  'aula-masara': Libreta,
  'red-karuna': Red,
  'crear-para-expresarse': Corazon,
  'territorio-creativo': Barrio,
  'masara-lab': Puzle,
}

export function DetallePrograma({ slug, className = '' }: { slug: string; className?: string }) {
  const ref = useRef<SVGSVGElement>(null)
  const mano = `mano-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      {/* Un temblor leve en las líneas, como dibujado a mano */}
      <filter id={mano}>
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" />
        <feDisplacementMap in="SourceGraphic" scale="2.2" />
      </filter>
      <g filter={`url(#${mano})`}>
        <Dibujo />
      </g>
    </svg>
  )
}
