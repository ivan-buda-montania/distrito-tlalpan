import { CLASE_BY_CODIGO } from '@/data/clases'
import type { Filtros } from '@/lib/filtrarFichas'
import type { ConteosDenue } from '@/services/lugaresService'
import type { Ficha } from '@/types/ficha'

/**
 * Lugares por entidad y por municipio a la vez (claves de 2 y de 5 dígitos).
 * Las entidades ya cargadas se cuentan ficha por ficha; las demás salen de la
 * tabla de conteos, que sabe de actividad y tipo pero no de nombres: por eso
 * con una búsqueda escrita solo cuenta lo cargado.
 */
export function contarPorZona(
  visibles: Ficha[],
  denue: ConteosDenue | null,
  cargadas: ReadonlySet<string>,
  filtros: Filtros,
): Map<string, number> {
  const total = new Map<string, number>()
  const sumar = (clave: string, n: number) => {
    for (const id of [clave.slice(0, 2), clave]) total.set(id, (total.get(id) ?? 0) + n)
  }

  for (const f of visibles) sumar(f.municipio.clave, 1)

  if (denue && !filtros.query.trim() && !filtros.activeFormalities.size) {
    const { activeCategories, activeCommunities } = filtros
    const incluida = (codigo: string) => {
      const c = CLASE_BY_CODIGO.get(codigo)
      if (!c) return false
      if (activeCategories.size && !activeCategories.has(c.categoria)) return false
      return !activeCommunities.size || c.comunidades.some((x) => activeCommunities.has(x))
    }
    for (const [clave, clases] of Object.entries(denue)) {
      if (cargadas.has(clave.slice(0, 2))) continue
      let n = 0
      for (const codigo in clases) if (incluida(codigo)) n += clases[codigo]
      if (n) sumar(clave, n)
    }
  }
  return total
}
