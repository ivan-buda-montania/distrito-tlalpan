import { useLugares } from '@/services/lugaresService'

/** Baja los lugares de todo el país y avisa mientras llegan. */
export function AvisoCarga() {
  const { listo, error, reintentar } = useLugares('todas')
  if (listo) return null
  return (
    <p role="status" className="rounded-xl border border-border bg-card px-4 py-3 text-sm">
      {error ? (
        <>
          No se pudieron cargar todos los lugares.{' '}
          <button type="button" onClick={reintentar} className="font-semibold text-primary underline">
            Intentar otra vez
          </button>
        </>
      ) : (
        'Cargando los lugares de todo el país…'
      )}
    </p>
  )
}
