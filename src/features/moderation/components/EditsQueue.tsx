import { toast } from 'sonner'
import { Check, X, PenLine } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/store'
import { DiffView } from '@/shared/components/DiffView'
import { applyEdicion } from '@/services/moderationService'

export function EditsQueue() {
  const ediciones = useAppStore((s) => s.ediciones)
  const fichas = useAppStore((s) => s.fichas)
  const removeEdicion = useAppStore((s) => s.removeEdicion)

  if (ediciones.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2.5 py-12 text-center">
        <PenLine className="size-8 text-muted-foreground/50" />
        <p className="text-[13.5px] font-semibold">Sin ediciones sugeridas</p>
      </div>
    )
  }

  async function aplicar(id: string, ficha?: string) {
    await applyEdicion(id)
    toast.success(`Se aplicó el cambio a “${ficha ?? 'la ficha'}”.`)
  }

  function descartar(id: string, ficha?: string) {
    removeEdicion(id)
    toast.info(`Se descartó la sugerencia para “${ficha ?? 'la ficha'}”.`)
  }

  return (
    <div className="space-y-3">
      {ediciones.map((e) => {
        const ficha = fichas.find((f) => f.id === e.fichaId)
        return (
          <Card key={e.id} className="rounded-xl py-4">
            <CardContent className="px-4.5">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <b className="text-[13.5px] font-bold">{ficha?.nombre ?? e.fichaId}</b>
                <span className="font-mono-label text-[10.5px] text-muted-foreground">
                  sugerido por {e.quien} · {e.fecha}
                </span>
              </div>
              {e.nota && <p className="mt-1.5 text-[12.5px] text-foreground/85">{e.nota}</p>}
              <div className="mt-2.5">
                <DiffView campo={e.campo} antes={e.antes} ahora={e.ahora} />
              </div>
              <div className="mt-3 flex gap-1.5">
                <Button variant="outline" size="sm" onClick={() => descartar(e.id, ficha?.nombre)}>
                  <X className="size-3.5" /> Descartar
                </Button>
                <Button size="sm" onClick={() => aplicar(e.id, ficha?.nombre)}>
                  <Check className="size-3.5" /> Aplicar cambio
                </Button>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
