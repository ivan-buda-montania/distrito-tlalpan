import { Plus, Minus, Compass } from 'lucide-react'

interface MapControlsProps {
  onZoomIn: () => void
  onZoomOut: () => void
  onFit: () => void
}

export function MapControls({ onZoomIn, onZoomOut, onFit }: MapControlsProps) {
  return (
    <div className="absolute right-4 top-4 z-10 flex flex-col gap-2">
      <div className="overflow-hidden rounded-[11px] bg-card/95 shadow-lg backdrop-blur">
        <button
          type="button"
          onClick={onZoomIn}
          aria-label="Acercar"
          className="grid size-9 place-items-center text-foreground hover:bg-accent"
        >
          <Plus className="size-4.25" />
        </button>
        <div className="h-px bg-border" />
        <button
          type="button"
          onClick={onZoomOut}
          aria-label="Alejar"
          className="grid size-9 place-items-center text-foreground hover:bg-accent"
        >
          <Minus className="size-4.25" />
        </button>
      </div>
      <div className="overflow-hidden rounded-[11px] bg-card/95 shadow-lg backdrop-blur">
        <button
          type="button"
          onClick={onFit}
          aria-label="Encuadrar el distrito"
          title="Encuadrar el distrito"
          className="grid size-9 place-items-center text-foreground hover:bg-accent"
        >
          <Compass className="size-4.25" />
        </button>
      </div>
    </div>
  )
}
