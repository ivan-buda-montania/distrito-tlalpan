import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Map as MapGl,
  Source,
  Layer,
  Marker,
  type MapRef,
  type MapLayerMouseEvent,
} from 'react-map-gl/maplibre'
import type { GeoJSONFeature, GeoJSONSource } from 'maplibre-gl'
import type { FeatureCollection, Point } from 'geojson'
import 'maplibre-gl/dist/maplibre-gl.css'

import { useAppStore } from '@/store'
import { useIsDarkTheme } from '@/hooks/useIsDarkTheme'
import type { Ficha } from '@/types/ficha'
import { resolveFichaLocation } from '@/lib/permissions'
import { CATEGORIA_BY_ID } from '@/data/seed/categorias'
import {
  mapStyleForTheme,
  TLALPAN_BOUNDS,
  CLUSTER_RADIUS,
  CLUSTER_MAX_ZOOM,
} from '@/map/style'
import { MapControls } from '@/features/map/components/MapControls'
import { Legend } from '@/features/map/components/Legend'

const SOURCE_ID = 'fichas'

interface FichaPointProps {
  fichaId: string
  categoria: string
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
        properties: { fichaId: f.id, categoria: f.categoria },
        geometry: { type: 'Point', coordinates: [loc.lon, loc.lat] },
      }
    }),
  }
}

interface MapCanvasProps {
  fichas: Ficha[]
}

export function MapCanvas({ fichas }: MapCanvasProps) {
  const mapRef = useRef<MapRef>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const role = useAppStore((s) => s.role)
  const viewState = useAppStore((s) => s.viewState)
  const setViewState = useAppStore((s) => s.setViewState)
  const flyToRequest = useAppStore((s) => s.flyToRequest)
  const selectedFichaId = useAppStore((s) => s.selectedFichaId)
  const openFicha = useAppStore((s) => s.openFicha)

  const isDark = useIsDarkTheme()
  const mapStyle = useMemo(() => mapStyleForTheme(isDark), [isDark])

  const geojson = useMemo(() => fichasToGeoJSON(fichas, role), [fichas, role])
  const fichaById = useMemo(() => new Map(fichas.map((f) => [f.id, f])), [fichas])

  // Puntos individuales (no agrupados) actualmente cargados en el viewport —
  // se recalculan tras cada movimiento/carga de tiles, no en cada frame de
  // animación, para no pagar el costo de querySourceFeatures continuamente.
  const [leaves, setLeaves] = useState<GeoJSONFeature[]>([])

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
    setLeaves([...dedup.values()])
  }, [])

  useEffect(() => {
    const map = mapRef.current?.getMap()
    if (!map) return
    map.on('moveend', refreshLeaves)
    map.on('sourcedata', refreshLeaves)
    if (map.isStyleLoaded()) refreshLeaves()
    return () => {
      map.off('moveend', refreshLeaves)
      map.off('sourcedata', refreshLeaves)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshLeaves, geojson])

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

  useEffect(() => {
    if (!flyToRequest) return
    mapRef.current?.flyTo({
      center: [flyToRequest.longitude, flyToRequest.latitude],
      zoom: flyToRequest.zoom,
      duration: 900,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flyToRequest?.token])

  const handleMapClick = useCallback(
    (e: MapLayerMouseEvent) => {
      const feature = e.features?.[0]
      if (!feature) return
      const map = mapRef.current?.getMap()
      if (!map) return

      if (feature.properties?.cluster) {
        const clusterId = feature.properties.cluster_id as number
        const source = map.getSource(SOURCE_ID) as GeoJSONSource
        source
          .getClusterExpansionZoom(clusterId)
          .then((zoom) => {
            const [lon, lat] = (feature.geometry as Point).coordinates
            mapRef.current?.easeTo({ center: [lon, lat], zoom: zoom ?? viewState.zoom + 2, duration: 500 })
          })
          .catch(() => {})
      }
    },
    [viewState.zoom],
  )

  return (
    <div ref={containerRef} className="relative flex-1 bg-brand-basalto">
      <MapGl
        ref={mapRef}
        {...viewState}
        onMove={(e) => setViewState(e.viewState)}
        mapStyle={mapStyle}
        interactiveLayerIds={['clusters']}
        onClick={handleMapClick}
        onLoad={() => {
          mapRef.current?.resize()
          mapRef.current?.fitBounds(TLALPAN_BOUNDS, { padding: 56, duration: 0 })
          refreshLeaves()
        }}
        style={{ width: '100%', height: '100%' }}
        attributionControl={{ compact: true }}
      >
        <Source
          id={SOURCE_ID}
          type="geojson"
          data={geojson}
          cluster
          clusterMaxZoom={CLUSTER_MAX_ZOOM}
          clusterRadius={CLUSTER_RADIUS}
        >
          <Layer
            id="clusters"
            type="circle"
            filter={['has', 'point_count']}
            paint={{
              'circle-color': ['step', ['get', 'point_count'], '#1668D9', 5, '#0F55B8', 12, '#0B3B7A'],
              'circle-radius': ['step', ['get', 'point_count'], 16, 5, 20, 12, 26],
              'circle-stroke-width': 2,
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
              'text-size': 12,
            }}
            paint={{ 'text-color': '#ffffff' }}
          />
        </Source>

        {leaves.map((feature) => {
          const fichaId = feature.properties?.fichaId as string
          const ficha = fichaById.get(fichaId)
          if (!ficha) return null
          const [lon, lat] = (feature.geometry as Point).coordinates
          const categoria = CATEGORIA_BY_ID[ficha.categoria]
          const Icon = categoria.icon
          const active = selectedFichaId === ficha.id

          return (
            <Marker key={fichaId} longitude={lon} latitude={lat} anchor="bottom">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  openFicha(ficha.id)
                }}
                title={ficha.nombre}
                aria-label={`Ver ficha: ${ficha.nombre}`}
                className="group -translate-y-0.5 cursor-pointer"
              >
                <span
                  className={`grid size-6.5 place-items-center rounded-full rounded-bl-[3px] rotate-45 border-2 border-white/90 shadow-[0_6px_14px_-4px_rgba(0,0,0,.65)] transition-transform group-hover:scale-115 ${
                    active ? 'scale-125 border-brand-cempa' : ''
                  }`}
                  style={{ backgroundColor: categoria.color }}
                >
                  <Icon className="size-3 -rotate-45 text-white" />
                </span>
              </button>
            </Marker>
          )
        })}
      </MapGl>

      <MapControls
        onZoomIn={() => mapRef.current?.zoomIn({ duration: 250 })}
        onZoomOut={() => mapRef.current?.zoomOut({ duration: 250 })}
        onFit={() => mapRef.current?.fitBounds(TLALPAN_BOUNDS, { padding: 56, duration: 700 })}
      />

      <div className="pointer-events-none absolute bottom-4 left-4 z-10">
        <div className="pointer-events-auto">
          <Legend />
        </div>
      </div>
    </div>
  )
}
