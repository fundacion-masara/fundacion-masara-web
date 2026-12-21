import Image from 'next/image'

export type FotoGaleria = { src: string; alt: string; ancho: number; alto: number }

const giros = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', '-rotate-1']

/**
 * Fotos pequeñas sueltas, cosidas como retales y separadas entre sí.
 * Para fotos de poca resolución: se muestran a un tamaño en que se ven nítidas,
 * en lugar de estirar una sola imagen.
 */
export function GaleriaCosida({ fotos, className = '' }: { fotos: FotoGaleria[]; className?: string }) {
  return (
    <ul className={`grid grid-cols-3 items-center gap-md sm:grid-cols-5 ${className}`}>
      {fotos.map((f, i) => (
        <li key={f.src}>
          <figure className={`foto foto--cosida relative overflow-hidden ${giros[i % giros.length]} transition-[rotate,scale] duration-300 hover:rotate-0 hover:scale-[1.03] motion-reduce:transition-none`}>
            <Image
              src={f.src}
              alt={f.alt}
              width={f.ancho}
              height={f.alto}
              sizes="(min-width: 640px) 160px, 30vw"
              className="block aspect-[5/9] h-auto w-full object-cover"
            />
          </figure>
        </li>
      ))}
    </ul>
  )
}
