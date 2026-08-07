import { Map, List, ShieldCheck, Database, type LucideIcon } from 'lucide-react'
import type { Role } from '@/types/role'

export interface NavItem {
  id: string
  path: string
  label: string
  icon: LucideIcon
  roles?: Role[]
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'mapa', path: '/mapa', label: 'Mapa', icon: Map },
  { id: 'directorio', path: '/directorio', label: 'Directorio', icon: List },
  {
    id: 'moderacion',
    path: '/moderacion',
    label: 'Moderación',
    icon: ShieldCheck,
    roles: ['moderador', 'admin'],
  },
  { id: 'datos', path: '/datos', label: 'Datos y API', icon: Database },
]
