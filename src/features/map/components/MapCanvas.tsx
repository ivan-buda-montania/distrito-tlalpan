import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import {
  Map as MapGl,
  Source,
  Layer,
  Marker,
  type MapRef,
  type MapLayerMouseEvent,
} from 'react-map-gl/maplibre'
import type { ExpressionSpecification, GeoJSONFeature, GeoJSONSource } from 'maplibre-gl'
import type { FeatureCollection, Point } from 'geojson'
import 'maplibre-gl/dist/maplibre-gl.css'

import { useAppStore } from '@/store'
import type { Ficha } from '@/types/ficha'
import type { Comunidad } from '@/types/taxonomy'
import { resolveFichaLocation } from '@/lib/permissions'
import { boundsOf, mascaraFueraDe, SIN_ZONAS, type Bounds, type Zona, type ZonasGeoJSON } from '@/lib/geo'
import { ENTIDADES } from '@/data/entidades'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { CATEGORIA_BY_ID } from '@/data/seed/categorias'
import { COMUNIDAD_BY_ID } from '@/data/seed/comunidades'
import { ALTO_ACTIVIDADES, MAP_STYLE_URL, CLUSTER_RADIUS, CLUSTER_MAX_ZOOM } from '@/map/style'
import { MapPin } from 'lucide-react'
import { MapControls } from '@/features/map/components/MapControls'

const SOURCE_ID = 'fichas'
const ENTIDADES_LAYER = 'entidades-fill'
const MUNICIPIOS_LAYER = 'municipios-fill'
const MEXICO_BOUNDS: Bounds = boundsOf(
  ENTIDADES.flatMap(({ bounds: [w, s, e, n] }) => [[w, s], [e, n]]),
)

/** Nombres que no caben en su territorio visto desde lejos. */
const NOMBRE_CORTO: Record<string, string> = {
  '15': 'Edomex',
  '09': 'CDMX',
  '09004': 'Cuajimalpa',
  '09005': 'G. A. Madero',
  '09008': 'M. Contreras',
  '09010': 'Á. Obregón',
  '09014': 'B. Juárez',
  '09016': 'M. Hidalgo',
  '09017': 'V. Carranza',
}

/** Etiquetas movidas a mano, sin salir de su alcaldía, para que quepan todas en el centro. */
const ETIQUETA: Record<string, [number, number]> = {
  '09002': [-99.187, 19.478],
  '09005': [-99.099, 19.499],
  '09006': [-99.098, 19.396],
  '09008': [-99.262, 19.283],
  '09010': [-99.225, 19.352],
  '09014': [-99.161, 19.379],
  '09015': [-99.154, 19.445],
  '09016': [-99.207, 19.419],
  '09017': [-99.077, 19.424],
}
/** A partir de este acercamiento cada pin muestra su nombre. */
const ZOOM_NOMBRES = 13
const ZOOM_MAXIMO = 19
/** Unos 20 metros. */
const MISMO_SITIO_GRADOS = 0.0002

type ZonasConteo = FeatureCollection<ZonasGeoJSON['features'][number]['geometry'], Zona & { n: number }>

const AZULES = ['#CFE3FB', '#A9CFFB', '#7FB6F6', '#559BEC']

/** Gris sin lugares; con lugares, cuatro azules con la misma cantidad de zonas cada uno. */
function escalaDeColor(cuentas: number[], hoverId: string | null): ExpressionSpecification {
  const orden = cuentas.filter((n) => n > 0).sort((a, b) => a - b)
  const cortes = [0.25, 0.5, 0.75].map((q) => orden[Math.floor(q * orden.length)] ?? 0)
  return [
    'case',
    ['==', ['get', 'id'], hoverId ?? ''],
    '#FFD699',
    ['==', ['coalesce', ['get', 'n'], 0], 0],
    '#E6EBF2',
    ['>=', ['coalesce', ['get', 'n'], 0], Math.max(cortes[2], 4)],
    AZULES[3],
    ['>=', ['coalesce', ['get', 'n'], 0], Math.max(cortes[1], 3)],
    AZULES[2],
    ['>=', ['coalesce', ['get', 'n'], 0], Math.max(cortes[0], 2)],
    AZULES[1],
    AZULES[0],
  ]
}

interface FichaPointProps {
  fichaId: string
}

function fichasToGeoJSON(
  fichas: Ficha[],
  role: Parameters<typeof resolveFichaLocation>[1],
): FeatureCollection<Point, FichaPointProps> {
  return {
    type: 'FeatureCollection',
    features: fichas.map((f) => {
      const loc = resolveFichaLocation(f, role)
      return {
        type: 'Feature',
        properties: { fichaId: f.id },
        geometry: { type: 'Point', coordinates: [loc.lon, loc.lat] },
      }
    }),
  }
}

interface MapCanvasProps {
  /** Lugares del municipio abierto; vacío mientras se ve el país o una entidad. */
  fichas: Ficha[]
  /** Lugares por clave de entidad y de municipio, ya filtrados. */
  conteos: Map<string, number>
  entidades: ZonasGeoJSON | null
  municipios: ZonasGeoJSON | null
  entidad: Zona | null
  municipio: Zona | null
  actividad: Comunidad | null
  onElegirZona: (id: string) => void
  /** Alto de los controles que flotan sobre el borde superior del mapa. */
  arriba: number
}

export function MapCanvas({
  fichas,
  conteos,
  entidades,
  municipios,
  entidad,
  municipio,
  actividad,
  onElegirZona,
  arriba,
}: MapCanvasProps) {
  const mapRef = useRef<MapRef>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const role = useAppStore((s) => s.role)
  const viewState = useAppStore((s) => s.viewState)
  const setViewState = useAppStore((s) => s.setViewState)
  const flyToRequest = useAppStore((s) => s.flyToRequest)
  const selectedFichaId = useAppStore((s) => s.selectedFichaId)
  const openFicha = useAppStore((s) => s.openFicha)

  const [hoverId, setHoverId] = useState<string | null>(null)
  const [hoverCluster, setHoverCluster] = useState(false)
  const [mismoSitio, setMismoSitio] = useState<Ficha[] | null>(null)
  // Tres niveles: país → entidad → municipio. En los dos primeros se elige una
  // zona (`capaActiva`); en el último se ven los lugares.
  const capaActiva = municipio ? null : entidad ? MUNICIPIOS_LAYER : ENTIDADES_LAYER
  const zonas = municipio ? null : entidad ? municipios : entidades
  const mascara = useMemo(
    () => mascaraFueraDe(municipios?.features.find((f) => f.properties.id === municipio?.id) ?? null),
    [municipios, municipio],
  )
  // Cada zona se pinta según cuántos lugares tiene, comparada con las demás.
  const conteoZonas = useMemo<ZonasConteo>(
    () => ({
      type: 'FeatureCollection',
      features: (zonas?.features ?? []).map((f) => ({
        ...f,
        properties: { ...f.properties, n: conteos.get(f.properties.id) ?? 0 },
      })),
    }),
    [zonas, conteos],
  )
  const colorZona = useMemo(
    () => escalaDeColor(conteoZonas.features.map((f) => f.properties.n), hoverId),
    [conteoZonas, hoverId],
  )
  // Nombres como texto del propio mapa: MapLibre esconde los que chocan (gana la
  // zona con más lugares) y los va mostrando al acercarse, indispensable con los
  // 570 municipios de Oaxaca.
  const etiquetas = useMemo<FeatureCollection<Point>>(
    () => ({
      type: 'FeatureCollection',
      features: conteoZonas.features.map(({ properties: z }) => ({
        type: 'Feature',
        properties: {
          nombre: NOMBRE_CORTO[z.id] ?? z.nombre,
          numero: z.n.toLocaleString('es-MX'),
          // La capital es diminuta y su vecina la taparía: va primero.
          orden: z.id === '09' ? -1e9 : -z.n,
        },
        geometry: { type: 'Point', coordinates: ETIQUETA[z.id] ?? z.etiqueta },
      })),
    }),
    [conteoZonas],
  )

  const geojson = useMemo(() => fichasToGeoJSON(fichas, role), [fichas, role])
  const fichaById = useMemo(() => new Map(fichas.map((f) => [f.id, f])), [fichas])

  // Puntos individuales (no agrupados) actualmente cargados en el viewport —
  // se recalculan tras cada movimiento/carga de tiles, no en cada frame de
  // animación, para no pagar el costo de querySourceFeatures continuamente.
  const [leaves, setLeaves] = useState<GeoJSONFeature[]>([])

  // El lugar abierto siempre tiene su pin, aunque el mapa lo tenga dentro de un grupo.
  const pines = useMemo(() => {
    const ids = new Set(leaves.map((l) => l.properties?.fichaId as string))
    if (selectedFichaId) ids.add(selectedFichaId)
    return [...ids].map((id) => fichaById.get(id)).filter((f): f is Ficha => Boolean(f))
  }, [leaves, selectedFichaId, fichaById])

  const refreshLeaves = useCallback(() => {
    const map = mapRef.current?.getMap()
    if (!map || !map.getSource(SOURCE_ID) || !map.isSourceLoaded(SOURCE_ID)) return
    const features = map.querySourceFeatures(SOURCE_ID, {
      filter: ['!', ['has', 'point_count']],
    })
    const dedup = new Map<string, GeoJSONFeature>()
    for (const f of features) {
      const id = f.properties?.fichaId as string | undefined
      if (id && !dedup.has(id)) dedup.set(id, f)
    }
    // Si son los mismos pines se conserva el arreglo: redibujar dispararía otro
    // `idle` y este otro redibujo, sin fin.
    setLeaves((prev) =>
      prev.length === dedup.size && prev.every((f) => dedup.has(f.properties?.fichaId as string))
        ? prev
        : [...dedup.values()],
    )
  }, [])

  // MapLibre computes its camera transform from the container's size at the
  // moment it mounts. In a flex layout that size can still be 0×0 on that
  // first paint (before the browser finishes layout), which leaves the map
  // stuck rendering nothing — the canvas gets correct pixel dimensions
  // later via its own internal resize handling, but the transform never
  // recomputes without an explicit `resize()`. A ResizeObserver keeps it
  // correct on every subsequent layout change too (sidebar toggle, window
  // resize), not just on mount.
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const observer = new ResizeObserver(() => {
      mapRef.current?.resize()
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // En una ref: que cambie el alto de los filtros no debe mover el mapa.
  const arribaRef = useRef(arriba)
  useLayoutEffect(() => {
    arribaRef.current = arriba
  }, [arriba])

  const encuadrar = useCallback(
    (duration: number) => {
      // Medir antes de encuadrar.
      mapRef.current?.resize()
      const alto = containerRef.current?.clientHeight ?? 0
      const angosta = (containerRef.current?.clientWidth ?? 0) < 900
      mapRef.current?.fitBounds((municipio ?? entidad)?.bounds ?? MEXICO_BOUNDS, {
        // En pantallas angostas el título queda encima del mapa: se le deja su espacio.
        padding: {
          top: Math.min(arribaRef.current + (angosta ? (entidad ? (municipio ? 110 : 185) : 100) : 4), alto * 0.5),
          // La barra de actividades aparece al llegar los lugares: se le aparta su sitio.
          bottom: municipio ? Math.min(ALTO_ACTIVIDADES + 10, alto * 0.25) : 14,
          // En pantallas anchas la tarjeta queda a la izquierda, sin tapar el territorio.
          left: angosta || municipio ? 14 : 320,
          right: 14,
        },
        duration,
      })
    },
    [entidad, municipio],
  )

  // Acerca o aleja al cambiar de zona. Si hay una ficha abierta, manda su
  // propio `flyToRequest`.
  useEffect(() => {
    setHoverId(null)
    setHoverCluster(false)
    if (useAppStore.getState().selectedFichaId) return
    encuadrar(1100)
  }, [encuadrar])

  useEffect(() => {
    if (!flyToRequest) return
    mapRef.current?.flyTo({
      center: [flyToRequest.longitude, flyToRequest.latitude],
      zoom: flyToRequest.zoom,
      duration: 900,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flyToRequest?.token])

  // Enlace directo: el lugar puede llegar después que el mapa, al bajar su entidad.
  const porUbicar = useRef<string | null>(null)
  const ubicarEnlace = useCallback(() => {
    const ficha = porUbicar.current ? fichaById.get(porUbicar.current) : undefined
    if (!ficha) return
    porUbicar.current = null
    const loc = resolveFichaLocation(ficha, role)
    mapRef.current?.jumpTo({ center: [loc.lon, loc.lat], zoom: 17 })
  }, [fichaById, role])
  useEffect(ubicarEnlace, [ubicarEnlace])

  const handleMapClick = useCallback(
    (e: MapLayerMouseEvent) => {
      const feature = e.features?.[0]
      if (!feature) return
      // Los botones viven dentro del contenedor del mapa: sin esto, tocar uno
      // contaría también como tocar la zona que tiene debajo.
      if (e.originalEvent.target !== e.target.getCanvas()) return
      if (feature.layer.id === capaActiva) {
        onElegirZona(feature.properties.id as string)
        return
      }
      const map = mapRef.current?.getMap()
      if (!map) return

      if (feature.properties?.cluster) {
        const { cluster_id, point_count } = feature.properties
        const source = map.getSource(SOURCE_ID) as GeoJSONSource
        source
          .getClusterLeaves(cluster_id as number, point_count as number, 0)
          .then((lugares) => {
            // Encuadra todos los lugares del grupo para que ninguno quede fuera de la vista.
            const bounds = boundsOf(lugares.map((l) => (l.geometry as Point).coordinates))
            // Misma plaza o edificio: por más que se acerque no se separan, así
            // que se ofrecen en una lista.
            if (Math.max(bounds[2] - bounds[0], bounds[3] - bounds[1]) < MISMO_SITIO_GRADOS) {
              setMismoSitio(
                lugares
                  .map((l) => fichaById.get(l.properties?.fichaId as string))
                  .filter((f): f is Ficha => Boolean(f)),
              )
              return
            }
            const alto = containerRef.current?.clientHeight ?? 0
            mapRef.current?.fitBounds(bounds, {
              padding: {
                top: Math.min(arribaRef.current + 110, alto * 0.5),
                bottom: Math.min(ALTO_ACTIVIDADES + 30, alto * 0.25),
                left: 70,
                right: 80,
              },
              maxZoom: ZOOM_MAXIMO,
              duration: 700,
            })
          })
          .catch(() => {})
      }
    },
    [onElegirZona, capaActiva, fichaById],
  )

  return (
    <div ref={containerRef} className="relative flex-1 bg-background">
      <MapGl
        ref={mapRef}
        {...viewState}
        maxZoom={ZOOM_MAXIMO + 1}
        onMove={(e) => setViewState(e.viewState)}
        // Como props y no con `map.on` en un efecto: el mapa se crea después del
        // primer render y al entrar por un enlace directo no llegaban a conectarse.
        onMoveEnd={refreshLeaves}
        onSourceData={refreshLeaves}
        onIdle={refreshLeaves}
        mapStyle={MAP_STYLE_URL}
        interactiveLayerIds={[capaActiva ?? 'clusters']}
        cursor={hoverId || hoverCluster ? 'pointer' : 'grab'}
        onMouseMove={(e) => {
          const feature = e.features?.[0]
          setHoverId(feature && feature.layer.id === capaActiva ? (feature.properties.id as string) : null)
          setHoverCluster(feature?.layer.id === 'clusters')
        }}
        onMouseLeave={() => setHoverId(null)}
        onClick={handleMapClick}
        onLoad={() => {
          mapRef.current?.resize()
          // Enlace directo a un lugar: abre el mapa ahí, no en todo el municipio.
          encuadrar(0)
          porUbicar.current = selectedFichaId
          ubicarEnlace()
          refreshLeaves()
        }}
        style={{ width: '100%', height: '100%' }}
        attributionControl={{ compact: true, customAttribution: 'Lugares y límites: INEGI (DENUE 11/2026)' }}
      >
        <Source id="mascara" type="geojson" data={mascara}>
          <Layer
            id="mascara"
            type="fill"
            paint={{ 'fill-color': '#F4F6FA', 'fill-opacity': municipio ? 0.82 : 1 }}
          />
        </Source>
        <Source id="entidades" type="geojson" data={entidad ? (entidades ?? SIN_ZONAS) : conteoZonas}>
          <Layer
            id={ENTIDADES_LAYER}
            type="fill"
            paint={{
              'fill-color': entidad ? '#EAEFF6' : colorZona,
              'fill-opacity': municipio ? 0 : 1,
            }}
          />
          <Layer
            id="entidades-line"
            type="line"
            layout={{ 'line-join': 'round' }}
            paint={{ 'line-color': '#FFFFFF', 'line-width': 1.5, 'line-opacity': entidad ? 0 : 1 }}
          />
        </Source>
        <Source id="municipios" type="geojson" data={capaActiva === MUNICIPIOS_LAYER ? conteoZonas : (municipios ?? SIN_ZONAS)}>
          <Layer
            id={MUNICIPIOS_LAYER}
            type="fill"
            paint={{ 'fill-color': colorZona, 'fill-opacity': municipio ? 0 : 1 }}
          />
          <Layer
            id="municipios-line"
            type="line"
            layout={{ 'line-join': 'round' }}
            paint={{
              'line-color': municipio ? '#C3D0E0' : '#FFFFFF',
              'line-width': municipio ? 1 : ['interpolate', ['linear'], ['zoom'], 6, 0.7, 10, 2.5],
            }}
          />
          <Layer
            id="municipio-elegido"
            type="line"
            filter={['==', ['get', 'id'], municipio?.id ?? '']}
            layout={{ 'line-join': 'round' }}
            paint={{ 'line-color': '#1668D9', 'line-width': 3.5 }}
          />
        </Source>
        <Source id="etiquetas" type="geojson" data={etiquetas}>
          <Layer
            id="etiquetas"
            type="symbol"
            layout={{
              'text-field': [
                'format',
                ['get', 'nombre'],
                {},
                '\n',
                {},
                ['get', 'numero'],
                { 'font-scale': 1.3, 'text-color': '#0B3B7A' },
              ],
              'symbol-sort-key': ['get', 'orden'],
              'text-font': ['Noto Sans Bold'],
              'text-size': 12,
              'text-line-height': 1.1,
              'text-max-width': 7,
              'text-padding': 0,
            }}
            paint={{ 'text-color': '#0D1B2A', 'text-halo-color': '#FFFFFF', 'text-halo-width': 1.6 }}
          />
        </Source>

        <Source
          id={SOURCE_ID}
          type="geojson"
          data={geojson}
          cluster
          maxzoom={CLUSTER_MAX_ZOOM + 1}
          clusterMaxZoom={CLUSTER_MAX_ZOOM}
          clusterRadius={CLUSTER_RADIUS}
        >
          <Layer
            id="clusters"
            type="circle"
            filter={['has', 'point_count']}
            paint={{
              'circle-color': actividad?.color ?? '#0B3B7A',
              'circle-radius': ['step', ['get', 'point_count'], 22, 10, 26, 100, 32, 1000, 38],
              'circle-stroke-width': 3,
              'circle-stroke-color': '#ffffff',
            }}
          />
          <Layer
            id="cluster-count"
            type="symbol"
            filter={['has', 'point_count']}
            layout={{
              'text-field': ['get', 'point_count_abbreviated'],
              'text-font': ['Noto Sans Bold'],
              'text-size': 18,
              'text-allow-overlap': true,
            }}
            paint={{ 'text-color': '#ffffff' }}
          />
        </Source>

        {pines.map((ficha) => {
          const { lon, lat } = resolveFichaLocation(ficha, role)
          // El pin toma el color de la actividad elegida o, si no hay, de la
          // principal del lugar.
          const tema = actividad ?? COMUNIDAD_BY_ID[ficha.comunidades[0]]
          const Icon = tema?.icon ?? MapPin
          const active = selectedFichaId === ficha.id

          return (
            <Marker key={ficha.id} longitude={lon} latitude={lat} anchor="bottom" style={{ zIndex: active ? 2 : 1 }}>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  openFicha(ficha.id)
                }}
                title={ficha.nombre}
                aria-label={`Ver ${ficha.nombre}`}
                className="group relative block cursor-pointer pb-2"
              >
                <span
                  className={`grid size-11 -rotate-45 place-items-center rounded-full rounded-bl-[4px] border-3 shadow-[0_4px_10px_-3px_rgba(13,27,42,.55)] transition-transform group-hover:scale-110 ${
                    active ? 'scale-115 border-brand-cempa' : 'border-white'
                  }`}
                  style={{ backgroundColor: tema?.color ?? '#1668D9' }}
                >
                  <Icon className="size-5.5 rotate-45 text-white" />
                </span>
                {viewState.zoom >= ZOOM_NOMBRES && (
                  <span className="absolute left-1/2 top-full w-max max-w-36 -translate-x-1/2 rounded-lg bg-card px-2 py-1 text-center text-[13px] font-semibold leading-tight shadow-md">
                    {ficha.nombre}
                  </span>
                )}
              </button>
            </Marker>
          )
        })}
      </MapGl>

      <Dialog open={mismoSitio !== null} onOpenChange={(abierto) => !abierto && setMismoSitio(null)}>
        <DialogContent className="flex max-h-[80svh] flex-col sm:max-w-md" aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle className="text-lg">{mismoSitio?.length} lugares en este punto</DialogTitle>
          </DialogHeader>
          <ul className="-mx-1 min-h-0 space-y-1.5 overflow-y-auto px-1">
            {mismoSitio?.map((f) => (
              <li key={f.id}>
                <button
                  type="button"
                  onClick={() => {
                    setMismoSitio(null)
                    openFicha(f.id)
                  }}
                  className="w-full rounded-xl border border-border px-4 py-3 text-left hover:bg-accent"
                >
                  <b className="block text-base font-semibold leading-snug">{f.nombre}</b>
                  <span className="text-sm text-muted-foreground">
                    {f.denue?.actividad ?? CATEGORIA_BY_ID[f.categoria].nombreFacil}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </DialogContent>
      </Dialog>

      <MapControls
        onZoomIn={() => mapRef.current?.zoomIn({ duration: 250 })}
        onZoomOut={() => mapRef.current?.zoomOut({ duration: 250 })}
        onFit={() => encuadrar(700)}
      />
    </div>
  )
}
