import { useVisibleFichas } from '@/hooks/useVisibleFichas'
import { MapCanvas } from '@/features/map/components/MapCanvas'
import { FilterSidebar } from '@/shared/components/filters/FilterSidebar'
import { BreadcrumbChips } from '@/shared/components/filters/BreadcrumbChips'
import { FichaPanel } from '@/features/map/components/ficha-panel/FichaPanel'
import { useFichaUrlSync } from '@/features/map/hooks/useFichaUrlSync'

export function MapView() {
  const fichas = useVisibleFichas()
  useFichaUrlSync()

  return (
    <div className="relative flex min-h-0 flex-1">
      <FilterSidebar />
      <div className="relative flex min-h-0 flex-1">
        <MapCanvas fichas={fichas} />
        <BreadcrumbChips />
      </div>
      <FichaPanel />
    </div>
  )
}
