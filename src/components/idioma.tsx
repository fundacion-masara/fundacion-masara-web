'use client'

import NextLink from 'next/link'
import { createContext, useContext, type ComponentProps } from 'react'
import { ruta, type Idioma } from '@/lib/idioma'

const ContextoIdioma = createContext<Idioma>('es')

/** Guarda el idioma de la página para los componentes que se ejecutan en el navegador. */
export function ProveedorIdioma({ lang, children }: { lang: Idioma; children: React.ReactNode }) {
  return <ContextoIdioma.Provider value={lang}>{children}</ContextoIdioma.Provider>
}

export function useIdioma() {
  return useContext(ContextoIdioma)
}

/** Enlace interno que, en las páginas en catalán o en inglés, apunta a la versión en ese idioma. */
export function Enlace({ href, ...props }: ComponentProps<typeof NextLink>) {
  const lang = useIdioma()
  return <NextLink href={typeof href === 'string' ? ruta(lang, href) : href} {...props} />
}
