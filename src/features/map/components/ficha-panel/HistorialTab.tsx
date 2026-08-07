import { History } from 'lucide-react'
import { DiffView } from '@/shared/components/DiffView'
import type { Ficha } from '@/types/ficha'

export function HistorialTab({ ficha }: { ficha: Ficha }) {
  const entradas = [...ficha.historial].reverse()

  if (entradas.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2.5 px-4 py-10 text-center">
        <History className="size-7 text-muted-foreground/50" />
        <p className="text-[13px] font-semibold">Sin historial todavía</p>
      </div>
    )
  }

  return (
    <div className="relative space-y-4 pl-5.5">
      <div className="absolute bottom-1.5 left-1.25 top-1.5 w-0.5 rounded bg-gradient-to-b from-primary to-brand-tezontle opacity-35" />
      {entradas.map((h, i) => (
        <div key={i} className="relative">
          <span
            className={`absolute -left-5.25 top-1 size-2 rounded-full border-2 bg-background ${
              h.tipo === 'edicion' ? 'border-brand-tezontle' : 'border-primary'
            }`}
          />
          <b className="block text-[12.5px] font-semibold">{h.autor}</b>
          <small className="font-mono-label text-[10.5px] text-muted-foreground">{h.fecha}</small>
          <p className="mt-1 text-[12.5px] leading-relaxed text-foreground/85">{h.texto}</p>
          {h.diff && (
            <div className="mt-1.5">
              <DiffView campo={h.diff.campo} antes={h.diff.antes} ahora={h.diff.ahora} />
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
