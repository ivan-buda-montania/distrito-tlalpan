import { setWorkerUrl, type LngLatBoundsLike } from 'maplibre-gl'
import { FICHAS } from '@/data/seed/fichas.seed'

/**
 * maplibre-gl resuelve su Web Worker de análisis de teselas contra una URL
 * relativa a su propio módulo — funciona en desarrollo (Vite sirve
 * node_modules tal cual), pero en el build de producción Rollup nunca
 * descubre ni copia ese archivo (no hay un `import`/`new URL()` estático
 * que lo referencie), así que la petición del worker termina en 404 y el
 * mapa nunca llega a pintar ninguna tesela.
 *
 * `maplibre-gl-worker.mjs` a su vez importa `./maplibre-gl-shared.mjs` por
 * ruta relativa, así que no basta con copiar el worker solo (p. ej. vía
 * `?url`) — ambos archivos viven en `public/maplibre-gl/`, servidos tal
 * cual y sin hash, exactamente como el paquete espera encontrarlos.
 * Copiados de `node_modules/maplibre-gl/dist/` (versión 6.1.0); si se
 * actualiza `maplibre-gl`, hay que volver a copiarlos.
 */
setWorkerUrl('/maplibre-gl/maplibre-gl-worker.mjs')

/**
 * OpenFreeMap: teselas vectoriales gratuitas basadas en OpenStreetMap, sin
 * necesidad de API key. "positron" (claro, minimalista) y "dark" combinan
 * bien con el modo claro/oscuro de la app. Para migrar a Mapbox/MapTiler
 * más adelante basta con cambiar estas dos constantes.
 */
export const MAP_STYLE_URL_LIGHT = 'https://tiles.openfreemap.org/styles/positron'
export const MAP_STYLE_URL_DARK = 'https://tiles.openfreemap.org/styles/dark'

export function mapStyleForTheme(isDark: boolean): string {
  return isDark ? MAP_STYLE_URL_DARK : MAP_STYLE_URL_LIGHT
}

/** Tlalpan Centro — mismo punto de referencia que usa la ficha TLP-0001. */
export const TLALPAN_CENTER: [number, number] = [-99.166, 19.289]
export const TLALPAN_DEFAULT_ZOOM = 12

/** Caja delimitadora calculada sobre las coordenadas semilla del distrito. */
export const TLALPAN_BOUNDS: LngLatBoundsLike = (() => {
  let west = Infinity
  let south = Infinity
  let east = -Infinity
  let north = -Infinity
  for (const f of FICHAS) {
    west = Math.min(west, f.lon)
    east = Math.max(east, f.lon)
    south = Math.min(south, f.lat)
    north = Math.max(north, f.lat)
  }
  return [west, south, east, north]
})()

export const CLUSTER_RADIUS = 50
export const CLUSTER_MAX_ZOOM = 14
