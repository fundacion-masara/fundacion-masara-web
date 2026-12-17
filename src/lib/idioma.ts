// Idiomas de la web. El castellano va sin prefijo (fundacionmasara.org/impacto);
// el catalán, con /ca delante (fundacionmasara.org/ca/impacto).
export const idiomas = ['es', 'ca'] as const
export type Idioma = (typeof idiomas)[number]

export function esIdioma(valor: string): valor is Idioma {
  return (idiomas as readonly string[]).includes(valor)
}

/** Pone /ca delante de una dirección interna cuando la página está en catalán. */
export function ruta(lang: Idioma, href: string) {
  if (lang !== 'ca' || !href.startsWith('/') || href.startsWith('/img/') || href.startsWith('/ca/') || href === '/ca') return href
  return href === '/' ? '/ca' : href.startsWith('/#') ? `/ca${href.slice(1)}` : `/ca${href}`
}

/** La misma página en el otro idioma: quita el prefijo del idioma actual. */
export function sinIdioma(pathname: string) {
  return pathname.replace(/^\/(es|ca)(?=\/|$)/, '') || '/'
}

/** El idioma de una página a partir de sus parámetros (lo que no es catalán, es castellano). */
export async function idiomaDe(params: Promise<{ lang: string }>): Promise<Idioma> {
  return (await params).lang === 'ca' ? 'ca' : 'es'
}
