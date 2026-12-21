'use client'

import { useId, useState } from 'react'
import { textos } from '@/content/textos'
import { useIdioma } from './idioma'

/**
 * Calculadora orientativa de la deducción por donar (Ley 49/2002). `fiel`: ya se donó a la misma
 * entidad los dos años anteriores, manteniendo o aumentando la aportación.
 * - Particulares (IRPF): 80 % de los primeros 250 € y 40 % del resto (45 % si es fiel).
 * - Empresas (impuesto de sociedades): 40 % de todo (50 % si es fiel).
 * Son los mismos porcentajes que figuran en src/content/donaciones.ts; si cambian, cámbialos aquí también.
 */
type Tipo = 'particular' | 'empresa'
const TRAMO = 250
const MAXIMO = 10_000_000

function deducir(tipo: Tipo, importe: number, fiel: boolean) {
  if (tipo === 'empresa') return importe * (fiel ? 0.5 : 0.4)
  return Math.min(importe, TRAMO) * 0.8 + Math.max(importe - TRAMO, 0) * (fiel ? 0.45 : 0.4)
}

/** Hasta dónde llega la barra: 10.000 € (100.000 € en empresas), o más si se escribe un importe mayor. */
function topePara(tipo: Tipo, importe: number) {
  let tope = tipo === 'empresa' ? 100_000 : 10_000
  while (tope < importe) tope *= 10
  return tope
}

/** Las paradas de la barra: de 10 en 10 € hasta 1.000 €, y a saltos cada vez mayores después. */
function paradas(tope: number) {
  const lista: number[] = []
  for (let n = 0; n <= 1000; n += 10) lista.push(n)
  for (let base = 1000; base < tope; base *= 10)
    for (let n = base + base / 5; n <= base * 10; n += base / 5) lista.push(n)
  return lista
}

export function CalculadoraFiscal() {
  const id = useId()
  const lang = useIdioma()
  const t = textos(lang).calculadora
  const [tipo, setTipo] = useState<Tipo>('particular')
  const [importe, setImporte] = useState(100)
  const [tope, setTope] = useState(topePara('particular', 100))
  const [escribiendo, setEscribiendo] = useState(false)
  const [fiel, setFiel] = useState(false)

  const region = lang === 'en' ? 'en-GB' : 'es-ES'
  const euros = (n: number) =>
    n.toLocaleString(region, { style: 'currency', currency: 'EUR', maximumFractionDigits: n % 1 ? 2 : 0 })

  const deduccion = deducir(tipo, importe, fiel)
  const parteHacienda = importe > 0 ? deduccion / importe : 0
  const escala = paradas(tope)
  // La parada más cercana al importe (el escrito puede no coincidir con ninguna).
  const posicion = escala.reduce((mejor, n, i) => (Math.abs(n - importe) < Math.abs(escala[mejor] - importe) ? i : mejor), 0)

  function escribir(texto: string) {
    // Solo cifras: así «5.000» son cinco mil y no cinco.
    const n = Math.min(Number(texto.replace(/\D/g, '')), MAXIMO)
    setImporte(n)
    setTope(topePara(tipo, n))
  }
  function elegirTipo(nuevo: Tipo) {
    setTipo(nuevo)
    setTope(topePara(nuevo, importe))
  }

  return (
    <div className="calculadora">
      <fieldset>
        <legend className="font-bold text-ink">{t.quien}</legend>
        <div className="mt-sm flex flex-wrap gap-xs">
          {(['particular', 'empresa'] as const).map((op) => (
            <label key={op} className="calculadora-tipo">
              <input type="radio" name={`${id}-tipo`} checked={tipo === op} onChange={() => elegirTipo(op)} className="sr-only" />
              {t[op]}
            </label>
          ))}
        </div>
      </fieldset>

      <label htmlFor={`${id}-importe`} className="mt-lg block font-bold text-ink">
        {tipo === 'empresa' ? t.siDonasEmpresa : t.siDonas}
      </label>
      <div className="mt-sm flex items-baseline gap-sm">
        <input
          id={`${id}-importe`}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={escribiendo ? importe || '' : importe.toLocaleString(region)}
          onFocus={() => setEscribiendo(true)}
          onBlur={() => setEscribiendo(false)}
          onChange={(e) => escribir(e.target.value)}
          className="w-56 min-w-0 rounded-card border-2 border-rule bg-paper px-sm py-2xs font-display text-3xl text-ink focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        />
        <span className="font-display text-3xl text-ink">€</span>
      </div>
      <input
        type="range"
        min={0}
        max={escala.length - 1}
        value={posicion}
        onChange={(e) => setImporte(escala[Number(e.target.value)])}
        aria-label={t.importe}
        aria-valuetext={euros(importe)}
        className="calculadora-barra mt-md w-full"
      />
      <div className="flex justify-between text-sm text-ink-2" aria-hidden="true">
        <span>{euros(0)}</span>
        <span>{euros(tope)}</span>
      </div>

      {/* La barra: lo que pone Hacienda y lo que pones tú */}
      <div className="mt-lg flex h-4 overflow-hidden rounded-card bg-paper-3" aria-hidden="true">
        <div className="calculadora-hacienda h-full w-full bg-verde-oscuro" style={{ transform: `scaleX(${parteHacienda})` }} />
      </div>
      <dl className="mt-md grid grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] gap-md" aria-live="polite">
        <div>
          <dt className="text-sm text-ink-2">{tipo === 'empresa' ? t.devuelveEmpresa : t.devuelve}</dt>
          <dd className="font-display text-3xl text-verde-oscuro">{euros(deduccion)}</dd>
        </div>
        <div>
          <dt className="text-sm text-ink-2">{tipo === 'empresa' ? t.cuestaEmpresa : t.cuesta}</dt>
          <dd className="font-display text-3xl text-accent">{euros(importe - deduccion)}</dd>
        </div>
      </dl>

      <label className="mt-lg flex items-start gap-sm text-sm text-ink-2">
        <input type="checkbox" checked={fiel} onChange={(e) => setFiel(e.target.checked)} className="mt-1 size-4 accent-accent" />
        {tipo === 'empresa' ? t.fielEmpresa : t.fiel}
      </label>
      <p className="mt-md text-sm text-muted">{tipo === 'empresa' ? t.avisoEmpresa : t.aviso}</p>
    </div>
  )
}
