import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Heart } from 'lucide-react'
import { Antetitulo } from '@/components/antetitulo'
import { Colaboradores } from '@/components/colaboradores'
import { Revelar } from '@/components/revelar'
import { inicio } from '@/content/inicio'

const contenedor = 'mx-auto max-w-[120rem] px-6 md:px-12 lg:px-24'

export default function Inicio() {
  const { hero, quienes, modeloDual, innovacion, seParte, apoya } = inicio

  return (
    <>
      {/* Hero */}
      <section className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden bg-foreground pb-12 pt-40">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image src={hero.imagen} alt="" fill priority sizes="100vw" className="object-cover" />
        </div>
        <div className={`relative z-10 w-full py-12 ${contenedor}`}>
          <div className="mx-auto max-w-5xl animate-aparecer py-0.5 text-center">
            <Antetitulo className="my-0.5">{hero.antetitulo}</Antetitulo>
            <h1 className="px-4 py-6 text-center font-heading text-3xl font-bold leading-[1.15] text-secondary-foreground sm:px-12 lg:text-5xl xl:text-6xl">
              {hero.titulo}
            </h1>
            <div className="relative mx-auto -mt-2 mb-12 max-w-2xl">
              <div className="relative flex justify-center px-8 py-6 md:px-12 md:py-8">
                <p className="m-0 max-w-2xl text-center font-helvetica-neue-light text-base leading-relaxed text-secondary-foreground md:text-lg">
                  {hero.texto}
                </p>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
              {[
                { texto: 'Colabora con nosotros', href: '/colabora' },
                { texto: 'Conoce nuestros proyectos', href: '/programas' },
              ].map((b) => (
                <Link
                  key={b.href}
                  href={b.href}
                  className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-background px-8 py-4 font-paragraph font-medium transition-all hover:scale-105"
                >
                  <span className="relative z-10 flex items-center gap-2 text-destructive transition-colors group-hover:text-secondary-foreground">
                    {b.texto}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quiénes somos */}
      <section className="relative w-full overflow-hidden bg-background py-32 md:py-48">
        <div className="absolute inset-0 z-0">
          <Image src="/img/inicio/fondo-quienes.png" alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-background" />
        </div>
        <div className="pointer-events-none absolute right-0 top-0 z-10 size-48 opacity-80 md:size-64">
          <Image src="/img/inicio/decorativo.png" alt="" fill sizes="256px" className="object-contain" />
        </div>
        <div className={`relative z-20 ${contenedor}`}>
          <Revelar className="mb-16 flex justify-center">
            <Image
              src={quienes.imagen}
              alt="Quiénes somos"
              width={2240}
              height={226}
              sizes="(min-width: 896px) 896px, 100vw"
              className="h-auto w-full max-w-4xl"
            />
          </Revelar>
          <div className="mb-16 flex justify-center">
            <div className="flex max-w-2xl flex-col items-center text-center">
              {quienes.parrafos.map((p, i) => (
                <p key={i} className={`text-justify font-heading text-base font-normal ${i ? 'mt-6' : ''}`}>
                  {p}
                </p>
              ))}
              <p className="mt-10 pt-10 text-center font-helvetica-neue-italic text-2xl font-bold text-foreground md:text-lg">
                “{quienes.cita}”.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Modelo dual + innovación */}
      <section
        className="fondo-fijo relative w-full overflow-hidden border-y border-foreground/10 bg-background py-[50px]"
        style={{ backgroundImage: 'url(/img/inicio/fondo-modelo-dual.png)' }}
      >
        <div className={`relative z-10 pt-24 ${contenedor}`}>
          <Revelar className="mb-20 text-center">
            <Antetitulo className="mb-4">{modeloDual.antetitulo}</Antetitulo>
            <h2 className="mb-6 font-heading text-5xl text-secondary-foreground">{modeloDual.titulo}</h2>
            <p className="mx-auto max-w-3xl font-paragraph text-lg font-bold text-secondary-foreground md:text-base">
              {modeloDual.subtitulo}
            </p>
          </Revelar>

          <div className="mb-24 grid gap-12 pt-24 md:gap-16 lg:grid-cols-2 lg:px-24">
            {modeloDual.lineas.map((l, i) => {
              const color = i ? 'text-secondary' : 'text-destructive'
              const punto = i ? 'bg-secondary' : 'bg-destructive'
              return (
                <Revelar
                  key={l.titulo}
                  desplazamiento={50}
                  retraso={i * 150}
                  className="group relative overflow-hidden rounded-3xl border border-foreground/10 bg-background p-8 shadow-xl md:p-12"
                >
                  {!i && (
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/10 opacity-30 transition-opacity duration-500 group-hover:opacity-50" />
                  )}
                  <div className="relative z-10 flex h-full flex-col">
                    <h3 className={`mb-6 font-heading text-4xl leading-tight md:text-5xl ${color}`}>{l.titulo}</h3>
                    <div className="mb-8 flex-grow space-y-6">
                      {l.parrafos.map((p) => (
                        <p key={p.slice(0, 24)} className="font-paragraph text-base text-foreground/80">
                          {p}
                        </p>
                      ))}
                    </div>
                    <div className={`border-t pt-8 ${i ? 'border-secondary/20' : 'border-primary/20'}`}>
                      <p className="mb-6 font-paragraph text-base italic leading-relaxed text-foreground/70">{l.cita}</p>
                      <ul className="space-y-3">
                        {l.puntos.map((pt) => (
                          <li key={pt} className="flex items-start gap-3">
                            <span className={`mt-2 size-2.5 shrink-0 rounded-full ${punto}`} aria-hidden="true" />
                            <span className="font-paragraph text-base text-foreground/80">{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Revelar>
              )
            })}
          </div>

          <Revelar className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-foreground/10 bg-background px-6 pb-12 pt-24 text-center md:px-12">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-30" />
            <div className="relative z-10 mx-auto max-w-5xl">
              <p className="mb-6 font-paragraph text-sm font-semibold uppercase tracking-widest text-destructive">
                Fundación Masara
              </p>
              <h2 className="mb-6 font-heading text-5xl text-foreground">{innovacion.titulo}</h2>
              <p className="mx-auto mb-10 max-w-3xl font-paragraph text-lg font-bold leading-relaxed text-foreground/70 md:text-base">
                {innovacion.texto}
              </p>
              <div className="grid gap-8 border-t border-foreground/10 pt-10 md:grid-cols-3">
                {innovacion.ejes.map((e, i) => (
                  <div key={e.nombre} className="flex flex-col items-center">
                    <Image src={e.icono} alt="" width={40} height={40} className="mb-4 size-10 object-contain" />
                    <h3 className={`mb-2 font-heading text-xl md:text-2xl ${['text-blau', 'text-secondary', 'text-groc'][i]}`}>
                      {e.nombre}
                    </h3>
                    <p className="text-center font-paragraph text-sm text-foreground/60">{e.texto}</p>
                  </div>
                ))}
              </div>
            </div>
          </Revelar>
        </div>
      </section>

      {/* Sé parte del cambio */}
      <section
        className="fondo-fijo flex w-full items-center justify-center bg-background py-24 md:py-32"
        style={{ backgroundImage: 'url(/img/inicio/fondo-se-parte.png)' }}
      >
        <div className={`relative w-full ${contenedor}`}>
          <Revelar className="mb-20 text-center">
            <h2 className="mb-6 font-heading text-4xl text-foreground md:text-5xl">{seParte.titulo}</h2>
            <p className="mx-auto max-w-2xl font-paragraph text-base font-normal text-foreground/70">{seParte.subtitulo}</p>
          </Revelar>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {seParte.opciones.map((o, i) => (
              <Revelar key={o.titulo} desplazamiento={30} retraso={i * 100} className="h-full">
                <Link
                  href={o.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-foreground/10 bg-background p-10 transition-colors duration-300 hover:border-primary"
                >
                  <div className="absolute left-0 top-0 h-1 w-full origin-left scale-x-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  <h3 className="mb-4 mt-4 font-heading text-3xl text-primary">{o.titulo}</h3>
                  <p className="mb-12 flex-grow font-paragraph text-sm text-foreground/70">{o.texto}</p>
                  <span className="inline-flex items-center justify-between font-paragraph font-semibold text-foreground transition-colors group-hover:text-primary">
                    <span className="text-sm">Descubrir más</span>
                    <span className="flex size-10 items-center justify-center rounded-full border border-foreground/20 transition-all group-hover:border-primary group-hover:bg-primary/5">
                      <ArrowUpRight className="size-5" aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </Revelar>
            ))}
          </div>
        </div>
      </section>

      {/* Apoya nuestra misión */}
      <section
        className="flex w-full items-center justify-center border-y border-foreground/10 bg-cover bg-center bg-no-repeat py-[35px]"
        style={{ backgroundImage: 'url(/img/inicio/fondo-apoya.png)' }}
      >
        <div className={`w-full ${contenedor}`}>
          <Revelar className="mb-16 text-center">
            <h2 className="mb-4 font-heading text-3xl text-secondary-foreground md:text-5xl">{apoya.titulo}</h2>
            <p className="mx-auto max-w-2xl font-paragraph text-lg font-normal text-secondary-foreground">{apoya.subtitulo}</p>
          </Revelar>
          <div className="mx-auto grid max-w-2xl gap-6 md:grid-cols-2">
            {[
              {
                titulo: 'Bizum',
                texto: 'Consulta cómo colaborar a través de Bizum.',
                nota: 'Contacta con nosotros para confirmar los datos',
                img: '/img/donar/qr-bizum.png',
                alt: 'Ilustración de un teléfono móvil',
              },
              {
                titulo: 'Transferencia bancaria',
                texto: 'Realiza una transferencia directa a nuestra cuenta.',
                nota: 'Contacta con nosotros para los datos',
                img: '/img/donar/transferencia.png',
                alt: 'Transferencia bancaria',
              },
            ].map((c, i) => (
              <Revelar
                key={c.titulo}
                retraso={i * 150}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border-2 border-primary bg-background p-6 shadow-[inset_0px_0px_4px_0px_#bfbfbf] transition-all duration-300 md:p-8"
              >
                <div className="absolute right-0 top-0 size-24 -translate-y-1/2 translate-x-1/2 rounded-full bg-primary/5 blur-2xl transition-colors duration-700 group-hover:bg-primary/10" />
                <div className="mb-6 flex h-24 items-center">
                  <Image src={c.img} alt={c.alt} width={200} height={200} className="h-full w-auto object-contain" />
                </div>
                <h3 className="mb-3 font-heading text-2xl text-foreground md:text-xl">{c.titulo}</h3>
                <p className="mb-4 flex-grow font-paragraph text-sm text-foreground/70">{c.texto}</p>
                <p className="mb-6 font-paragraph text-xs text-foreground/50">{c.nota}</p>
                <Link
                  href="/donaciones"
                  className="inline-flex w-full items-center justify-center rounded-full bg-groc px-6 py-2.5 font-paragraph text-sm font-semibold text-primary-foreground transition-transform duration-300 hover:scale-105 group-hover:shadow-lg"
                >
                  <Heart className="mr-2 size-3.5" aria-hidden="true" />
                  Donar ahora
                </Link>
              </Revelar>
            ))}
          </div>
        </div>
      </section>

      <Colaboradores />
    </>
  )
}
