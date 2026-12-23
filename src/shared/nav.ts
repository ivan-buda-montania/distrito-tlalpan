import { Home, Map, type LucideIcon } from 'lucide-react'

export interface NavItem {
  path: string
  label: string
  icon: LucideIcon
}

/**
 * Lo que ve el público. Directorio, Moderación y Datos/API siguen existiendo
 * en sus rutas (`/directorio`, `/moderacion`, `/datos`) pero sin botón.
 */
export const NAV_ITEMS: NavItem[] = [
  { path: '/', label: 'Inicio', icon: Home },
  { path: '/mapa', label: 'Mapa', icon: Map },
]

/** Secciones internas: solo ahí se muestran el buscador general y el selector de rol. */
export const RUTAS_INTERNAS = ['/directorio', '/moderacion', '/datos']
