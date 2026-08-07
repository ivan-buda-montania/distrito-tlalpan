import { useMemo } from 'react'
import { useAppStore } from '@/store'
import { canSeePendingLayer } from '@/lib/permissions'
import type { Ficha } from '@/types/ficha'

/**
 * Fichas visibles según filtros activos (categoría/comunidad/formalidad/
 * búsqueda) y, si el rol lo permite y la capa está encendida, incluye las
 * fichas pendientes de moderación. La usan Mapa y Directorio por igual.
 */
export function useVisibleFichas(): Ficha[] {
  const fichas = useAppStore((s) => s.fichas)
  const pendientes = useAppStore((s) => s.pendientes)
  const role = useAppStore((s) => s.role)
  const query = useAppStore((s) => s.query)
  const activeCategories = useAppStore((s) => s.activeCategories)
  const activeCommunities = useAppStore((s) => s.activeCommunities)
  const activeFormalities = useAppStore((s) => s.activeFormalities)
  const showPendingLayer = useAppStore((s) => s.showPendingLayer)

  return useMemo(() => {
    const base = showPendingLayer && canSeePendingLayer(role) ? [...fichas, ...pendientes] : fichas
    const q = query.trim().toLowerCase()

    return base.filter((f) => {
      if (!activeCategories.has(f.categoria)) return false
      if (activeCommunities.size && !f.comunidades.some((c) => activeCommunities.has(c))) return false
      if (activeFormalities.size && !activeFormalities.has(f.formalidad)) return false
      if (q) {
        const haystack =
          `${f.nombre} ${f.colonia} ${f.disciplinas.join(' ')} ${f.descripcion} ${f.obra} ${f.id}`.toLowerCase()
        if (!haystack.includes(q)) return false
      }
      return true
    })
  }, [fichas, pendientes, role, query, activeCategories, activeCommunities, activeFormalities, showPendingLayer])
}
