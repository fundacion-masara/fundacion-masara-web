import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from '@/components/enlace'
import { inicio } from '@/content/inicio'
import css from './opciones.module.css'

// PÁGINA TEMPORAL (solo en castellano): opciones para la presentación de Inicio. Se borra al elegir.
export const metadata: Metadata = { title: 'Opciones para Inicio', robots: { index: false, follow: false } }

const { hero, quienes } = inicio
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
    </>
  )
}
