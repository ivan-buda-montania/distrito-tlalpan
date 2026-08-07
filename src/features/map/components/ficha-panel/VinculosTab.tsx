import { useMemo } from 'react'
import { ArrowRight, Link2 } from 'lucide-react'
import { useAppStore } from '@/store'
import { resolveFichaLocation } from '@/lib/permissions'
import { CATEGORIA_BY_ID } from '@/data/seed/categorias'
import type { Ficha } from '@/types/ficha'

export function VinculosTab({ ficha }: { ficha: Ficha }) {
  const fichas = useAppStore((s) => s.fichas)
  const pendientes = useAppStore((s) => s.pendientes)
  const role = useAppStore((s) => s.role)
  const openFicha = useAppStore((s) => s.openFicha)
  const flyTo = useAppStore((s) => s.flyTo)

  const relacionadas = useMemo(() => {
    const todas = [...fichas, ...pendientes]
    return ficha.vinculos
      .map((id) => todas.find((f) => f.id === id))
      .filter((f): f is Ficha => Boolean(f))
  }, [fichas, pendientes, ficha.vinculos])

  if (relacionadas.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2.5 px-4 py-10 text-center">
        <Link2 className="size-7 text-muted-foreground/50" />
        <p className="text-[13px] font-semibold">Sin vínculos registrados</p>
        <p className="max-w-56 text-[12.5px] text-muted-foreground">
          Usa “Sugerir edición” para proponer una relación con otro actor del ecosistema.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-1.75">
      {relacionadas.map((rel) => {
        const categoria = CATEGORIA_BY_ID[rel.categoria]
        const Icon = categoria.icon
        return (
          <button
            key={rel.id}
            type="button"
            onClick={() => {
              const loc = resolveFichaLocation(rel, role)
              openFicha(rel.id)
              flyTo(loc.lon, loc.lat, 15)
            }}
            className="flex w-full items-center gap-2.5 rounded-lg border border-border bg-card px-2.75 py-2.25 text-left transition-colors hover:border-primary/40 hover:bg-primary/3"
          >
            <span
              className="grid size-7.5 shrink-0 place-items-center rounded-lg text-white"
              style={{ backgroundColor: categoria.color }}
            >
              <Icon className="size-3.75" />
            </span>
            <span className="min-w-0 flex-1">
              <b className="block truncate text-[12.5px] font-semibold">{rel.nombre}</b>
              <small className="text-[11px] text-muted-foreground">{categoria.nombre}</small>
            </span>
            <ArrowRight className="size-3.5 shrink-0 text-muted-foreground" />
          </button>
        )
      })}
    </div>
  )
}
