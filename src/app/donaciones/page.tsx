import type { Metadata } from 'next'
import Image from 'next/image'
import { Colaboradores } from '@/components/colaboradores'
import { Copiar } from '@/components/copiar'
import { Revelar } from '@/components/revelar'
import { donaciones as d } from '@/content/donaciones'
import { sitio } from '@/content/sitio'

export const metadata: Metadata = {
  title: 'Dona',
  description: `${d.subtitulo} Dona por Bizum o transferencia a la Fundación Masara Karuna.`,
}

// Resalta el porcentaje o el tramo que encabeza cada ventaja fiscal, como en la web original.
function Resaltado({ texto, color }: { texto: string; color: string }) {
  const m = texto.match(/^(.*?)(\d+%|más de 3 años(?: consecutivos)?)(.*)$/)
  if (!m) return <>{texto}</>
  return (
    <>
      {m[1]}
      <span className={`font-semibold ${color}`}>{m[2]}</span>
      {m[3]}
    </>
  )
}

export default function Donaciones() {
  return (
    <>
      <section
        className="relative w-full overflow-hidden bg-cover bg-center bg-no-repeat px-4 py-24 md:py-32"
        style={{ backgroundImage: `url(${d.imagen})` }}
      >
        <div className="absolute inset-0 bg-black/45" />
        <Revelar className="relative z-10 text-center">
          <h1 className="mb-6 font-heading text-5xl text-white md:text-6xl">
            {d.titulo.map((linea) => (
              <span key={linea} className="block">
                {linea}
              </span>
            ))}
          </h1>
          <p className="mx-auto max-w-2xl font-paragraph text-lg text-white/90">{d.subtitulo}</p>
        </Revelar>
      </section>

      <section id="bizum" className="w-full scroll-mt-24 bg-background px-4 py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <Revelar>
            <h2 className="mb-8 text-center font-heading text-4xl text-foreground">{d.bizum.titulo}</h2>
            <p className="mb-12 text-center font-paragraph text-base text-foreground/70">{d.bizum.texto}</p>
          </Revelar>
          <Revelar>
            <div
              className="rounded-3xl border-2 border-primary/20 bg-background bg-cover bg-center bg-no-repeat p-8"
              style={{ backgroundImage: 'url(/img/donar/fondo-bizum.png)' }}
            >
              <div className="flex flex-col items-center justify-center gap-12 md:flex-row">
                {sitio.bizumConfirmado && <Image
                  src={d.bizum.qr}
                  alt="Ilustración de un teléfono móvil"
                  width={220}
                  height={220}
                  className="shrink-0 rounded-2xl border-2 border-primary/30 bg-white"
                />}
                <div className="w-full flex-1 space-y-6">
                  {sitio.bizumConfirmado ? <div>
                    <p className="mb-3 font-paragraph text-sm text-foreground/60">Número de Bizum</p>
                    <div className="flex items-center justify-between gap-4 rounded-xl border border-primary/20 bg-white p-4">
                      <p className="font-heading text-xl font-semibold text-primary">{sitio.bizum}</p>
                      <Copiar valor={sitio.bizum} etiqueta="número de Bizum" />
                    </div>
                  </div> : <p className="font-paragraph text-base text-foreground">
                    Para donar por Bizum, escribe a{' '}
                    <a href={`mailto:${sitio.email}`} className="underline text-primary">{sitio.email}</a> y confirma los datos de pago.
                  </p>}
                  <p className="rounded-2xl border border-secondary/30 bg-secondary/20 p-4 font-paragraph text-sm text-foreground/70">
                    <span className="font-semibold text-secondary">✓ Ventajas: </span>
                    {d.bizum.ventajas}
                  </p>
                  <p className="rounded-2xl border border-primary/30 bg-primary/15 p-4 font-paragraph text-sm text-foreground/70">
                    <span className="font-semibold text-primary">💡 Consejo: </span>
                    {d.bizum.consejo}
                  </p>
                </div>
              </div>
            </div>
          </Revelar>
        </div>
      </section>

      <section id="transferencia" className="w-full scroll-mt-24 bg-background px-4 py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <Revelar className="mb-8 flex items-center justify-center gap-4">
            <Image src={d.transferencia.imagen} alt="" width={80} height={80} className="size-16 shrink-0 object-contain" />
            <h2 className="font-heading text-4xl text-foreground">{d.transferencia.titulo}</h2>
          </Revelar>
          <p className="mb-12 text-center font-paragraph text-base text-foreground/70">{d.transferencia.texto}</p>
          <Revelar>
            <div
              className="space-y-6 rounded-3xl border-2 border-primary/20 bg-background bg-cover bg-center bg-no-repeat p-8"
              style={{ backgroundImage: 'url(/img/donar/fondo-transferencia.png)' }}
            >
              {sitio.iban ? <div>
                <p className="mb-2 font-paragraph text-sm text-foreground/60">IBAN</p>
                <div className="flex items-center justify-between gap-4">
                  <p className="break-all font-heading text-xl font-semibold text-primary">{sitio.iban}</p>
                  <Copiar valor={sitio.iban} etiqueta="IBAN" />
                </div>
              </div> : <p className="font-paragraph text-base text-foreground">
                Solicita los datos bancarios a{' '}
                <a href={`mailto:${sitio.email}`} className="underline text-primary">{sitio.email}</a> antes de realizar la transferencia.
              </p>}
              <div className="border-t border-foreground/10 pt-6">
                <p className="mb-2 font-paragraph text-sm text-foreground/60">Beneficiario</p>
                <p className="font-paragraph text-base font-semibold text-foreground">{sitio.beneficiario}</p>
              </div>
              <p className="rounded-2xl border border-secondary/30 bg-secondary/20 p-4 font-paragraph text-sm text-foreground/70">
                <span className="font-semibold text-secondary">✓ Importante: </span>
                {d.transferencia.importante}
              </p>
            </div>
          </Revelar>
        </div>
      </section>

      <section
        id="ventajas"
        className="fondo-fijo w-full scroll-mt-24 bg-background px-4 py-16 md:py-24"
        style={{ backgroundImage: 'url(/img/donar/fondo-fiscal.png)' }}
      >
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-12 text-center font-heading text-4xl text-foreground">{d.fiscal.titulo}</h2>
          <div className="space-y-6">
            {[
              { titulo: 'Para Particulares', puntos: d.fiscal.particulares, borde: 'border-primary', color: 'text-primary' },
              { titulo: 'Para Empresas', puntos: d.fiscal.empresas, borde: 'border-secondary', color: 'text-secondary' },
            ].map((b, i) => (
              <Revelar key={b.titulo} retraso={i * 120} className={`rounded-2xl border-l-4 bg-background p-6 ${b.borde}`}>
                <h3 className={`mb-4 font-heading text-xl font-bold ${b.color}`}>{b.titulo}</h3>
                <ul className="space-y-3 font-paragraph text-base text-foreground/80">
                  {b.puntos.map((pt, j) => (
                    <li key={pt} className={j === b.puntos.length - 1 && j > 0 ? 'border-t border-foreground/10 pt-2' : ''}>
                      <Resaltado texto={pt} color={b.color} />
                    </li>
                  ))}
                </ul>
              </Revelar>
            ))}
            <p className="rounded-2xl border border-foreground/10 bg-background p-4 font-paragraph text-sm text-foreground/70">
              <span className="font-semibold text-foreground">💡 Nota: </span>
              {d.fiscal.nota}
            </p>
          </div>
        </div>
      </section>

      <section className="w-full bg-cover bg-center bg-no-repeat px-4 py-16 md:py-24" style={{ backgroundImage: 'url(/img/donar/fondo-faq.png)' }}>
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center font-heading text-4xl text-foreground">Preguntas Frecuentes</h2>
          <dl className="grid gap-8 md:grid-cols-2">
            {d.faq.map((f, i) => (
              <Revelar key={f.pregunta} retraso={(i % 2) * 120} className="rounded-2xl border border-foreground/10 bg-white p-6">
                <dt className="mb-3 font-heading text-lg font-bold text-primary">{f.pregunta}</dt>
                <dd className="font-paragraph text-sm text-foreground/70">{f.respuesta}</dd>
              </Revelar>
            ))}
          </dl>
        </div>
      </section>

      <Colaboradores />
    </>
  )
}
