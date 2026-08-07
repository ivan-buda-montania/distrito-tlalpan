import type { CategoriaId, ComunidadId, FormalidadId, Visibilidad } from '@/types/taxonomy'

export interface Contacto {
  correo?: string
  telefono?: string
  web?: string
  visibilidad: Visibilidad
}

/**
 * Campos condicionados por categoría (aforo/acceso/horario/accesibilidad para
 * espacios; integrantes/conformacion/figura para colectivos; programas/vinculo
 * para academia/programas). Se mantiene como registro parcial plano — igual
 * que en el prototipo original — porque qué subconjunto aplica ya lo decide
 * `ESPECIFICOS_FIELDS_BY_CATEGORIA` según `ficha.categoria`.
 */
export interface Especificos {
  aforo?: string
  acceso?: string
  horario?: string
  accesibilidad?: string
  integrantes?: string
  conformacion?: string
  figura?: string
  programas?: string
  vinculo?: string
}

export type HistorialTipo = 'alta' | 'edicion' | 'aprobacion' | 'rechazo' | 'fusion'

export interface HistorialDiff {
  campo: string
  antes: string
  ahora: string
}

export interface HistorialEntry {
  autor: string
  fecha: string
  texto: string
  tipo: HistorialTipo
  diff?: HistorialDiff
}

export type EstadoFicha = 'publicado' | 'pendiente'

export interface Ficha {
  id: string
  nombre: string
  categoria: CategoriaId
  formalidad: FormalidadId
  lon: number
  lat: number
  colonia: string
  disciplinas: string[]
  obra: string
  descripcion: string
  anio: number
  ingresos: string
  comunidades: ComunidadId[]
  contacto: Contacto
  especificos: Especificos
  necesidades: string[]
  vinculos: string[]
  historial: HistorialEntry[]
  estado: EstadoFicha
  /** Ubicación aproximada: se publica el centroide de la colonia, no el punto exacto. */
  aprox?: boolean
}

export interface Pendiente extends Ficha {
  motivo?: string
  /** id de la ficha existente con la que se sospecha coincide (detección de duplicados). */
  duplicadoDe?: string
}

/** Borrador del asistente de registro — ver Fase 8 (features/wizard). */
export type FichaDraft = Omit<Ficha, 'id' | 'historial' | 'estado'>
