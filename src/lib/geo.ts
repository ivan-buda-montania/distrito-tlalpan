import { useCallback, useEffect, useState } from 'react'
import type { Feature, FeatureCollection, MultiPolygon, Polygon } from 'geojson'

export type Bounds = [west: number, south: number, east: number, north: number]

/** Entidad federativa (clave INEGI de 2 dígitos) o municipio/alcaldía (5 dígitos). */
export interface Zona {
  id: string
  nombre: string
  /** Punto interior donde va su nombre: [lon, lat]. */
  etiqueta: [number, number]
  bounds: Bounds
}

export type ZonasGeoJSON = FeatureCollection<Polygon | MultiPolygon, Zona>

export const SIN_ZONAS: ZonasGeoJSON = { type: 'FeatureCollection', features: [] }

/** Límites: INEGI, Marco Geoestadístico, diciembre de 2025, simplificados para web. */
export const ENTIDADES_URL = '/geo/entidades.json'
export const municipiosUrl = (entidadId: string) => `/geo/municipios/${entidadId}.json`

const cache = new Map<string, Promise<ZonasGeoJSON>>()

function cargar(url: string): Promise<ZonasGeoJSON> {
  let promesa = cache.get(url)
  if (!promesa) {
    promesa = fetch(url).then((r) => {
      if (!r.ok) throw new Error(`${url}: ${r.status}`)
      return r.json() as Promise<ZonasGeoJSON>
    })
    // Un fallo no se guarda: así "Intentar otra vez" vuelve a pedirlo.
    promesa.catch(() => cache.delete(url))
    cache.set(url, promesa)
  }
  return promesa
}

/** Carga (una sola vez) un archivo de límites. Con `null` no pide nada. */
export function useZonas(url: string | null) {
  const [estado, setEstado] = useState<{ url: string; zonas: ZonasGeoJSON | null } | null>(null)
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    if (!url) return
    let vigente = true
    cargar(url).then(
      (zonas) => vigente && setEstado({ url, zonas }),
      () => vigente && setEstado({ url, zonas: null }),
    )
    return () => {
      vigente = false
    }
  }, [url, intento])

  const listo = estado !== null && estado.url === url
  return {
    zonas: listo ? estado.zonas : null,
    error: listo && estado.zonas === null,
    reintentar: useCallback(() => {
      setEstado(null)
      setIntento((n) => n + 1)
    }, []),
  }
}

export function boundsOf(points: number[][]): Bounds {
  const lons = points.map((p) => p[0])
  const lats = points.map((p) => p[1])
  return [Math.min(...lons), Math.min(...lats), Math.max(...lons), Math.max(...lats)]
}

function poligonos(g: Polygon | MultiPolygon): number[][][][] {
  return g.type === 'Polygon' ? [g.coordinates] : g.coordinates
}

/** Todo el mundo menos la zona indicada: se pinta encima para apagar el resto. */
export function mascaraFueraDe(zona: Feature<Polygon | MultiPolygon> | null): Feature<Polygon> {
  const mundo = [[-180, -85], [180, -85], [180, 85], [-180, 85], [-180, -85]]
  const huecos = zona ? poligonos(zona.geometry).map((p) => p[0]) : []
  return { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [mundo, ...huecos] } }
}

/** Zona que contiene el punto, o `null`. */
export function zonaEnPunto(zonas: ZonasGeoJSON, lon: number, lat: number): Zona | null {
  const dentro = (anillos: number[][][]) => {
    let d = false
    for (const ring of anillos) {
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [x1, y1] = ring[i]
        const [x2, y2] = ring[j]
        if (y1 > lat !== y2 > lat && lon < ((x2 - x1) * (lat - y1)) / (y2 - y1) + x1) d = !d
      }
    }
    return d
  }
  return zonas.features.find((f) => poligonos(f.geometry).some(dentro))?.properties ?? null
}
