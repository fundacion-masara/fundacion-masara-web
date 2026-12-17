'use client'

import Image from 'next/image'
import Link from '@/components/enlace'
import NextLink from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { navegacion as navegacionEs } from '@/content/sitio'
import { navegacion as navegacionCa } from '@/content/ca/sitio'
import { textos } from '@/content/textos'
import { useIdioma } from './idioma'
import { sinIdioma } from '@/lib/idioma'

export function Cabecera() {
  const ruta = sinIdioma(usePathname())
  return <CabeceraRuta key={ruta} ruta={ruta} />
}

function CabeceraRuta({ ruta }: { ruta: string }) {
  const [abierto, setAbierto] = useState(false)
  const lang = useIdioma()
  const t = textos(lang).comun
  const navegacion = lang === 'ca' ? navegacionCa : navegacionEs
  // La misma página en el otro idioma.
  const otro = lang === 'ca' ? ruta : ruta === '/' ? '/ca' : `/ca${ruta}`
  const otroLang = lang === 'ca' ? 'es' : 'ca'
  const cambioIdioma = (clase: string) => (
    <NextLink href={otro} hrefLang={otroLang} lang={otroLang} aria-label={t.otroIdiomaEtiqueta} className={clase} onClick={() => setAbierto(false)}>
      {t.otroIdioma}
    </NextLink>
  )

  // Con el menú móvil abierto, la página de detrás no se desplaza; Escape lo cierra.
  useEffect(() => {
    if (!abierto) return
    const anterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const alPulsar = (e: KeyboardEvent) => e.key === 'Escape' && setAbierto(false)
    window.addEventListener('keydown', alPulsar)
    return () => {
      document.body.style.overflow = anterior
      window.removeEventListener('keydown', alPulsar)
    }
  }, [abierto])

  const activa = (href: string) => (href === '/' ? ruta === '/' : ruta.startsWith(href))

  return (
    <header className="sticky top-0 z-50 w-full border-b border-rule bg-paper">
      <div className="container">
        <div className="flex h-20 items-center justify-between gap-lg">
          <Link
            href="/"
            className="flex shrink-0 items-center rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
            aria-label={t.inicioLogo}
          >
            <Image src="/img/marca/logo.png" alt="" width={120} height={60} className="h-auto w-[104px]" priority />
          </Link>

          <nav aria-label={t.principal} className="hidden flex-1 items-center justify-end gap-3xs lg:flex">
            {navegacion.map((item) =>
              item.hijos ? (
                <div key={item.href} className="group relative">
                  <Link href={item.href} className="enlace-nav" aria-current={activa(item.href) ? 'page' : undefined}>
                    {item.texto}
                    <ChevronDown
                      className="size-4 transition-transform duration-200 group-hover:rotate-180 motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </Link>
                  <div className="invisible absolute left-0 top-full pt-xs opacity-0 transition-opacity duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 motion-reduce:transition-none">
                    <ul className="min-w-60 rounded-card border border-rule bg-paper p-xs">
                      {item.hijos.map((hijo) => (
                        <li key={hijo.href}>
                          <Link href={hijo.href} className="enlace-nav w-full">
                            {hijo.texto}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="enlace-nav"
                  aria-current={activa(item.href) ? 'page' : undefined}
                >
                  {item.texto}
                </Link>
              ),
            )}
            {cambioIdioma('enlace-nav ml-xs')}
            <Link href="/donaciones" className="boton ml-md">
              {t.dona}
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setAbierto((v) => !v)}
            className="enlace-nav lg:hidden"
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? t.cerrarMenu : t.abrirMenu}
          >
            {abierto ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {abierto && (
        <nav
          id="menu-movil"
          aria-label={t.principal}
          className="max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-t border-rule bg-paper lg:hidden"
        >
          <ul className="container flex flex-col gap-3xs py-md">
            {navegacion.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setAbierto(false)}
                  className="enlace-nav w-full text-lg"
                  aria-current={activa(item.href) ? 'page' : undefined}
                >
                  {item.texto}
                </Link>
                {item.hijos && (
                  <ul className="mb-xs ml-md border-l border-rule pl-xs">
                    {item.hijos.map((hijo) => (
                      <li key={hijo.href}>
                        <Link href={hijo.href} onClick={() => setAbierto(false)} className="enlace-nav w-full text-muted">
                          {hijo.texto}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li>{cambioIdioma('enlace-nav w-full text-lg')}</li>
            <li className="pt-sm">
              <Link href="/donaciones" onClick={() => setAbierto(false)} className="boton w-full justify-center">
                {t.dona}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
