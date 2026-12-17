'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

/**
 * Aparición suave al entrar en pantalla (una sola por página como mucho).
 * Visible por defecto: solo se oculta si JavaScript está activo (clase .js en <html>),
 * y con movimiento reducido se muestra al momento.
 */
export function Revelar({
  children,
  className = '',
  retraso = 0,
  as: Etiqueta = 'div',
}: {
  children: ReactNode
  className?: string
  /** Se mantiene por compatibilidad; el desplazamiento es siempre de 8 px. */
  desplazamiento?: number
  retraso?: number
  as?: 'div' | 'li'
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('is-in')
          obs.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <Etiqueta
      ref={ref as never}
      data-reveal=""
      className={className}
      style={{ '--retraso': `${Math.min(retraso, 300)}ms` } as CSSProperties}
    >
      {children}
    </Etiqueta>
  )
}
