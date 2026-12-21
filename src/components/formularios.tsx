'use client'

import Link from '@/components/enlace'
import { useActionState, useEffect, useRef } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import {
  enviarContacto,
  inscribirVoluntario,
  type EstadoFormulario,
} from '@/app/acciones'
import { textos } from '@/content/textos'
import { useIdioma } from './idioma'

// Las respuestas del servidor llegan en castellano; en las páginas en catalán y en inglés se traducen aquí.
const respuestasCa: [RegExp, string][] = [
  [/^El formulario aún no está conectado\. Escríbenos a (.+)\.$/, 'El formulari encara no està connectat. Escriu-nos a $1.'],
  [/^No hemos podido enviarlo\. Inténtalo de nuevo o escríbenos a (.+)\.$/, 'No l’hem pogut enviar. Torna-ho a provar o escriu-nos a $1.'],
  [/^Gracias\.$/, 'Gràcies.'],
  [/^Rellena todos los campos\.$/, 'Omple tots els camps.'],
  [/^Revisa el email\.$/, 'Revisa el correu electrònic.'],
  [/^Debes aceptar la política de privacidad\.$/, 'Has d’acceptar la política de privacitat.'],
  [/^¡Gracias! Te responderemos lo antes posible\.$/, 'Gràcies! Et respondrem tan aviat com puguem.'],
  [/^Indica tu nombre\.$/, 'Indica el teu nom.'],
  [/^Selecciona cómo quieres colaborar\.$/, 'Tria com vols col·laborar.'],
  [/^¡Gracias por sumarte! Nos pondremos en contacto contigo muy pronto\.$/, 'Gràcies per sumar-t’hi! Ens posarem en contacte amb tu molt aviat.'],
]
const respuestasEn: [RegExp, string][] = [
  [/^El formulario aún no está conectado\. Escríbenos a (.+)\.$/, 'The form is not connected yet. Write to us at $1.'],
  [/^No hemos podido enviarlo\. Inténtalo de nuevo o escríbenos a (.+)\.$/, 'We could not send it. Try again or write to us at $1.'],
  [/^Gracias\.$/, 'Thank you.'],
  [/^Rellena todos los campos\.$/, 'Please fill in all the fields.'],
  [/^Revisa el email\.$/, 'Please check your email address.'],
  [/^Debes aceptar la política de privacidad\.$/, 'You need to accept the privacy policy.'],
  [/^¡Gracias! Te responderemos lo antes posible\.$/, 'Thank you! We will reply as soon as we can.'],
  [/^Indica tu nombre\.$/, 'Please enter your name.'],
  [/^Selecciona cómo quieres colaborar\.$/, 'Please choose how you would like to get involved.'],
  [/^¡Gracias por sumarte! Nos pondremos en contacto contigo muy pronto\.$/, 'Thank you for joining us! We will be in touch very soon.'],
]
function useRespuesta() {
  const lang = useIdioma()
  return (m: string) => {
    if (lang === 'es') return m
    for (const [patron, traducido] of lang === 'ca' ? respuestasCa : respuestasEn)
      if (patron.test(m)) return m.replace(patron, traducido)
    return m
  }
}

const campo =
  'mt-xs block min-h-12 w-full rounded-card border border-rule bg-paper px-md py-sm text-md text-ink transition-colors placeholder:text-muted hover:border-muted focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-60 user-invalid:border-error'
const etiqueta = 'block text-sm font-semibold text-ink'

function Trampa() {
  const t = textos(useIdioma()).formularios
  return (
    <div aria-hidden="true" className="absolute -left-[9999px]">
      <label>
        {t.noRellenar} <input type="text" name="web" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  )
}

function Privacidad() {
  const t = textos(useIdioma()).formularios
  return (
    <label className="flex items-start gap-sm text-sm text-ink-2">
      <input type="checkbox" name="privacidad" required className="mt-2xs size-5 accent-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus" />
      <span>
        {t.heLeido}{' '}
        <Link href="/privacy" className="underline underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-focus" target="_blank">
          {t.politica}
        </Link>
        .
      </span>
    </label>
  )
}

function Enviar({ pendiente, children }: { pendiente: boolean; children: React.ReactNode }) {
  return (
    <button
      type="submit"
      disabled={pendiente}
      className="boton"
      aria-busy={pendiente}
    >
      {pendiente && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  )
}

function Resultado({ estado }: { estado: EstadoFormulario }) {
  const traducir = useRespuesta()
  if (!estado) return null
  return (
    <p role="status" className={`text-sm font-semibold ${estado.ok ? 'text-success' : 'text-error'}`}>
      {traducir(estado.mensaje)}
    </p>
  )
}

function Hecho({ mensaje }: { mensaje: string }) {
  const traducir = useRespuesta()
  const aviso = useRef<HTMLDivElement>(null)
  // Al enviar, el formulario desaparece y la página se encoge: sin esto el aviso queda fuera de la pantalla.
  useEffect(() => aviso.current?.scrollIntoView({ block: 'center', behavior: 'instant' }), [])
  return (
    <div ref={aviso} role="status" className="flex flex-col items-start gap-md border-l-4 border-verde py-md pl-lg">
      <CheckCircle2 className="size-8 text-verde-oscuro" aria-hidden="true" />
      <p className="text-lg text-ink">{traducir(mensaje)}</p>
    </div>
  )
}

export function FormularioContacto() {
  const [estado, accion, pendiente] = useActionState(enviarContacto, null)
  const t = textos(useIdioma()).formularios
  if (estado?.ok) return <Hecho mensaje={estado.mensaje} />
  return (
    <form action={accion} className="relative space-y-lg">
      <Trampa />
      <div className="grid gap-lg sm:grid-cols-2">
        <label className={etiqueta}>
          {t.nombre}
          <input name="nombre" required autoComplete="name" className={campo} />
        </label>
        <label className={etiqueta}>
          {t.email}
          <input name="email" type="email" required autoComplete="email" className={campo} />
        </label>
      </div>
      <label className={etiqueta}>
        {t.asunto}
        <input name="asunto" required className={campo} />
      </label>
      <label className={etiqueta}>
        {t.mensaje}
        <textarea name="mensaje" required rows={6} className={campo} />
      </label>
      <Privacidad />
      <div className="flex flex-wrap items-center gap-md">
        <Enviar pendiente={pendiente}>{t.enviarMensaje}</Enviar>
        <Resultado estado={estado} />
      </div>
    </form>
  )
}

export function FormularioColabora({ tipoInicial = 'voluntariado' }: { tipoInicial?: string }) {
  const [estado, accion, pendiente] = useActionState(inscribirVoluntario, null)
  const t = textos(useIdioma()).formularios
  const tipos = [
    { valor: 'voluntariado', texto: t.tipoVoluntariado },
    { valor: 'empresa', texto: t.tipoEmpresa },
    { valor: 'centro-educativo', texto: t.tipoCentro },
    { valor: 'entidad', texto: t.tipoEntidad },
  ]
  if (estado?.ok) return <Hecho mensaje={estado.mensaje} />
  return (
    <form action={accion} className="relative space-y-lg">
      <Trampa />
      <label className={etiqueta}>
        {t.como}
        <select name="tipo" defaultValue={tipoInicial} className={campo}>
          {tipos.map((o) => (
            <option key={o.valor} value={o.valor}>
              {o.texto}
            </option>
          ))}
        </select>
      </label>
      <div className="grid gap-lg sm:grid-cols-2">
        <label className={etiqueta}>
          {t.nombre}
          <input name="nombre" required autoComplete="name" className={campo} />
        </label>
        <label className={etiqueta}>
          {t.email}
          <input name="email" type="email" required autoComplete="email" className={campo} />
        </label>
        <label className={etiqueta}>
          {t.telefono}
          <input name="telefono" type="tel" autoComplete="tel" className={campo} />
        </label>
        <label className={etiqueta}>
          {t.organizacion}
          <input name="organizacion" autoComplete="organization" placeholder={t.organizacionAyuda} className={campo} />
        </label>
      </div>
      <label className={etiqueta}>
        {t.cuentanos}
        <textarea name="mensaje" rows={4} placeholder={t.cuentanosAyuda} className={campo} />
      </label>
      <Privacidad />
      <div className="flex flex-wrap items-center gap-md">
        <Enviar pendiente={pendiente}>{t.enviar}</Enviar>
        <Resultado estado={estado} />
      </div>
    </form>
  )
}
