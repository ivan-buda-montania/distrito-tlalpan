import { useState } from 'react'
import { Filter, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { useAppStore } from '@/store'
import { FilterSidebarContent } from '@/shared/components/filters/FilterSidebarContent'

export function FilterSidebar() {
  const clearFilters = useAppStore((s) => s.clearFilters)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      {/* Desktop: riel fijo */}
      <aside className="hidden w-[272px] shrink-0 flex-col border-r border-border bg-card lg:flex">
        <div className="flex items-center justify-between border-b border-border px-4 py-3.5">
          <h3 className="flex items-center gap-1.75 text-[13px] font-bold">
            <Filter className="size-3.75 text-primary" /> Capas y filtros
          </h3>
        </div>
        <ScrollArea className="min-h-0 flex-1">
          <div className="py-1.5">
            <FilterSidebarContent />
          </div>
        </ScrollArea>
        <div className="border-t border-border bg-background p-3">
          <Button variant="outline" size="sm" className="w-full" onClick={clearFilters}>
            <RotateCcw className="size-3.5" /> Restablecer
          </Button>
        </div>
      </aside>

      {/* Móvil: botón flotante + Sheet */}
      <Button
        variant="secondary"
        size="sm"
        onClick={() => setMobileOpen(true)}
        className="absolute left-3 top-3 z-20 shadow-lg lg:hidden"
      >
        <Filter className="size-3.75" /> Filtros
      </Button>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-[86vw] max-w-90 p-0">
          <SheetHeader className="border-b border-border">
            <SheetTitle className="flex items-center gap-1.75 text-[13px]">
              <Filter className="size-3.75 text-primary" /> Capas y filtros
            </SheetTitle>
          </SheetHeader>
          <ScrollArea className="min-h-0 flex-1">
            <div className="py-1.5">
              <FilterSidebarContent />
            </div>
          </ScrollArea>
          <div className="border-t border-border p-3">
            <Button variant="outline" size="sm" className="w-full" onClick={clearFilters}>
              <RotateCcw className="size-3.5" /> Restablecer
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
