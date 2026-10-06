# Web de la Fundación Masara Karuna

Sustituye a la web de Wix (fundacionmasara.org). Next.js 16 + Tailwind 4, formularios en Supabase, despliegue en Vercel.

## Arrancar en local

```bash
npm install
npm run dev
```

## Dónde se cambia cada cosa

- **Textos de las páginas**: `src/content/*.ts` (un archivo por sección). No hace falta tocar el diseño para cambiar un texto.
- **Noticias**: `src/content/noticias.ts`. `publicada: false` oculta una noticia sin borrarla.
- **Email, teléfono, IBAN, redes, colaboradores**: `src/content/sitio.ts`.
- **Imágenes**: `public/img/`. Las originales se bajaron de Wix con `node scripts/descargar-imagenes.mjs`.

## Supabase (formularios)

1. Crear proyecto en supabase.com (región UE).
2. SQL Editor → pegar y ejecutar `supabase/esquema.sql`.
3. Copiar `.env.example` a `.env.local` con la URL y la anon key (Project Settings → API).

Los mensajes, inscripciones y suscriptores se ven en Table Editor. La web solo puede insertar, no leer.
Sin Supabase configurado los formularios muestran un aviso con el email de contacto.

## Despliegue

Importar el repo en Vercel, añadir las dos variables de entorno y apuntar el dominio `fundacionmasara.org`.
Las URLs antiguas de Wix (`/actualidad/<uuid>`, `/programas/:id`) redirigen a las nuevas.
