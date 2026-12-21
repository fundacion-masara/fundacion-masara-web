import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from '@/components/enlace'
import { inicio } from '@/content/inicio'
import { quienesSomos } from '@/content/quienes-somos'
import css from './opciones.module.css'

// PÁGINA TEMPORAL (solo en castellano): cómo diferenciar la presentación de Inicio y la de Quiénes Somos. Se borra al elegir.
export const metadata: Metadata = { title: 'Opciones: Inicio y Quiénes Somos', robots: { index: false, follow: false } }

const { hero, quienes } = inicio
const partes = quienesSomos.texto.split(/(?<=\.)\s+/)
const [que, quien, creemos] = [partes[0], partes.slice(1, -1).join(' '), partes[partes.length - 1]]

// Los colectivos de la frase, cada uno en un color de la marca
const tonos: Record<string, string> = { mujeres: css.granate, niñas: css.azul, niños: css.verde, jóvenes: css.teja, 'personas mayores': css.granate }
const enColor = hero.texto.split(/(mujeres|niñas|niños|jóvenes|personas mayores)/).map((p, i) => (tonos[p] ? <span key={i} className={tonos[p]}>{p}</span> : p))

const Rotulo = () => <Image src={quienes.rotulo} alt={quienes.titulo} width={2240} height={226} sizes="100vw" className="h-auto w-full" />
const Conoce = ({ claro = false }: { claro?: boolean }) => (
  <Link href="/quienes-somos" className={`boton ${claro ? 'boton--claro' : ''}`}>Conoce la Fundación</Link>
)
const Opcion = ({ n, nombre, idea, children }: { n: string; nombre: string; idea: string; children: ReactNode }) => (
  <section id={n.toLowerCase()} className={css.opcion}>
    <div className="container"><p className={css.etiqueta}><strong>{n}. {nombre}.</strong> {idea}</p></div>
    {children}
  </section>
)

export default function OpcionesTextos() {
  return (
    <>
      <div className={`container ${css.grupo}`}><p>Para Inicio</p></div>

      <Opcion n="A1" nombre="Solo la frase, muy grande" idea="Inicio se queda con una idea y un botón. Los otros dos textos se quitan: Quiénes Somos ya cuenta esas ideas.">
        <div className="container">
          <Rotulo />
          <p className={css.frase}>{enColor}</p>
          <div className="mt-xl"><Conoce /></div>
        </div>
      </Opcion>

      <Opcion n="A2" nombre="Franja de color" idea="La frase y quiénes somos, sobre azul. «En qué creemos» se queda solo en Quiénes Somos.">
        <div className="container"><Rotulo /></div>
        <div className={css.franja}>
          <div className="container grid gap-xl lg:grid-cols-12 lg:gap-2xl">
            <p className={`${css.franjaFrase} lg:col-span-7`}>{hero.texto}</p>
            <div className="flex flex-col items-start justify-between gap-lg lg:col-span-5">
              <p className={css.texto}>{quienes.parrafos[0]}</p>
              <Conoce claro />
            </div>
          </div>
        </div>
      </Opcion>

      <Opcion n="A3" nombre="Dos bloques de color" idea="Mantiene todos los textos de ahora, con otra forma.">
        <div className="container">
          <Rotulo />
          <p className="lead mx-auto mt-2xl max-w-[44ch] text-center text-2xl text-ink">{hero.texto}</p>
          <div className={css.bloques}>
            <div className={css.fondoGranate}><h3>Quiénes somos</h3><p>{quienes.parrafos[0]}</p></div>
            <div className={css.fondoVerde}><h3>En qué creemos</h3><p>{quienes.parrafos[1]}</p></div>
          </div>
          <div className="mt-xl flex justify-center"><Conoce /></div>
        </div>
      </Opcion>

      <div className={`container ${css.grupo}`}><p>Para Quiénes Somos</p></div>

      <Opcion n="B1" nombre="Tres preguntas" idea="Qué hacemos, con quién y en qué creemos, una debajo de otra y con letra grande.">
        <div className="container">
          <dl className={css.filas}>
            <div><dt className={css.teja}>Qué hacemos</dt><dd>{que}</dd></div>
            <div><dt className={css.granate}>Con quién trabajamos</dt><dd>{quien}</dd></div>
            <div><dt className={css.azul}>En qué creemos</dt><dd>{creemos}</dd></div>
          </dl>
        </div>
      </Opcion>

      <Opcion n="B2" nombre="Foto y frase a pincel" idea="Una foto junto al texto, y lo que creéis destacado a mano sobre la acuarela. La foto es de prueba.">
        <div className="container grid items-center gap-xl lg:grid-cols-2 lg:gap-2xl">
          <div className={css.foto}>
            <Image src="/img/programas/detalle-red-karuna.png" alt="Una mano apoyada en el hombro de otra persona, en gesto de apoyo" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <p className="font-subtitulo text-2xl leading-snug text-ink md:text-3xl">{que}</p>
            <h3 className={`mt-xl text-2xl ${css.granate}`}>Con quién trabajamos</h3>
            <p className={`mt-sm ${css.texto}`}>{quien}</p>
          </div>
        </div>
        <div className={css.acuarela}>
          <div className="container">
            <h3 className="text-2xl">En qué creemos</h3>
            <p className={`mano ${css.creemos}`}>{creemos}</p>
          </div>
        </div>
      </Opcion>
    </>
  )
}
