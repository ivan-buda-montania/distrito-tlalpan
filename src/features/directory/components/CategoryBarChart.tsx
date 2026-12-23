import { useMemo } from 'react'
import { useAppStore } from '@/store'
import { CATEGORIAS } from '@/data/seed/categorias'

export function CategoryBarChart() {
  const fichas = useAppStore((s) => s.fichas)

  const filas = useMemo(() => {
    const conteos = CATEGORIAS.map((c) => ({
      ...c,
      n: fichas.filter((f) => f.categoria === c.id).length,
    }))
    const max = Math.max(1, ...conteos.map((c) => c.n))
    return conteos.map((c) => ({ ...c, pct: (c.n / max) * 100 }))
  }, [fichas])

  return (
    <div className="space-y-3">
      {filas.map((f) => (
        <div key={f.id} className="flex items-center gap-3">
          <div className="flex w-35 shrink-0 items-center gap-1.75 text-[12.3px] text-muted-foreground">
            <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: f.color }} />
            <span className="truncate">{f.nombre}</span>
          </div>
          <div className="h-2.5 flex-1 rounded-full bg-muted" role="img" aria-label={`${f.nombre}: ${f.n} fichas`}>
            <div
              className="h-2.5 rounded-r-[4px] transition-[width] duration-500"
              style={{ width: `${f.pct}%`, backgroundColor: f.color }}
            />
          </div>
          <span className="font-mono-label w-12 shrink-0 text-right text-[12px] text-muted-foreground">
            {f.n.toLocaleString('es-MX')}
          </span>
        </div>
      ))}
    </div>
  )
}
