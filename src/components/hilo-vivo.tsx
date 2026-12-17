'use client'

import { useEffect, useRef } from 'react'

/** Marca el hilo como "visible" al entrar en pantalla para que se dibuje (la animación está en globals.css). */
export function HiloVivo({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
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
      { threshold: 0.3 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <div ref={ref} className="hilo-vivo">
      {children}
    </div>
  )
}
