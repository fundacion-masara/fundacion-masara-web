import type { Metadata } from 'next'
import Image from 'next/image'
import { CabeceraPagina } from '@/components/cabecera-pagina'
import { Colaboradores } from '@/components/colaboradores'
import { Revelar } from '@/components/revelar'
import * as es from '@/content/quienes-somos'
import * as ca from '@/content/ca/quienes-somos'
import * as en from '@/content/en/quienes-somos'
import { textos } from '@/content/textos'
import { elegir, idiomaDe } from '@/lib/idioma'
import { TextoVivo, TituloVivo } from '@/components/titulo-vivo'
import { Cruz } from '@/components/costura'

// Color de cada retal de valores (fondo y texto con contraste suficiente)
const retales = ['retal--rojo', 'retal--verde', 'retal--azul', 'retal--granate', 'retal--amarillo', 'retal--tinta']

export async function generateMetadata(props: PageProps<'/[lang]/quienes-somos'>): Promise<Metadata> {
  const t = textos(await idiomaDe(props.params)).quienes
  return { title: t.metaTitulo, description: t.metaDescripcion }
}

// Encuadre de cada retrato (qué parte de la foto se ve) y si el fondo blanco se funde con el papel.
const arriba = ['Lina Hernández Pareja', 'Sonia Marín', 'Dina Burlis', 'Tatiana González Martínez']
const sinFundir = ['Alba del Cid Sainz', 'Lourdes Soriano Samper']

export default async function QuienesSomos(props: PageProps<'/[lang]/quienes-somos'>) {
  const lang = await idiomaDe(props.params)
  const { equipo, equipoPresentacion, patronato, quienesSomos, transparencia, valores } = elegir(lang, { es, ca, en })
  const t = textos(lang).quienes
  // El texto de presentación partido en sus tres frases: qué hacemos, con quién, en qué creemos.
  const frases = quienesSomos.texto.split(/(?<=\.)\s+/)
  const presentacion = [frases[0], frases.slice(1, -1).join(' '), frases[frases.length - 1]]
  return (
    <>
      <CabeceraPagina
        titulo={quienesSomos.titulo}
        frase={quienesSomos.frase}
        foto={quienesSomos.foto}
        alt={quienesSomos.alt}
        nota={quienesSomos.nota}
      />

      {/* El texto de presentación en tres partes: la frase de qué hacemos, grande, y debajo
          con quién trabajamos y en qué creemos, cada una con su título */}
      <section className="w-full py-section-gap">
        <div className="container">
          <div className="grid items-center gap-xl md:grid-cols-[auto_minmax(0,1fr)] md:gap-2xl">
            <Image src="/img/marca/isotipo-rojo.png" alt="" width={480} height={457} className="isotipo h-auto w-24 md:w-32" />
            <p className="max-w-[38ch] font-subtitulo text-2xl leading-snug text-ink md:text-3xl"><TextoVivo texto={presentacion[0]} /></p>
          </div>
          <div className="mt-2xl grid gap-xl md:grid-cols-2 md:gap-2xl">
            <div className="border-t-2 border-dashed border-rule pt-lg">
              <h2 className="text-2xl text-granate"><TituloVivo texto={t.conQuien} /></h2>
              <p className="mt-sm text-ink-2"><TextoVivo texto={presentacion[1]} /></p>
            </div>
            <div className="border-t-2 border-dashed border-rule pt-lg">
              <h2 className="text-2xl text-blau"><TituloVivo texto={t.enQueCreemos} /></h2>
              <p className="mt-sm text-ink-2"><TextoVivo texto={presentacion[2]} /></p>
            </div>
          </div>
        </div>
      </section>

      {/* Valores: seis retales de colores */}
      <section id="valores" className="w-full bg-paper-2 py-section-gap">
        <div className="container">
          <h2><TituloVivo texto={t.valores} /></h2>
          {/* Seis retales de colores cosidos; al señalarlos se enderezan y enseñan su texto */}
          <ul className="mt-2xl grid gap-lg sm:grid-cols-2 lg:grid-cols-3">
            {valores.map((v, i) => (
              <li key={v.nombre} tabIndex={0} className={`retal ${retales[i % retales.length]}`}>
                <Cruz className="retal-cruz" />
                <h3 className="retal-nombre">{v.nombre}</h3>
                <p className="retal-texto">{v.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Equipo: cómo trabaja (título a un lado, texto al otro) y retratos limpios, nombre y cargo debajo */}
      <section id="equipo" className="w-full py-section-gap">
        <div className="container">
          <div className="grid gap-lg lg:grid-cols-12 lg:gap-2xl">
            <div className="lg:col-span-5">
              <p className="mb-sm font-subtitulo text-lg font-bold text-accent">{equipoPresentacion.antetitulo}</p>
              <h2><TituloVivo texto={equipoPresentacion.titulo} /></h2>
            </div>
            <div className="grid content-start gap-md text-ink-2 lg:col-span-7">
              {equipoPresentacion.parrafos.map((p) => (
                <p key={p.slice(0, 30)}><TextoVivo texto={p} /></p>
              ))}
            </div>
          </div>
          <ul className="mt-2xl grid grid-cols-2 gap-x-lg gap-y-xl md:grid-cols-3 lg:grid-cols-4">
            {equipo.map((p, i) => (
              <Revelar as="li" key={p.nombre} retraso={(i % 4) * 60}>
                <div className="foto relative aspect-[4/5] bg-paper-2">
                  <Image
                    src={p.foto}
                    alt={`${t.retrato} ${p.nombre}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                    className={`object-cover ${arriba.includes(p.nombre) ? 'object-top' : 'object-[50%_30%]'} ${
                      sinFundir.includes(p.nombre) ? '' : 'mix-blend-multiply'
                    }`}
                  />
                </div>
                <h3 className="mt-md text-lg"><TituloVivo texto={p.nombre} /></h3>
                <p className="mt-2xs text-sm text-ink-2">{p.cargo}</p>
              </Revelar>
            ))}
          </ul>
        </div>
      </section>

      {/* Patronato */}
      <section id="patronato" className="w-full border-t border-rule py-section-gap">
        <div className="container">
          <h2><TituloVivo texto={t.patronato} /></h2>
          <p className="lead mt-md text-ink-2">{patronato.texto}</p>
          {/* Las cinco personas del patronato en una fila (en móvil, de dos en dos) */}
          <ul className="mt-2xl grid grid-cols-2 gap-x-lg gap-y-xl sm:grid-cols-3 lg:grid-cols-5">
            {patronato.miembros.map((m) => (
              <li key={m.nombre}>
                <div className="foto relative aspect-[4/5]">
                  <Image src={m.foto} alt={`${t.retrato} ${m.nombre}`} fill sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 45vw" className="object-cover object-top" />
                </div>
                <h3 className="mt-md text-lg"><TituloVivo texto={m.nombre} /></h3>
                <p className="mt-2xs text-sm text-ink-2">{m.cargo}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Transparencia: los documentos en filas */}
      <section id="transparencia" className="w-full bg-ink py-section-gap text-paper">
        <div className="container grid gap-2xl lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-paper">{transparencia.titulo}</h2>
            <p className="mt-lg max-w-[44ch] text-paper-3">{transparencia.texto}</p>
            <a href={transparencia.documentosUrl} target="_blank" rel="noopener noreferrer" className="boton boton--claro mt-xl">
              {t.verDocumentos}
            </a>
          </div>
          <ul className="border-t border-paper/25 lg:col-span-6 lg:col-start-7">
            {transparencia.documentos.map((d) => {
              const contenido = (
                <>
                  <span className="font-subtitulo text-title font-bold text-paper">{d.nombre}</span>
                  <span className="text-paper-3">{d.texto}</span>
                  <span className={`text-sm ${d.url ? 'text-groc underline underline-offset-4' : 'text-paper-3'}`}>
                    {d.url ? t.abrir : t.proximamente}
                  </span>
                </>
              )
              return (
                <li key={d.nombre} className="border-b border-paper/25">
                  {d.url ? (
                    <a
                      href={d.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="grid gap-xs rounded-card py-lg transition-colors hover:bg-paper/5 active:bg-paper/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-groc"
                    >
                      {contenido}
                    </a>
                  ) : (
                    <div className="grid gap-xs py-lg">{contenido}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <Colaboradores lang={lang} />
    </>
  )
}
