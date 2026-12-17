import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import { Colaboradores } from '@/components/colaboradores'
import { Copiar } from '@/components/copiar'
import { Rotulo } from '@/components/rotulo'
import { donaciones as d } from '@/content/donaciones'
import { sitio } from '@/content/sitio'
import { TituloVivo } from '@/components/titulo-vivo'
import { CalculadoraFiscal } from '@/components/calculadora-fiscal'

export const metadata: Metadata = {
  title: 'Dona',
  description: `${d.subtitulo} Dona por Bizum a la Fundación Masara Karuna.`,
}

// Resalta el porcentaje o el tramo que encabeza cada ventaja fiscal.
function Resaltado({ texto, color }: { texto: string; color: string }) {
  const m = texto.match(/^(.*?)(\d+%|más de 3 años(?: consecutivos)?)(.*)$/)
  if (!m) return <>{texto}</>
  return (
    <>
      {m[1]}
      <span className={`font-bold ${color}`}>{m[2]}</span>
      {m[3]}
    </>
  )
}

const enlace = 'rounded-card text-accent underline underline-offset-4 hover:text-granate focus-visible:outline-2 focus-visible:outline-focus'

/** Nota con una palabra en negrita delante (Ventajas, Consejo, Importante, Nota). */
function Nota({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <p className="border-l-2 border-rule pl-md text-sm text-ink-2">
      <span className="font-bold text-ink">{titulo}. </span>
      {children}
    </p>
  )
}

export default function Donaciones() {
  return (
    <>
      {/* Portada: la frase de la Fundación, grande, y las dos formas de donar justo debajo */}
      <section
        className="acuarela w-full border-b border-rule"
        style={{ '--acuarela': 'url(/img/acuarelas/calida.webp)', '--acuarela-op': 0.45 } as CSSProperties}
      >
        <div className="container py-2xl lg:py-3xl">
          <h1 className="animate-aparecer max-w-[18ch]">
            {d.titulo.map((linea) => (
              <Rotulo key={linea} texto={linea} className="block" />
            ))}
          </h1>
          <p className="lead mt-lg text-ink-2">{d.subtitulo}</p>
          <div className="mt-xl flex flex-wrap gap-sm">
            <a href="#bizum" className="boton">
              Dona por Bizum
            </a>
          </div>
        </div>
      </section>

      {/* Bizum: el número grande y las notas al lado (la Fundación solo recibe donaciones por Bizum) */}
      <section className="w-full py-section-gap-s">
        <div className="container">
          <div id="bizum" className="grid scroll-mt-24 gap-2xl border-t-4 border-terracota pt-lg lg:grid-cols-2">
            <div>
            <h2 className="text-3xl"><TituloVivo texto={d.bizum.titulo} /></h2>
            <p className="mt-sm text-ink-2">{d.bizum.texto}</p>
            {sitio.bizumConfirmado ? (
              <div className="mt-lg">
                <p className="text-sm text-muted">Número de Bizum</p>
                <div className="mt-2xs flex items-center gap-sm">
                  <p className="font-display text-display-s font-bold leading-none text-terracota tabular-nums">
                    {sitio.bizum.replace('+34 ', '')}
                  </p>
                  <Copiar valor={sitio.bizum} etiqueta="número de Bizum" />
                </div>
                <p className="mt-xs text-sm text-ink-2">A nombre de la {sitio.beneficiario}</p>
              </div>
            ) : (
              <p className="mt-lg text-ink">
                Para donar por Bizum, escribe a{' '}
                <a href={`mailto:${sitio.email}`} className={enlace}>
                  {sitio.email}
                </a>{' '}
                y confirma los datos de pago.
              </p>
            )}
            </div>
            <div className="flex flex-col gap-md lg:pt-sm">
              <Nota titulo="Ventajas">{d.bizum.ventajas}</Nota>
              <Nota titulo="Consejo">{d.bizum.consejo}</Nota>
            </div>
          </div>

        </div>
      </section>

      {/* Ventajas fiscales */}
      <section id="ventajas" className="w-full scroll-mt-24 bg-paper-2 py-section-gap">
        <div className="container grid gap-2xl lg:grid-cols-12">
          <h2 className="lg:col-span-4"><TituloVivo texto={d.fiscal.titulo} /></h2>
          <div className="grid gap-xl md:grid-cols-2 lg:col-span-8">
            {[
              { titulo: 'Para Particulares', puntos: d.fiscal.particulares, color: 'text-terracota' },
              { titulo: 'Para Empresas', puntos: d.fiscal.empresas, color: 'text-verde-oscuro' },
            ].map((b) => (
              <div key={b.titulo}>
                <h3 className={`text-2xl ${b.color}`}>{b.titulo}</h3>
                <ul className="lista-cruz mt-md border-t border-rule">
                  {b.puntos.map((pt) => (
                    <li key={pt} className="border-b border-rule py-sm text-ink-2">
                      <Resaltado texto={pt} color={b.color} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="md:col-span-2">
              <CalculadoraFiscal />
            </div>
            <div className="md:col-span-2">
              <Nota titulo="Nota">{d.fiscal.nota}</Nota>
            </div>
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section className="w-full py-section-gap">
        <div className="container grid gap-2xl lg:grid-cols-12">
          <h2 className="lg:col-span-4"><TituloVivo texto={'Preguntas Frecuentes'} /></h2>
          <dl className="border-t border-rule lg:col-span-8">
            {d.faq.map((f) => (
              <div key={f.pregunta} className="grid gap-xs border-b border-rule py-lg md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-lg">
                <dt className="font-subtitulo text-title font-bold text-ink">{f.pregunta}</dt>
                <dd className="text-ink-2">{f.respuesta}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Colaboradores />
    </>
  )
}
