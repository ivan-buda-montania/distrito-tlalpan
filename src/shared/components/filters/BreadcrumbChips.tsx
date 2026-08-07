import { X } from 'lucide-react'
import { useAppStore } from '@/store'
import { useVisibleFichas } from '@/hooks/useVisibleFichas'
import { CATEGORIAS, FORMALIDAD_BY_ID } from '@/data/seed/categorias'
import { COMUNIDAD_BY_ID } from '@/data/seed/comunidades'
import { cn } from '@/lib/utils'

export function BreadcrumbChips({ className }: { className?: string }) {
  const fichas = useAppStore((s) => s.fichas)
  const query = useAppStore((s) => s.query)
  const setQuery = useAppStore((s) => s.setQuery)
  const activeCategories = useAppStore((s) => s.activeCategories)
  const activeCommunities = useAppStore((s) => s.activeCommunities)
  const activeFormalities = useAppStore((s) => s.activeFormalities)
  const toggleCommunity = useAppStore((s) => s.toggleCommunity)
  const toggleFormality = useAppStore((s) => s.toggleFormality)
  const clearFilters = useAppStore((s) => s.clearFilters)

  const visibles = useVisibleFichas()

  const hayFiltrosActivos =
    activeCommunities.size > 0 ||
    activeFormalities.size > 0 ||
    query.trim() !== '' ||
    activeCategories.size < CATEGORIAS.length

  return (
    <div
      className={cn(
        'absolute left-3 top-14 z-10 flex max-w-[calc(100%-5.5rem)] flex-wrap items-center gap-1.75 lg:top-3',
        className,
      )}
    >
      <span className="flex items-center gap-1.5 rounded-full bg-card/95 px-3 py-1.25 text-[11.5px] font-semibold shadow-lg backdrop-blur">
        <span className="font-mono-label text-primary">{visibles.length}</span>
        de {fichas.length} fichas
      </span>

      {[...activeCommunities].map((id) => (
        <button
          key={id}
          type="button"
          onClick={() => toggleCommunity(id)}
          className="flex items-center gap-1 rounded-full bg-card/95 px-2.5 py-1.25 text-[11px] font-medium shadow-lg backdrop-blur hover:bg-accent"
        >
          {COMUNIDAD_BY_ID[id].nombre}
          <X className="size-3" />
        </button>
      ))}

      {[...activeFormalities].map((id) => (
        <button
          key={id}
          type="button"
          onClick={() => toggleFormality(id)}
          className="flex items-center gap-1 rounded-full bg-card/95 px-2.5 py-1.25 text-[11px] font-medium shadow-lg backdrop-blur hover:bg-accent"
        >
          {FORMALIDAD_BY_ID[id].nombre}
          <X className="size-3" />
        </button>
      ))}

      {query.trim() !== '' && (
        <button
          type="button"
          onClick={() => setQuery('')}
          className="flex items-center gap-1 rounded-full bg-card/95 px-2.5 py-1.25 text-[11px] font-medium shadow-lg backdrop-blur hover:bg-accent"
        >
          “{query}”
          <X className="size-3" />
        </button>
      )}

      {hayFiltrosActivos && (
        <button
          type="button"
          onClick={clearFilters}
          className="rounded-full bg-brand-tezontle px-2.5 py-1.25 text-[11px] font-semibold text-white shadow-lg hover:bg-brand-tezontle/90"
        >
          Quitar filtros
        </button>
      )}
    </div>
  )
}
