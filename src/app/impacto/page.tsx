import type { Metadata } from 'next'
import Image from 'next/image'
import { MapPin } from 'lucide-react'
import { Colaboradores } from '@/components/colaboradores'
import { IconoImpacto } from '@/components/icono-impacto'
import { Revelar } from '@/components/revelar'
import { impacto } from '@/content/impacto'

export const metadata: Metadata = {
  title: 'Impacto e Historias',
  description: impacto.subtitulo,
}

const iniciales = (nombre: string) =>
  nombre
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')

// En Wix los círculos de iniciales eran azul claro de Tailwind; aquí usan la paleta de la marca.
const fondosIniciales = ['bg-primary/20', 'bg-secondary/25', 'bg-groc/30', 'bg-blau/20']
const coloresCifras = ['text-primary', 'text-secondary', 'text-groc', 'text-blau']
const coloresPrograma: Record<string, string> = {
  'Tejiendo Futuros': 'bg-primary/10 text-primary',
  'Aula Masara': 'bg-blau/10 text-blau',
  'Territorio Creativo': 'bg-secondary/15 text-secondary',
  'Iniciativa solidaria': 'bg-groc/20 text-foreground',
}

export default function Impacto() {
  return (
    <>
      <section className="relative w-full bg-cover bg-center bg-no-repeat py-24 md:py-32" style={{ backgroundImage: `url(${impacto.imagen})` }}>
        <div className="absolute inset-0 bg-black/40" />
        <Revelar className="relative z-10 mx-auto max-w-[100rem] px-8 md:px-16 lg:px-24">
          <h1 className="mb-8 text-center font-heading text-5xl text-primary-foreground lg:text-8xl">{impacto.titulo}</h1>
          <p className="mx-auto max-w-4xl text-center font-paragraph text-base font-bold text-primary-foreground md:text-lg">
            {impacto.subtitulo}
          </p>
        </Revelar>
      </section>

      <section id="cifras" className="w-full scroll-mt-24 bg-background py-24 md:py-32">
        <div className="mx-auto max-w-[100rem] px-6 md:px-16 lg:px-24">
          <Revelar className="mb-2 flex justify-center">
            <Image
              src={impacto.mapa}
              alt="Nuestro impacto en números"
              width={900}
              height={700}
              sizes="(min-width: 768px) 700px, 100vw"
              className="h-auto w-full max-w-3xl"
            />
          </Revelar>
          <div className="mb-14 flex items-center justify-center gap-4 text-primary">
            <span className="h-0.5 w-12 bg-current" aria-hidden="true" />
            <p className="font-heading text-4xl font-bold tracking-widest">{impacto.anioCifras}</p>
            <span className="h-0.5 w-12 bg-current" aria-hidden="true" />
          </div>
          <dl className="grid grid-cols-2 gap-12 md:grid-cols-4">
            {impacto.cifras.map((c, i) => (
              <Revelar key={c.texto} retraso={i * 100} className="flex flex-col-reverse justify-end text-center">
                <dt className="font-paragraph text-lg text-secondary-foreground md:text-xl">{c.texto}</dt>
                <dd className={`mb-4 flex items-center justify-center gap-2 font-heading text-5xl md:text-6xl ${coloresCifras[i % coloresCifras.length]}`}>
                  <IconoImpacto tipo={c.icono} className="size-9 shrink-0 -rotate-6 md:size-11" />
                  <span>{c.valor}</span>
                </dd>
              </Revelar>
            ))}
          </dl>
        </div>
      </section>

      <section id="proyectos-2026" className="w-full scroll-mt-24 bg-secondary/5 py-20 md:py-28">
        <div className="mx-auto max-w-[100rem] px-6 md:px-16 lg:px-24">
          <Revelar className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="font-heading text-4xl font-semibold uppercase tracking-wide text-foreground md:text-5xl">En acción</h2>
            <div className="my-5 flex items-center justify-center gap-4 text-primary" aria-label="2026">
              <span className="h-0.5 w-12 bg-current" aria-hidden="true" />
              <span className="font-heading text-3xl font-bold tracking-widest md:text-4xl">2026</span>
              <span className="h-0.5 w-12 bg-current" aria-hidden="true" />
            </div>
            <p className="font-paragraph text-base text-foreground/75 md:text-lg">
              Seis iniciativas que muestran el trabajo detrás de nuestras cifras: aprendizaje, creación y comunidad en distintos territorios.
            </p>
          </Revelar>
          <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {impacto.iniciativas.map((iniciativa, i) => (
              <Revelar
                as="li"
                key={iniciativa.nombre}
                retraso={(i % 3) * 100}
                className="flex h-full flex-col rounded-3xl border border-primary/15 bg-background p-6 shadow-sm"
              >
                <div className="flex items-center gap-5">
                  <div
                    role="img"
                    aria-label={iniciativa.fotoAlt}
                    className="size-[122px] shrink-0 rounded-2xl bg-no-repeat"
                    style={{
                      backgroundImage: 'url(/img/impacto/experiencia-2026.webp)',
                      backgroundSize: '1000px 516px',
                      backgroundPosition: `-${iniciativa.fotoX}px -97px`,
                    }}
                  />
                  <div className="min-w-0 text-primary">
                    <span className="block font-heading text-5xl leading-none md:text-6xl">{iniciativa.cifra}</span>
                    <span className="mt-2 block font-paragraph text-sm font-semibold">{iniciativa.unidad}</span>
                  </div>
                </div>
                <div className="mt-6 border-t border-primary/15 pt-5">
                  <p className={`mb-3 inline-flex rounded-full px-3 py-1 font-paragraph text-xs font-bold uppercase tracking-wide ${coloresPrograma[iniciativa.programa]}`}>
                    {iniciativa.programa}
                  </p>
                  <h3 className="font-heading text-xl leading-tight text-foreground md:text-2xl">{iniciativa.nombre}</h3>
                  <span className="mt-3 block h-0.5 w-12 bg-primary" aria-hidden="true" />
                  <p className="mt-4 font-paragraph text-sm leading-relaxed text-foreground/75">{iniciativa.descripcion}</p>
                </div>
                <div className="mt-auto pt-6 font-paragraph text-sm">
                  <p className="font-semibold text-primary">{iniciativa.entidad}</p>
                  <p className="mt-1 text-foreground/65">{iniciativa.lugar} · {iniciativa.duracion}</p>
                </div>
              </Revelar>
            ))}
          </ul>
        </div>
      </section>

      <section className="w-full bg-cover bg-center bg-no-repeat py-24 md:py-32" style={{ backgroundImage: 'url(/img/impacto/fondo-donde.png)' }}>
        <div className="mx-auto max-w-[100rem] px-6 md:px-16 lg:px-24">
          <Revelar className="mb-16 text-center">
            <h2 className="mb-6 font-heading text-4xl text-foreground md:text-5xl">{impacto.tituloDonde}</h2>
            <p className="mx-auto max-w-3xl font-paragraph text-base text-foreground/80">{impacto.subtituloDonde}</p>
          </Revelar>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {impacto.lugares.map((l, i) => (
              <Revelar
                as="li"
                key={l.nombre}
                retraso={i * 100}
                className="flex flex-col items-center rounded-2xl border-2 border-foreground/10 bg-background p-6 text-center transition-colors hover:border-primary"
              >
                <span className="mb-4 flex size-12 items-center justify-center rounded-full bg-groc text-white">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mb-2 font-heading text-lg text-foreground md:text-xl">{l.nombre}</h3>
                <p className="font-paragraph text-sm text-foreground/80">{l.texto}</p>
              </Revelar>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative w-full overflow-hidden px-6 py-24 md:px-16 md:py-32 lg:px-24">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 to-secondary/5" />
        <Revelar className="relative z-10 mb-20 text-center">
          <p className="mb-4 font-paragraph text-sm font-bold uppercase tracking-widest text-destructive">
            {impacto.antetituloTestimonios}
          </p>
          <h2 className="mb-6 font-heading text-4xl leading-tight text-foreground md:text-6xl lg:text-7xl">
            {impacto.tituloTestimonios}
          </h2>
          <p className="mx-auto max-w-4xl font-paragraph text-base text-foreground/70 md:text-lg">{impacto.subtituloTestimonios}</p>
        </Revelar>
        <ul className="mx-auto grid max-w-[100rem] grid-cols-1 gap-8 md:grid-cols-2">
          {impacto.testimonios.map((t, i) => (
            <Revelar
              as="li"
              key={t.nombre}
              retraso={(i % 2) * 120}
              className="relative flex flex-col overflow-hidden rounded-2xl border-2 border-transparent bg-primary-foreground bg-cover bg-center p-8 shadow-xl hover:border-primary/50 hover:shadow-2xl md:p-10 lg:p-12"
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: 'url(/img/impacto/fondo-testimonios.png)' }}
                aria-hidden="true"
              />
              <figure className="relative z-10 flex h-full flex-col">
                <figcaption className="mb-6 flex flex-col items-center text-center">
                  <span
                    className={`mb-4 flex size-12 shrink-0 items-center justify-center rounded-full border-4 border-white shadow-lg ${fondosIniciales[i % fondosIniciales.length]}`}
                  >
                    <span className="font-heading text-lg font-bold text-foreground">{iniciales(t.nombre)}</span>
                  </span>
                  <span className="font-heading text-sm font-bold text-foreground">{t.nombre}</span>
                  <span className="font-paragraph text-xs text-foreground/60">{t.rol}</span>
                </figcaption>
                <div className="mb-6 h-0.5 w-full rounded-full bg-gradient-to-r from-primary to-secondary" />
                <blockquote className="flex-grow text-center font-paragraph text-sm leading-relaxed text-foreground/80">
                  <span className="mr-1 align-text-bottom font-serif text-5xl font-bold leading-none text-primary/40">“</span>
                  {t.texto}
                </blockquote>
              </figure>
            </Revelar>
          ))}
        </ul>
      </section>

      <Colaboradores />
    </>
  )
}
