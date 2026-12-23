import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Check, X, GitMerge, ExternalLink, AlertTriangle, Inbox } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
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
import { ubicacionDeFicha } from '@/lib/municipio'
import { resolveFichaLocation } from '@/lib/permissions'
import { CATEGORIA_BY_ID } from '@/data/seed/categorias'
import {
  approveFicha,
  rejectFicha,
  mergeFicha,
  compararParaFusion,
  type FieldResolutionMap,
} from '@/services/moderationService'
import type { Pendiente } from '@/types/ficha'

function RejectDialog({ pendiente, onClose }: { pendiente: Pendiente; onClose: () => void }) {
  const [motivo, setMotivo] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function confirmar() {
    if (!motivo.trim()) return
    setEnviando(true)
    await rejectFicha(pendiente.id, motivo.trim())
    setEnviando(false)
    toast.success(`Se rechazó “${pendiente.nombre}”.`)
    onClose()
  }

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Rechazar registro</DialogTitle>
          <DialogDescription>
            Explica por qué se rechaza “{pendiente.nombre}”. Queda un registro auditable en la
            cola de rechazados.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-1.5">
          <Label htmlFor="motivoRechazo">Motivo</Label>
          <Textarea
            id="motivoRechazo"
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
            rows={3}
            placeholder="Ej. Información incompleta, no corresponde a Tlalpan…"
          />
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant="destructive" disabled={!motivo.trim() || enviando} onClick={confirmar}>
            Rechazar registro
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function MergeDialog({
  pendiente,
  destinoNombre,
  onClose,
}: {
  pendiente: Pendiente
  destinoNombre: string
  onClose: () => void
}) {
  const fichas = useAppStore((s) => s.fichas)
  const destino = fichas.find((f) => f.id === pendiente.duplicadoDe)
  const comparados = useMemo(
    () => (destino ? compararParaFusion(destino, pendiente) : []),
    [destino, pendiente],
  )
  const [resolutions, setResolutions] = useState<FieldResolutionMap>({})
  const [enviando, setEnviando] = useState(false)

  async function confirmar() {
    setEnviando(true)
    await mergeFicha(pendiente.id, resolutions)
    setEnviando(false)
    toast.success(`Se fusionó con “${destinoNombre}”.`)
    onClose()
  }

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Fusionar con “{destinoNombre}”</DialogTitle>
          <DialogDescription>
            Elige, campo por campo, si conservar el valor actual o tomar el del registro
            duplicado. Los campos iguales no se muestran.
          </DialogDescription>
        </DialogHeader>

        {comparados.length === 0 ? (
          <p className="rounded-lg border border-dashed border-border bg-muted/40 px-3 py-4 text-center text-[12.5px] text-muted-foreground">
            No hay diferencias de contenido entre ambos registros.
          </p>
        ) : (
          <div className="max-h-80 space-y-3 overflow-y-auto">
            {comparados.map((c) => (
              <div key={c.campo} className="rounded-lg border border-border p-2.5">
                <span className="font-mono-label mb-1.5 block text-[10px] uppercase text-muted-foreground">
                  {c.campo}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(['destino', 'duplicado'] as const).map((origen) => {
                    const valor = origen === 'destino' ? c.valorDestino : c.valorDuplicado
                    const activo = (resolutions[c.campo] ?? 'destino') === origen
                    return (
                      <button
                        key={origen}
                        type="button"
                        onClick={() => setResolutions((r) => ({ ...r, [c.campo]: origen }))}
                        className={`rounded-md border px-2.5 py-1.5 text-left text-[12px] transition-colors ${
                          activo
                            ? 'border-primary bg-primary/6 ring-1 ring-primary/25'
                            : 'border-border hover:bg-accent'
                        }`}
                      >
                        <span className="font-mono-label mb-0.5 block text-[9px] uppercase text-muted-foreground">
                          {origen === 'destino' ? 'Actual' : 'Duplicado'}
                        </span>
                        {valor || '(vacío)'}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        <DialogFooter>
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button disabled={enviando} onClick={confirmar}>
            Confirmar fusión
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function PendingQueue() {
  const navigate = useNavigate()
  const pendientes = useAppStore((s) => s.pendientes)
  const fichas = useAppStore((s) => s.fichas)
  const role = useAppStore((s) => s.role)
  const openFicha = useAppStore((s) => s.openFicha)
  const flyTo = useAppStore((s) => s.flyTo)

  const [rejectTarget, setRejectTarget] = useState<Pendiente | null>(null)
  const [mergeTarget, setMergeTarget] = useState<Pendiente | null>(null)

  function verEnMapa(p: Pendiente) {
    const loc = resolveFichaLocation(p, role)
    openFicha(p.id)
    flyTo(loc.lon, loc.lat, 15)
    navigate('/mapa')
  }

  async function aprobar(p: Pendiente) {
    await approveFicha(p.id)
    toast.success(`Se publicó “${p.nombre}”.`)
  }

  if (pendientes.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2.5 py-12 text-center">
        <Inbox className="size-8 text-muted-foreground/50" />
        <p className="text-[13.5px] font-semibold">Sin registros nuevos por aprobar</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {pendientes.map((p) => {
        const categoria = CATEGORIA_BY_ID[p.categoria]
        const Icon = categoria.icon
        const duplicado = p.duplicadoDe ? fichas.find((f) => f.id === p.duplicadoDe) : null

        return (
          <Card key={p.id} className="rounded-xl py-4">
            <CardContent className="flex gap-3.5 px-4.5">
              <span
                className="grid size-10 shrink-0 place-items-center rounded-[11px] text-white"
                style={{ backgroundColor: categoria.color }}
              >
                <Icon className="size-4.5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <b className="text-[14px] font-bold">{p.nombre}</b>
                  <span className="font-mono-label text-[10.5px] text-muted-foreground">{p.id}</span>
                </div>
                <p className="font-mono-label mt-0.5 text-[10.5px] text-muted-foreground">
                  {categoria.nombre} · {ubicacionDeFicha(p)} · enviado por {p.historial[0]?.autor}
                </p>
                <p className="mt-1.5 line-clamp-2 text-[12.8px] text-foreground/85">{p.descripcion}</p>

                {duplicado && (
                  <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-brand-cempa/35 bg-brand-cempa/12 px-2.5 py-2 text-[12px] text-brand-alerta">
                    <AlertTriangle className="mt-0.5 size-3.5 shrink-0" />
                    <span>
                      Coincidencia detectada con <b>{duplicado.nombre}</b> ({duplicado.id}) — revisa
                      antes de aprobar.
                    </span>
                  </div>
                )}

                <div className="mt-3 flex flex-wrap gap-1.5">
                  <Button variant="outline" size="sm" onClick={() => verEnMapa(p)}>
                    <ExternalLink className="size-3.5" /> Ver ficha
                  </Button>
                  {duplicado && (
                    <Button variant="outline" size="sm" onClick={() => setMergeTarget(p)}>
                      <GitMerge className="size-3.5" /> Fusionar
                    </Button>
                  )}
                  <Button variant="outline" size="sm" onClick={() => setRejectTarget(p)}>
                    <X className="size-3.5" /> Rechazar
                  </Button>
                  <Button size="sm" onClick={() => aprobar(p)}>
                    <Check className="size-3.5" /> Aprobar y publicar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}

      {rejectTarget && <RejectDialog pendiente={rejectTarget} onClose={() => setRejectTarget(null)} />}
      {mergeTarget && (
        <MergeDialog
          pendiente={mergeTarget}
          destinoNombre={fichas.find((f) => f.id === mergeTarget.duplicadoDe)?.nombre ?? ''}
          onClose={() => setMergeTarget(null)}
        />
      )}
    </div>
  )
}
