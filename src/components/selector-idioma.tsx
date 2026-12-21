'use client'

import NextLink from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { textos } from '@/content/textos'
import { idiomas, ruta as rutaEn, type Idioma } from '@/lib/idioma'
import { useIdioma } from './idioma'

// Cada idioma, escrito en su propio idioma.
const nombres: Record<Idioma, string> = { es: 'Castellano', ca: 'Català', en: 'English' }

/** Banderas dibujadas (los colores son los de cada bandera, no los de la marca). */
function Bandera({ lang }: { lang: Idioma }) {
  return (
    <svg viewBox="0 0 36 24" className="bandera" aria-hidden="true">
      {lang === 'es' && (
        <>
          <path fill="#aa151b" d="M0 0h36v24H0z" />
          <path fill="#f1bf00" d="M0 6h36v12H0z" />
        </>
      )}
      {lang === 'ca' && (
        <>
          <path fill="#fcdd09" d="M0 0h36v24H0z" />
          <path stroke="#da121a" strokeWidth="2.667" d="M0 4h36M0 9.333h36M0 14.667h36M0 20h36" />
        </>
      )}
      {lang === 'en' && (
        <>
          <path fill="#012169" d="M0 0h36v24H0z" />
          <path stroke="#fff" strokeWidth="4.8" d="m0 0 36 24M36 0 0 24" />
          <path stroke="#c8102e" strokeWidth="1.8" d="m0 0 36 24M36 0 0 24" />
          <path stroke="#fff" strokeWidth="8" d="M18 0v24M0 12h36" />
          <path stroke="#c8102e" strokeWidth="4.8" d="M18 0v24M0 12h36" />
        </>
      )}
    </svg>
  )
}

/** Desplegable de idioma: lleva a la misma página en el idioma elegido. `ruta` es la dirección sin idioma. */
export function SelectorIdioma({ ruta, className = '' }: { ruta: string; className?: string }) {
  const lang = useIdioma()
  const t = textos(lang).comun
  const [abierto, setAbierto] = useState(false)
  const caja = useRef<HTMLDivElement>(null)
  const boton = useRef<HTMLButtonElement>(null)

  // Se cierra al pulsar fuera o con Escape (que devuelve el foco al botón).
  useEffect(() => {
    if (!abierto) return
    const fuera = (e: PointerEvent) => !caja.current?.contains(e.target as Node) && setAbierto(false)
    const escape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setAbierto(false)
      boton.current?.focus()
    }
    document.addEventListener('pointerdown', fuera)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', fuera)
      document.removeEventListener('keydown', escape)
    }
  }, [abierto])

  return (
    <div
      ref={caja}
      className={`relative ${className}`}
      onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setAbierto(false)}
    >
      <button
        ref={boton}
        type="button"
        className="enlace-nav cursor-pointer"
        aria-expanded={abierto}
        aria-label={`${t.idioma}: ${nombres[lang]}`}
        onClick={() => setAbierto((v) => !v)}
      >
        <Bandera lang={lang} />
        <ChevronDown
          className={`size-4 transition-transform duration-200 motion-reduce:transition-none ${abierto ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      {abierto && (
        <ul className="absolute right-0 top-full z-10 mt-xs min-w-44 rounded-card border border-rule bg-paper p-xs">
          {idiomas.map((i) => (
            <li key={i}>
              <NextLink
                href={rutaEn(i, ruta)}
                hrefLang={i}
                lang={i}
                aria-current={i === lang ? 'true' : undefined}
                className={`enlace-nav w-full gap-sm ${i === lang ? 'font-bold text-accent' : ''}`}
                onClick={() => setAbierto(false)}
              >
                <Bandera lang={i} />
                {nombres[i]}
              </NextLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
