<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Web de la Fundación Masara Karuna

Web pública de la Fundación (fundacionmasara.org). Quien pide los cambios es el equipo de la Fundación, no programadores: responde en español, sin jerga, y explica en el resumen de cada cambio qué se verá distinto en la web.

## Dónde está cada cosa

Los textos y datos están separados del diseño. Un cambio de contenido se hace en `src/content/`, no en las páginas.

| Qué | Archivo |
| --- | --- |
| Email, teléfono, IBAN, Bizum, redes, menú, logos de colaboradores | `src/content/sitio.ts` |
| Inicio | `src/content/inicio.ts` |
| Quiénes Somos (valores, equipo, patronato, transparencia) | `src/content/quienes-somos.ts` |
| Impacto (testimonios, lugares, cifras) | `src/content/impacto.ts` |
| Programas | `src/content/programas.ts` |
| Noticias de Actualidad | `src/content/noticias.ts` |
| Colabora | `src/content/colabora.ts` |
| Donaciones y preguntas frecuentes | `src/content/donaciones.ts` |
| Aviso legal y privacidad | `src/app/legal/page.tsx`, `src/app/privacy/page.tsx` |
| Imágenes | `public/img/<sección>/` |
| Colores y tipografía | `src/app/globals.css` |

## Reglas

- Cambia solo lo que se pide. No reescribas textos, no reordenes secciones ni "mejores" el diseño si no lo piden.
- Mantén el estilo existente: colores del tema (`primary`, `secondary`, `groc`, `blau`, `destructive`, `foreground`, `background`), tipografía Helvetica, componentes de `src/components/`. Nada de colores sueltos en hexadecimal.
- Noticia nueva: añádela en `src/content/noticias.ts` con `publicada: true`, un `slug` en minúsculas con guiones, fecha ISO y su imagen en `public/img/actualidad/`. Para ocultar una noticia, `publicada: false`; no la borres.
- Persona nueva en el equipo o el patronato: foto en `public/img/equipo/` o `public/img/patronato/`, en JPG o WebP de menos de 500 KB (redúcela si es más grande).
- Toda imagen lleva un `alt` que describa lo que se ve.
- Nunca pongas claves, contraseñas ni tokens en el código. Las variables van en Vercel (ver `.env.example`).
- No añadas analítica, píxeles de seguimiento ni scripts de terceros sin que lo pidan expresamente: la web no tiene aviso de cookies porque no usa ninguna.
- Antes de proponer el cambio, comprueba que compila: `npm run build` sin errores.
