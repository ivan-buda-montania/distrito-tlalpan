import { Lock, Pencil, Flag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/store'
import { canSuggestEdit, canReport } from '@/lib/permissions'

export function FooterActions({ fichaId }: { fichaId: string }) {
  const role = useAppStore((s) => s.role)
  const openModal = useAppStore((s) => s.openModal)

  if (!canSuggestEdit(role) && !canReport(role)) {
    return (
      <div className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2.5 text-[12px] text-muted-foreground">
        <Lock className="size-3.5 shrink-0" />
        Crea una cuenta para corregir algo o avisar de un problema.
      </div>
    )
  }

  return (
    <div className="flex gap-2">
      <Button
        variant="outline"
        size="sm"
        className="flex-1"
        onClick={() => openModal('suggestEdit', fichaId)}
      >
        <Pencil className="size-3.5" /> Corregir algo
      </Button>
      <Button variant="outline" size="sm" className="flex-1" onClick={() => openModal('report', fichaId)}>
        <Flag className="size-3.5" /> Avisar de un problema
      </Button>
    </div>
  )
}
