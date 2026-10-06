import Link from 'next/link'

export default function NoEncontrada() {
  return (
    <section className="w-full bg-background py-32">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <p className="font-heading text-7xl font-bold text-primary">404</p>
        <h1 className="mt-6 font-heading text-4xl text-foreground">Esta página no existe</h1>
        <p className="mx-auto mt-4 max-w-md font-paragraph text-lg text-foreground/70">
          Puede que la dirección haya cambiado con la nueva web. Vuelve al inicio y la encontramos juntos.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="rounded-full bg-primary px-8 py-3 font-paragraph font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Ir al inicio
          </Link>
          <Link
            href="/contacto"
            className="rounded-full border-2 border-primary px-8 py-3 font-paragraph font-semibold text-primary transition-colors hover:bg-primary/5"
          >
            Contacto
          </Link>
        </div>
      </div>
    </section>
  )
}
