import { useState } from 'react'
import { toast } from 'sonner'
import { CheckCheck, Flag } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useAppStore } from '@/store'
import { resolveReporte } from '@/services/moderationService'
import type { Reporte } from '@/types/moderation'

function ResolveDialog({ reporte, onClose }: { reporte: Reporte; onClose: () => void }) {
  const [nota, setNota] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function confirmar() {
    if (!nota.trim()) return
    setEnviando(true)
    await resolveReporte(reporte.id, nota.trim())
    setEnviando(false)
    toast.success('Reporte marcado como resuelto.')
    onClose()
  }

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Resolver reporte</DialogTitle>
          <DialogDescription>“{reporte.nota}”</DialogDescription>
        </DialogHeader>
        <div className="space-y-1.5">
          <Label htmlFor="notaResolucion">¿Cómo se resolvió?</Label>
          <Textarea
            id="notaResolucion"
            value={nota}
            onChange={(e) => setNota(e.target.value)}
            rows={3}
            placeholder="Describe la acción tomada…"
          />
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button disabled={!nota.trim() || enviando} onClick={confirmar}>
            Marcar resuelto
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function ReportsQueue() {
  const reportes = useAppStore((s) => s.reportes)
  const fichas = useAppStore((s) => s.fichas)
  const [target, setTarget] = useState<Reporte | null>(null)

  const abiertos = reportes.filter((r) => r.estado === 'abierto')

  if (abiertos.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2.5 py-12 text-center">
        <Flag className="size-8 text-muted-foreground/50" />
        <p className="text-[13.5px] font-semibold">Sin reportes abiertos</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {abiertos.map((r) => {
        const ficha = fichas.find((f) => f.id === r.fichaId)
        return (
          <Card key={r.id} className="rounded-xl py-4">
            <CardContent className="px-4.5">
              <div className="flex flex-wrap items-center gap-2">
                <b className="text-[13.5px] font-bold">{ficha?.nombre ?? r.fichaId}</b>
                <Badge variant="outline">{r.tipo}</Badge>
              </div>
              <p className="font-mono-label mt-0.5 text-[10.5px] text-muted-foreground">
                reportado por {r.quien} · {r.fecha}
              </p>
              <p className="mt-1.5 text-[12.5px] text-foreground/85">{r.nota}</p>
              <div className="mt-3">
                <Button size="sm" onClick={() => setTarget(r)}>
                  <CheckCheck className="size-3.5" /> Marcar resuelto
                </Button>
              </div>
            </CardContent>
          </Card>
        )
      })}

      {target && <ResolveDialog reporte={target} onClose={() => setTarget(null)} />}
    </div>
  )
}
