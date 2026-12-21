'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { textos } from '@/content/textos'
import { useIdioma } from './idioma'

/** Botón que copia un dato (IBAN, número de Bizum) al portapapeles. */
export function Copiar({ valor, etiqueta }: { valor: string; etiqueta: string }) {
  const [copiado, setCopiado] = useState(false)
  const t = textos(useIdioma()).comun

  async function copiar() {
    try {
      await navigator.clipboard.writeText(valor.replace(/\s/g, ''))
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    } catch {
      // Sin permiso de portapapeles: el dato sigue visible y seleccionable.
    }
  }

  return (
    <button
      type="button"
      onClick={copiar}
      aria-label={copiado ? `${etiqueta}: ${t.copiado}` : `${t.copiar}: ${etiqueta}`}
      title={copiado ? t.copiado : t.copiar}
      className="relative grid size-11 shrink-0 place-items-center rounded-card text-ink-2 transition-colors hover:bg-paper-2 hover:text-accent active:bg-paper-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
    >
      {copiado ? <Check className="size-5 text-verde-oscuro" aria-hidden="true" /> : <Copy className="size-5" aria-hidden="true" />}
      <span
        role="status"
        className={`mano pointer-events-none absolute left-full ml-xs whitespace-nowrap text-2xl text-verde-oscuro transition-opacity duration-200 ${copiado ? 'opacity-100' : 'opacity-0'}`}
      >
        {copiado ? t.copiadoNota : ''}
      </span>
    </button>
  )
}
