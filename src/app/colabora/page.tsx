import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Building2, CircleCheck, Heart, Package, Star, Users } from 'lucide-react'
import { Colaboradores } from '@/components/colaboradores'
import { FormularioColabora } from '@/components/formularios'
import { Revelar } from '@/components/revelar'
import { colabora as c } from '@/content/colabora'

export const metadata: Metadata = {
  title: 'Colabora',
  description: 'Voluntariado, alianzas con empresas, centros educativos y entidades: súmate a la Fundación Masara Karuna.',
}

// En Wix estos botones no hacían nada; ahora llevan al formulario de inscripción.
const botonPrimario =
  'inline-block rounded-lg bg-primary px-8 py-3 font-paragraph text-sm font-semibold text-white transition-colors hover:bg-primary/90'

const iconosEmpresa = [Star, Package, Building2]

export default function Colabora() {
  return (
    <>
      <section className="relative h-96 w-full overflow-hidden">
        <Image src={c.imagen} alt="Colabora con nosotros - Voluntariado y alianzas" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="animate-aparecer px-4 text-center font-heading text-5xl font-bold text-white md:text-6xl">{c.titulo}</h1>
        </div>
      </section>

      <nav aria-label="Formas de colaborar" className="bg-background py-6">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-4 rounded-xl border border-foreground/10 bg-background px-4 py-4 shadow-lg md:py-6 lg:grid-cols-4 lg:py-8">
          {c.pestanas.map((p) => (
            <li key={p.id}>
              <a
                href={`#${p.id}`}
                className="block rounded-lg bg-white px-4 py-3 text-center font-paragraph text-base font-semibold text-secondary-foreground shadow-sm transition-all duration-300 hover:bg-groc hover:text-white"
              >
                {p.texto}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section
        id="voluntariado"
        className="fondo-fijo relative scroll-mt-24 bg-[#f1cd9480] px-4 py-20"
        style={{ backgroundImage: 'url(/img/colabora/fondo-voluntariado.png)' }}
      >
        <div className="mx-auto max-w-7xl">
          <Revelar className="mb-16 text-center">
            <h2 className="mb-4 font-heading text-4xl font-bold text-foreground md:text-5xl">Sé Voluntario</h2>
            <p className="mb-4 font-paragraph text-lg font-bold text-secondary-foreground">{c.voluntariado.titulo}</p>
            <p className="mx-auto max-w-2xl font-paragraph text-base text-foreground/70">{c.voluntariado.texto}</p>
          </Revelar>
          <ul className="mx-auto mb-12 grid max-w-3xl grid-cols-1 gap-8 md:grid-cols-2">
            {c.voluntariado.modalidades.map((m, i) => {
              const Icono = i ? Heart : Users
              return (
                <Revelar
                  as="li"
                  key={m.titulo}
                  retraso={i * 120}
                  className="rounded-xl border border-secondary/10 bg-background p-8 text-center transition-all duration-300 hover:border-primary/30 hover:shadow-xl"
                >
                  <div className="mb-6 flex justify-center">
                    <div className="rounded-full bg-groc/30 p-4">
                      <Icono className="size-8 text-foreground" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="mb-4 font-heading text-xl font-bold text-foreground">{m.titulo}</h3>
                  <p className="font-paragraph text-sm text-foreground/70">{m.texto}</p>
                </Revelar>
              )
            })}
          </ul>
          <div className="flex justify-center">
            <Link href="#inscripcion" className={botonPrimario}>
              Inscríbete como Voluntario →
            </Link>
          </div>
        </div>
      </section>

      <section id="empresas" className="scroll-mt-24 bg-[#c4d2ad] px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <Revelar className="mb-16 text-center">
            <h2 className="mb-4 font-heading text-4xl font-bold text-foreground md:text-5xl">Alianzas con Empresas</h2>
            <p className="mb-4 font-paragraph text-lg font-bold text-secondary-foreground">{c.empresas.titulo}</p>
            <p className="mx-auto max-w-2xl font-paragraph text-base text-foreground/70">{c.empresas.texto}</p>
          </Revelar>
          <ul className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {c.empresas.modalidades.map((m, i) => {
              const Icono = iconosEmpresa[i]
              return (
                <Revelar as="li" key={m.titulo} retraso={i * 120} className="rounded-lg bg-white p-8 text-center transition-shadow hover:shadow-lg">
                  <div className="mb-4 flex justify-center">
                    <Icono className="size-12 text-secondary" aria-hidden="true" />
                  </div>
                  <h3 className="mb-3 font-heading text-xl font-bold text-foreground">{m.titulo}</h3>
                  <p className="font-paragraph text-sm text-foreground/70">{m.texto}</p>
                </Revelar>
              )
            })}
          </ul>
          <div className="flex justify-center">
            <Link href="#inscripcion" className={botonPrimario}>
              Más Información →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-background bg-cover bg-center bg-no-repeat px-4 py-20" style={{ backgroundImage: 'url(/img/colabora/fondo-testimonios.png)' }}>
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-16 text-center font-heading text-4xl font-bold text-foreground">{c.testimonios.titulo}</h2>
          <ul className="grid grid-cols-1 gap-12 md:grid-cols-2">
            {c.testimonios.lista.map((t, i) => (
              <Revelar as="li" key={t.nombre} retraso={i * 120} className="text-center">
                <figure>
                  <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-background">
                    <span className="text-2xl font-bold text-primary">{t.nombre[0]}</span>
                  </div>
                  <blockquote className="mb-6 font-paragraph text-sm italic text-foreground/70">“{t.texto}”</blockquote>
                  <figcaption>
                    <span className="mb-1 block font-heading text-lg font-bold text-foreground">{t.nombre}</span>
                    <span className="font-paragraph text-xs text-primary">{t.rol}</span>
                  </figcaption>
                </figure>
              </Revelar>
            ))}
          </ul>
        </div>
      </section>

      <section id="centro-educativo" className="scroll-mt-24 bg-[#a4b6d4] px-4 py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2">
          <Revelar>
            <h2 className="mb-6 font-heading text-4xl font-bold text-foreground md:text-5xl">{c.centroEducativo.titulo}</h2>
            <p className="mb-8 font-paragraph text-base text-foreground/70">{c.centroEducativo.texto}</p>
            <ul className="mb-8 space-y-4">
              {c.centroEducativo.puntos.map((pt) => (
                <li key={pt} className="flex items-start gap-4">
                  <CircleCheck className="size-6 shrink-0 text-foreground" aria-hidden="true" />
                  <p className="font-paragraph text-sm text-foreground/80">{pt}</p>
                </li>
              ))}
            </ul>
            <Link href="#inscripcion" className={botonPrimario}>
              Más Información →
            </Link>
          </Revelar>
          <Revelar retraso={120} className="relative h-96 overflow-hidden rounded-lg">
            <Image src={c.centroEducativo.imagen} alt="Colaboración en centro educativo" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </Revelar>
        </div>
      </section>

      <section id="entidad" className="scroll-mt-24 bg-cover bg-center bg-no-repeat px-4 py-20" style={{ backgroundImage: 'url(/img/colabora/fondo-entidad.png)' }}>
        <Revelar className="mx-auto max-w-3xl">
          <h2 className="mb-6 font-heading text-4xl font-bold text-foreground md:text-5xl">{c.entidad.titulo}</h2>
          <div className="space-y-4 font-paragraph text-lg leading-relaxed text-foreground/80">
            <p className="font-semibold text-foreground">{c.entidad.subtitulo}</p>
            {c.entidad.parrafos.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <Link href="#inscripcion" className={`${botonPrimario} mt-8`}>
            Escríbenos →
          </Link>
        </Revelar>
      </section>

      {/* Nuevo: en Wix no había forma de inscribirse desde la web. */}
      <section id="inscripcion" className="scroll-mt-24 bg-background px-4 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <Revelar>
            <h2 className="mb-6 font-heading text-4xl font-bold text-foreground md:text-5xl">Súmate</h2>
            <p className="font-paragraph text-lg text-foreground/70">
              Cuéntanos cómo quieres colaborar y te escribiremos para conocernos. Sin compromiso.
            </p>
          </Revelar>
          <Revelar retraso={120} className="rounded-2xl border border-foreground/10 bg-white p-7 shadow-sm sm:p-10">
            <FormularioColabora />
          </Revelar>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#fffbf0] px-4 py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2">
          <Revelar>
            <h2 className="mb-6 font-heading text-4xl font-bold text-foreground md:text-5xl">{c.fiscal.titulo}</h2>
            <p className="mb-8 font-paragraph text-base text-foreground/70">{c.fiscal.texto}</p>
            <ul className="mb-8 space-y-4">
              {c.fiscal.puntos.map((pt) => (
                <li key={pt} className="flex items-start gap-3">
                  <CircleCheck className="size-6 shrink-0 text-primary" aria-hidden="true" />
                  <span className="font-paragraph text-sm text-foreground/80">{pt}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-4">
              <Link href="/donaciones" className={botonPrimario}>
                Donar Ahora →
              </Link>
              <Link
                href="/donaciones#ventajas"
                className="rounded-lg border-2 border-primary bg-white px-8 py-3 font-paragraph text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
              >
                Ver Más
              </Link>
            </div>
          </Revelar>
          <Revelar retraso={120} className="relative h-96 overflow-hidden rounded-lg">
            <Image src={c.fiscal.imagen} alt="Ventajas fiscales por donación" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </Revelar>
        </div>
      </section>

      <Colaboradores />
    </>
  )
}
