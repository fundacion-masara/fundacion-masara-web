'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

/** Botón que copia un dato (IBAN, número de Bizum) al portapapeles. */
export function Copiar({ valor, etiqueta }: { valor: string; etiqueta: string }) {
  const [copiado, setCopiado] = useState(false)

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
      aria-label={copiado ? `${etiqueta} copiado` : `Copiar ${etiqueta}`}
      title={copiado ? 'Copiado' : 'Copiar'}
      className="shrink-0 rounded-lg p-2 text-foreground/70 transition-colors hover:bg-primary/10 hover:text-primary"
    >
      {copiado ? <Check className="size-5 text-secondary" /> : <Copy className="size-5" />}
    </button>
  )
}
