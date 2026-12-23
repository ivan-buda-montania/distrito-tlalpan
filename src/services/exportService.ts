import type { Ficha } from '@/types/ficha'
import type { Role } from '@/types/role'
import { canViewField, resolveFichaLocation } from '@/lib/permissions'

const CSV_COLUMNAS = [
  'id',
  'nombre',
  'categoria',
  'formalidad',
  'colonia',
  'municipio',
  'entidad',
  'direccion',
  'clase_scian',
  'lat',
  'lon',
  'disciplinas',
  'comunidades',
  'anio',
  'estado',
] as const

function csvEscape(valor: unknown): string {
  const texto = String(valor ?? '')
  return `"${texto.replace(/"/g, '""')}"`
}

/**
 * `role` decide qué coordenada exportar vía `resolveFichaLocation` — igual
 * que el marcador del mapa y el panel de ficha. El prototipo original
 * exportaba siempre `f.lat`/`f.lon` sin difuminar, pese a que su propio
 * copy prometía que las coordenadas exactas nunca salían en las descargas.
 */
export function toCSV(fichas: Ficha[], role: Role): string {
  const filas = fichas.map((f) => {
    const loc = resolveFichaLocation(f, role)
    return [
      f.id,
      f.nombre,
      f.categoria,
      f.formalidad,
      f.colonia,
      f.municipio.nombre,
      f.municipio.entidad,
      f.denue?.direccion,
      f.denue?.clase,
      loc.lat,
      loc.lon,
      f.disciplinas.join('; '),
      f.comunidades.join('; '),
      f.anio,
      f.estado,
    ]
      .map(csvEscape)
      .join(',')
  })
  // BOM inicial para que Excel detecte UTF-8 correctamente.
  return '﻿' + [CSV_COLUMNAS.join(','), ...filas].join('\n')
}

export interface GeoJSONFeatureProps {
  id: string
  nombre: string
  categoria: string
  formalidad: string | null
  colonia: string
  municipio: string
  entidad: string
  direccion: string | null
  clase_scian: string | null
  disciplinas: string[]
  comunidades: string[]
  anio: number | null
  estado: string
  contacto_publico: string | null
}

export interface GeoJSONFeatureCollection {
  type: 'FeatureCollection'
  features: Array<{
    type: 'Feature'
    geometry: { type: 'Point'; coordinates: [number, number] }
    properties: GeoJSONFeatureProps
  }>
}

function round5(n: number): number {
  return Math.round(n * 1e5) / 1e5
}

/**
 * Exportación de datos abiertos: siempre se construye con `role: 'visitante'`
 * desde `DataApiView` (sin importar el rol de demo activo), porque este
 * archivo representa lo que cualquier persona en internet descargaría —
 * no lo que ve quien hace clic en el botón dentro de la demo.
 */
export function toGeoJSON(fichas: Ficha[], role: Role): GeoJSONFeatureCollection {
  return {
    type: 'FeatureCollection',
    features: fichas.map((f) => {
      const loc = resolveFichaLocation(f, role)
      return {
        type: 'Feature',
        geometry: { type: 'Point', coordinates: [round5(loc.lon), round5(loc.lat)] },
        properties: {
          id: f.id,
          nombre: f.nombre,
          categoria: f.categoria,
          formalidad: f.formalidad ?? null,
          colonia: f.colonia,
          municipio: f.municipio.nombre,
          entidad: f.municipio.entidad,
          direccion: f.denue?.direccion || null,
          clase_scian: f.denue?.clase ?? null,
          disciplinas: f.disciplinas,
          comunidades: f.comunidades,
          anio: f.anio ?? null,
          estado: f.estado,
          contacto_publico:
            canViewField(f.contacto.visibilidad, role) && f.contacto.visibilidad === 'publico'
              ? (f.contacto.correo ?? null)
              : null,
        },
      }
    }),
  }
}

export function downloadFile(nombre: string, texto: string, tipo: string) {
  const blob = new Blob([texto], { type: tipo })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = nombre
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1500)
}
