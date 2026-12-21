// Idiomas de la web. El castellano va sin prefijo (fundacionmasara.org/impacto);
// el catalán, con /ca delante (fundacionmasara.org/ca/impacto), y el inglés, con /en.
export const idiomas = ['es', 'ca', 'en'] as const
export type Idioma = (typeof idiomas)[number]

export function esIdioma(valor: string): valor is Idioma {
  return (idiomas as readonly string[]).includes(valor)
}

/** De las versiones de un contenido, la del idioma de la página. */
export function elegir<T>(lang: Idioma, versiones: Record<Idioma, T>): T {
  return versiones[lang]
}

/** Pone /ca o /en delante de una dirección interna cuando la página está en catalán o en inglés. */
export function ruta(lang: Idioma, href: string) {
  if (lang === 'es' || !href.startsWith('/') || /^\/(img|ca|en)(\/|$)/.test(href)) return href
  return href === '/' ? `/${lang}` : href.startsWith('/#') ? `/${lang}${href.slice(1)}` : `/${lang}${href}`
}

/** La misma página sin idioma: quita el prefijo del idioma actual. */
export function sinIdioma(pathname: string) {
  return pathname.replace(/^\/(es|ca|en)(?=\/|$)/, '') || '/'
}

/** El idioma de una página a partir de sus parámetros (uno desconocido es castellano). */
export async function idiomaDe(params: Promise<{ lang: string }>): Promise<Idioma> {
  const { lang } = await params
  return esIdioma(lang) ? lang : 'es'
}
