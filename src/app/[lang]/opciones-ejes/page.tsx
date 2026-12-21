import type { CSSProperties, ReactNode } from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import * as es from '@/content/inicio'
import * as ca from '@/content/ca/inicio'
import * as en from '@/content/en/inicio'
import { TextoVivo, TituloVivo } from '@/components/titulo-vivo'
import { elegir, idiomaDe } from '@/lib/idioma'
import css from './opciones.module.css'

// PÁGINA TEMPORAL: opciones para Arte, Conciencia y Regeneración sin botones de costura. Se borra al elegir.
export const metadata: Metadata = { title: 'Opciones: Arte, Conciencia y Regeneración', robots: { index: false, follow: false } }

const colores = ['var(--color-accent)', 'var(--color-blau)', 'var(--color-verde-oscuro)']
const color = (i: number) => ({ '--c': colores[i] }) as CSSProperties

// Pincel, cabeza con corazón y brote, a trazo
const simbolos = [
  <g key="arte">
    <path d="M27 31C34 21 43 11 50 7c4-2 8 2 6 6-4 8-13 17-22 25z" />
    <path d="M27 31c-8 0-12 5-13 12-1 6-4 9-8 10 10 5 26 2 28-15" />
  </g>,
  <g key="conciencia">
    <path d="M22 58V47C11 42 8 31 11 22 15 10 28 5 39 9c10 3 14 12 13 20l5 9-6 2v6c0 3-3 4-6 4h-5v8" />
    <path d="M31 36c-8-5-11-9-9-14 2-4 7-3 9 1 2-4 7-5 9-1 2 5-1 9-9 14z" />
  </g>,
  <g key="regeneracion">
    <path d="M32 57c-1-11 0-19 0-29" />
    <path d="M32 38c-12 1-20-6-21-18 13-1 21 6 21 18zM32 28c0-12 8-19 21-19 1 12-7 20-21 19z" />
    <path d="M14 57c11-3 25-3 36 0" />
  </g>,
]
const Simbolo = ({ i }: { i: number }) => (
  <svg viewBox="0 0 64 64" className={css.simbolo} aria-hidden="true">
    {simbolos[i]}
  </svg>
)

// Opción 6: brote, planta y árbol sobre el mismo suelo
const crece = [
  <g key="semilla">
    <path d="M150 178c-22-2-30-20-22-36 14 2 26 14 22 36z" className={css.lleno} />
    <path d="M150 178c0-22 2-34 12-46" />
    <path d="M162 132c2-16 14-24 30-22 0 16-12 26-30 22z" className={css.lleno} />
  </g>,
  <g key="planta">
    <path d="M150 178c-3-40 3-70 0-112" />
    <path d="M150 150c-26 2-42-10-44-32 26-2 42 10 44 32z" className={css.lleno} />
    <path d="M150 126c2-24 18-36 44-34 0 22-18 36-44 34z" className={css.lleno} />
    <path d="M150 98c-20 0-32-12-32-30 20 0 32 12 32 30z" className={css.lleno} />
    <path d="M150 68c0-16 10-28 26-30 2 18-8 30-26 30z" className={css.lleno} />
  </g>,
  <g key="arbol">
    <path d="M142 178c6-28 4-50 6-84M160 178c-6-28-6-50-6-84M150 122c-12-10-24-14-36-24M154 112c10-12 24-16 34-28" />
    <path d="M96 104c-22-6-24-34-4-42 0-24 28-36 46-22 14-20 46-16 52 8 24 0 34 30 16 44-6 18-30 22-42 10-16 14-34 12-42 0-8 8-18 8-26 2z" className={css.lleno} />
  </g>,
]

const fotos = [
  { src: '/img/programas/crear-para-sanar.png', pos: '50% 60%' },
  { src: '/img/programas/territorio-creativo.png', pos: '40% 50%' },
  { src: '/img/programas/masara-lab.png', pos: '50% 60%' },
]

export default async function OpcionesEjes(props: PageProps<'/[lang]'>) {
  const lang = await idiomaDe(props.params)
  const { innovacion } = elegir(lang, { es, ca, en }).inicio
  const ejes = innovacion.ejes

  const opciones: { nombre: string; idea: string; contenido: ReactNode }[] = [
    {
      nombre: 'Manchas de pintura',
      idea: 'Tres manchas de color con un dibujo sencillo dentro. La más parecida a lo que hay ahora.',
      contenido: (
        <ul className={css.tres}>
          {ejes.map((e, i) => (
            <li key={e.nombre} style={color(i)} className={css.centrado}>
              <span className={`${css.mancha} ${css[`mancha${i}`]}`}><Simbolo i={i} /></span>
              <h3>{e.nombre}</h3>
              <p>{e.texto}</p>
            </li>
          ))}
        </ul>
      ),
    },
    {
      nombre: 'El círculo a pincel del logo',
      idea: 'El mismo trazo redondo del símbolo de Masara, con un dibujo en cada uno.',
      contenido: (
        <ul className={css.tres}>
          {ejes.map((e, i) => (
            <li key={e.nombre} style={color(i)} className={css.centrado}>
              <span className={css.aro}><Simbolo i={i} /></span>
              <h3>{e.nombre}</h3>
              <p>{e.texto}</p>
            </li>
          ))}
        </ul>
      ),
    },
    {
      nombre: 'Tres círculos que se cruzan',
      idea: 'Sigue el dibujo de los dos círculos del Modelo Dual: las tres cosas van juntas.',
      contenido: (
        <ul className={css.cruce}>
          {ejes.map((e, i) => (
            <li key={e.nombre} style={color(i)}>
              <h3 className="mano">{e.nombre}</h3>
              <p>{e.texto}</p>
            </li>
          ))}
        </ul>
      ),
    },
    {
      nombre: 'Solo palabras grandes',
      idea: 'Sin dibujos: las tres palabras muy grandes con las letras de la marca.',
      contenido: (
        <ul className={css.palabras}>
          {ejes.map((e, i) => (
            <li key={e.nombre} style={color(i)}>
              <h3>{e.nombre}</h3>
              <p>{e.texto}</p>
            </li>
          ))}
        </ul>
      ),
    },
    {
      nombre: 'Con fotos',
      idea: 'Personas y gestos. Las fotos son de prueba, ya están en la web: se pueden cambiar por otras vuestras.',
      contenido: (
        <ul className={css.fotos}>
          {ejes.map((e, i) => (
            <li key={e.nombre} style={color(i)}>
              <div className={css.foto}>
                <Image src={fotos[i].src} alt="" fill sizes="(min-width: 640px) 33vw, 100vw" style={{ objectFit: 'cover', objectPosition: fotos[i].pos }} />
              </div>
              <div className={css.pie}>
                <h3>{e.nombre}</h3>
                <p>{e.texto}</p>
              </div>
            </li>
          ))}
        </ul>
      ),
    },
    {
      nombre: 'Un brote que crece',
      idea: 'Brote, planta y árbol sobre el mismo suelo: el cambio que va creciendo.',
      contenido: (
        <ul className={css.crece}>
          {ejes.map((e, i) => (
            <li key={e.nombre} style={color(i)} className={css.centrado}>
              <svg viewBox="0 0 300 190" aria-hidden="true">
                {crece[i]}
                <path d="M0 180c60-5 90 3 150 0s90-4 150 0" className={css.suelo} />
              </svg>
              <h3>{e.nombre}</h3>
              <p>{e.texto}</p>
            </li>
          ))}
        </ul>
      ),
    },
  ]

  return (
    <>
      <nav className={css.indice} aria-label="Opciones">
        {opciones.map((o, n) => (
          <a key={o.nombre} href={`#opcion-${n + 1}`}>{n + 1}</a>
        ))}
      </nav>
      {opciones.map((o, n) => (
        <section key={o.nombre} id={`opcion-${n + 1}`} className={css.opcion}>
          <div className="container">
            <p className={css.etiqueta}><strong>Opción {n + 1}. {o.nombre}.</strong> {o.idea}</p>
            <div className="flex max-w-[48rem] flex-col gap-md">
              <h2><TituloVivo texto={innovacion.titulo} /></h2>
              <p className="lead text-ink-2"><TextoVivo texto={innovacion.texto} /></p>
            </div>
            {o.contenido}
          </div>
        </section>
      ))}
    </>
  )
}
