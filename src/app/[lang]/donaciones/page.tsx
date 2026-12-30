import type { Metadata } from 'next'
import Image from 'next/image'
import type { CSSProperties } from 'react'
import { Colaboradores } from '@/components/colaboradores'
import { Copiar } from '@/components/copiar'
import { Rotulo } from '@/components/rotulo'
import { donaciones as donacionesEs } from '@/content/donaciones'
import { donaciones as donacionesCa } from '@/content/ca/donaciones'
import { donaciones as donacionesEn } from '@/content/en/donaciones'
import { textos } from '@/content/textos'
import { elegir, idiomaDe } from '@/lib/idioma'
import { sitio } from '@/content/sitio'
import { TituloVivo } from '@/components/titulo-vivo'
import { Cruz } from '@/components/costura'
import { CalculadoraFiscal } from '@/components/calculadora-fiscal'

export async function generateMetadata(props: PageProps<'/[lang]/donaciones'>): Promise<Metadata> {
  const lang = await idiomaDe(props.params)
  const t = textos(lang).dona
  return { title: t.metaTitulo, description: `${elegir(lang, { es: donacionesEs, ca: donacionesCa, en: donacionesEn }).subtitulo} ${sitio.bizumConfirmado ? t.metaExtra : t.metaExtraSinBizum}` }
}

// Resalta el porcentaje o el tramo que encabeza cada ventaja fiscal.
function Resaltado({ texto, color }: { texto: string; color: string }) {
  const m = texto.match(/^(.*?)(\d+\s?%|más de 3 años(?: consecutivos)?|més de 3 anys(?: consecutius)?)(.*)$/)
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

export default async function Donaciones(props: PageProps<'/[lang]/donaciones'>) {
  const lang = await idiomaDe(props.params)
  const d = elegir(lang, { es: donacionesEs, ca: donacionesCa, en: donacionesEn })
  const t = textos(lang).dona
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
            <a href="#donar" className="boton">
              {sitio.bizumConfirmado ? t.porBizum : t.comoDonar}
            </a>
          </div>
        </div>
      </section>

      {/* Bizum: el número grande y las notas al lado (la Fundación solo recibe donaciones por Bizum) */}
      <section className="w-full py-section-gap-s">
        <div className="container">
          <div id="donar" className={`grid scroll-mt-24 items-center gap-2xl ${sitio.bizumConfirmado ? 'lg:grid-cols-2' : 'mx-auto max-w-[44rem]'}`}>
            <div className="etiqueta">
              <div className="flex items-start justify-between gap-md">
                <div>
                  <h2 className={sitio.bizumConfirmado ? 'text-3xl' : 'text-2xl sm:text-3xl'}><TituloVivo texto={sitio.bizumConfirmado ? d.bizum.titulo : t.sinBizumTitulo} /></h2>
                  {sitio.bizumConfirmado && <p className="mt-sm text-ink-2">{d.bizum.texto}</p>}
                </div>
                <Image src="/img/marca/isotipo-rojo.png" alt="" width={480} height={457} className={`isotipo h-auto w-16 shrink-0 ${sitio.bizumConfirmado ? '' : 'max-sm:hidden'}`} />
              </div>
              {sitio.bizumConfirmado ? (
                <div className="mt-lg">
                  <p className="text-sm text-muted">{t.numero}</p>
                  <div className="mt-2xs flex items-center gap-sm">
                    <p className="whitespace-nowrap font-display text-display-s leading-none text-terracota tabular-nums">
                      {sitio.bizum.replace('+34 ', '')}
                    </p>
                    <Copiar valor={sitio.bizum} etiqueta={t.numero} />
                  </div>
                  <p className="mt-xs text-sm text-ink-2">{t.aNombre} {lang === 'ca' ? 'Fundació Masara Karuna' : sitio.beneficiario}</p>
                </div>
              ) : (
                <p className="mt-lg text-ink">
                  {t.escribe}{' '}
                  <a href={`mailto:${sitio.email}`} className={enlace}>
                    {sitio.email}
                  </a>.
                </p>
              )}
            </div>
            {sitio.bizumConfirmado && <ul className="grid gap-lg">
              {[
                { titulo: t.ventajas, texto: d.bizum.ventajas, color: 'nota--verde' },
                { titulo: t.consejo, texto: d.bizum.consejo, color: 'nota--azul' },
              ].map((n) => (
                <li key={n.titulo}>
                  <div className={`nota-testimonio ${n.color}`}>
                    <h3 className="text-2xl"><TituloVivo texto={n.titulo} /></h3>
                    <p className="mt-sm text-ink-2">{n.texto}</p>
                  </div>
                </li>
              ))}
            </ul>}
          </div>
        </div>
      </section>

      {/* Ventajas fiscales */}
      <section id="ventajas" className="w-full scroll-mt-24 bg-paper-2 py-section-gap">
        <div className="container grid gap-2xl lg:grid-cols-12">
          <h2 className="lg:col-span-4"><TituloVivo texto={d.fiscal.titulo} /></h2>
          <div className="grid gap-xl md:grid-cols-2 lg:col-span-8">
            {[
              { titulo: t.particulares, puntos: d.fiscal.particulares, color: 'text-terracota' },
              { titulo: t.empresas, puntos: d.fiscal.empresas, color: 'text-verde-oscuro' },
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
              <Nota titulo={t.nota}>{d.fiscal.nota}</Nota>
            </div>
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section className="w-full py-section-gap">
        <div className="container grid gap-2xl lg:grid-cols-12">
          <h2 className="lg:col-span-4"><TituloVivo texto={t.faq} /></h2>
          <div className="lg:col-span-8">
            {d.faq.map((f) => (
              <details key={f.pregunta} className="pregunta">
                <summary>
                  <span className="pregunta-texto font-subtitulo text-title font-bold text-ink">{f.pregunta}</span>
                  <Cruz className="pregunta-cruz" />
                </summary>
                <p className="max-w-[60ch] pb-lg text-ink-2">{(!sitio.bizumConfirmado && f.sinBizum) || f.respuesta}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Colaboradores lang={lang} />
    </>
  )
}
