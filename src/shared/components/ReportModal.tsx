import { useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useAppStore } from '@/store'
import { submitReporte } from '@/services/moderationService'
import type { ReporteTipo } from '@/types/moderation'

const TIPOS: ReporteTipo[] = [
  'Registro duplicado',
  'Dato erróneo',
  'Contenido inapropiado',
  'El actor ya no existe',
]

export function ReportModal() {
  const openModalState = useAppStore((s) => s.openModalState)
  const closeModal = useAppStore((s) => s.closeModal)
  const fichas = useAppStore((s) => s.fichas)
  const pendientes = useAppStore((s) => s.pendientes)

  const open = openModalState?.kind === 'report'
  const ficha = useMemo(
    () => [...fichas, ...pendientes].find((f) => f.id === openModalState?.fichaId) ?? null,
    [fichas, pendientes, openModalState?.fichaId],
  )

  const [tipo, setTipo] = useState<ReporteTipo>(TIPOS[0])
  const [nota, setNota] = useState('')
  const [enviando, setEnviando] = useState(false)

  useEffect(() => {
    if (open) {
      setTipo(TIPOS[0])
      setNota('')
    }
  }, [open, openModalState?.fichaId])

  if (!ficha) return null

  const puedeEnviar = nota.trim() !== ''

  async function enviar() {
    if (!ficha || !puedeEnviar) return
    setEnviando(true)
    await submitReporte({ fichaId: ficha.id, tipo, nota: nota.trim() })
    setEnviando(false)
    closeModal()
    toast.success('Gracias, tu reporte se envió a moderación.')
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && closeModal()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Reportar ficha</DialogTitle>
          <DialogDescription>Cuéntanos qué está mal con “{ficha.nombre}”.</DialogDescription>
        </DialogHeader>

        <div className="space-y-3.5">
          <div className="space-y-1.5">
            <Label>Tipo de reporte</Label>
            <Select value={tipo} onValueChange={(v) => setTipo(v as ReporteTipo)}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {TIPOS.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="notaReporte">Descripción</Label>
            <Textarea
              id="notaReporte"
              value={nota}
              onChange={(e) => setNota(e.target.value)}
              placeholder="Describe el problema con el mayor detalle posible…"
              rows={3}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={closeModal}>
            Cancelar
          </Button>
          <Button variant="destructive" onClick={enviar} disabled={!puedeEnviar || enviando}>
            Enviar reporte
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
