import { useMemo } from 'react'
import { useAppStore } from '@/store'
import { canSeePendingLayer } from '@/lib/permissions'
import { filtrarFichas } from '@/lib/filtrarFichas'
import type { Ficha } from '@/types/ficha'
import type { ComunidadId } from '@/types/taxonomy'

const TODAS: ReadonlySet<ComunidadId> = new Set()

/**
 * Fichas visibles según filtros activos (categoría/comunidad/formalidad/
 * búsqueda) y, si el rol lo permite y la capa está encendida, incluye las
 * fichas pendientes de moderación. La usan Mapa y Directorio por igual.
 *
 * `ignorarActividad` aplica todo menos la comunidad temática: sirve para
 * contar cuántos lugares habría en cada actividad.
 */
export function useVisibleFichas({ ignorarActividad = false } = {}): Ficha[] {
  const fichas = useAppStore((s) => s.fichas)
  const pendientes = useAppStore((s) => s.pendientes)
  const role = useAppStore((s) => s.role)
  const query = useAppStore((s) => s.query)
  const activeCategories = useAppStore((s) => s.activeCategories)
  const communities = useAppStore((s) => s.activeCommunities)
  const activeFormalities = useAppStore((s) => s.activeFormalities)
  const showPendingLayer = useAppStore((s) => s.showPendingLayer)
  const activeCommunities = ignorarActividad ? TODAS : communities

  return useMemo(() => {
    const base = showPendingLayer && canSeePendingLayer(role) ? [...fichas, ...pendientes] : fichas
    return filtrarFichas(base, { query, activeCategories, activeCommunities, activeFormalities })
  }, [fichas, pendientes, role, query, activeCategories, activeCommunities, activeFormalities, showPendingLayer])
}
