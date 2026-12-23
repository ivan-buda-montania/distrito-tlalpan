import { useMemo, useState } from 'react'
import { AlertTriangle } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Checkbox } from '@/components/ui/checkbox'
import { useAppStore } from '@/store'
import { COLONIA_BY_NAME, COLONIAS } from '@/data/seed/colonias'
import { ENTIDAD_BY_ID, ENTIDADES } from '@/data/entidades'
import { municipiosUrl, useZonas, zonaEnPunto, type Zona } from '@/lib/geo'
import { tipoDeMunicipio, TLALPAN } from '@/lib/municipio'
import type { Municipio } from '@/types/ficha'
import { SelectNativo } from '@/shared/components/form/SelectNativo'
import { CATEGORIA_BY_ID, FORMALIDAD_BY_ID } from '@/data/seed/categorias'
import { COMUNIDAD_BY_ID } from '@/data/seed/comunidades'
import { MiniMapPicker } from '@/features/wizard/components/MiniMapPicker'
import { Pregunta } from '@/shared/components/form/Pregunta'
import { VisibilitySelect } from '@/shared/components/form/VisibilitySelect'
import type { PrecisionMode } from '@/features/wizard/store/wizardSlice'

const ENTIDADES_ORDENADAS = [...ENTIDADES].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))

export function Step4Location() {
  const draft = useAppStore((s) => s.wizardDraft)
  const updateWizardDraft = useAppStore((s) => s.updateWizardDraft)

  const [entidadId, setEntidadId] = useState(draft.municipio?.clave.slice(0, 2) ?? '')
  const { zonas, error, reintentar } = useZonas(entidadId ? municipiosUrl(entidadId) : null)
  const municipios = useMemo(
    () =>
      (zonas?.features.map((f) => f.properties) ?? []).sort((a, b) =>
        a.nombre.localeCompare(b.nombre, 'es'),
      ),
    [zonas],
  )
  const tipo = tipoDeMunicipio(entidadId)
  const enTlalpan = draft.municipio?.clave === TLALPAN.clave

  function aMunicipio(z: Zona): Municipio {
    return { clave: z.id, nombre: z.nombre, entidad: ENTIDAD_BY_ID.get(z.id.slice(0, 2))?.nombre ?? '' }
  }

  function elegirEntidad(id: string) {
    setEntidadId(id)
    updateWizardDraft({ municipio: null, colonia: '' })
  }

  function elegirMunicipio(id: string) {
    const zona = municipios.find((m) => m.id === id)
    if (!zona) return
    const [lon, lat] = zona.etiqueta
    updateWizardDraft({ municipio: aMunicipio(zona), colonia: '', lon, lat })
  }

  function elegirColonia(nombre: string) {
    const colonia = COLONIA_BY_NAME[nombre]
    updateWizardDraft({ colonia: nombre, ...(colonia ? { lon: colonia.lon, lat: colonia.lat } : {}) })
  }

  /** Si el pin se pone en el municipio de al lado, el municipio cambia con él. */
  function ponerPin(lon: number, lat: number) {
    const zona = zonas && zonaEnPunto(zonas, lon, lat)
    const cambia = zona && zona.id !== draft.municipio?.clave
    updateWizardDraft({ lon, lat, ...(cambia ? { municipio: aMunicipio(zona), colonia: '' } : {}) })
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2 sm:gap-4">
        <Pregunta texto="¿En qué estado está?" htmlFor="wEntidad" necesaria>
          <SelectNativo
            id="wEntidad"
            className="w-full"
            value={entidadId}
            onChange={(e) => elegirEntidad(e.target.value)}
          >
            <option value="" disabled>
              Elige un estado
            </option>
            {ENTIDADES_ORDENADAS.map((e) => (
              <option key={e.id} value={e.id}>
                {e.nombre}
              </option>
            ))}
          </SelectNativo>
        </Pregunta>
        <Pregunta
          texto={entidadId === '09' ? '¿En qué alcaldía?' : '¿En qué municipio?'}
          htmlFor="wMunicipio"
          necesaria
        >
          <SelectNativo
            id="wMunicipio"
            className="w-full"
            value={draft.municipio?.clave ?? ''}
            disabled={municipios.length === 0}
            onChange={(e) => elegirMunicipio(e.target.value)}
          >
            <option value="" disabled>
              {entidadId ? `Elige ${tipo.articulo}` : 'Primero elige el estado'}
            </option>
            {municipios.map((m) => (
              <option key={m.id} value={m.id}>
                {m.nombre}
              </option>
            ))}
          </SelectNativo>
          {error && (
            <button type="button" onClick={reintentar} className="text-sm font-semibold text-brand-alerta underline">
              No se pudo cargar. Intentar otra vez
            </button>
          )}
        </Pregunta>
      </div>

      {draft.municipio && (
        <div className="space-y-2">
          <p className="text-[15px] font-semibold">Toca el mapa para poner el pin en su lugar.</p>
          <MiniMapPicker onElegir={ponerPin} />
          <p className="text-[13px] text-muted-foreground">
            El pin está en {draft.lat.toFixed(4)}, {draft.lon.toFixed(4)}.
          </p>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2 sm:gap-4">
        <Pregunta texto="¿En qué colonia o pueblo está?" htmlFor="wColonia">
          {enTlalpan ? (
            <SelectNativo
              id="wColonia"
              className="w-full"
              value={draft.colonia}
              onChange={(e) => elegirColonia(e.target.value)}
            >
              <option value="">Elige una</option>
              {COLONIAS.map((c) => (
                <option key={c.nombre} value={c.nombre}>
                  {c.nombre}
                </option>
              ))}
            </SelectNativo>
          ) : (
            <Input
              id="wColonia"
              value={draft.colonia}
              onChange={(e) => updateWizardDraft({ colonia: e.target.value })}
              placeholder="Centro"
            />
          )}
        </Pregunta>
        <Pregunta texto="¿Mostramos el punto exacto?">
          <ToggleGroup
            type="single"
            value={draft.precisionMode}
            onValueChange={(v) => v && updateWizardDraft({ precisionMode: v as PrecisionMode })}
            className="w-full"
          >
            <ToggleGroupItem value="exacta" className="flex-1 text-sm">
              Sí, el punto exacto
            </ToggleGroupItem>
            <ToggleGroupItem value="colonia" className="flex-1 text-sm">
              No, solo la zona
            </ToggleGroupItem>
          </ToggleGroup>
        </Pregunta>
      </div>

      {draft.precisionMode === 'colonia' && (
        <div className="flex gap-2.5 rounded-lg border border-brand-cempa/35 bg-brand-cempa/12 px-3 py-2.5 text-sm text-brand-alerta">
          <AlertTriangle className="size-4 shrink-0" />
          En el mapa saldrá un punto cercano, a unos 400 metros. Es buena idea si es tu casa y
          no quieres que se sepa la dirección.
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Pregunta texto="Correo electrónico" htmlFor="wCorreo">
          <Input
            id="wCorreo"
            type="email"
            value={draft.correo}
            onChange={(e) => updateWizardDraft({ correo: e.target.value })}
          />
        </Pregunta>
        <Pregunta texto="Teléfono" htmlFor="wTelefono">
          <Input
            id="wTelefono"
            value={draft.telefono}
            onChange={(e) => updateWizardDraft({ telefono: e.target.value })}
          />
        </Pregunta>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Pregunta texto="Página web o red social" htmlFor="wWeb">
          <Input id="wWeb" value={draft.web} onChange={(e) => updateWizardDraft({ web: e.target.value })} />
        </Pregunta>
        <Pregunta texto="¿Quién puede ver estos datos?">
          <VisibilitySelect
            value={draft.visibilidadContacto}
            onChange={(v) => updateWizardDraft({ visibilidadContacto: v })}
          />
        </Pregunta>
      </div>

      <div className="rounded-lg border border-border bg-muted/30 p-3.5 text-sm">
        <p className="mb-1.5 text-[15px] font-semibold">Revisa que esté bien</p>
        <div className="flex gap-3 py-0.75">
          <span className="w-28 shrink-0 text-muted-foreground">Qué es</span>
          <b className="flex-1 font-medium">
            {draft.categoria ? CATEGORIA_BY_ID[draft.categoria].nombreFacil : '—'}
          </b>
        </div>
        <div className="flex gap-3 py-0.75">
          <span className="w-28 shrink-0 text-muted-foreground">Nombre</span>
          <b className="flex-1 font-medium">{draft.nombre || '—'}</b>
        </div>
        <div className="flex gap-3 py-0.75">
          <span className="w-28 shrink-0 text-muted-foreground">Dónde está</span>
          <b className="flex-1 font-medium">
            {draft.municipio
              ? [draft.colonia, draft.municipio.nombre, draft.municipio.entidad].filter(Boolean).join(', ')
              : '—'}
          </b>
        </div>
        <div className="flex gap-3 py-0.75">
          <span className="w-28 shrink-0 text-muted-foreground">Qué se hace</span>
          <b className="flex-1 font-medium">
            {[...draft.comunidades].map((id) => COMUNIDAD_BY_ID[id].nombreFacil).join(', ') || '—'}
          </b>
        </div>
        <div className="flex gap-3 py-0.75">
          <span className="w-28 shrink-0 text-muted-foreground">Cómo trabajan</span>
          <b className="flex-1 font-medium">
            {draft.formalidad ? FORMALIDAD_BY_ID[draft.formalidad].nombreFacil : '—'}
          </b>
        </div>
      </div>

      <label className="flex cursor-pointer items-start gap-2.5 text-sm">
        <Checkbox
          checked={draft.acepta}
          onCheckedChange={(v) => updateWizardDraft({ acepta: v === true })}
          className="mt-0.5"
        />
        <span className="text-muted-foreground">
          Lo que escribí es verdad y acepto el aviso de privacidad. * Cuidamos los datos de
          contacto como manda la ley (LGPDPPSO). Si eres menor de edad, pide ayuda a un adulto.
        </span>
      </label>
    </div>
  )
}
