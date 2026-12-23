import { useCallback, useEffect, useMemo, useRef } from 'react'
import { Map as MapGl, Marker, Source, Layer, type MapRef, type MapLayerMouseEvent } from 'react-map-gl/maplibre'
import { circle } from '@turf/circle'
import { MapPin } from 'lucide-react'
import 'maplibre-gl/dist/maplibre-gl.css'
import { useAppStore } from '@/store'
import { MAP_STYLE_URL } from '@/map/style'

interface MiniMapPickerProps {
  onElegir: (lon: number, lat: number) => void
}

export function MiniMapPicker({ onElegir }: MiniMapPickerProps) {
  const draft = useAppStore((s) => s.wizardDraft)
  const mapRef = useRef<MapRef>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleClick = useCallback(
    (e: MapLayerMouseEvent) => {
      onElegir(e.lngLat.lng, e.lngLat.lat)
    },
    [onElegir],
  )

  // Al elegir otro municipio o colonia el pin salta: el mapa lo sigue para que no se pierda de vista.
  useEffect(() => {
    mapRef.current?.easeTo({ center: [draft.lon, draft.lat], duration: 500 })
  }, [draft.lon, draft.lat])

  const circuloAprox = useMemo(
    () =>
      draft.precisionMode === 'colonia'
        ? circle([draft.lon, draft.lat], 0.4, { units: 'kilometers', steps: 64 })
        : null,
    [draft.precisionMode, draft.lon, draft.lat],
  )

  // Ver MapCanvas.tsx: el diálogo del asistente aún está en su animación de
  // entrada cuando este mapa monta, así que necesita el mismo resize defensivo.
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const observer = new ResizeObserver(() => mapRef.current?.resize())
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className="h-52 overflow-hidden rounded-xl border border-border">
      <MapGl
        ref={mapRef}
        initialViewState={{ longitude: draft.lon, latitude: draft.lat, zoom: 12.5 }}
        mapStyle={MAP_STYLE_URL}
        style={{ width: '100%', height: '100%' }}
        onClick={handleClick}
        onLoad={() => mapRef.current?.resize()}
        cursor="crosshair"
        attributionControl={false}
      >
        {circuloAprox && (
          <Source id="aprox" type="geojson" data={circuloAprox}>
            <Layer id="aprox-fill" type="fill" paint={{ 'fill-color': '#E2571F', 'fill-opacity': 0.16 }} />
            <Layer
              id="aprox-line"
              type="line"
              paint={{ 'line-color': '#E2571F', 'line-width': 1.5, 'line-dasharray': [2, 2] }}
            />
          </Source>
        )}
        <Marker longitude={draft.lon} latitude={draft.lat} anchor="bottom">
          <MapPin className="size-7 fill-brand-tezontle text-brand-tezontle drop-shadow-md" />
        </Marker>
      </MapGl>
    </div>
  )
}
