import type { ReactNode } from 'react'

const trazos: Record<string, ReactNode> = {
  personas: <>
    <path d="M18 20c-3 0-5-2.2-5-5.3s2-5.7 5-5.7c2.8 0 5 2.4 5 5.5S20.9 20 18 20Z" />
    <path d="M8 36c.6-7.5 4-11 10-11s9.5 3.8 10 11M30 11c3.4.2 5.5 2.4 5.5 5.3 0 2.8-1.6 4.7-4.1 5.2M31 26c5.8.2 8.2 3.8 8.8 9.5" />
    <path d="M11 39c7.5.5 15 .6 22 .1" opacity=".55" />
  </>,
  proyectos: <>
    <path d="M11 10.5c6-1.1 17-.8 26 .1l-.5 26.2c-8.8.8-17.8.8-26.1-.1L11 10.5Z" />
    <path d="M16 17.5c5.3-.5 11-.3 16.3.2M16 23.7c5-.4 9.5-.3 14.8.2M16 30c3.7-.3 7.4-.2 10.6.1M7 15l-.3 24c7.2 1.3 17.1 1.1 25.3.6" />
  </>,
  sesiones: <>
    <path d="M9 13c9-.8 20-.9 30 .1l-.4 26c-9 .7-20 .8-29.5-.1L9 13ZM9.7 20c9.1.5 19.7.5 28.5 0M16 8v9M31 8.3l-.2 8.5" />
    <path d="m18 29 4 3.8 8-8" />
  </>,
  formacion: <>
    <path d="M24 37c-5.5-2.8-10.4-3.2-17-2V11c6.3-1.3 12-.2 17 2.8 5-3 10.8-4 17-2.8v24c-6.2-1.2-11.3-.8-17 2Z" />
    <path d="M24 14v23M12 19c3-.3 5.7.2 8.4 1.5M28 20.5c2.7-1.2 5.5-1.8 8.5-1.5M12 25c3-.3 5.6.1 8.3 1.4" />
  </>,
  entidades: <>
    <path d="M7 32.5 14 26l6 4 5-4 8 6.5 8-7M7 24l8-7 8 5 9-5 9 6.5" />
    <path d="M11 11.5c1.6-1.6 4-1.5 5.3.1M31 11.7c1.5-1.7 3.8-1.9 5.3-.4M10 38c8.8 1.1 19.4 1.1 28.2 0" opacity=".65" />
  </>,
  profesionales: <>
    <path d="M12 17.5h24c2.4 0 3.5 1.5 3.5 3.5v16H8.5V21c0-2.2 1.3-3.5 3.5-3.5ZM18 17v-4c0-2 1.4-3 3.2-3h5.5c2.1 0 3.3 1.1 3.3 3v4" />
    <path d="M8.5 25c7 3.5 23 3.8 31 0M21 27.5l.2 4.5h5.7l.1-4.4" />
  </>,
  voluntariado: <>
    <path d="M24 37C15.8 30.2 9 25 9 18.3c0-4.5 3-7.4 7.2-7.4 3.2 0 5.7 1.6 7.8 4.4 2.1-2.8 4.7-4.4 8-4.4 4.1 0 7 3 7 7.4 0 6.8-6.7 12.1-15 18.7Z" />
    <path d="M16 20c.2-1.9 1.1-3.3 2.7-4.2M17 39.5c4.5 2 10 2 14 .1" opacity=".6" />
  </>,
  horas: <>
    <path d="M24 8.5c9.2 0 16 6.7 16 15.7 0 9.1-6.9 15.7-16 15.7S8 33.4 8 24.2c0-9 7-15.7 16-15.7Z" />
    <path d="M24 14.5v10l7 4M20.5 5h7M38 10l3 3" />
    <path d="M13 35c3.5 3 7.5 4.1 11 4.2" opacity=".55" />
  </>,
}

export function IconoImpacto({ tipo, className = '' }: { tipo: string; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {trazos[tipo]}
    </svg>
  )
}
