import { COMUNIDADES } from '@/data/seed/comunidades'
import type { Ficha } from '@/types/ficha'
import type { ComunidadId } from '@/types/taxonomy'

interface ActivityBarProps {
  /** Lugares de la alcaldía con todos los filtros menos la actividad. */
  fichas: Ficha[]
  actividadId: ComunidadId | null
  onElegir: (id: ComunidadId | null) => void
}

/** En el celular la fila se desliza: trae a la vista el botón elegido. */
function mostrar(boton: HTMLButtonElement | null) {
  boton?.scrollIntoView({ inline: 'center', block: 'nearest' })
}

/** Botones de actividad con su conteo; también explican los colores de los pines. */
export function ActivityBar({ fichas, actividadId, onElegir }: ActivityBarProps) {
  return (
    <div
      role="group"
      aria-label="Actividades"
      className="shrink-0 overflow-x-auto border-t border-border bg-card px-3 py-2.5 [scrollbar-width:none]"
    >
      <div className="mx-auto flex w-max gap-1.5">
      {COMUNIDADES.map((c) => {
        const n = fichas.filter((f) => f.comunidades.includes(c.id)).length
        const activo = actividadId === c.id
        return (
          <button
            key={c.id}
            ref={activo ? mostrar : undefined}
            type="button"
            aria-pressed={activo}
            disabled={n === 0 && !activo}
            onClick={() => onElegir(activo ? null : c.id)}
            className={`flex h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border pl-1.5 pr-2.5 text-[13px] font-semibold transition-colors disabled:opacity-45 ${
              activo ? 'text-white' : 'border-input bg-card enabled:hover:bg-accent'
            }`}
            style={activo ? { backgroundColor: c.color, borderColor: c.color } : undefined}
          >
            <span
              className="grid size-7 place-items-center rounded-full text-white"
              style={{ backgroundColor: c.color }}
            >
              <c.icon className="size-4" />
            </span>
            {c.nombreFacil}
            <span className={activo ? 'text-white' : 'text-muted-foreground'}>{n.toLocaleString('es-MX')}</span>
          </button>
        )
      })}
      </div>
    </div>
  )
}
