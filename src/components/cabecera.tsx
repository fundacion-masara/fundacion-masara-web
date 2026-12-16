'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { navegacion } from '@/content/sitio'

export function Cabecera() {
  const ruta = usePathname()
  return <CabeceraRuta key={ruta} ruta={ruta} />
}

function CabeceraRuta({ ruta }: { ruta: string }) {
  const [abierto, setAbierto] = useState(false)

  const activa = (href: string) => (href === '/' ? ruta === '/' : ruta.startsWith(href))
  const enlace = (href: string) =>
    `font-paragraph text-base font-medium transition-colors px-4 py-2 rounded-lg ${
      activa(href) ? 'text-primary' : 'text-foreground hover:text-primary'
    }`

  return (
    <header className="sticky top-0 z-50 w-full border-b border-foreground/8 bg-background/98 backdrop-blur-md">
      <div className="mx-auto max-w-[100rem] bg-background px-6 md:px-8 lg:px-12">
        <div className="flex h-24 items-center justify-between">
          <Link href="/" className="flex shrink-0 items-center justify-center" aria-label="Fundación Masara Karuna, inicio">
            <Image src="/img/marca/logo.png" alt="Masara Karuna Logo" width={120} height={60} className="h-auto w-[120px]" priority />
          </Link>

          <nav aria-label="Principal" className="hidden flex-1 items-center justify-center gap-1 lg:flex">
            {navegacion.map((item) =>
              item.hijos ? (
                <div key={item.href} className="group relative">
                  <Link href={item.href} className={`${enlace(item.href)} flex items-center gap-1.5`}>
                    {item.texto}
                    <ChevronDown className="size-4 transition-transform group-hover:rotate-180" aria-hidden="true" />
                  </Link>
                  <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="min-w-60 rounded-xl border border-foreground/10 bg-background p-2 shadow-lg">
                      {item.hijos.map((hijo) => (
                        <li key={hijo.href}>
                          <Link
                            href={hijo.href}
                            className="block rounded-lg px-4 py-2 font-paragraph text-sm text-foreground hover:bg-foreground/5 hover:text-primary"
                          >
                            {hijo.texto}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <Link key={item.href} href={item.href} className={enlace(item.href)}>
                  {item.texto}
                </Link>
              ),
            )}
          </nav>

          <div className="hidden shrink-0 items-center gap-4 lg:flex">
            <Link
              href="/donaciones"
              className="rounded-full bg-primary px-7 py-2.5 font-paragraph font-semibold text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:shadow-lg"
            >
              Dona
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setAbierto((v) => !v)}
            className="p-2 text-foreground transition-colors hover:text-primary lg:hidden"
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          >
            {abierto ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {abierto && (
        <nav
          id="menu-movil"
          aria-label="Principal"
          className="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-foreground/8 bg-background lg:hidden"
        >
          <ul className="space-y-1 px-6 py-4">
            {navegacion.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setAbierto(false)} className={`block ${enlace(item.href)}`}>
                  {item.texto}
                </Link>
                {item.hijos && (
                  <ul className="mb-2 ml-4 border-l border-foreground/10 pl-3">
                    {item.hijos.map((hijo) => (
                      <li key={hijo.href}>
                        <Link href={hijo.href} onClick={() => setAbierto(false)} className="block px-4 py-2 font-paragraph text-sm text-foreground/70 hover:text-primary">
                          {hijo.texto}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="pt-3">
              <Link
                href="/donaciones"
                className="block rounded-full bg-primary px-7 py-3 text-center font-paragraph font-semibold text-primary-foreground"
              >
                Dona
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
