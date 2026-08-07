export interface Edicion {
  id: string
  fichaId: string
  campo: string
  antes: string
  ahora: string
  quien: string
  fecha: string
  nota?: string
}

export type ReporteTipo =
  | 'Registro duplicado'
  | 'Dato erróneo'
  | 'Contenido inapropiado'
  | 'El actor ya no existe'

export type ReporteEstado = 'abierto' | 'resuelto'

export interface Reporte {
  id: string
  fichaId: string
  tipo: ReporteTipo
  nota: string
  quien: string
  fecha: string
  estado: ReporteEstado
  /** Nota del moderador al resolver — distinta de `nota`, que es la queja original. */
  notaResolucion?: string
}
