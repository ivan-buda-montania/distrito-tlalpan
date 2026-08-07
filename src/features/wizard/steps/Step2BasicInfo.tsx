import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useAppStore } from '@/store'
import { COMUNIDADES } from '@/data/seed/comunidades'
import { FORMALIDADES } from '@/data/seed/categorias'
import { CharCounterTextarea } from '@/shared/components/form/CharCounterTextarea'
import { MultiSelectField } from '@/shared/components/form/MultiSelectField'
import { INGRESOS_OPCIONES } from '@/features/wizard/constants'

export function Step2BasicInfo() {
  const draft = useAppStore((s) => s.wizardDraft)
  const updateWizardDraft = useAppStore((s) => s.updateWizardDraft)
  const toggleWizardComunidad = useAppStore((s) => s.toggleWizardComunidad)

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="wNombre">Nombre *</Label>
          <Input
            id="wNombre"
            value={draft.nombre}
            onChange={(e) => updateWizardDraft({ nombre: e.target.value })}
            placeholder="Nombre del actor, espacio o iniciativa"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="wDisciplinas">Disciplinas</Label>
          <Input
            id="wDisciplinas"
            value={draft.disciplinas}
            onChange={(e) => updateWizardDraft({ disciplinas: e.target.value })}
            placeholder="Música, danza, formación…"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="wObra">Obra / actividad principal</Label>
        <Input
          id="wObra"
          value={draft.obra}
          onChange={(e) => updateWizardDraft({ obra: e.target.value })}
          placeholder="¿Qué hace este actor?"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="wDescripcion">Descripción *</Label>
        <CharCounterTextarea
          id="wDescripcion"
          value={draft.descripcion}
          onChange={(v) => updateWizardDraft({ descripcion: v })}
          maxLength={500}
          rows={4}
          placeholder="Cuéntanos qué hace, a quién sirve y desde cuándo."
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="wAnio">Año de inicio</Label>
          <Input
            id="wAnio"
            type="number"
            value={draft.anio}
            onChange={(e) => updateWizardDraft({ anio: e.target.value })}
            placeholder="2015"
          />
        </div>
        <div className="space-y-1.5">
          <Label>Ingresos anuales</Label>
          <Select value={draft.ingresos} onValueChange={(v) => updateWizardDraft({ ingresos: v })}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Selecciona un rango" />
            </SelectTrigger>
            <SelectContent>
              {INGRESOS_OPCIONES.map((o) => (
                <SelectItem key={o} value={o}>
                  {o}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label>Comunidades temáticas *</Label>
        <MultiSelectField
          options={COMUNIDADES.map((c) => ({ id: c.id, label: c.nombre }))}
          selected={draft.comunidades}
          onToggle={toggleWizardComunidad}
        />
      </div>

      <div className="space-y-1.5">
        <Label>Nivel de formalidad *</Label>
        <div className="flex flex-wrap gap-1.5">
          {FORMALIDADES.map((f) => {
            const active = draft.formalidad === f.id
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => updateWizardDraft({ formalidad: f.id })}
                aria-pressed={active}
                className={`rounded-full border px-3 py-1.25 text-[12px] font-medium transition-colors ${
                  active ? 'text-white' : 'border-border bg-card hover:border-primary/40'
                }`}
                style={active ? { backgroundColor: f.color, borderColor: f.color } : undefined}
              >
                {f.nombre}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
