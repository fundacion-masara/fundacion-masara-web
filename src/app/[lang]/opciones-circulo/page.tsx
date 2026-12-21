import type { CSSProperties, ReactNode } from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import * as es from '@/content/inicio'
import * as ca from '@/content/ca/inicio'
import * as en from '@/content/en/inicio'
import { TextoVivo, TituloVivo } from '@/components/titulo-vivo'
import { elegir, idiomaDe } from '@/lib/idioma'
import css from './opciones.module.css'

// PÁGINA TEMPORAL: variantes de la opción 2 (el círculo a pincel del logo). Se borra al elegir.
export const metadata: Metadata = { title: 'Opciones 2A a 2F: el círculo a pincel', robots: { index: false, follow: false } }

const colores = ['var(--color-accent)', 'var(--color-blau)', 'var(--color-verde-oscuro)']
const vars = (i: number) => ({ '--c': colores[i], '--giro': `${i * 120}deg` }) as CSSProperties

// A trazo
const linea = [
  <path key="a" d="M27 31C34 21 43 11 50 7c4-2 8 2 6 6-4 8-13 17-22 25zM27 31c-8 0-12 5-13 12-1 6-4 9-8 10 10 5 26 2 28-15" />,
  <path key="c" d="M22 58V47C11 42 8 31 11 22 15 10 28 5 39 9c10 3 14 12 13 20l5 9-6 2v6c0 3-3 4-6 4h-5v8M31 36c-8-5-11-9-9-14 2-4 7-3 9 1 2-4 7-5 9-1 2 5-1 9-9 14z" />,
  <path key="r" d="M32 57c-1-11 0-19 0-29M32 38c-12 1-20-6-21-18 13-1 21 6 21 18zM32 28c0-12 8-19 21-19 1 12-7 20-21 19zM14 57c11-3 25-3 36 0" />,
]
// En silueta, como las dos figuras del logo
const silueta = [
  <g key="a">
    <path d="M29 29C35 19 44 10 51 6c4-2 8 2 6 6-4 8-12 17-21 24z" />
    <path d="M26 32c-8 0-12 5-13 12-1 6-4 9-8 10 11 5 27 2 28-15z" />
  </g>,
  <path key="c" fillRule="evenodd" d="M20 59V47C9 42 6 31 9 21 14 9 28 4 40 8c10 3 14 12 13 20l6 10-6 2v7c0 3-3 4-6 4h-5v8zM31 37c-9-5-12-10-10-15 2-4 8-4 10 1 2-5 8-5 10-1 2 5-1 10-10 15z" />,
  <g key="r">
    <path d="M31 38C18 39 9 32 8 18c14-1 23 7 23 20zM33 29c0-13 8-21 23-21 1 14-8 22-23 21z" />
    <path d="M30.500 36h3.200l.6 19c6 0 12 .6 17 2-12 1.600-27 1.600-39 0 5-1.400 11-2 17.500-2z" />
  </g>,
]
const Linea = ({ i }: { i: number }) => <svg viewBox="0 0 64 64" className={css.linea} aria-hidden="true">{linea[i]}</svg>
const Silueta = ({ i }: { i: number }) => <svg viewBox="0 0 64 64" className={css.silueta} aria-hidden="true">{silueta[i]}</svg>

const fotos = [
  { src: '/img/programas/crear-para-sanar.png', pos: '45% 60%' },
  { src: '/img/programas/territorio-creativo.png', pos: '45% 50%' },
  { src: '/img/programas/masara-lab.png', pos: '20% 100%' },
]

export default async function OpcionesCirculo(props: PageProps<'/[lang]'>) {
  const { innovacion } = elegir(await idiomaDe(props.params), { es, ca, en }).inicio
  const lista = (clase: string, pinta: (e: { nombre: string; texto: string }, i: number) => ReactNode) => (
    <ul className={`${css.lista} ${clase}`}>
      {innovacion.ejes.map((e, i) => <li key={e.nombre} style={vars(i)}>{pinta(e, i)}</li>)}
    </ul>
  )

  const opciones: { n: string; nombre: string; idea: string; contenido: ReactNode }[] = [
    {
      n: '2A', nombre: 'Todo dentro del círculo', idea: 'Sin dibujo: la palabra a pincel y su texto, dentro de un círculo grande.',
      contenido: lista(css.grande, (e) => (
        <div className={css.aro}><div className={css.dentro}><h3 className="mano">{e.nombre}</h3><p>{e.texto}</p></div></div>
      )),
    },
    {
      n: '2B', nombre: 'Siluetas como las del logo', idea: 'El dibujo va relleno, igual que las dos figuras del símbolo de Masara.',
      contenido: lista('', (e, i) => (
        <><div className={css.aro}><Silueta i={i} /></div><h3 className="mano">{e.nombre}</h3><p>{e.texto}</p></>
      )),
    },
    {
      n: '2C', nombre: 'Círculos enlazados', idea: 'Los tres trazos se cruzan: las tres cosas van unidas.',
      contenido: lista(css.enlazados, (e, i) => (
        <><div className={css.aro}><Linea i={i} /></div><h3>{e.nombre}</h3><p>{e.texto}</p></>
      )),
    },
    {
      n: '2D', nombre: 'Círculo lleno de color', idea: 'Más fuerza: el trazo del logo rodea un círculo de color con el dibujo en claro.',
      contenido: lista(css.lleno, (e, i) => (
        <><div className={css.aro}><span className={css.disco}><Silueta i={i} /></span></div><h3>{e.nombre}</h3><p>{e.texto}</p></>
      )),
    },
    {
      n: '2E', nombre: 'El texto sale al señalar', idea: 'Como el Modelo Dual: se ve el dibujo y la palabra, y al poner el cursor (o tocar) sale el texto.',
      contenido: lista(`${css.grande} ${css.oculto}`, (e, i) => (
        <div className={css.aro} tabIndex={0}>
          <div className={`${css.dentro} ${css.frente}`}><Linea i={i} /><h3 className="mano">{e.nombre}</h3></div>
          <div className={`${css.dentro} ${css.detras}`}><p>{e.texto}</p></div>
        </div>
      )),
    },
    {
      n: '2F', nombre: 'Con fotos dentro', idea: 'Personas dentro del trazo del logo. Las fotos son de prueba: se pueden cambiar por otras vuestras.',
      contenido: lista(css.conFoto, (e, i) => (
        <>
          <div className={css.aro}>
            <span className={css.disco}><Image src={fotos[i].src} alt="" fill sizes="20rem" style={{ objectFit: 'cover', objectPosition: fotos[i].pos }} /></span>
          </div>
          <h3>{e.nombre}</h3><p>{e.texto}</p>
        </>
      )),
    },
  ]

  return (
    <>
      <nav className={css.indice} aria-label="Opciones">
        {opciones.map((o) => <a key={o.n} href={`#${o.n}`}>{o.n}</a>)}
      </nav>
      {opciones.map((o) => (
        <section key={o.n} id={o.n} className={css.opcion}>
          <div className="container">
            <p className={css.etiqueta}><strong>{o.n}. {o.nombre}.</strong> {o.idea}</p>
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
