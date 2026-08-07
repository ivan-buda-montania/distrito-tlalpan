import { useAppStore } from '@/store'
import type { Role } from '@/types/role'
import { LockedExplainer } from '@/shared/components/LockedExplainer'

interface RequireRoleProps {
  roles: Role[]
  titulo: string
  descripcion: string
  children: React.ReactNode
}

/**
 * Gating inline (no redirect): la pestaña/ruta siempre es navegable para
 * cualquier rol, pero el contenido se reemplaza por una pantalla explicativa
 * cuando el rol activo no está autorizado — así el selector de rol de la
 * demo sigue siendo útil para ver el candado en vivo.
 */
export function RequireRole({ roles, titulo, descripcion, children }: RequireRoleProps) {
  const role = useAppStore((s) => s.role)

  if (!roles.includes(role)) {
    return <LockedExplainer titulo={titulo} descripcion={descripcion} />
  }

  return <>{children}</>
}
