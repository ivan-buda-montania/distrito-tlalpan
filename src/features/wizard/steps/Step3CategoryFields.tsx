import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { useAppStore } from '@/store'
import { ESPECIFICOS_FIELDS_BY_CATEGORIA } from '@/data/especificosFields'

export function Step3CategoryFields() {
  const draft = useAppStore((s) => s.wizardDraft)
  const updateWizardDraft = useAppStore((s) => s.updateWizardDraft)

  const campos = draft.categoria ? ESPECIFICOS_FIELDS_BY_CATEGORIA[draft.categoria] : []

  if (campos.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-border bg-muted/40 px-4 py-6 text-center text-[12.8px] text-muted-foreground">
        Esta categoría no requiere campos adicionales — puedes continuar al siguiente paso.
      </p>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {campos.map((c) => (
        <div key={c.key} className="space-y-1.5">
          <Label htmlFor={`esp-${c.key}`}>{c.label}</Label>
          <Input
            id={`esp-${c.key}`}
            value={draft.especificos[c.key] ?? ''}
            onChange={(e) =>
              updateWizardDraft({ especificos: { ...draft.especificos, [c.key]: e.target.value } })
            }
          />
        </div>
      ))}
    </div>
  )
}
