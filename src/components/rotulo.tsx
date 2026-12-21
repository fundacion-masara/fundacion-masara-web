/**
 * Título con las letras de colores, como el logotipo de Masara (letras de Barrio).
 * Cada letra toma un color de la marca, siempre el mismo para el mismo texto.
 * Las letras son texto normal dentro de la misma palabra, así que se lee la frase tal cual.
 */
const colores = ['text-terracota', 'text-groc', 'text-verde-oscuro', 'text-granate', 'text-blau', 'text-groc']

export function Rotulo({ texto, className = '' }: { texto: string; className?: string }) {
  let n = 0
  return (
    <span className={`rotulo ${className}`}>
        {texto.split(' ').map((palabra, i) => (
          <span key={i} className="inline-block whitespace-nowrap">
            {[...palabra].map((letra, j) => {
              const color = /[\p{L}\p{N}]/u.test(letra) ? colores[(n++ * 7 + texto.length) % colores.length] : 'text-groc'
              return (
                <span key={j} className={`letra ${color}`}>
                  {letra}
                </span>
              )
            })}
            {i < texto.split(' ').length - 1 ? ' ' : ''}
          </span>
        ))}
    </span>
  )
}
