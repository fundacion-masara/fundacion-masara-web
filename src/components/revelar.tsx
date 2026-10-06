'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

/** Fundido hacia arriba al entrar en pantalla, como las animaciones de la web original. */
export function Revelar({
  children,
  className = '',
  desplazamiento = 40,
  retraso = 0,
  as: Etiqueta = 'div',
}: {
  children: ReactNode
  className?: string
  desplazamiento?: number
  retraso?: number
  as?: 'div' | 'li'
}) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true)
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
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        // Al aparecer no se fija transform, para no anular efectos hover:scale del propio elemento.
        transform: visible ? undefined : `translateY(${desplazamiento}px)`,
        transitionDelay: `${retraso}ms`,
      }}
    >
      {children}
    </Etiqueta>
  )
}
