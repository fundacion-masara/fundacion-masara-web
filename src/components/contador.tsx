'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Cifra que cuenta desde 0 hasta su valor cuando aparece en pantalla.
 * Sin JavaScript, o con "reducir movimiento", se ve el valor final directamente.
 */
export function Contador({ valor }: { valor: string }) {
  const objetivo = Number.parseInt(valor, 10)
  const ref = useRef<HTMLSpanElement>(null)
  const [mostrado, setMostrado] = useState(valor)

  useEffect(() => {
    const el = ref.current
    if (!el || Number.isNaN(objetivo) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let marco = 0
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        obs.disconnect()
        const inicio = performance.now()
        const dur = 1400
        const paso = (t: number) => {
          const p = Math.min(1, (t - inicio) / dur)
          const suave = 1 - Math.pow(1 - p, 3)
          setMostrado(String(Math.round(objetivo * suave)))
          if (p < 1) marco = requestAnimationFrame(paso)
        }
        setMostrado('0')
        marco = requestAnimationFrame(paso)
      },
      { threshold: 0.4 },
    )
    obs.observe(el)
    return () => {
      obs.disconnect()
      cancelAnimationFrame(marco)
    }
  }, [objetivo])

  return (
    <span ref={ref} className="tabular-nums">
      {mostrado}
    </span>
  )
}
