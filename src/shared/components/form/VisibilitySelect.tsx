import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { VISIBILIDAD_LABEL, type Visibilidad } from '@/types/taxonomy'

const OPCIONES: Visibilidad[] = ['publico', 'registrados', 'oculto']

export function VisibilitySelect({
  value,
  onChange,
}: {
  value: Visibilidad
  onChange: (value: Visibilidad) => void
}) {
  return (
    <Select value={value} onValueChange={(v) => onChange(v as Visibilidad)}>
      <SelectTrigger className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {OPCIONES.map((o) => (
          <SelectItem key={o} value={o}>
            {VISIBILIDAD_LABEL[o]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
