import type { Metadata } from 'next'
import { CabeceraPagina } from '@/components/cabecera-pagina'
import { FormularioContacto } from '@/components/formularios'
import { Redes } from '@/components/redes'
import { sitio } from '@/content/sitio'
import { TituloVivo } from '@/components/titulo-vivo'

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Estamos aquí para escucharte. Escríbenos y te responderemos lo antes posible.',
}

const enlace =
  'rounded-card text-ink underline decoration-rule underline-offset-4 hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus'

export default function Contacto() {
  return (
    <>
      <CabeceraPagina titulo="Contacto" frase="Estamos aquí para escucharte. Escríbenos y te responderemos lo antes posible." />

      <section className="w-full border-t border-rule pb-section-gap-s pt-2xl">
        <div className="container grid gap-2xl lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-3xl"><TituloVivo texto={'Envíanos un mensaje'} /></h2>
            <div className="mt-xl">
              <FormularioContacto />
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <h2 className="text-3xl"><TituloVivo texto={'Información de contacto'} /></h2>
            <dl className="mt-xl border-t border-rule">
              <div className="border-b border-rule py-md">
                <dt className="text-sm text-muted">Email</dt>
                <dd className="mt-2xs text-lg">
                  <a href={`mailto:${sitio.email}`} className={enlace}>
                    {sitio.email}
                  </a>
                </dd>
              </div>
              <div className="border-b border-rule py-md">
                <dt className="text-sm text-muted">Teléfono</dt>
                <dd className="mt-2xs text-lg">
                  <a href={sitio.telefonoHref} className={enlace}>
                    {sitio.telefono}
                  </a>
                </dd>
              </div>
              <div className="border-b border-rule py-md">
                <dt className="text-sm text-muted">Dirección</dt>
                <dd className="mt-2xs text-lg text-ink">{sitio.direccion}</dd>
              </div>
            </dl>
            <h3 className="mt-xl text-lg"><TituloVivo texto={'Síguenos en redes sociales'} /></h3>
            <Redes className="mt-md text-ink" fondo="bg-paper-2" />
          </div>
        </div>
      </section>
    </>
  )
}
