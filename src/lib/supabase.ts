import 'server-only'
import { createClient } from '@supabase/supabase-js'

// Cliente con la clave pública (anon). Las tablas solo permiten INSERT a anon por RLS:
// nadie puede leer los mensajes desde la web, solo desde el panel de Supabase.
export function supabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const clave = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !clave) return null
  return createClient(url, clave, { auth: { persistSession: false } })
}
