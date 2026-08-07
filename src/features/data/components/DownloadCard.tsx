import type { LucideIcon } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface DownloadCardProps {
  icon: LucideIcon
  titulo: string
  descripcion: string
  etiquetaBoton: string
  onDescargar: () => void
  deshabilitado?: boolean
}

export function DownloadCard({
  icon: Icon,
  titulo,
  descripcion,
  etiquetaBoton,
  onDescargar,
  deshabilitado,
}: DownloadCardProps) {
  return (
    <Card className="rounded-xl">
      <CardContent className="flex flex-col gap-3 px-4.5">
        <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
          <Icon className="size-4.5" />
        </span>
        <div>
          <b className="block text-[13.5px] font-semibold">{titulo}</b>
          <p className="mt-0.5 text-[12px] leading-relaxed text-muted-foreground">{descripcion}</p>
        </div>
        <Button variant="outline" size="sm" onClick={onDescargar} disabled={deshabilitado}>
          {etiquetaBoton}
        </Button>
      </CardContent>
    </Card>
  )
}
