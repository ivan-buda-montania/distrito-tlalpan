import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ENTIDAD_BY_ID } from '@/data/entidades'
import { COMUNIDADES } from '@/data/seed/comunidades'
import type { Comunidad, ComunidadId } from '@/types/taxonomy'

/**
 * La actividad y la zona elegidas viven en la URL: se pueden compartir y el
 * botón "atrás" regresa un paso a la vez. `zona` es la clave INEGI: 2 dígitos
 * para una entidad (`09`) y 5 para un municipio o alcaldía (`09012`).
 */
export function useMapaUrl() {
  const [params, setParams] = useSearchParams()

  const setParam = useCallback(
    (clave: string, valor: string | null) =>
      setParams((prev) => {
        const next = new URLSearchParams(prev)
        if (valor) next.set(clave, valor)
        else next.delete(clave)
        return next
      }),
    [setParams],
  )

  const actividad: Comunidad | null = COMUNIDADES.find((c) => c.id === params.get('actividad')) ?? null
  const zona = params.get('zona') ?? ''

  return {
    actividad,
    entidad: ENTIDAD_BY_ID.get(zona.slice(0, 2)) ?? null,
    municipioId: /^\d{5}$/.test(zona) ? zona : null,
    setActividad: useCallback((id: ComunidadId | null) => setParam('actividad', id), [setParam]),
    setZona: useCallback((id: string | null) => setParam('zona', id), [setParam]),
  }
}
