'use client'

import Link from 'next/link'
import { useActionState } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import {
  enviarContacto,
  inscribirVoluntario,
  type EstadoFormulario,
} from '@/app/acciones'

const campo =
  'mt-xs block min-h-12 w-full rounded-card border border-rule bg-paper px-md py-sm text-md text-ink transition-colors placeholder:text-muted hover:border-muted focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-60 user-invalid:border-error'
const etiqueta = 'block text-sm font-semibold text-ink'

function Trampa() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px]">
      <label>
        No rellenar <input type="text" name="web" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  )
}

function Privacidad() {
  return (
    <label className="flex items-start gap-sm text-sm text-ink-2">
      <input type="checkbox" name="privacidad" required className="mt-2xs size-5 accent-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus" />
      <span>
        He leído y acepto la{' '}
        <Link href="/privacy" className="underline underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-focus" target="_blank">
          política de privacidad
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
  if (!estado) return null
  return (
    <p role="status" className={`text-sm font-semibold ${estado.ok ? 'text-success' : 'text-error'}`}>
      {estado.mensaje}
    </p>
  )
}

function Hecho({ mensaje }: { mensaje: string }) {
  return (
    <div role="status" className="flex flex-col items-start gap-md border-l-4 border-verde py-md pl-lg">
      <CheckCircle2 className="size-8 text-verde-oscuro" aria-hidden="true" />
      <p className="text-lg text-ink">{mensaje}</p>
    </div>
  )
}

export function FormularioContacto() {
  const [estado, accion, pendiente] = useActionState(enviarContacto, null)
  if (estado?.ok) return <Hecho mensaje={estado.mensaje} />
  return (
    <form action={accion} className="relative space-y-lg">
      <Trampa />
      <div className="grid gap-lg sm:grid-cols-2">
        <label className={etiqueta}>
          Nombre *
          <input name="nombre" required autoComplete="name" className={campo} />
        </label>
        <label className={etiqueta}>
          Email *
          <input name="email" type="email" required autoComplete="email" className={campo} />
        </label>
      </div>
      <label className={etiqueta}>
        Asunto *
        <input name="asunto" required className={campo} />
      </label>
      <label className={etiqueta}>
        Mensaje *
        <textarea name="mensaje" required rows={6} className={campo} />
      </label>
      <Privacidad />
      <div className="flex flex-wrap items-center gap-md">
        <Enviar pendiente={pendiente}>Enviar mensaje</Enviar>
        <Resultado estado={estado} />
      </div>
    </form>
  )
}

const tipos = [
  { valor: 'voluntariado', texto: 'Quiero ser voluntario/a' },
  { valor: 'empresa', texto: 'Desde mi empresa' },
  { valor: 'centro-educativo', texto: 'Desde un centro educativo' },
  { valor: 'entidad', texto: 'Desde una entidad social' },
]

export function FormularioColabora({ tipoInicial = 'voluntariado' }: { tipoInicial?: string }) {
  const [estado, accion, pendiente] = useActionState(inscribirVoluntario, null)
  if (estado?.ok) return <Hecho mensaje={estado.mensaje} />
  return (
    <form action={accion} className="relative space-y-lg">
      <Trampa />
      <label className={etiqueta}>
        ¿Cómo quieres colaborar?
        <select name="tipo" defaultValue={tipoInicial} className={campo}>
          {tipos.map((t) => (
            <option key={t.valor} value={t.valor}>
              {t.texto}
            </option>
          ))}
        </select>
      </label>
      <div className="grid gap-lg sm:grid-cols-2">
        <label className={etiqueta}>
          Nombre *
          <input name="nombre" required autoComplete="name" className={campo} />
        </label>
        <label className={etiqueta}>
          Email *
          <input name="email" type="email" required autoComplete="email" className={campo} />
        </label>
        <label className={etiqueta}>
          Teléfono
          <input name="telefono" type="tel" autoComplete="tel" className={campo} />
        </label>
        <label className={etiqueta}>
          Organización
          <input name="organizacion" autoComplete="organization" placeholder="Si colaboras desde una" className={campo} />
        </label>
      </div>
      <label className={etiqueta}>
        Cuéntanos un poco
        <textarea name="mensaje" rows={4} placeholder="Disponibilidad, qué te gustaría aportar…" className={campo} />
      </label>
      <Privacidad />
      <div className="flex flex-wrap items-center gap-md">
        <Enviar pendiente={pendiente}>Enviar</Enviar>
        <Resultado estado={estado} />
      </div>
    </form>
  )
}
