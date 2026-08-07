import { AlertTriangle } from 'lucide-react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Checkbox } from '@/components/ui/checkbox'
import { useAppStore } from '@/store'
import { COLONIAS } from '@/data/seed/colonias'
import { CATEGORIA_BY_ID, FORMALIDAD_BY_ID } from '@/data/seed/categorias'
import { COMUNIDAD_BY_ID } from '@/data/seed/comunidades'
import { MiniMapPicker } from '@/features/wizard/components/MiniMapPicker'
import { VisibilitySelect } from '@/shared/components/form/VisibilitySelect'
import type { PrecisionMode } from '@/features/wizard/store/wizardSlice'

export function Step4Location() {
  const draft = useAppStore((s) => s.wizardDraft)
  const updateWizardDraft = useAppStore((s) => s.updateWizardDraft)

  function elegirColonia(nombre: string) {
    const colonia = COLONIAS.find((c) => c.nombre === nombre)
    updateWizardDraft({ colonia: nombre, ...(colonia ? { lon: colonia.lon, lat: colonia.lat } : {}) })
  }

  return (
    <div className="space-y-4">
      <MiniMapPicker />
      <p className="font-mono-label text-[10.5px] text-muted-foreground">
        Coordenadas: {draft.lat.toFixed(4)}, {draft.lon.toFixed(4)} — haz clic en el mapa para
        ajustar el punto.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label>Colonia o pueblo</Label>
          <Select value={draft.colonia} onValueChange={elegirColonia}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {COLONIAS.map((c) => (
                <SelectItem key={c.nombre} value={c.nombre}>
                  {c.nombre}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label>Precisión que se publica</Label>
          <ToggleGroup
            type="single"
            value={draft.precisionMode}
            onValueChange={(v) => v && updateWizardDraft({ precisionMode: v as PrecisionMode })}
            className="w-full"
          >
            <ToggleGroupItem value="exacta" className="flex-1 text-[12px]">
              Punto exacto
            </ToggleGroupItem>
            <ToggleGroupItem value="colonia" className="flex-1 text-[12px]">
              Centro de colonia
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>

      {draft.precisionMode === 'colonia' && (
        <div className="flex gap-2.5 rounded-lg border border-brand-cempa/35 bg-brand-cempa/12 px-3 py-2.5 text-[12px] text-brand-alerta">
          <AlertTriangle className="size-4 shrink-0" />
          Se publicará un punto dentro de un radio de ~400 m de tu ubicación real — útil si
          trabajas desde casa y prefieres no revelar la dirección exacta.
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="wCorreo">Correo</Label>
          <Input
            id="wCorreo"
            type="email"
            value={draft.correo}
            onChange={(e) => updateWizardDraft({ correo: e.target.value })}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="wTelefono">Teléfono</Label>
          <Input
            id="wTelefono"
            value={draft.telefono}
            onChange={(e) => updateWizardDraft({ telefono: e.target.value })}
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="wWeb">Web / red social</Label>
          <Input id="wWeb" value={draft.web} onChange={(e) => updateWizardDraft({ web: e.target.value })} />
        </div>
        <div className="space-y-1.5">
          <Label>Quién ve tu contacto</Label>
          <VisibilitySelect
            value={draft.visibilidadContacto}
            onChange={(v) => updateWizardDraft({ visibilidadContacto: v })}
          />
        </div>
      </div>

      <div className="rounded-lg border border-border bg-muted/30 p-3 text-[12.5px]">
        <div className="flex gap-3 py-0.75">
          <span className="w-24 shrink-0 text-muted-foreground">Categoría</span>
          <b className="flex-1 font-medium">
            {draft.categoria ? CATEGORIA_BY_ID[draft.categoria].nombre : '—'}
          </b>
        </div>
        <div className="flex gap-3 py-0.75">
          <span className="w-24 shrink-0 text-muted-foreground">Nombre</span>
          <b className="flex-1 font-medium">{draft.nombre || '—'}</b>
        </div>
        <div className="flex gap-3 py-0.75">
          <span className="w-24 shrink-0 text-muted-foreground">Comunidades</span>
          <b className="flex-1 font-medium">
            {[...draft.comunidades].map((id) => COMUNIDAD_BY_ID[id].nombre).join(', ') || '—'}
          </b>
        </div>
        <div className="flex gap-3 py-0.75">
          <span className="w-24 shrink-0 text-muted-foreground">Formalidad</span>
          <b className="flex-1 font-medium">
            {draft.formalidad ? FORMALIDAD_BY_ID[draft.formalidad].nombre : '—'}
          </b>
        </div>
      </div>

      <label className="flex cursor-pointer items-start gap-2.5 text-[12.3px]">
        <Checkbox
          checked={draft.acepta}
          onCheckedChange={(v) => updateWizardDraft({ acepta: v === true })}
          className="mt-0.5"
        />
        <span className="text-muted-foreground">
          Confirmo que la información es correcta y acepto el aviso de privacidad. Los datos de
          contacto se tratan conforme a la LGPDPPSO.
        </span>
      </label>
    </div>
  )
}
