import type { LucideIcon } from 'lucide-react'

export type CategoriaId = 'creador' | 'colectivo' | 'espacio' | 'hibrido' | 'academia' | 'programa' | 'negocio'

export interface Categoria {
  id: CategoriaId
  nombre: string
  /** Nombre sencillo para el público (mapa). */
  nombreFacil: string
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
  | 'medios'

export interface CreditoFoto {
  titulo: string
  autor: string
  /** Página original de la foto. */
  fuente: string
  licencia: string
  licenciaUrl: string
}

export interface Comunidad {
  id: ComunidadId
  nombre: string
  /** Nombre sencillo para el público (portada y mapa). */
  nombreFacil: string
  frase: string
  color: string
  /** Foto de la tarjeta de portada, servida desde `public/`. */
  imagen: string
  /** Atribución de la foto: las licencias CC BY y CC BY-SA obligan a mostrarla. */
  credito: CreditoFoto
  icon: LucideIcon
}

export type FormalidadId = 'formal' | 'hibrido' | 'emergente'

export interface Formalidad {
  id: FormalidadId
  nombre: string
  /** Nombre sencillo para el público (mapa). */
  nombreFacil: string
  /** Explicación corta para el formulario de registro. */
  ayuda: string
  color: string
}

export type Visibilidad = 'publico' | 'registrados' | 'oculto'

export const VISIBILIDAD_LABEL: Record<Visibilidad, string> = {
  publico: 'Público',
  registrados: 'Solo usuarios registrados',
  oculto: 'Oculto',
}
