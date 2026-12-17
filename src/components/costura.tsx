import { HiloVivo } from './hilo-vivo'

/**
 * Detalles "de costura" de la marca Masara: el hilo con puntadas y las cruces de punto de cruz
 * que aparecen en sus acuarelas. Son decorativos: los lectores de pantalla los ignoran.
 */

/** Cruz de punto de cruz, dibujada a mano (dos trazos un poco irregulares). */
export function Cruz({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M5.5 5c4.6 4.2 8.8 8.9 13.2 13.8" />
      <path d="M18.6 4.6C13.9 9 9.6 13.6 5 19.2" />
    </svg>
  )
}

/**
 * Hilo cosido que cruza la página: una puntada corrida azul que ondula,
 * con un par de cruces rojas, como en las acuarelas de la Fundación.
 */
export function Hilo({ className = '' }: { className?: string }) {
  return (
    <div className={`container ${className}`} aria-hidden="true">
      <HiloVivo>
      <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="h-14 w-full overflow-visible md:h-20">
        <defs>
          {/* Se "cose" de izquierda a derecha: la máscara se dibuja al entrar en pantalla. */}
          <mask id="hilo-mascara" maskUnits="userSpaceOnUse" x="-10" y="-10" width="1220" height="100">
            <path
              className="hilo-trazo"
              d="M2 52 C 160 8, 300 78, 470 40 S 760 6, 900 44 S 1110 70, 1198 22"
              fill="none"
              stroke="white"
              strokeWidth="12"
              pathLength="1"
            />
          </mask>
        </defs>
        <path
          d="M2 52 C 160 8, 300 78, 470 40 S 760 6, 900 44 S 1110 70, 1198 22"
          fill="none"
          stroke="var(--color-blau)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="14 10"
          vectorEffect="non-scaling-stroke"
          mask="url(#hilo-mascara)"
        />
      </svg>
      <div className="relative -mt-14 h-14 md:-mt-20 md:h-20">
        <Cruz className="cruz-hilo absolute left-[18%] top-[18%] size-5 text-granate md:size-6" />
        <Cruz className="cruz-hilo absolute left-[71%] top-[52%] size-4 rotate-12 text-granate md:size-5" />
      </div>
      </HiloVivo>
    </div>
  )
}

/** Franja de puntadas con los cuatro colores del logo, como hilos de colores. */
export function Hilos({ className = '' }: { className?: string }) {
  return (
    <div className={`grid gap-[3px] ${className}`} aria-hidden="true">
      {['--color-terracota', '--color-groc', '--color-verde', '--color-blau'].map((c, i) => (
        <span
          key={c}
          className="block h-[3px]"
          style={{
            backgroundImage: `repeating-linear-gradient(90deg, var(${c}) 0 18px, transparent 18px 28px)`,
            backgroundPosition: `${i * 7}px 0`,
          }}
        />
      ))}
    </div>
  )
}

/** Nota escrita a mano junto a una foto. */
export function NotaMano({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <figcaption className={`mano mt-sm text-2xl leading-tight text-ink-2 ${className}`}>{children}</figcaption>
}
