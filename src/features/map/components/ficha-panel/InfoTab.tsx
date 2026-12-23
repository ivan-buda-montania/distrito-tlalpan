import { COMUNIDAD_BY_ID } from '@/data/seed/comunidades'
import { ESPECIFICOS_FIELDS_BY_CATEGORIA } from '@/data/especificosFields'
import { ubicacionDeFicha } from '@/lib/municipio'
import { DatoRow } from '@/features/map/components/ficha-panel/DatoRow'
import type { Ficha } from '@/types/ficha'

function formatAnio(anio: number): string {
  return anio < 0 ? `${Math.abs(anio)} a.C.` : String(anio)
}

export function InfoTab({ ficha }: { ficha: Ficha }) {
  const especificosFields = ESPECIFICOS_FIELDS_BY_CATEGORIA[ficha.categoria]
  const tieneEspecificos = especificosFields.some((c) => ficha.especificos[c.key])
  const telefonoVis =
    ficha.contacto.visibilidad === 'publico' && !ficha.denue ? 'registrados' : ficha.contacto.visibilidad

  const { correo, telefono, web } = ficha.contacto
  const sinContacto = !!ficha.denue && !correo && !telefono && !web

  return (
    <div className="space-y-5">
      <section>
        <h5 className="font-mono-label mb-2 text-[10px] uppercase text-muted-foreground">
          ¿Qué es?
        </h5>
        <p className="text-[13.2px] leading-relaxed text-foreground/90">
          {ficha.descripcion || ficha.denue?.actividad}
        </p>
      </section>

      {ficha.comunidades.length > 0 && (
        <section>
          <h5 className="font-mono-label mb-2 text-[10px] uppercase text-muted-foreground">
            ¿Qué se hace aquí?
          </h5>
          <div className="flex flex-wrap gap-1.5">
            {ficha.comunidades.map((id) => (
              <span
                key={id}
                className="rounded-full border border-primary/15 bg-primary/8 px-2.5 py-1 text-[11.5px] font-medium text-primary"
              >
                {COMUNIDAD_BY_ID[id].nombreFacil}
              </span>
            ))}
          </div>
        </section>
      )}

      <section>
        <h5 className="font-mono-label mb-1 text-[10px] uppercase text-muted-foreground">
          Más datos
        </h5>
        <DatoRow label="Disciplinas" value={ficha.disciplinas.join(', ')} />
        <DatoRow label="Obra / actividad" value={ficha.obra} />
        <DatoRow label="Dirección" value={ficha.denue?.direccion} />
        <DatoRow label="Código postal" value={ficha.denue?.cp} />
        <DatoRow label="Localidad" value={ficha.denue?.localidad} />
        <DatoRow label="Razón social" value={ficha.denue?.razonSocial} />
        <DatoRow label="Trabajan aquí" value={ficha.denue?.personal} />
        <DatoRow label="Desde" value={ficha.anio === undefined ? undefined : formatAnio(ficha.anio)} />
        <DatoRow label="Ubicación" value={`${ubicacionDeFicha(ficha)}${ficha.aprox ? ' (aproximada)' : ''}`} />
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
            Detalles
          </h5>
          {especificosFields.map((c) => (
            <DatoRow key={c.key} label={c.label} value={ficha.especificos[c.key]} />
          ))}
        </section>
      )}

      {!sinContacto && (
        <section>
          <h5 className="font-mono-label mb-1 text-[10px] uppercase text-muted-foreground">
            Contacto
          </h5>
          <DatoRow label="Correo" value={correo} visibilidad={ficha.contacto.visibilidad} />
          <DatoRow label="Teléfono" value={telefono} visibilidad={telefonoVis} />
          <DatoRow label="Web / red social" value={web} visibilidad={ficha.contacto.visibilidad} />
        </section>
      )}

      {ficha.denue && (
        <p className="text-xs text-muted-foreground">
          Fuente: INEGI, DENUE, noviembre de 2026.
          {ficha.denue.alta && ` En el directorio desde ${ficha.denue.alta}.`}
        </p>
      )}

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
