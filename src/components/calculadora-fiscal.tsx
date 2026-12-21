'use client'

import { useId, useState } from 'react'
import { textos } from '@/content/textos'
import { useIdioma } from './idioma'

/**
 * Calculadora orientativa de la deducción por donar (particulares, IRPF, Ley 49/2002):
 * 80 % de los primeros 250 € y 40 % del resto (45 % si se ha donado a la misma entidad
 * los dos años anteriores manteniendo o aumentando la aportación).
 * Son los mismos porcentajes que figuran en src/content/donaciones.ts; si cambian, cámbialos aquí también.
 */
const TRAMO = 250
const PRIMER_TRAMO = 0.8
const RESTO = 0.4
const RESTO_FIEL = 0.45

const formatoEuros = (n: number, lang: string) =>
  n.toLocaleString(lang === 'en' ? 'en-GB' : 'es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: n % 1 ? 2 : 0 })

export function CalculadoraFiscal() {
  const id = useId()
  const [importe, setImporte] = useState(100)
  const lang = useIdioma()
  const t = textos(lang).calculadora
  const euros = (n: number) => formatoEuros(n, lang)
  const [fiel, setFiel] = useState(false)

  const deduccion = Math.min(importe, TRAMO) * PRIMER_TRAMO + Math.max(importe - TRAMO, 0) * (fiel ? RESTO_FIEL : RESTO)
  const coste = importe - deduccion
  const parteHacienda = importe > 0 ? deduccion / importe : 0

  return (
    <div className="calculadora">
      <label htmlFor={`${id}-importe`} className="block font-bold text-ink">
        {t.siDonas}
      </label>
      <div className="mt-sm flex items-baseline gap-sm">
        <input
          id={`${id}-importe`}
          type="number"
          inputMode="numeric"
          min={0}
          step={10}
          value={importe}
          onChange={(e) => setImporte(Math.max(0, Number(e.target.value) || 0))}
          className="w-36 rounded-card border-2 border-rule bg-paper px-sm py-2xs font-display text-3xl text-ink focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        />
        <span className="font-display text-3xl text-ink">€</span>
      </div>
      <input
        type="range"
        min={0}
        max={1000}
        step={10}
        value={Math.min(importe, 1000)}
        onChange={(e) => setImporte(Number(e.target.value))}
        aria-label={t.importe}
        className="calculadora-barra mt-md w-full"
      />

      {/* La barra: lo que pone Hacienda y lo que pones tú */}
      <div className="mt-lg flex h-4 overflow-hidden rounded-card bg-paper-3" aria-hidden="true">
        <div className="calculadora-hacienda h-full w-full bg-verde-oscuro" style={{ transform: `scaleX(${parteHacienda})` }} />
      </div>
      <dl className="mt-md grid grid-cols-2 gap-md" aria-live="polite">
        <div>
          <dt className="text-sm text-ink-2">{t.devuelve}</dt>
          <dd className="font-display text-3xl text-verde-oscuro">{euros(deduccion)}</dd>
        </div>
        <div>
          <dt className="text-sm text-ink-2">{t.cuesta}</dt>
          <dd className="font-display text-3xl text-accent">{euros(coste)}</dd>
        </div>
      </dl>

      <label className="mt-lg flex items-start gap-sm text-sm text-ink-2">
        <input type="checkbox" checked={fiel} onChange={(e) => setFiel(e.target.checked)} className="mt-1 size-4 accent-accent" />
        {t.fiel}
      </label>
      <p className="mt-md text-sm text-muted">
        {t.aviso}
      </p>
    </div>
  )
}
