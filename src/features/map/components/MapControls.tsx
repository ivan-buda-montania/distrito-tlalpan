import { Plus, Minus, LocateFixed } from 'lucide-react'

interface MapControlsProps {
  onZoomIn: () => void
  onZoomOut: () => void
  onFit: () => void
}

export function MapControls({ onZoomIn, onZoomOut, onFit }: MapControlsProps) {
  return (
    <div className="absolute right-3 top-(--arriba) z-10 sm:right-5 flex flex-col gap-2">
      <div className="overflow-hidden rounded-2xl bg-card/95 shadow-lg backdrop-blur">
        <button
          type="button"
          onClick={onZoomIn}
          aria-label="Acercar"
          className="grid size-12 place-items-center text-foreground hover:bg-accent"
        >
          <Plus className="size-6" />
        </button>
        <div className="h-px bg-border" />
        <button
          type="button"
          onClick={onZoomOut}
          aria-label="Alejar"
          className="grid size-12 place-items-center text-foreground hover:bg-accent"
        >
          <Minus className="size-6" />
        </button>
      </div>
      <div className="overflow-hidden rounded-2xl bg-card/95 shadow-lg backdrop-blur">
        <button
          type="button"
          onClick={onFit}
          aria-label="Centrar el mapa"
          title="Centrar el mapa"
          className="grid size-12 place-items-center text-foreground hover:bg-accent"
        >
          <LocateFixed className="size-6" />
        </button>
      </div>
    </div>
  )
}
