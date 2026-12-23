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

/** Municipio (o alcaldía) con su clave INEGI de 5 dígitos. */
export interface Municipio {
  clave: string
  nombre: string
  entidad: string
}

/** Datos propios del Directorio Estadístico Nacional de Unidades Económicas (INEGI). */
export interface DatosDenue {
  /** Código SCIAN de 6 dígitos. */
  clase: string
  actividad: string
  direccion?: string
  cp?: string
  localidad?: string
  razonSocial?: string
  /** Cuántas personas trabajan ahí: "0 a 5 personas". */
  personal?: string
  /** Mes en que entró al directorio (AAAA-MM); no es cuándo empezó. */
  alta?: string
}

export interface Ficha {
  id: string
  nombre: string
  categoria: CategoriaId
  /** El DENUE no la trae. */
  formalidad?: FormalidadId
  lon: number
  lat: number
  colonia: string
  municipio: Municipio
  disciplinas: string[]
  obra: string
  descripcion: string
  anio?: number
  ingresos?: string
  comunidades: ComunidadId[]
  contacto: Contacto
  especificos: Especificos
  necesidades: string[]
  vinculos: string[]
  historial: HistorialEntry[]
  estado: EstadoFicha
  /** Ubicación aproximada: se publica el centroide de la colonia, no el punto exacto. */
  aprox?: boolean
  /** Solo en los lugares que vienen del DENUE. */
  denue?: DatosDenue
}

export interface Pendiente extends Ficha {
  motivo?: string
  /** id de la ficha existente con la que se sospecha coincide (detección de duplicados). */
  duplicadoDe?: string
}

/** Borrador del asistente de registro — ver Fase 8 (features/wizard). */
export type FichaDraft = Omit<Ficha, 'id' | 'historial' | 'estado'>
