import Link from 'next/link'

export default function NoEncontrada() {
  return (
    <section className="w-full py-section-gap">
      <div className="container">
        <p className="font-display text-display font-bold leading-none text-terracota">404</p>
        <h1 className="mt-lg text-display-s">Esta página no existe</h1>
        <p className="lead mt-md text-ink-2">
          Puede que la dirección haya cambiado con la nueva web. Vuelve al inicio y la encontramos juntos.
        </p>
        <div className="mt-xl flex flex-wrap gap-sm">
          <Link href="/" className="boton">
            Ir al inicio
          </Link>
          <Link href="/contacto" className="boton boton--discreto">
            Contacto
          </Link>
        </div>
      </div>
    </section>
  )
}
