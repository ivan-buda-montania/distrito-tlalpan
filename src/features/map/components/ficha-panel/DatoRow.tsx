import { Lock } from 'lucide-react'
import { useAppStore } from '@/store'
import { canViewField } from '@/lib/permissions'
import { VISIBILIDAD_LABEL, type Visibilidad } from '@/types/taxonomy'

interface DatoRowProps {
  label: string
  value?: string
  visibilidad?: Visibilidad
}

export function DatoRow({ label, value, visibilidad }: DatoRowProps) {
  const role = useAppStore((s) => s.role)
  if (!value) return null

  const visible = !visibilidad || canViewField(visibilidad, role)

  return (
    <div className="flex gap-2.5 border-b border-dashed border-border/70 py-1.75 text-[12.8px] last:border-b-0">
      <span className="w-[104px] shrink-0 text-muted-foreground">{label}</span>
      {visible ? (
        <span className="flex-1 font-medium break-words">
          {value}
          {visibilidad && visibilidad !== 'publico' && (
            <span className="font-mono-label ml-1.5 rounded bg-muted px-1 py-0.5 text-[9px] uppercase text-muted-foreground">
              {VISIBILIDAD_LABEL[visibilidad]}
            </span>
          )}
        </span>
      ) : (
        <span className="flex flex-1 items-center gap-1.5 italic text-muted-foreground">
          <Lock className="size-3 shrink-0" />
          {visibilidad === 'oculto'
            ? 'Oculto por decisión del actor'
            : 'Visible para usuarios registrados'}
        </span>
      )}
    </div>
  )
}
