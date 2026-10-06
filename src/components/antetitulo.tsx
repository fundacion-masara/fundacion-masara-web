/** Línea – TEXTO – línea en rojo, el antetítulo de la web original. */
export function Antetitulo({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <div className="h-px w-12 bg-destructive" />
      <span className="font-paragraph text-sm font-semibold uppercase tracking-widest text-destructive">{children}</span>
      <div className="h-px w-12 bg-destructive" />
    </div>
  )
}
