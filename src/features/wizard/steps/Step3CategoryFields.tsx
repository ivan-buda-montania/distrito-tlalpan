import { Input } from '@/components/ui/input'
import { useAppStore } from '@/store'
import { Pregunta } from '@/shared/components/form/Pregunta'
import { ESPECIFICOS_FIELDS_BY_CATEGORIA } from '@/data/especificosFields'

export function Step3CategoryFields() {
  const draft = useAppStore((s) => s.wizardDraft)
  const updateWizardDraft = useAppStore((s) => s.updateWizardDraft)

  const campos = draft.categoria ? ESPECIFICOS_FIELDS_BY_CATEGORIA[draft.categoria] : []

  if (campos.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-border bg-muted/40 px-4 py-6 text-center text-base text-muted-foreground">
        Aquí no hay preguntas para ti. Toca “Seguir”.
      </p>
    )
  }

  return (
    <div className="space-y-6">
      {campos.map((c) => (
        <Pregunta key={c.key} texto={c.pregunta} htmlFor={`esp-${c.key}`}>
          <Input
            id={`esp-${c.key}`}
            value={draft.especificos[c.key] ?? ''}
            onChange={(e) =>
              updateWizardDraft({ especificos: { ...draft.especificos, [c.key]: e.target.value } })
            }
            placeholder={c.ejemplo}
          />
        </Pregunta>
      ))}
    </div>
  )
}
