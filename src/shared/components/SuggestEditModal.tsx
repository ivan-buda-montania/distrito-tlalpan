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
import { submitEdicion } from '@/services/moderationService'
import type { Ficha } from '@/types/ficha'

// Cada campo aquí tiene una escritura exacta y sin ambigüedad de vuelta a la
// ficha (ver CAMPO_WRITERS en moderationService.ts) — a diferencia del
// prototipo original, que ofrecía un campo "Contacto" combinado que no podía
// reescribirse de forma confiable al aplicar la edición.
const CAMPOS = [
  'Nombre',
  'Descripción',
  'Obra / actividad',
  'Colonia',
  'Correo',
  'Teléfono',
  'Web',
  'Horario',
  'Aforo',
  'Disciplinas',
  'Necesidades',
] as const

function valorActual(ficha: Ficha, campo: string): string {
  switch (campo) {
    case 'Nombre':
      return ficha.nombre
    case 'Descripción':
      return ficha.descripcion
    case 'Obra / actividad':
      return ficha.obra
    case 'Colonia':
      return ficha.colonia
    case 'Correo':
      return ficha.contacto.correo ?? ''
    case 'Teléfono':
      return ficha.contacto.telefono ?? ''
    case 'Web':
      return ficha.contacto.web ?? ''
    case 'Horario':
      return ficha.especificos.horario ?? ''
    case 'Aforo':
      return ficha.especificos.aforo ?? ''
    case 'Disciplinas':
      return ficha.disciplinas.join(', ')
    case 'Necesidades':
      return ficha.necesidades.join('; ')
    default:
      return ''
  }
}

export function SuggestEditModal() {
  const openModalState = useAppStore((s) => s.openModalState)
  const closeModal = useAppStore((s) => s.closeModal)
  const fichas = useAppStore((s) => s.fichas)
  const pendientes = useAppStore((s) => s.pendientes)

  const open = openModalState?.kind === 'suggestEdit'
  const ficha = useMemo(
    () => [...fichas, ...pendientes].find((f) => f.id === openModalState?.fichaId) ?? null,
    [fichas, pendientes, openModalState?.fichaId],
  )

  const [campo, setCampo] = useState<string>(CAMPOS[0])
  const [nuevoValor, setNuevoValor] = useState('')
  const [nota, setNota] = useState('')
  const [enviando, setEnviando] = useState(false)

  useEffect(() => {
    if (open) {
      setCampo(CAMPOS[0])
      setNuevoValor('')
      setNota('')
    }
  }, [open, openModalState?.fichaId])

  if (!ficha) return null

  const actual = valorActual(ficha, campo)
  const puedeEnviar = nuevoValor.trim() !== '' && nota.trim() !== ''

  async function enviar() {
    if (!ficha || !puedeEnviar) return
    setEnviando(true)
    await submitEdicion({ fichaId: ficha.id, campo, antes: actual || '(sin valor)', ahora: nuevoValor.trim(), nota: nota.trim() })
    setEnviando(false)
    closeModal()
    toast.success('Tu sugerencia se envió a moderación.')
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && closeModal()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Sugerir edición</DialogTitle>
          <DialogDescription>
            Proponer un cambio a “{ficha.nombre}”. Un moderador revisará tu sugerencia antes de
            aplicarla.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3.5">
          <div className="space-y-1.5">
            <Label>Campo a corregir</Label>
            <Select value={campo} onValueChange={setCampo}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CAMPOS.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label>Valor actual</Label>
            <p className="rounded-lg border border-dashed border-border bg-muted/40 px-3 py-2 text-[12.5px] text-muted-foreground">
              {actual || '(sin valor registrado)'}
            </p>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="nuevoValor">Valor propuesto</Label>
            <Textarea
              id="nuevoValor"
              value={nuevoValor}
              onChange={(e) => setNuevoValor(e.target.value)}
              placeholder="Escribe el valor corregido…"
              rows={2}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="notaEdicion">Justificación</Label>
            <Textarea
              id="notaEdicion"
              value={nota}
              onChange={(e) => setNota(e.target.value)}
              placeholder="¿Cómo sabes que este cambio es correcto?"
              rows={2}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={closeModal}>
            Cancelar
          </Button>
          <Button onClick={enviar} disabled={!puedeEnviar || enviando}>
            Enviar sugerencia
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
