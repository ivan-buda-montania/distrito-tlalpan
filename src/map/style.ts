import { setWorkerUrl } from 'maplibre-gl'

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
 * necesidad de API key. Para migrar a Mapbox/MapTiler más adelante basta con
 * cambiar esta constante.
 */
export const MAP_STYLE_URL = 'https://tiles.openfreemap.org/styles/positron'

/** Tlalpan Centro. */
export const TLALPAN_CENTER: [number, number] = [-99.166, 19.289]

/** Vista inicial, mientras se calcula el encuadre exacto. */
export const MEXICO_CENTER: [number, number] = [-102, 23.9]
export const MEXICO_ZOOM = 4

export const CLUSTER_RADIUS = 62
/** Hasta el máximo acercamiento: hay lugares en el mismo edificio, que se abren como lista. */
export const CLUSTER_MAX_ZOOM = 22

/** Alto de la barra de actividades, que flota al pie del mapa. */
export const ALTO_ACTIVIDADES = 64
