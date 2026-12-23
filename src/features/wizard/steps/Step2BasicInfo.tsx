import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useAppStore } from '@/store'
import { COMUNIDADES } from '@/data/seed/comunidades'
import { FORMALIDADES } from '@/data/seed/categorias'
import { CharCounterTextarea } from '@/shared/components/form/CharCounterTextarea'
import { MultiSelectField } from '@/shared/components/form/MultiSelectField'
import { Pregunta } from '@/shared/components/form/Pregunta'
import { INGRESOS_LABEL, INGRESOS_OPCIONES } from '@/features/wizard/constants'

export function Step2BasicInfo() {
  const draft = useAppStore((s) => s.wizardDraft)
  const updateWizardDraft = useAppStore((s) => s.updateWizardDraft)
  const toggleWizardComunidad = useAppStore((s) => s.toggleWizardComunidad)

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">Las preguntas con * son necesarias.</p>

      <Pregunta texto="¿Cómo se llama?" htmlFor="wNombre" necesaria>
        <Input
          id="wNombre"
          value={draft.nombre}
          onChange={(e) => updateWizardDraft({ nombre: e.target.value })}
          placeholder="Escribe el nombre"
        />
      </Pregunta>

      <Pregunta texto="¿Cómo es?" htmlFor="wDescripcion" necesaria ayuda="Di qué hace y para quién es.">
        <CharCounterTextarea
          id="wDescripcion"
          value={draft.descripcion}
          onChange={(v) => updateWizardDraft({ descripcion: v })}
          maxLength={500}
          rows={4}
          placeholder="Es un taller donde niños y grandes hacen figuras de barro."
        />
      </Pregunta>

      <Pregunta texto="¿Qué se hace ahí?" necesaria ayuda="Puedes elegir varias.">
        <MultiSelectField
          options={COMUNIDADES.map((c) => ({ id: c.id, label: c.nombreFacil }))}
          selected={draft.comunidades}
          onToggle={toggleWizardComunidad}
        />
      </Pregunta>

      <Pregunta texto="¿Cómo trabajan?" necesaria ayuda="Elige una.">
        <div className="grid gap-2 sm:grid-cols-3">
          {FORMALIDADES.map((f) => {
            const active = draft.formalidad === f.id
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => updateWizardDraft({ formalidad: f.id })}
                aria-pressed={active}
                className={`rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                  active
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card hover:border-primary/40'
                }`}
              >
                <b className="block text-[15px] font-semibold">{f.nombreFacil}</b>
                <span className={`text-[13px] leading-snug ${active ? '' : 'text-muted-foreground'}`}>
                  {f.ayuda}
                </span>
              </button>
            )
          })}
        </div>
      </Pregunta>

      <Pregunta
        texto="¿Qué tipo de arte o actividad es?"
        htmlFor="wDisciplinas"
        ayuda="Si son varias, sepáralas con comas."
      >
        <Input
          id="wDisciplinas"
          value={draft.disciplinas}
          onChange={(e) => updateWizardDraft({ disciplinas: e.target.value })}
          placeholder="Barro, pintura, danza"
        />
      </Pregunta>

      <Pregunta texto="¿Qué es lo que más hacen?" htmlFor="wObra">
        <Input
          id="wObra"
          value={draft.obra}
          onChange={(e) => updateWizardDraft({ obra: e.target.value })}
          placeholder="Clases de barro los sábados"
        />
      </Pregunta>

      <div className="grid gap-6 sm:grid-cols-2 sm:gap-4">
        <Pregunta texto="¿En qué año empezó?" htmlFor="wAnio">
          <Input
            id="wAnio"
            type="number"
            value={draft.anio}
            onChange={(e) => updateWizardDraft({ anio: e.target.value })}
            placeholder="2015"
          />
        </Pregunta>
        <Pregunta texto="¿Cuánto dinero gana en un año?">
          <Select value={draft.ingresos} onValueChange={(v) => updateWizardDraft({ ingresos: v })}>
            <SelectTrigger className="w-full" aria-label="¿Cuánto dinero gana en un año?">
              <SelectValue placeholder="Elige una" />
            </SelectTrigger>
            <SelectContent>
              {INGRESOS_OPCIONES.map((o) => (
                <SelectItem key={o} value={o}>
                  {INGRESOS_LABEL[o]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Pregunta>
      </div>
    </div>
  )
}
