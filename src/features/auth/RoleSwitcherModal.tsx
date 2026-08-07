import { Eye, User, ShieldCheck, Settings, Check } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { useAppStore } from '@/store'
import { ROLES, type Role } from '@/types/role'
import { toast } from 'sonner'

const ROLE_ICON: Record<Role, React.ComponentType<{ className?: string }>> = {
  visitante: Eye,
  usuario: User,
  moderador: ShieldCheck,
  admin: Settings,
}

export function RoleSwitcherModal() {
  const openModalState = useAppStore((s) => s.openModalState)
  const closeModal = useAppStore((s) => s.closeModal)
  const role = useAppStore((s) => s.role)
  const setRole = useAppStore((s) => s.setRole)

  const open = openModalState?.kind === 'roleSwitcher'

  return (
    <Dialog open={open} onOpenChange={(o) => !o && closeModal()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Cambiar rol de la demostración</DialogTitle>
          <DialogDescription>
            Este selector es una herramienta del prototipo para previsualizar la aplicación
            desde la perspectiva de cada rol. En producción, el rol vendría de la sesión
            autenticada.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-2.5">
          {ROLES.map((r) => {
            const Icon = ROLE_ICON[r.id]
            const active = r.id === role
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  setRole(r.id)
                  closeModal()
                  toast.success(`Ahora ves la app como ${r.nombre}`)
                }}
                className={`flex items-start gap-3.5 rounded-xl border p-3.5 text-left transition-colors ${
                  active
                    ? 'border-primary bg-primary/5 ring-1 ring-primary/20'
                    : 'border-border hover:bg-accent'
                }`}
              >
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-brand-azul to-brand-tezontle text-white">
                  <Icon className="size-4.5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="text-sm font-semibold">{r.nombre}</span>
                    {active && <Check className="size-3.5 text-primary" />}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {r.descripcion}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </DialogContent>
    </Dialog>
  )
}
