import { NextResponse, type NextRequest } from 'next/server'

// Todas las páginas viven en app/[lang]. El castellano se sirve sin prefijo:
// /impacto se lee como /es/impacto, y /es/impacto redirige a /impacto. El catalán va en /ca y el inglés en /en.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname === '/es' || pathname.startsWith('/es/')) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(3) || '/'
    return NextResponse.redirect(url, 308)
  }
  if (/^\/(ca|en)(\/|$)/.test(pathname)) return NextResponse.next()

  const url = request.nextUrl.clone()
  url.pathname = `/es${pathname === '/' ? '' : pathname}`
  return NextResponse.rewrite(url)
}

export const config = {
  // Ni los ficheros (imágenes, sitemap.xml, robots.txt) ni lo interno de Next.
  matcher: ['/((?!_next|api|img|.*\\..*).*)'],
}
