export type Role = 'visitante' | 'usuario' | 'moderador' | 'admin'

export interface RoleMeta {
  id: Role
  nombre: string
  abreviatura: string
  descripcion: string
}

export const ROLES: RoleMeta[] = [
  {
    id: 'visitante',
    nombre: 'Visitante',
    abreviatura: 'VI',
    descripcion: 'Consulta el mapa y las fichas públicas.',
  },
  {
    id: 'usuario',
    nombre: 'Usuario registrado',
    abreviatura: 'UR',
    descripcion: 'Registra su ficha, la edita y sugiere cambios a otras.',
  },
  {
    id: 'moderador',
    nombre: 'Moderador editorial',
    abreviatura: 'ME',
    descripcion: 'Aprueba registros, resuelve ediciones y fusiona duplicados.',
  },
  {
    id: 'admin',
    nombre: 'Administrador',
    abreviatura: 'AD',
    descripcion: 'Gestión técnica, taxonomía, permisos y respaldos.',
  },
]

export const ROLE_BY_ID: Record<Role, RoleMeta> = Object.fromEntries(
  ROLES.map((r) => [r.id, r]),
) as Record<Role, RoleMeta>
