import { COMUNIDAD_BY_ID } from '@/data/seed/comunidades'
import { ESPECIFICOS_FIELDS_BY_CATEGORIA } from '@/data/especificosFields'
import { DatoRow } from '@/features/map/components/ficha-panel/DatoRow'
import type { Ficha } from '@/types/ficha'

function formatAnio(anio: number): string {
  return anio < 0 ? `${Math.abs(anio)} a.C.` : String(anio)
}

export function InfoTab({ ficha }: { ficha: Ficha }) {
  const especificosFields = ESPECIFICOS_FIELDS_BY_CATEGORIA[ficha.categoria]
  const tieneEspecificos = especificosFields.some((c) => ficha.especificos[c.key])
  const telefonoVis =
    ficha.contacto.visibilidad === 'publico' ? 'registrados' : ficha.contacto.visibilidad

  return (
    <div className="space-y-5">
      <section>
        <h5 className="font-mono-label mb-2 text-[10px] uppercase text-muted-foreground">
          Descripción
        </h5>
        <p className="text-[13.2px] leading-relaxed text-foreground/90">{ficha.descripcion}</p>
      </section>

      {ficha.comunidades.length > 0 && (
        <section>
          <h5 className="font-mono-label mb-2 text-[10px] uppercase text-muted-foreground">
            Comunidades temáticas
          </h5>
          <div className="flex flex-wrap gap-1.5">
            {ficha.comunidades.map((id) => (
              <span
                key={id}
                className="rounded-full border border-primary/15 bg-primary/8 px-2.5 py-1 text-[11.5px] font-medium text-primary"
              >
                {COMUNIDAD_BY_ID[id].nombre}
              </span>
            ))}
          </div>
        </section>
      )}

      <section>
        <h5 className="font-mono-label mb-1 text-[10px] uppercase text-muted-foreground">
          Datos del registro
        </h5>
        <DatoRow label="Disciplinas" value={ficha.disciplinas.join(', ')} />
        <DatoRow label="Obra / actividad" value={ficha.obra} />
        <DatoRow label="Desde" value={formatAnio(ficha.anio)} />
        <DatoRow label="Ubicación" value={`${ficha.colonia}${ficha.aprox ? ' (aproximada)' : ''}`} />
        <DatoRow
          label="Coordenadas"
          value={`${ficha.lat.toFixed(4)}, ${ficha.lon.toFixed(4)}`}
          visibilidad={ficha.aprox ? 'registrados' : 'publico'}
        />
        <DatoRow label="Ingresos anuales" value={ficha.ingresos} />
      </section>

      {tieneEspecificos && (
        <section>
          <h5 className="font-mono-label mb-1 text-[10px] uppercase text-muted-foreground">
            Detalles de la categoría
          </h5>
          {especificosFields.map((c) => (
            <DatoRow key={c.key} label={c.label} value={ficha.especificos[c.key]} />
          ))}
        </section>
      )}

      <section>
        <h5 className="font-mono-label mb-1 text-[10px] uppercase text-muted-foreground">
          Contacto
        </h5>
        <DatoRow label="Correo" value={ficha.contacto.correo} visibilidad={ficha.contacto.visibilidad} />
        <DatoRow label="Teléfono" value={ficha.contacto.telefono} visibilidad={telefonoVis} />
        <DatoRow label="Web / red social" value={ficha.contacto.web} visibilidad={ficha.contacto.visibilidad} />
      </section>

      {ficha.necesidades.length > 0 && (
        <section>
          <h5 className="font-mono-label mb-2 text-[10px] uppercase text-muted-foreground">
            Ofrece / busca
          </h5>
          <div className="flex flex-wrap gap-1.5">
            {ficha.necesidades.map((n) => (
              <span
                key={n}
                className={`rounded-full border px-2.5 py-1 text-[11.5px] font-medium ${
                  n.startsWith('Busca')
                    ? 'border-brand-alerta/25 bg-brand-alerta/8 text-brand-alerta'
                    : 'border-primary/15 bg-primary/8 text-primary'
                }`}
              >
                {n}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
