import type { LucideIcon } from 'lucide-react'

export type CategoriaId = 'creador' | 'colectivo' | 'espacio' | 'hibrido' | 'academia' | 'programa'

export interface Categoria {
  id: CategoriaId
  nombre: string
  color: string
  icon: LucideIcon
  descripcion: string
}

export type ComunidadId =
  | 'visuales'
  | 'escenicas'
  | 'musica'
  | 'literatura'
  | 'patrimonio'
  | 'gestion'
  | 'educacion'
  | 'comunitaria'

export interface Comunidad {
  id: ComunidadId
  nombre: string
  icon: LucideIcon
}

export type FormalidadId = 'formal' | 'hibrido' | 'emergente'

export interface Formalidad {
  id: FormalidadId
  nombre: string
  color: string
}

export type Visibilidad = 'publico' | 'registrados' | 'oculto'

export const VISIBILIDAD_LABEL: Record<Visibilidad, string> = {
  publico: 'Público',
  registrados: 'Solo usuarios registrados',
  oculto: 'Oculto',
}
