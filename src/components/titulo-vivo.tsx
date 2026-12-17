import { Fragment, type CSSProperties } from 'react'

/**
 * Título de sección que, al pasar el cursor por encima, se colorea letra a letra
 * con los colores del logotipo de Masara (como el título de la portada).
 * En reposo se ve en el color normal; las letras son texto normal, así que se lee tal cual.
 */
const tonos = ['--color-terracota', '--color-ink', '--color-verde-oscuro', '--color-granate', '--color-blau', '--color-groc']

export function TituloVivo({ texto }: { texto: string }) {
  let n = 0
  const palabras = texto.split(' ')
  return (
    <span className="titulo-vivo">
      {palabras.map((palabra, i) => (
        <Fragment key={i}>
        <span className="inline-block whitespace-nowrap">
          {[...palabra].map((letra, j) => {
            const k = n++
            const estilo = { '--tono': `var(${tonos[(k * 7 + texto.length) % tonos.length]})`, '--i': k } as CSSProperties
            return (
              <span key={j} className="letra-viva" style={estilo}>
                {letra}
              </span>
            )
          })}
        </span>
        {i < palabras.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </span>
  )
}

/** Lo mismo para textos largos (testimonios): también letra a letra, solo la que está bajo el cursor. */
export function TextoVivo({ texto }: { texto: string }) {
  return <TituloVivo texto={texto} />
}
