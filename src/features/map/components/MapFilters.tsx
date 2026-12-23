import { Search, X } from 'lucide-react'
import { useShallow } from 'zustand/react/shallow'
import { useAppStore } from '@/store'
import { useBusqueda } from '@/hooks/useBusqueda'
import { CLASES } from '@/data/clases'
import { canSeePendingLayer } from '@/lib/permissions'
import { CATEGORIAS } from '@/data/seed/categorias'
import type { Comunidad } from '@/types/taxonomy'

interface ChipProps {
  activo: boolean
  onClick: () => void
  children: React.ReactNode
}

function Chip({ activo, onClick, children }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={activo}
      onClick={onClick}
      className={`flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-[15px] font-semibold shadow-md transition-colors ${
        activo
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-transparent bg-card text-foreground hover:border-primary/50 hover:bg-accent'
      }`}
    >
      {children}
    </button>
  )
}

interface MapFiltersProps {
  actividad: Comunidad | null
  onQuitarActividad: () => void
  hayFiltros: boolean
  onBorrar: () => void
}

/** Filtros que flotan sobre el mapa. En pantallas chicas cada fila se desliza. */
export function MapFilters({ actividad, onQuitarActividad, hayFiltros, onBorrar }: MapFiltersProps) {
  const role = useAppStore((s) => s.role)
  const [busqueda, setBusqueda] = useBusqueda()
  const activeCategories = useAppStore((s) => s.activeCategories)
  const toggleCategory = useAppStore((s) => s.toggleCategory)
  const showPendingLayer = useAppStore((s) => s.showPendingLayer)
  const togglePendingLayer = useAppStore((s) => s.togglePendingLayer)

  // No se ofrece un tipo que no tiene ningún lugar.
  const conLugares = useAppStore(
    useShallow((s) => [...new Set(s.fichas.filter((f) => !f.denue).map((f) => f.categoria))]),
  )
  const categorias = CATEGORIAS.filter(
    (c) => conLugares.includes(c.id) || CLASES.some((x) => x.categoria === c.id && x.total > 0),
  )

  // Los huecos entre botones dejan pasar el toque al mapa. El relleno vertical
  // deja sitio a las sombras, que el desplazamiento horizontal recortaría.
  const fila =
    'flex items-center gap-2 overflow-x-auto px-3 pb-2.5 [scrollbar-width:none] *:pointer-events-auto sm:px-5 xl:contents'

  return (
    <div className="pointer-events-none xl:flex xl:flex-wrap xl:gap-2 xl:px-5 xl:pb-2.5">
      <div className={fila}>
        <label className="flex h-11 min-w-48 max-w-80 flex-1 items-center gap-2 rounded-full border border-transparent bg-card px-4 shadow-md xl:w-64 xl:flex-none focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/30">
          <Search className="size-5 shrink-0 text-muted-foreground" />
          <input
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Busca un lugar"
            aria-label="Busca un lugar"
            className="w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted-foreground"
          />
        </label>

        {actividad && (
          <button
            type="button"
            onClick={onQuitarActividad}
            aria-label={`Quitar ${actividad.nombreFacil}`}
            className="flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-[15px] font-semibold text-white shadow-md"
            style={{ backgroundColor: actividad.color }}
          >
            <actividad.icon className="size-5" />
            {actividad.nombreFacil}
            <X className="size-4.5" />
          </button>
        )}

        {canSeePendingLayer(role) && (
          <Chip activo={showPendingLayer} onClick={togglePendingLayer}>
            Por revisar
          </Chip>
        )}

        {hayFiltros && (
          <button
            type="button"
            onClick={onBorrar}
            className="h-11 shrink-0 whitespace-nowrap rounded-full bg-card px-4 text-[15px] font-semibold text-brand-alerta shadow-md hover:bg-accent"
          >
            Borrar filtros
          </button>
        )}
      </div>

      <div className={fila}>
        <div role="group" aria-label="¿Qué buscas?" className="flex shrink-0 items-center gap-2">
          {categorias.map((c) => (
            <Chip key={c.id} activo={activeCategories.has(c.id)} onClick={() => toggleCategory(c.id)}>
              <c.icon className="size-4.5" />
              {c.nombreFacil}
            </Chip>
          ))}
        </div>
      </div>
    </div>
  )
}
