import { useAppStore } from '@/store'
import { CATEGORIAS } from '@/data/seed/categorias'

export function Step1Category() {
  const draft = useAppStore((s) => s.wizardDraft)
  const updateWizardDraft = useAppStore((s) => s.updateWizardDraft)

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
      {CATEGORIAS.map((c) => {
        const Icon = c.icon
        const active = draft.categoria === c.id
        return (
          <button
            key={c.id}
            type="button"
            aria-pressed={active}
            onClick={() => updateWizardDraft({ categoria: c.id })}
            className={`flex h-full flex-col items-start gap-2 rounded-xl border p-3.5 text-left transition-all ${
              active
                ? 'border-primary bg-primary/5 shadow-[0_0_0_3px_rgba(22,104,217,0.1)]'
                : 'border-border hover:-translate-y-0.5 hover:border-primary/40 hover:shadow'
            }`}
          >
            <span
              className="grid size-10 place-items-center rounded-[10px] text-white"
              style={{ backgroundColor: c.color }}
            >
              <Icon className="size-5" />
            </span>
            <b className="text-base font-semibold leading-tight">{c.nombreFacil}</b>
            <span className="text-sm leading-snug text-muted-foreground">{c.descripcion}</span>
          </button>
        )
      })}
    </div>
  )
}
