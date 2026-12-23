import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { Visibilidad } from '@/types/taxonomy'

const OPCIONES: Visibilidad[] = ['publico', 'registrados', 'oculto']

const LABEL: Record<Visibilidad, string> = {
  publico: 'Todos',
  registrados: 'Solo personas con cuenta',
  oculto: 'Solo quienes cuidan el mapa',
}

export function VisibilitySelect({
  value,
  onChange,
}: {
  value: Visibilidad
  onChange: (value: Visibilidad) => void
}) {
  return (
    <Select value={value} onValueChange={(v) => onChange(v as Visibilidad)}>
      <SelectTrigger className="w-full" aria-label="¿Quién puede ver estos datos?">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {OPCIONES.map((o) => (
          <SelectItem key={o} value={o}>
            {LABEL[o]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
