interface DiffViewProps {
  campo?: string
  antes: string
  ahora: string
}

/** Renderiza un cambio antes/después — usado en el Historial de la ficha y en la cola de ediciones (Fase 9). */
export function DiffView({ campo, antes, ahora }: DiffViewProps) {
  return (
    <div className="rounded-lg border border-border bg-muted/40 p-2.5 text-[12.3px] leading-relaxed">
      {campo && (
        <span className="font-mono-label mb-1 block text-[10px] uppercase text-muted-foreground">
          {campo}
        </span>
      )}
      <span className="rounded px-1 py-0.5 text-brand-error line-through bg-brand-error/10">
        {antes}
      </span>
      <span className="mx-1 text-muted-foreground">→</span>
      <span className="rounded px-1 py-0.5 text-brand-ok bg-brand-ok/12">{ahora}</span>
    </div>
  )
}
