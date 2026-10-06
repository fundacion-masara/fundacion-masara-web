import type { Metadata } from 'next'
import { Mail, MapPin, Phone } from 'lucide-react'
import { FormularioContacto } from '@/components/formularios'
import { Redes } from '@/components/redes'
import { Revelar } from '@/components/revelar'
import { sitio } from '@/content/sitio'

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Estamos aquí para escucharte. Escríbenos y te responderemos lo antes posible.',
}

const datos = [
  { Icono: Mail, titulo: 'Email', valor: sitio.email, href: `mailto:${sitio.email}`, fondo: 'bg-primary/10' },
  { Icono: Phone, titulo: 'Teléfono', valor: sitio.telefono, href: sitio.telefonoHref, fondo: 'bg-secondary/10' },
  { Icono: MapPin, titulo: 'Dirección', valor: `${sitio.ubicacion}\nEspaña`, fondo: 'bg-primary/10' },
]

export default function Contacto() {
  return (
    <>
      <section className="fondo-fijo relative w-full py-24 md:py-32" style={{ backgroundImage: 'url(/img/contacto/hero.jpg)' }}>
        <div className="absolute inset-0 bg-black/35" />
        <Revelar className="relative z-10 mx-auto max-w-[100rem] px-8 md:px-16 lg:px-24">
          <h1 className="mb-8 text-center font-heading text-5xl text-white md:text-7xl lg:text-8xl">Contacto</h1>
          <p className="mx-auto max-w-4xl text-center font-paragraph text-base font-bold text-white/90 md:text-lg">
            Estamos aquí para escucharte. Escríbenos y te responderemos lo antes posible.
          </p>
        </Revelar>
      </section>

      <section className="fondo-fijo relative w-full py-24 md:py-32" style={{ backgroundImage: 'url(/img/contacto/fondo-formulario.png)' }}>
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 mx-auto grid max-w-[100rem] gap-8 px-6 md:grid-cols-2 md:gap-16 md:px-16 lg:px-24">
          <Revelar className="rounded-2xl bg-background/95 p-8 backdrop-blur-sm">
            <h2 className="mb-8 font-heading text-xl font-bold text-foreground">Envíanos un mensaje</h2>
            <FormularioContacto />
          </Revelar>

          <Revelar retraso={120} className="rounded-2xl bg-background/95 p-8 backdrop-blur-sm">
            <h2 className="mb-8 font-heading text-xl font-bold text-foreground">Información de contacto</h2>
            <dl className="mb-12 space-y-8">
              {datos.map(({ Icono, titulo, valor, href, fondo }) => (
                <div key={titulo} className="flex items-start gap-4">
                  <span className={`flex size-12 shrink-0 items-center justify-center rounded-full ${fondo}`}>
                    <Icono className="size-6 text-foreground" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="mb-2 font-heading text-base font-bold text-foreground">{titulo}</dt>
                    <dd className="whitespace-pre-line font-paragraph text-sm text-foreground/80">
                      {href ? (
                        <a href={href} className="transition-colors hover:text-primary">
                          {valor}
                        </a>
                      ) : (
                        valor
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
            <h3 className="mb-6 font-heading text-xl text-foreground">Síguenos en redes sociales</h3>
            <Redes className="text-foreground" fondo="bg-foreground/10" />
          </Revelar>
        </div>
      </section>
    </>
  )
}
