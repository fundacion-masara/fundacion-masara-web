import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from '@/components/enlace'
import { inicio } from '@/content/inicio'
import css from './opciones.module.css'

// PÁGINA TEMPORAL (solo en castellano): opciones para la presentación de Inicio. Se borra al elegir.
export const metadata: Metadata = { title: 'Opciones para Inicio', robots: { index: false, follow: false } }

const { hero, quienes } = inicio
const [somos, creemos] = quienes.parrafos

const Rotulo = () => <Image src={quienes.rotulo} alt={quienes.titulo} width={2240} height={226} sizes="100vw" className="h-auto w-full" />
const Conoce = ({ claro = false }: { claro?: boolean }) => (
  <Link href="/quienes-somos" className={`boton ${claro ? 'boton--claro' : ''}`}>Conoce la Fundación</Link>
)
const Foto = ({ src, alt, className, pos = '50% 50%' }: { src: string; alt: string; className: string; pos?: string }) => (
  <div className={className}><Image src={src} alt={alt} fill sizes="(min-width: 900px) 60vw, 100vw" style={{ objectFit: 'cover', objectPosition: pos }} /></div>
)
const grupo = { src: '/img/programas/masara-lab.png', alt: 'Un grupo de personas mayores sentadas alrededor de una mesa mira una pantalla' }
const mano = { src: '/img/programas/territorio-creativo.png', alt: 'Una mano apoyada en el hombro de otra persona, en gesto de apoyo' }

const Opcion = ({ n, nombre, idea, children }: { n: string; nombre: string; idea: string; children: ReactNode }) => (
  <section id={n} className={css.opcion}>
    <div className="container">
      <p className={css.etiqueta}><strong>{n}. {nombre}.</strong> {idea}</p>
      <Rotulo />
      {children}
    </div>
  </section>
)

export default function OpcionesTextos() {
  return (
    <>
      <nav className={css.indice} aria-label="Opciones">
        {['A4', 'A5', 'A6', 'A7', 'A8', 'A9'].map((n) => <a key={n} href={`#${n}`}>{n}</a>)}
      </nav>

      <Opcion n="A4" nombre="Dos tarjetas suaves" idea="Colores claros, y el trazo del logo asomando por la esquina.">
        <p className={css.frase}>{hero.texto}</p>
        <div className={css.dos}>
          <div className={`${css.tarjeta} ${css.suave} ${css.granate}`}><h3 className="mano">Quiénes somos</h3><p>{somos}</p></div>
          <div className={`${css.tarjeta} ${css.suave} ${css.azul}`}><h3 className="mano">En qué creemos</h3><p>{creemos}</p></div>
        </div>
        <div className={css.centro}><Conoce /></div>
      </Opcion>

      <Opcion n="A5" nombre="Mosaico" idea="Piezas redondeadas de distinto tamaño: la frase, una foto y los dos textos.">
        <div className={css.mosaico}>
          <div className={`${css.pieza} ${css.piezaFrase}`}><p>{hero.texto}</p><Conoce claro /></div>
          <Foto {...grupo} className={`${css.pieza} ${css.piezaFoto}`} pos="30% 100%" />
          <div className={`${css.pieza} ${css.piezaTexto} ${css.azul}`}><h3 className="mano">Quiénes somos</h3><p>{somos}</p></div>
          <div className={`${css.pieza} ${css.piezaTexto} ${css.verde}`}><h3 className="mano">En qué creemos</h3><p>{creemos}</p></div>
        </div>
      </Opcion>

      <Opcion n="A6" nombre="Sobre la acuarela" idea="La frase en un gran panel de acuarela, y las dos tarjetas montadas encima.">
        <div className={css.acuarela}><p className={css.frase}>{hero.texto}</p></div>
        <div className={`${css.dos} ${css.montadas}`}>
          <div className={`${css.tarjeta} ${css.papel} ${css.granate}`}><h3 className="mano">Quiénes somos</h3><p>{somos}</p></div>
          <div className={`${css.tarjeta} ${css.papel} ${css.azul}`}><h3 className="mano">En qué creemos</h3><p>{creemos}</p></div>
        </div>
        <div className={css.centro}><Conoce /></div>
      </Opcion>

      <Opcion n="A7" nombre="Foto con la frase encima" idea="Una foto grande y redondeada con la frase, y los dos textos debajo.">
        <div className={css.fotoFrase}>
          <Foto {...mano} className={css.fondo} />
          <p>{hero.texto}</p>
        </div>
        <div className={`${css.dos} ${css.sinCaja}`}>
          <div className={css.granate}><h3 className="mano">Quiénes somos</h3><p>{somos}</p></div>
          <div className={css.azul}><h3 className="mano">En qué creemos</h3><p>{creemos}</p></div>
        </div>
        <div className={css.centro}><Conoce /></div>
      </Opcion>

      <Opcion n="A8" nombre="Alrededor del logo" idea="Sin cuadros: el símbolo de Masara en el centro y un texto a cada lado.">
        <p className={css.frase}>{hero.texto}</p>
        <div className={css.alrededor}>
          <div className={css.granate}><h3 className="mano">Quiénes somos</h3><p>{somos}</p></div>
          <Image src="/img/marca/isotipo-rojo.png" alt="" width={480} height={457} className={css.simbolo} />
          <div className={css.azul}><h3 className="mano">En qué creemos</h3><p>{creemos}</p></div>
        </div>
        <div className={css.centro}><Conoce /></div>
      </Opcion>

      <Opcion n="A9" nombre="Foto y dos tarjetas de color" idea="Foto alta a un lado; al otro, la frase y las dos tarjetas con espacio entre ellas.">
        <div className={css.lado}>
          <Foto {...mano} className={css.fotoAlta} pos="45% 50%" />
          <div className={css.columna}>
            <p className={css.fraseIzq}>{hero.texto}</p>
            <div className={`${css.tarjeta} ${css.llena} ${css.azul}`}><h3 className="mano">Quiénes somos</h3><p>{somos}</p></div>
            <div className={`${css.tarjeta} ${css.llena} ${css.verde}`}><h3 className="mano">En qué creemos</h3><p>{creemos}</p></div>
            <div><Conoce /></div>
          </div>
        </div>
      </Opcion>
    </>
  )
}
