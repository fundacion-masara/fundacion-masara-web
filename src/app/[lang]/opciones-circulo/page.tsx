import type { CSSProperties } from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import * as es from '@/content/inicio'
import * as ca from '@/content/ca/inicio'
import * as en from '@/content/en/inicio'
import { colores, dibujos } from '@/components/ejes'
import { TextoVivo, TituloVivo } from '@/components/titulo-vivo'
import { elegir, idiomaDe } from '@/lib/idioma'
import css from './opciones.module.css'

// PÁGINA TEMPORAL: 2C + 2F, los círculos enlazados con fotos dentro. Se borra al elegir.
export const metadata: Metadata = { title: 'Opción 2C + 2F: círculos enlazados con fotos', robots: { index: false, follow: false } }

const fotos = [
  { src: '/img/programas/crear-para-sanar.png', pos: '45% 60%' },
  { src: '/img/programas/territorio-creativo.png', pos: '45% 50%' },
  { src: '/img/programas/masara-lab.png', pos: '20% 100%' },
]
const versiones = [
  { n: '1', nombre: 'Solo la foto', idea: 'Los tres trazos enlazados, con una foto dentro de cada uno. Las fotos son de prueba.', dibujo: false },
  { n: '2', nombre: 'La foto con el dibujo encima', idea: 'La foto teñida del color de cada círculo, con el dibujo en claro. Al señalarla se ve la foto normal.', dibujo: true },
]

export default async function OpcionesCirculo(props: PageProps<'/[lang]'>) {
  const { innovacion } = elegir(await idiomaDe(props.params), { es, ca, en }).inicio
  return versiones.map((v) => (
    <section key={v.n} className={css.opcion}>
      <div className="container">
        <p className={css.etiqueta}><strong>Versión {v.n}. {v.nombre}.</strong> {v.idea}</p>
        <div className="flex max-w-[48rem] flex-col gap-md">
          <h2><TituloVivo texto={innovacion.titulo} /></h2>
          <p className="lead text-ink-2"><TextoVivo texto={innovacion.texto} /></p>
        </div>
        <ul className="ejes">
          {innovacion.ejes.map((e, i) => (
            <li key={e.nombre} style={{ '--eje-color': colores[i], '--eje-giro': `${i * 120}deg` } as CSSProperties}>
              <div className="eje-aro">
                <span className={`${css.foto} ${v.dibujo ? css.tenida : ''}`}>
                  <Image src={fotos[i].src} alt="" fill sizes="22rem" style={{ objectFit: 'cover', objectPosition: fotos[i].pos }} />
                  {v.dibujo && <svg viewBox="0 0 64 64" aria-hidden="true"><path d={dibujos[i]} /></svg>}
                </span>
              </div>
              <h3 className="mt-lg text-3xl"><TituloVivo texto={e.nombre} /></h3>
              <p className="mt-xs max-w-[24ch] text-lg text-ink-2">{e.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  ))
}
