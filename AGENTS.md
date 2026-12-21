<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Web de la Fundación Masara Karuna

> **Esta es la versión nueva de la web (rama `rediseno-hallmark`) y todavía NO está publicada.**
> Aquí se puede probar todo lo que se quiera. Cada cambio va en una petición de cambios (PR) contra `rediseno-hallmark`, **nunca contra `main`**: `main` es la web que está publicada en fundacionmasara.org.
> En esta rama, «súbelo» quiere decir fusionar el cambio en `rediseno-hallmark`, no en `main`. Para pasar esta versión a la web publicada hace falta el OK expreso de Guillermo.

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
| Textos fijos del diseño (botones, títulos de apartado), en los dos idiomas | `src/content/textos.ts` |
| Versión en catalán de cada fichero de contenido | `src/content/ca/` (mismo nombre que el castellano) |
| Páginas (diseño) | `src/app/[lang]/` |
| Aviso legal y privacidad | `src/app/[lang]/legal/page.tsx`, `src/app/[lang]/privacy/page.tsx` |
| Imágenes | `public/img/<sección>/` |
| Colores y tipografía | `src/app/globals.css` |

## Tres idiomas: castellano, catalán e inglés

La web está en castellano (fundacionmasara.org/impacto), en catalán (fundacionmasara.org/ca/impacto) y en inglés (fundacionmasara.org/en/impacto). El desplegable de banderas del menú lleva a la misma página en el idioma elegido.

- **Si cambias un texto, cámbialo en los tres idiomas**: en `src/content/<fichero>.ts`, en `src/content/ca/<fichero>.ts` y en `src/content/en/<fichero>.ts`, o en las tres partes de `src/content/textos.ts`. Si no sabes la traducción, avisa en vez de dejar los otros idiomas desfasados.
- Una noticia o un programa nuevo se añade en los tres ficheros, con el mismo `slug`.
- Los nombres de programas («Escuela de Oficios Creativos», «Tejiendo Futuros», «Aula Masara»…) no se traducen.
- El aviso legal y la privacidad solo están en castellano; en catalán y en inglés se muestran con un aviso.
- Los enlaces internos se escriben sin `/ca` ni `/en` (`href="/colabora"`): el componente de enlace lo añade solo.

## Reglas

- Cambia solo lo que se pide. No reescribas textos, no reordenes secciones ni "mejores" el diseño si no lo piden.
- Mantén el estilo existente: colores del tema (`primary`, `secondary`, `groc`, `blau`, `destructive`, `foreground`, `background`), tipografía Helvetica, componentes de `src/components/`. Nada de colores sueltos en hexadecimal.
- Noticia nueva: añádela en `src/content/noticias.ts` con `publicada: true`, un `slug` en minúsculas con guiones, fecha ISO y su imagen en `public/img/actualidad/`. Para ocultar una noticia, `publicada: false`; no la borres. Para ocultar un programa, `publicado: false` en `src/content/programas.ts`.
- Persona nueva en el equipo o el patronato: foto en `public/img/equipo/` o `public/img/patronato/`, en JPG o WebP de menos de 500 KB (redúcela si es más grande).
- Toda imagen lleva un `alt` que describa lo que se ve.
- Nunca pongas claves, contraseñas ni tokens en el código. Las variables van en Vercel (ver `.env.example`).
- No añadas analítica, píxeles de seguimiento ni scripts de terceros sin que lo pidan expresamente: la web no tiene aviso de cookies porque no usa ninguna.
- Antes de proponer el cambio, comprueba que compila: `npm run build` sin errores.
- **No publicar hasta pulir.** Es una decisión tomada, no una opinión: no despliegues por tu cuenta.

## Hay dos cuentas de Claude

Desde el 30 de noviembre de 2026 hay **dos cuentas de Claude** trabajando sobre los mismos proyectos, este incluido. Lo que comparten es este repositorio; lo que **no** comparten es la memoria de Claude, que vive en el ordenador atada a la cuenta y a la ruta. Así que lo que la otra cuenta necesite saber se escribe aquí, no solo en la memoria.

- El remoto es `fundacion-masara/fundacion-masara-web`, **en la organización `fundacion-masara`**, no en `Ponchardoklk`: una cuenta sin invitación a esa organización no puede empujar.
- Una rama por cuenta cuando trabajen a la vez, reparto de ficheros antes de empezar y nunca `git add -A`. Antes de `git push`, `git log --oneline origin/main..HEAD`: si hay commits que no son tuyos, pregunta.
- **Esta web es de una fundación que atiende a personas.** Nada de datos de las personas atendidas en el código, en los commits ni en este fichero: la gestión de todo eso vive en Consta, no aquí.
- El protocolo completo está fuera del repositorio, en `..\cuenta-nueva-claude\COMO-TRABAJAR-CON-DOS-CUENTAS.md`.
