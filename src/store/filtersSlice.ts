import type { StateCreator } from 'zustand'
import type { AppState } from '@/store'
import type { CategoriaId, ComunidadId, FormalidadId } from '@/types/taxonomy'

/** Compartida por Mapa y Directorio — un solo lugar de verdad para "qué se ve". */
export interface FiltersSlice {
  query: string
  /** En los tres conjuntos, vacío significa "todos". */
  activeCategories: Set<CategoriaId>
  activeCommunities: Set<ComunidadId>
  activeFormalities: Set<FormalidadId>
  showPendingLayer: boolean

  setQuery: (query: string) => void
  toggleCategory: (id: CategoriaId) => void
  toggleCommunity: (id: ComunidadId) => void
  /** Deja una sola comunidad activa, o todas con `null`. */
  setCommunity: (id: ComunidadId | null) => void
  toggleFormality: (id: FormalidadId) => void
  togglePendingLayer: () => void
  clearFilters: () => void
}

function toggled<T>(set: Set<T>, id: T): Set<T> {
  const next = new Set(set)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  return next
}

export const createFiltersSlice: StateCreator<AppState, [], [], FiltersSlice> = (set) => ({
  query: '',
  activeCategories: new Set(),
  activeCommunities: new Set(),
  activeFormalities: new Set(),
  showPendingLayer: true,

  setQuery: (query) => set({ query }),
  toggleCategory: (id) => set((s) => ({ activeCategories: toggled(s.activeCategories, id) })),
  toggleCommunity: (id) => set((s) => ({ activeCommunities: toggled(s.activeCommunities, id) })),
  setCommunity: (id) => set({ activeCommunities: new Set(id ? [id] : []) }),
  toggleFormality: (id) => set((s) => ({ activeFormalities: toggled(s.activeFormalities, id) })),
  togglePendingLayer: () => set((s) => ({ showPendingLayer: !s.showPendingLayer })),

  clearFilters: () =>
    set({
      query: '',
      activeCategories: new Set(),
      activeCommunities: new Set(),
      activeFormalities: new Set(),
    }),
})
