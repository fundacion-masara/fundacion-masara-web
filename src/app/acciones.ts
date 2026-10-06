'use server'

import { supabase } from '@/lib/supabase'

export type EstadoFormulario = { ok: boolean; mensaje: string } | null

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function texto(datos: FormData, campo: string, max = 2000) {
  return String(datos.get(campo) ?? '').trim().slice(0, max)
}

async function guardar(tabla: string, fila: Record<string, unknown>): Promise<EstadoFormulario> {
  const db = supabase()
  if (!db) {
    console.warn(`[${tabla}] Supabase sin configurar; no se ha guardado:`, fila)
    return { ok: false, mensaje: 'El formulario aún no está conectado. Escríbenos a info@fundacionmasara.org.' }
  }
  const { error } = await db.from(tabla).insert(fila)
  if (error) {
    console.error(`[${tabla}]`, error)
    return { ok: false, mensaje: 'No hemos podido enviarlo. Inténtalo de nuevo o escríbenos a info@fundacionmasara.org.' }
  }
  return null
}

// El campo "web" está oculto: si llega relleno, es un bot.
const esBot = (datos: FormData) => texto(datos, 'web') !== ''

export async function enviarContacto(_: EstadoFormulario, datos: FormData): Promise<EstadoFormulario> {
  if (esBot(datos)) return { ok: true, mensaje: 'Gracias.' }
  const fila = {
    nombre: texto(datos, 'nombre', 200),
    email: texto(datos, 'email', 200),
    asunto: texto(datos, 'asunto', 300),
    mensaje: texto(datos, 'mensaje', 5000),
  }
  if (!fila.nombre || !fila.asunto || !fila.mensaje) return { ok: false, mensaje: 'Rellena todos los campos.' }
  if (!EMAIL.test(fila.email)) return { ok: false, mensaje: 'Revisa el email.' }
  if (datos.get('privacidad') !== 'on') return { ok: false, mensaje: 'Debes aceptar la política de privacidad.' }

  return (await guardar('mensajes', fila)) ?? { ok: true, mensaje: '¡Gracias! Te responderemos lo antes posible.' }
}

export async function inscribirVoluntario(_: EstadoFormulario, datos: FormData): Promise<EstadoFormulario> {
  if (esBot(datos)) return { ok: true, mensaje: 'Gracias.' }
  const fila = {
    nombre: texto(datos, 'nombre', 200),
    email: texto(datos, 'email', 200),
    telefono: texto(datos, 'telefono', 50),
    tipo: texto(datos, 'tipo', 50), // voluntariado | empresa | centro-educativo | entidad
    organizacion: texto(datos, 'organizacion', 200),
    mensaje: texto(datos, 'mensaje', 5000),
  }
  if (!fila.nombre) return { ok: false, mensaje: 'Indica tu nombre.' }
  if (!EMAIL.test(fila.email)) return { ok: false, mensaje: 'Revisa el email.' }
  if (datos.get('privacidad') !== 'on') return { ok: false, mensaje: 'Debes aceptar la política de privacidad.' }

  return (
    (await guardar('colaboraciones', fila)) ?? {
      ok: true,
      mensaje: '¡Gracias por sumarte! Nos pondremos en contacto contigo muy pronto.',
    }
  )
}

export async function suscribirNewsletter(_: EstadoFormulario, datos: FormData): Promise<EstadoFormulario> {
  if (esBot(datos)) return { ok: true, mensaje: 'Gracias.' }
  const email = texto(datos, 'email', 200).toLowerCase()
  if (!EMAIL.test(email)) return { ok: false, mensaje: 'Revisa el email.' }

  const db = supabase()
  if (!db) return guardar('suscriptores', { email }) as Promise<EstadoFormulario>
  const { error } = await db.from('suscriptores').insert({ email })
  // 23505 = ya estaba suscrito; para quien escribe es lo mismo.
  if (error && error.code !== '23505') {
    console.error('[suscriptores]', error)
    return { ok: false, mensaje: 'No hemos podido suscribirte. Inténtalo de nuevo.' }
  }
  return { ok: true, mensaje: '¡Listo! Te avisaremos de las novedades.' }
}
