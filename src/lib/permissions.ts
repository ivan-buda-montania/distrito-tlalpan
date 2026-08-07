import type { Role } from '@/types/role'
import type { Visibilidad } from '@/types/taxonomy'
import type { Ficha } from '@/types/ficha'
import { COLONIA_BY_NAME } from '@/data/seed/colonias'

/**
 * Módulo central de RBAC/visibilidad — reemplaza el `puedeVer()` del
 * prototipo original, que estaba reimplementado de forma ligeramente
 * distinta en ~4 lugares (panel de ficha, exportación GeoJSON, wizard, etc.).
 * Toda regla de "¿puede este rol ver/hacer X?" vive aquí.
 */
export function canViewField(vis: Visibilidad, role: Role): boolean {
  if (vis === 'publico') return true
  if (vis === 'registrados') return role !== 'visitante'
  return role === 'moderador' || role === 'admin' // 'oculto'
}

export function canRegisterFicha(role: Role): boolean {
  return role !== 'visitante'
}

export function canSuggestEdit(role: Role): boolean {
  return role !== 'visitante'
}

export function canReport(role: Role): boolean {
  return role !== 'visitante'
}

export function canModerate(role: Role): boolean {
  return role === 'moderador' || role === 'admin'
}

export function canManageTaxonomy(role: Role): boolean {
  return role === 'admin'
}

export function canSeePendingLayer(role: Role): boolean {
  return canModerate(role)
}

export interface ResolvedLocation {
  lon: number
  lat: number
  /** false cuando se devolvió el centroide de la colonia en vez del punto real. */
  isExact: boolean
}

/**
 * Jitter determinístico (mismo id → mismo desplazamiento siempre, no salta
 * entre renders) dentro de un radio de ~400 m, el mismo que promete el
 * asistente de registro para el modo "centro de colonia".
 */
function jitterFromId(id: string): { dx: number; dy: number } {
  let hash = 0
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) | 0
  }
  const angle = (Math.abs(hash) % 360) * (Math.PI / 180)
  const radiusDeg = 0.0035 // ≈ 390 m en la latitud de Tlalpan
  return { dx: Math.cos(angle) * radiusDeg, dy: Math.sin(angle) * radiusDeg }
}

/**
 * Única fuente de verdad para "qué coordenada mostrarle a este rol" —
 * alimenta el marcador del mapa, el panel de ficha y la exportación GeoJSON
 * por igual. En el prototipo original cada uno decidía por su cuenta y el
 * pin del mapa y el export nunca llegaron a difuminar la coordenada aunque
 * el panel sí enmascaraba el texto; aquí es una sola función.
 */
export function resolveFichaLocation(
  ficha: Pick<Ficha, 'id' | 'lon' | 'lat' | 'colonia' | 'aprox'>,
  role: Role,
): ResolvedLocation {
  if (!ficha.aprox || canViewField('registrados', role)) {
    return { lon: ficha.lon, lat: ficha.lat, isExact: true }
  }
  const colonia = COLONIA_BY_NAME[ficha.colonia]
  const base = colonia ?? { lon: ficha.lon, lat: ficha.lat }
  const { dx, dy } = jitterFromId(ficha.id)
  return { lon: base.lon + dx, lat: base.lat + dy, isExact: false }
}
