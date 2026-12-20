'use server'

import { sitio } from '@/content/sitio'

export type EstadoFormulario = { ok: boolean; mensaje: string } | null

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function texto(datos: FormData, campo: string, max = 2000) {
  return String(datos.get(campo) ?? '').trim().slice(0, max)
}

// Cada formulario llega como un correo a la Fundación (sitio.email) a través de Resend.
// La clave va en Vercel (RESEND_API_KEY), nunca en el código. Se envía solo texto, sin HTML.
// Responder al correo contesta directamente a quien escribió (reply_to).
async function enviarCorreo(asunto: string, lineas: [string, string][], responderA: string): Promise<EstadoFormulario> {
  const clave = process.env.RESEND_API_KEY
  const fallo = { ok: false, mensaje: `No hemos podido enviarlo. Inténtalo de nuevo o escríbenos a ${sitio.email}.` }
  if (!clave) {
    console.warn('[formulario] Falta RESEND_API_KEY; no se ha enviado el correo.')
    return { ok: false, mensaje: `El formulario aún no está conectado. Escríbenos a ${sitio.email}.` }
  }
  const cuerpo = lineas
    .filter(([, valor]) => valor)
    .map(([nombre, valor]) => `${nombre}:\n${valor}`)
    .join('\n\n')
  try {
    const respuesta = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${clave}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.FORMULARIOS_REMITENTE || 'Web Fundación Masara <web@fundacionmasara.org>',
        to: [sitio.email],
        reply_to: responderA,
        subject: asunto.replace(/[\r\n]+/g, ' '),
        text: `${cuerpo}\n\n—\nEnviado desde el formulario de ${sitio.url}`,
      }),
    })
    if (!respuesta.ok) {
      console.error('[formulario] Resend respondió', respuesta.status)
      return fallo
    }
  } catch {
    console.error('[formulario] No se pudo conectar con Resend.')
    return fallo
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

  const correo = await enviarCorreo(
    `[Web · Contacto] ${fila.asunto}`,
    [['Nombre', fila.nombre], ['Email', fila.email], ['Asunto', fila.asunto], ['Mensaje', fila.mensaje]],
    fila.email,
  )
  return correo ?? { ok: true, mensaje: '¡Gracias! Te responderemos lo antes posible.' }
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
  if (!['voluntariado', 'empresa', 'centro-educativo', 'entidad'].includes(fila.tipo)) {
    return { ok: false, mensaje: 'Selecciona cómo quieres colaborar.' }
  }
  if (datos.get('privacidad') !== 'on') return { ok: false, mensaje: 'Debes aceptar la política de privacidad.' }

  const tipos: Record<string, string> = {
    voluntariado: 'Voluntariado',
    empresa: 'Empresa',
    'centro-educativo': 'Centro educativo',
    entidad: 'Entidad',
  }
  const correo = await enviarCorreo(
    `[Web · Colabora] ${tipos[fila.tipo]}: ${fila.nombre}`,
    [
      ['Cómo quiere colaborar', tipos[fila.tipo]],
      ['Nombre', fila.nombre],
      ['Email', fila.email],
      ['Teléfono', fila.telefono],
      ['Organización', fila.organizacion],
      ['Mensaje', fila.mensaje],
    ],
    fila.email,
  )
  return (
    correo ?? {
      ok: true,
      mensaje: '¡Gracias por sumarte! Nos pondremos en contacto contigo muy pronto.',
    }
  )
}
