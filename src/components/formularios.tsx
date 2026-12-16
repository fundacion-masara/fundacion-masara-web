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
  'mt-2 w-full rounded-md border border-foreground/20 bg-transparent px-4 py-2.5 font-paragraph text-base text-foreground shadow-sm transition-colors placeholder:text-foreground/50 hover:border-foreground/30 focus:border-primary focus:outline-none md:text-sm'
const etiqueta = 'block font-paragraph text-sm text-foreground'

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
    <label className="flex items-start gap-3 text-sm text-foreground/70">
      <input type="checkbox" name="privacidad" required className="mt-0.5 size-4 accent-primary" />
      <span>
        He leído y acepto la{' '}
        <Link href="/privacy" className="underline hover:text-primary" target="_blank">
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
      className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3 font-paragraph text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
    >
      {pendiente && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  )
}

function Resultado({ estado }: { estado: EstadoFormulario }) {
  if (!estado) return null
  return (
    <p role="status" className={`text-sm font-medium ${estado.ok ? 'text-secondary' : 'text-destructive'}`}>
      {estado.mensaje}
    </p>
  )
}

function Hecho({ mensaje }: { mensaje: string }) {
  return (
    <div role="status" className="flex flex-col items-center gap-4 rounded-3xl bg-secondary/15 p-10 text-center">
      <CheckCircle2 className="size-10 text-secondary" aria-hidden="true" />
      <p className="text-lg text-foreground">{mensaje}</p>
    </div>
  )
}

export function FormularioContacto() {
  const [estado, accion, pendiente] = useActionState(enviarContacto, null)
  if (estado?.ok) return <Hecho mensaje={estado.mensaje} />
  return (
    <form action={accion} className="relative space-y-5">
      <Trampa />
      <div className="grid gap-5 sm:grid-cols-2">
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
      <div className="flex flex-wrap items-center gap-4">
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
    <form action={accion} className="relative space-y-5">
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
      <div className="grid gap-5 sm:grid-cols-2">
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
      <div className="flex flex-wrap items-center gap-4">
        <Enviar pendiente={pendiente}>Enviar</Enviar>
        <Resultado estado={estado} />
      </div>
    </form>
  )
}
