import { useState } from 'react'
import { toast } from 'sonner'
import { ArrowLeft, ArrowRight, Send } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/store'
import { canRegisterFicha } from '@/lib/permissions'
import { PASOS } from '@/features/wizard/constants'
import { Step1Category } from '@/features/wizard/steps/Step1Category'
import { Step2BasicInfo } from '@/features/wizard/steps/Step2BasicInfo'
import { Step3CategoryFields } from '@/features/wizard/steps/Step3CategoryFields'
import { Step4Location } from '@/features/wizard/steps/Step4Location'
import { toFichaDraft } from '@/features/wizard/toFichaDraft'
import { submitFicha } from '@/services/fichasService'
import type { WizardStep, WizardDraft } from '@/features/wizard/store/wizardSlice'

function isStepValid(step: WizardStep, draft: WizardDraft): boolean {
  switch (step) {
    case 1:
      return draft.categoria !== null
    case 2:
      return (
        draft.nombre.trim() !== '' &&
        draft.descripcion.trim() !== '' &&
        draft.comunidades.size > 0 &&
        draft.formalidad !== null
      )
    case 3:
      return true
    case 4:
      return draft.acepta
  }
}

const STEP_BODIES = [Step1Category, Step2BasicInfo, Step3CategoryFields, Step4Location]

export function RegisterWizardModal() {
  const openModalState = useAppStore((s) => s.openModalState)
  const closeModal = useAppStore((s) => s.closeModal)
  const role = useAppStore((s) => s.role)
  const setRole = useAppStore((s) => s.setRole)
  const wizardStep = useAppStore((s) => s.wizardStep)
  const wizardDraft = useAppStore((s) => s.wizardDraft)
  const setWizardStep = useAppStore((s) => s.setWizardStep)
  const resetWizard = useAppStore((s) => s.resetWizard)
  const openFicha = useAppStore((s) => s.openFicha)
  const flyTo = useAppStore((s) => s.flyTo)

  const [enviando, setEnviando] = useState(false)
  const open = openModalState?.kind === 'wizard'

  function cerrar(o: boolean) {
    if (!o) {
      closeModal()
      resetWizard()
    }
  }

  if (!canRegisterFicha(role)) {
    return (
      <Dialog open={open} onOpenChange={cerrar}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Necesitas una cuenta</DialogTitle>
            <DialogDescription>
              Para registrar una ficha en el mapa primero necesitas una cuenta de usuario
              registrado. En esta demostración puedes crear una con un clic.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => cerrar(false)}>
              Cancelar
            </Button>
            <Button onClick={() => setRole('usuario')}>Crear cuenta y registrar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  }

  const StepBody = STEP_BODIES[wizardStep - 1]
  const puedeAvanzar = isStepValid(wizardStep, wizardDraft)

  async function enviar() {
    if (!isStepValid(4, wizardDraft)) return
    setEnviando(true)
    const pendiente = await submitFicha(toFichaDraft(wizardDraft))
    setEnviando(false)
    closeModal()
    resetWizard()
    toast.success('Tu ficha se envió a moderación. Te avisaremos cuando se publique.')
    if (role === 'moderador' || role === 'admin') {
      openFicha(pendiente.id)
      flyTo(pendiente.lon, pendiente.lat, 15)
    }
  }

  return (
    <Dialog open={open} onOpenChange={cerrar}>
      <DialogContent className="flex max-h-[92vh] flex-col gap-0 p-0 sm:max-w-2xl">
        <DialogHeader className="border-b border-border px-6 py-4.5">
          <DialogTitle>Registrar ficha — paso {wizardStep} de 4</DialogTitle>
          <DialogDescription>{PASOS[wizardStep - 1]}</DialogDescription>
        </DialogHeader>

        <div className="flex gap-1.5 px-6 pt-4">
          {PASOS.map((p, i) => {
            const n = (i + 1) as WizardStep
            const hecho = n < wizardStep
            const activo = n === wizardStep
            return (
              <div key={p} className="flex-1 space-y-1.5">
                <div
                  className={`h-[3.5px] rounded-full ${
                    hecho
                      ? 'bg-primary'
                      : activo
                        ? 'bg-gradient-to-r from-primary to-brand-tezontle'
                        : 'bg-muted'
                  }`}
                />
                <small
                  className={`font-mono-label block truncate text-[9.5px] uppercase ${
                    activo ? 'font-semibold text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {p}
                </small>
              </div>
            )
          })}
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
          <StepBody />
        </div>

        <DialogFooter>
          {wizardStep > 1 && (
            <Button variant="outline" onClick={() => setWizardStep((wizardStep - 1) as WizardStep)}>
              <ArrowLeft className="size-4" /> Atrás
            </Button>
          )}
          <div className="flex-1" />
          {wizardStep < 4 ? (
            <Button disabled={!puedeAvanzar} onClick={() => setWizardStep((wizardStep + 1) as WizardStep)}>
              Continuar <ArrowRight className="size-4" />
            </Button>
          ) : (
            <Button disabled={!puedeAvanzar || enviando} onClick={enviar}>
              <Send className="size-4" /> Enviar a revisión
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
